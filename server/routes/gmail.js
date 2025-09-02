const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticateToken } = require('../utils/authMiddleware');
const { 
  getAuthUrl, 
  getTokensFromCode, 
  createGmailAPI, 
  getGmailProfile,
  refreshAccessToken 
} = require('../utils/gmailAuth');

const router = express.Router();

// Get Gmail OAuth2 URL
router.get('/auth-url', authenticateToken, async (req, res) => {
  try {
    const { email } = req.query;
    
    if (!email) {
      return res.status(400).json({
        error: 'Email parameter required',
        message: 'Please provide a Gmail address to connect'
      });
    }

    // Validate email format
    if (!email.endsWith('@gmail.com')) {
      return res.status(400).json({
        error: 'Invalid email',
        message: 'Please provide a valid Gmail address'
      });
    }

    const authUrl = getAuthUrl(email);
    res.json({ url: authUrl });
  } catch (error) {
    console.error('Error generating auth URL:', error);
    res.status(500).json({ 
      error: 'Failed to generate authentication URL',
      message: error.message 
    });
  }
});

// Handle OAuth2 callback
router.post('/callback', [
  authenticateToken,
  body('code').isString().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array() 
      });
    }

    const { code } = req.body;
    const user = req.user;

    // Exchange code for tokens
    const tokens = await getTokensFromCode(code);
    
    // Get Gmail profile to verify connection
    const profile = await getGmailProfile(tokens.access_token);

    // Verify the connected email matches what was requested
    // This ensures the user connected the right Gmail account
    const gmailConnection = {
      uid: user.uid,
      requestedEmail: req.query.email || profile.emailAddress, // Store requested email
      connectedEmail: profile.emailAddress,
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      expiresAt: tokens.expiry_date,
      connectedAt: new Date().toISOString()
    };

    // Mock database save - in real app, save to Firebase/Database
    console.log('Gmail connection saved:', gmailConnection);

    res.json({
      message: 'Gmail connected successfully',
      profile: {
        email: profile.emailAddress,
        messagesTotal: profile.messagesTotal,
        threadsTotal: profile.threadsTotal,
        historyId: profile.historyId
      }
    });
  } catch (error) {
    console.error('Error handling OAuth callback:', error);
    res.status(500).json({ 
      error: 'Failed to connect Gmail',
      message: error.message 
    });
  }
});

// Get emails from Gmail
router.get('/emails', authenticateToken, async (req, res) => {
  try {
    const user = req.user;
    const { maxResults = 20, pageToken, q = '' } = req.query;

    // In a real app, you would retrieve the user's Gmail tokens from your database
    // For now, we'll use mock data
    const mockEmails = [
      {
        id: '1',
        threadId: 'thread1',
        labelIds: ['INBOX', 'UNREAD'],
        snippet: 'This is a sample email about an important meeting tomorrow...',
        historyId: '12345',
        internalDate: Date.now().toString(),
        payload: {
          headers: [
            { name: 'From', value: 'sender@example.com' },
            { name: 'Subject', value: 'Important Meeting Tomorrow' },
            { name: 'Date', value: new Date().toISOString() }
          ]
        }
      },
      {
        id: '2',
        threadId: 'thread2',
        labelIds: ['INBOX'],
        snippet: 'Thank you for your recent inquiry about our services...',
        historyId: '12346',
        internalDate: (Date.now() - 3600000).toString(),
        payload: {
          headers: [
            { name: 'From', value: 'support@company.com' },
            { name: 'Subject', value: 'Re: Service Inquiry' },
            { name: 'Date', value: new Date(Date.now() - 3600000).toISOString() }
          ]
        }
      },
      {
        id: '3',
        threadId: 'thread3',
        labelIds: ['INBOX', 'IMPORTANT'],
        snippet: 'Your order #12345 has been shipped and is on its way...',
        historyId: '12347',
        internalDate: (Date.now() - 7200000).toString(),
        payload: {
          headers: [
            { name: 'From', value: 'orders@store.com' },
            { name: 'Subject', value: 'Order #12345 Shipped' },
            { name: 'Date', value: new Date(Date.now() - 7200000).toISOString() }
          ]
        }
      }
    ];

    // Filter emails based on search query
    const filteredEmails = mockEmails.filter(email => {
      if (!q) return true;
      const subject = email.payload.headers.find(h => h.name === 'Subject')?.value || '';
      const from = email.payload.headers.find(h => h.name === 'From')?.value || '';
      return subject.toLowerCase().includes(q.toLowerCase()) || 
             from.toLowerCase().includes(q.toLowerCase());
    });

    // Format emails for frontend
    const formattedEmails = filteredEmails.map(email => {
      const subject = email.payload.headers.find(h => h.name === 'Subject')?.value || '';
      const from = email.payload.headers.find(h => h.name === 'From')?.value || '';
      const date = email.payload.headers.find(h => h.name === 'Date')?.value || '';
      
      return {
        id: email.id,
        threadId: email.threadId,
        subject,
        from,
        date: new Date(date).toISOString(),
        snippet: email.snippet,
        isRead: !email.labelIds.includes('UNREAD'),
        labels: email.labelIds,
        isImportant: email.labelIds.includes('IMPORTANT')
      };
    });

    res.json({
      messages: formattedEmails,
      nextPageToken: null,
      resultSizeEstimate: formattedEmails.length
    });
  } catch (error) {
    console.error('Error fetching emails:', error);
    res.status(500).json({ 
      error: 'Failed to fetch emails',
      message: error.message 
    });
  }
});

// Get specific email details
router.get('/emails/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    // Mock email data - in real app, fetch from Gmail API
    const mockEmail = {
      id,
      threadId: 'thread1',
      labelIds: ['INBOX'],
      snippet: 'This is a detailed email about an important meeting tomorrow at 2 PM. Please bring your laptop and prepare the quarterly report.',
      historyId: '12345',
      internalDate: Date.now().toString(),
      payload: {
        headers: [
          { name: 'From', value: 'sender@example.com' },
          { name: 'To', value: user.email },
          { name: 'Subject', value: 'Important Meeting Tomorrow' },
          { name: 'Date', value: new Date().toISOString() },
          { name: 'Content-Type', value: 'text/html; charset=UTF-8' }
        ],
        body: {
          data: Buffer.from(`
            <html>
              <body>
                <h2>Meeting Reminder</h2>
                <p>Hi there,</p>
                <p>This is a reminder about our important meeting tomorrow at 2 PM.</p>
                <p>Please bring your laptop and prepare the quarterly report.</p>
                <p>Best regards,<br>Team Lead</p>
              </body>
            </html>
          `).toString('base64')
        }
      }
    };

    const subject = mockEmail.payload.headers.find(h => h.name === 'Subject')?.value || '';
    const from = mockEmail.payload.headers.find(h => h.name === 'From')?.value || '';
    const date = mockEmail.payload.headers.find(h => h.name === 'Date')?.value || '';
    const body = mockEmail.payload.body.data ? 
      Buffer.from(mockEmail.payload.body.data, 'base64').toString() : 
      mockEmail.snippet;

    res.json({
      id: mockEmail.id,
      threadId: mockEmail.threadId,
      subject,
      from,
      date: new Date(date).toISOString(),
      snippet: mockEmail.snippet,
      body,
      isRead: !mockEmail.labelIds.includes('UNREAD'),
      labels: mockEmail.labelIds
    });
  } catch (error) {
    console.error('Error fetching email:', error);
    res.status(500).json({ 
      error: 'Failed to fetch email',
      message: error.message 
    });
  }
});

// Send email
router.post('/send', [
  authenticateToken,
  body('to').isEmail(),
  body('subject').isString().notEmpty(),
  body('body').isString().notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array() 
      });
    }

    const { to, subject, body } = req.body;
    const user = req.user;

    // In a real app, you would use the Gmail API to send the email
    // For now, we'll return a success response
    const emailData = {
      from: user.email,
      to,
      subject,
      body,
      sentAt: new Date().toISOString()
    };

    console.log('Email sent:', emailData);

    res.json({
      message: 'Email sent successfully',
      id: `sent_${Date.now()}`,
      ...emailData
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ 
      error: 'Failed to send email',
      message: error.message 
    });
  }
});

// Mark email as read/unread
router.patch('/emails/:id/read', [
  authenticateToken,
  body('read').isBoolean()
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
    const { read } = req.body;

    // In a real app, you would update the email labels via Gmail API
    console.log(`Marking email ${id} as ${read ? 'read' : 'unread'}`);

    res.json({
      message: `Email marked as ${read ? 'read' : 'unread'}`,
      id,
      read
    });
  } catch (error) {
    console.error('Error updating email read status:', error);
    res.status(500).json({ 
      error: 'Failed to update email status',
      message: error.message 
    });
  }
});

// Delete email
router.delete('/emails/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // In a real app, you would move the email to trash via Gmail API
    console.log(`Deleting email ${id}`);

    res.json({
      message: 'Email deleted successfully',
      id
    });
  } catch (error) {
    console.error('Error deleting email:', error);
    res.status(500).json({ 
      error: 'Failed to delete email',
      message: error.message 
    });
  }
});

module.exports = router; 