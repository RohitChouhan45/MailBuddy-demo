# 🔥 Firebase Setup Guide for MailBuddy

Your Firebase project is already configured! Here's what you need to do to complete the setup.

## ✅ Your Firebase Configuration

**Project ID**: `mailbuddy-410f6`  
**Project URL**: https://console.firebase.google.com/project/mailbuddy-410f6

### Frontend Configuration (Already Done!)
Your Firebase config is already updated in `client/src/services/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBdxtJfNFqwfp18tPbuWlA5yANFxJJuRx8",
  authDomain: "mailbuddy-410f6.firebaseapp.com",
  projectId: "mailbuddy-410f6",
  storageBucket: "mailbuddy-410f6.firebasestorage.app",
  messagingSenderId: "166975662447",
  appId: "1:166975662447:web:5e135c75f75b9b34fbe09a",
  measurementId: "G-T8GH1EEXGR"
};
```

## 🔧 Required Setup Steps

### 1. Enable Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/project/mailbuddy-410f6)
2. Navigate to **Authentication** → **Sign-in method**
3. Enable **Email/Password** provider
4. Click **Save**

### 2. Create Service Account (For Backend)

1. Go to **Project Settings** (gear icon)
2. Click **Service accounts** tab
3. Click **Generate new private key**
4. Download the JSON file
5. Extract the following values:
   - `client_email`
   - `private_key`

### 3. Update Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Firebase Admin Configuration (Server)
FIREBASE_PROJECT_ID=mailbuddy-410f6
FIREBASE_CLIENT_EMAIL=your_service_account_email_from_json
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key from JSON\n-----END PRIVATE KEY-----\n"

# Google OAuth2 Configuration (Optional for Gmail)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/gmail/callback

# N8N Configuration (Optional)
N8N_WEBHOOK_URL=http://localhost:5678/webhook/email-action
N8N_WEBHOOK_TOKEN=your_n8n_webhook_token

# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
```

Create a `client/.env` file:

```env
REACT_APP_FIREBASE_API_KEY=AIzaSyBdxtJfNFqwfp18tPbuWlA5yANFxJJuRx8
REACT_APP_FIREBASE_AUTH_DOMAIN=mailbuddy-410f6.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=mailbuddy-410f6
REACT_APP_FIREBASE_STORAGE_BUCKET=mailbuddy-410f6.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=166975662447
REACT_APP_FIREBASE_APP_ID=1:166975662447:web:5e135c75f75b9b34fbe09a
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Test Your Setup

1. **Install dependencies**:
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   cd ..
   ```

2. **Start the application**:
   ```bash
   npm run dev
   ```

3. **Test authentication**:
   - Visit http://localhost:3000
   - Click "Sign Up"
   - Create a test account
   - You should be redirected to the dashboard

## 🔍 Troubleshooting

### Common Issues

1. **"Firebase: Error (auth/invalid-api-key)"**
   - Check that your API key is correct
   - Ensure the Firebase project is active

2. **"Firebase: Error (auth/operation-not-allowed)"**
   - Enable Email/Password authentication in Firebase Console
   - Go to Authentication → Sign-in method → Email/Password

3. **"Firebase: Error (auth/network-request-failed)"**
   - Check your internet connection
   - Verify Firebase project is not in maintenance mode

4. **Backend authentication errors**
   - Verify service account credentials in `.env`
   - Check that `FIREBASE_PRIVATE_KEY` includes `\n` for line breaks

### Verification Steps

1. **Check Firebase Console**:
   - Go to Authentication → Users
   - You should see new users when they sign up

2. **Check Browser Console**:
   - Open DevTools → Console
   - Look for any Firebase-related errors

3. **Check Server Logs**:
   - Monitor the terminal running the server
   - Look for authentication-related logs

## 🎯 Next Steps

Once Firebase is working:

1. **Test the full flow**:
   - Sign up → Login → Dashboard
   - Try the email actions (Summarize/Auto Reply)

2. **Add Gmail Integration** (Optional):
   - Set up Google OAuth2
   - Configure Gmail API

3. **Add N8N Integration** (Optional):
   - Install and configure N8N
   - Create webhook workflows

## 📞 Support

If you encounter issues:
1. Check the Firebase Console for errors
2. Review the browser console logs
3. Check the server terminal output
4. Verify all environment variables are set correctly

---

**Your Firebase project is ready!** 🎉 