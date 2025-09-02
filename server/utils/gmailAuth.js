const { google } = require('googleapis');
const { OAuth2Client } = require('google-auth-library');

// Gmail API configuration
const SCOPES = [
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/gmail.send',
  'https://www.googleapis.com/auth/gmail.modify',
  'https://www.googleapis.com/auth/gmail.labels'
];

const oauth2Client = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/gmail/callback'
);

// Generate OAuth2 URL with email hint
const getAuthUrl = (email = '') => {
  const authUrlOptions = {
    access_type: 'offline',
    scope: SCOPES,
    prompt: 'consent'
  };

  // Add email hint if provided
  if (email) {
    authUrlOptions.login_hint = email;
  }

  return oauth2Client.generateAuthUrl(authUrlOptions);
};

// Exchange authorization code for tokens
const getTokensFromCode = async (code) => {
  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    return tokens;
  } catch (error) {
    console.error('Error getting tokens from code:', error);
    throw new Error('Failed to exchange authorization code for tokens');
  }
};

// Refresh access token
const refreshAccessToken = async (refreshToken) => {
  try {
    oauth2Client.setCredentials({
      refresh_token: refreshToken
    });
    
    const { credentials } = await oauth2Client.refreshAccessToken();
    return credentials;
  } catch (error) {
    console.error('Error refreshing access token:', error);
    throw new Error('Failed to refresh access token');
  }
};

// Create Gmail API instance
const createGmailAPI = (accessToken) => {
  const auth = new OAuth2Client();
  auth.setCredentials({
    access_token: accessToken
  });
  
  return google.gmail({ version: 'v1', auth });
};

// Get user's Gmail profile
const getGmailProfile = async (accessToken) => {
  try {
    const gmail = createGmailAPI(accessToken);
    const response = await gmail.users.getProfile({ userId: 'me' });
    return response.data;
  } catch (error) {
    console.error('Error getting Gmail profile:', error);
    throw new Error('Failed to get Gmail profile');
  }
};

// Check if tokens are valid
const validateTokens = async (accessToken, refreshToken) => {
  try {
    oauth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken
    });
    
    // Try to get user profile to validate tokens
    await getGmailProfile(accessToken);
    return true;
  } catch (error) {
    if (error.message.includes('invalid_grant') || error.message.includes('invalid_token')) {
      return false;
    }
    throw error;
  }
};

module.exports = {
  getAuthUrl,
  getTokensFromCode,
  refreshAccessToken,
  createGmailAPI,
  getGmailProfile,
  validateTokens,
  SCOPES
}; 