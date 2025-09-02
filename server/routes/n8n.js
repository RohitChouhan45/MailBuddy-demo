const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticateToken } = require('../utils/authMiddleware');
const axios = require('axios');

const router = express.Router();

// N8N webhook configuration
const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/email-action';

// Get workflows
router.get('/workflows', authenticateToken, async (req, res) => {
  try {
    // Mock workflows - in a real app, these would come from n8n API
    const workflows = [
      {
        id: '1',
        name: 'Email Summarizer',
        description: 'Summarizes email content using AI',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Auto Reply Generator',
        description: 'Generates contextual auto-replies',
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Email Classifier',
        description: 'Classifies emails by priority and category',
        active: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    res.json(workflows);
  } catch (error) {
    console.error('Error fetching workflows:', error);
    res.status(500).json({ 
      error: 'Failed to fetch workflows',
      message: error.message 
    });
  }
});

// Create workflow
router.post('/workflows', [
  authenticateToken,
  body('name').isString().notEmpty(),
  body('description').optional().isString(),
  body('active').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array() 
      });
    }

    const { name, description, active = true } = req.body;
    const user = req.user;

    // Mock workflow creation - in a real app, this would create a workflow in n8n
    const newWorkflow = {
      id: `wf_${Date.now()}`,
      name,
      description: description || '',
      active,
      createdBy: user.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    console.log('Workflow created:', newWorkflow);

    res.status(201).json(newWorkflow);
  } catch (error) {
    console.error('Error creating workflow:', error);
    res.status(500).json({ 
      error: 'Failed to create workflow',
      message: error.message 
    });
  }
});

// Update workflow
router.put('/workflows/:id', [
  authenticateToken,
  body('name').optional().isString().notEmpty(),
  body('description').optional().isString(),
  body('active').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array() 
      });
    }

    const { id } = req.params;
    const updates = req.body;

    // Mock workflow update - in a real app, this would update the workflow in n8n
    const updatedWorkflow = {
      id,
      name: updates.name || 'Updated Workflow',
      description: updates.description || '',
      active: updates.active !== undefined ? updates.active : true,
      updatedAt: new Date().toISOString()
    };

    console.log('Workflow updated:', updatedWorkflow);

    res.json(updatedWorkflow);
  } catch (error) {
    console.error('Error updating workflow:', error);
    res.status(500).json({ 
      error: 'Failed to update workflow',
      message: error.message 
    });
  }
});

// Delete workflow
router.delete('/workflows/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Mock workflow deletion - in a real app, this would delete the workflow from n8n
    console.log('Workflow deleted:', id);

    res.json({
      message: 'Workflow deleted successfully',
      id
    });
  } catch (error) {
    console.error('Error deleting workflow:', error);
    res.status(500).json({ 
      error: 'Failed to delete workflow',
      message: error.message 
    });
  }
});

// Execute workflow (main endpoint for email actions)
router.post('/workflows/:id/execute', [
  authenticateToken,
  body('action').isIn(['summarize', 'auto-reply']),
  body('emailData').isObject()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array() 
      });
    }

    const { id } = req.params;
    const { action, emailData } = req.body;
    const user = req.user;

    // Prepare data for n8n webhook
    const webhookData = {
      workflowId: id,
      action,
      emailData,
      user: {
        uid: user.uid,
        email: user.email
      },
      timestamp: new Date().toISOString()
    };

    console.log('Sending to n8n webhook:', webhookData);

    try {
      // Send request to n8n webhook
      const response = await axios.post(N8N_WEBHOOK_URL, webhookData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.N8N_WEBHOOK_TOKEN || ''}`
        },
        timeout: 30000 // 30 second timeout
      });

      console.log('n8n response:', response.data);

      res.json({
        success: true,
        result: response.data,
        action,
        emailId: emailData.id
      });

    } catch (webhookError) {
      console.error('n8n webhook error:', webhookError);
      
      // If n8n is not available, return mock response for demo purposes
      if (webhookError.code === 'ECONNREFUSED' || webhookError.code === 'ENOTFOUND') {
        const mockResponse = generateMockResponse(action, emailData);
        res.json({
          success: true,
          result: mockResponse,
          action,
          emailId: emailData.id,
          note: 'Using mock response (n8n not available)'
        });
      } else {
        throw webhookError;
      }
    }

  } catch (error) {
    console.error('Error executing workflow:', error);
    res.status(500).json({ 
      error: 'Failed to execute workflow',
      message: error.message 
    });
  }
});

// Generate mock response when n8n is not available
const generateMockResponse = (action, emailData) => {
  const { subject, from, snippet } = emailData;
  
  if (action === 'summarize') {
    return {
      summary: `This email from ${from} regarding "${subject}" appears to be about ${snippet.toLowerCase().includes('meeting') ? 'a meeting or appointment' : 'general correspondence'}. The sender is requesting information or action related to the subject matter.`,
      keyPoints: [
        'Email is from a professional contact',
        'Contains actionable items',
        'Requires follow-up response'
      ],
      priority: 'medium',
      suggestedAction: 'Reply within 24 hours'
    };
  } else if (action === 'auto-reply') {
    return {
      reply: `Hi there,\n\nThank you for your email regarding "${subject}". I have received your message and will get back to you shortly.\n\nBest regards,\n${emailData.user?.email || 'User'}`,
      tone: 'professional',
      estimatedResponseTime: '24 hours',
      autoSend: false
    };
  }
  
  return {
    error: 'Unknown action'
  };
};

// Get workflow execution history
router.get('/workflows/:id/executions', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 10, offset = 0 } = req.query;

    // Mock execution history - in a real app, this would come from n8n or your database
    const executions = [
      {
        id: 'exec_1',
        workflowId: id,
        action: 'summarize',
        status: 'completed',
        emailId: 'email_1',
        result: {
          summary: 'Email summarized successfully',
          keyPoints: ['Point 1', 'Point 2']
        },
        executedAt: new Date().toISOString(),
        duration: 1500
      },
      {
        id: 'exec_2',
        workflowId: id,
        action: 'auto-reply',
        status: 'completed',
        emailId: 'email_2',
        result: {
          reply: 'Auto-reply generated successfully'
        },
        executedAt: new Date(Date.now() - 3600000).toISOString(),
        duration: 2300
      }
    ];

    res.json({
      executions: executions.slice(offset, offset + parseInt(limit)),
      total: executions.length,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Error fetching workflow executions:', error);
    res.status(500).json({ 
      error: 'Failed to fetch workflow executions',
      message: error.message 
    });
  }
});

module.exports = router; 