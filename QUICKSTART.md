# 🚀 MailBuddy Quick Start Guide

Get MailBuddy running in 5 minutes!

## ⚡ Quick Setup

### 1. Install Dependencies
```bash
# Run the setup script
node setup.js

# Or manually:
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### 2. Basic Configuration (Minimal Setup)

Create `.env` file in the root directory:
```env
# Server
PORT=5000
NODE_ENV=development

# Firebase (Required)
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="your_private_key"

# API
REACT_APP_API_URL=http://localhost:5000/api
```

Create `client/.env` file:
```env
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Start the Application
```bash
npm run dev
```

### 4. Access the App
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 🔥 Firebase Setup (5 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication → Email/Password
4. Create a web app and copy config
5. Go to Project Settings → Service Accounts
6. Generate new private key
7. Update your `.env` files with the credentials

## 🎯 Test the Application

1. **Landing Page**: Visit http://localhost:3000
2. **Sign Up**: Create a new account
3. **Dashboard**: You'll see the email interface
4. **Mock Data**: The app uses mock emails for demo
5. **AI Features**: Try "Summarize" and "Auto Reply" buttons

## 🔧 Advanced Features (Optional)

### Gmail Integration
Add to `.env`:
```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### N8N Integration
Add to `.env`:
```env
N8N_WEBHOOK_URL=http://localhost:5678/webhook/email-action
N8N_WEBHOOK_TOKEN=your_webhook_token
```

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill process on port 3000 or 5000
   npx kill-port 3000 5000
   ```

2. **Firebase connection error**
   - Check your Firebase credentials
   - Ensure Authentication is enabled
   - Verify service account permissions

3. **CORS errors**
   - Check that frontend and backend ports match
   - Verify REACT_APP_API_URL in client/.env

4. **Module not found errors**
   ```bash
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

### Development Tips

- Use browser dev tools to check network requests
- Check server console for backend errors
- Use React DevTools for frontend debugging
- Monitor Firebase console for auth issues

## 📱 Features Available

✅ **Landing Page** - Beautiful product introduction  
✅ **Authentication** - Sign up/login with Firebase  
✅ **Dashboard** - Modern email interface  
✅ **Mock Emails** - Sample data for testing  
✅ **AI Actions** - Summarize and Auto Reply (mock)  
✅ **Responsive Design** - Works on mobile and desktop  

## 🚀 Next Steps

1. Set up real Gmail integration
2. Configure N8N for actual AI processing
3. Deploy to production
4. Add more features

---

**Need help?** Check the main README.md for detailed instructions! 