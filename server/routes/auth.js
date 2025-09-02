const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticateToken } = require('../utils/authMiddleware');

const router = express.Router();

// Get current user profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const user = req.user;
    
    res.json({
      uid: user.uid,
      email: user.email,
      emailVerified: user.email_verified,
      displayName: user.name || user.email.split('@')[0],
      photoURL: user.picture,
      createdAt: new Date(user.iat * 1000).toISOString(),
      lastSignIn: new Date(user.auth_time * 1000).toISOString()
    });
  } catch (error) {
    console.error('Error getting user profile:', error);
    res.status(500).json({ 
      error: 'Failed to get user profile',
      message: error.message 
    });
  }
});

// Update user profile
router.put('/profile', [
  authenticateToken,
  body('displayName').optional().isString().trim().isLength({ min: 1, max: 50 }),
  body('photoURL').optional().isURL()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array() 
      });
    }

    const { displayName, photoURL } = req.body;
    const user = req.user;

    // Here you would typically update the user profile in your database
    // For now, we'll just return the updated profile
    const updatedProfile = {
      uid: user.uid,
      email: user.email,
      emailVerified: user.email_verified,
      displayName: displayName || user.name || user.email.split('@')[0],
      photoURL: photoURL || user.picture,
      updatedAt: new Date().toISOString()
    };

    res.json(updatedProfile);
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ 
      error: 'Failed to update user profile',
      message: error.message 
    });
  }
});

// Get user settings
router.get('/settings', authenticateToken, async (req, res) => {
  try {
    const user = req.user;
    
    // Mock user settings - in a real app, these would come from a database
    const settings = {
      uid: user.uid,
      emailNotifications: true,
      pushNotifications: false,
      theme: 'light',
      language: 'en',
      timezone: 'UTC',
      autoArchive: true,
      autoReply: false,
      signature: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.json(settings);
  } catch (error) {
    console.error('Error getting user settings:', error);
    res.status(500).json({ 
      error: 'Failed to get user settings',
      message: error.message 
    });
  }
});

// Update user settings
router.put('/settings', [
  authenticateToken,
  body('emailNotifications').optional().isBoolean(),
  body('pushNotifications').optional().isBoolean(),
  body('theme').optional().isIn(['light', 'dark', 'auto']),
  body('language').optional().isIn(['en', 'es', 'fr', 'de']),
  body('timezone').optional().isString(),
  body('autoArchive').optional().isBoolean(),
  body('autoReply').optional().isBoolean(),
  body('signature').optional().isString().trim().isLength({ max: 500 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array() 
      });
    }

    const user = req.user;
    const updates = req.body;

    // Mock updated settings - in a real app, these would be saved to a database
    const updatedSettings = {
      uid: user.uid,
      emailNotifications: updates.emailNotifications !== undefined ? updates.emailNotifications : true,
      pushNotifications: updates.pushNotifications !== undefined ? updates.pushNotifications : false,
      theme: updates.theme || 'light',
      language: updates.language || 'en',
      timezone: updates.timezone || 'UTC',
      autoArchive: updates.autoArchive !== undefined ? updates.autoArchive : true,
      autoReply: updates.autoReply !== undefined ? updates.autoReply : false,
      signature: updates.signature || '',
      updatedAt: new Date().toISOString()
    };

    res.json(updatedSettings);
  } catch (error) {
    console.error('Error updating user settings:', error);
    res.status(500).json({ 
      error: 'Failed to update user settings',
      message: error.message 
    });
  }
});

// Delete user account
router.delete('/account', authenticateToken, async (req, res) => {
  try {
    const user = req.user;
    
    // Here you would typically delete the user from your database
    // and perform any necessary cleanup
    
    res.json({ 
      message: 'Account deleted successfully',
      uid: user.uid 
    });
  } catch (error) {
    console.error('Error deleting user account:', error);
    res.status(500).json({ 
      error: 'Failed to delete user account',
      message: error.message 
    });
  }
});

module.exports = router; 