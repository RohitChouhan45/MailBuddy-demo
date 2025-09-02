# MailBuddy - AI-Powered Email Automation

A modern, full-stack email management application that helps you automate and organize your emails with AI-powered features like auto-replies and intelligent summarization.

## 🚀 Features

- **Smart Email Management**: Organize and prioritize emails with AI insights
- **Gmail Integration**: Seamless OAuth2 integration with Gmail API
- **AI-Powered Automation**: Auto-reply generation and email summarization
- **N8N Workflow Integration**: Extensible automation workflows
- **Modern UI**: Clean, responsive design built with React and Tailwind CSS
- **Secure Authentication**: Firebase Authentication with JWT verification

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework for styling
- **React Router** - Client-side routing
- **Firebase Auth** - User authentication
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Firebase Admin** - Server-side Firebase integration
- **Google APIs** - Gmail integration
- **N8N Integration** - Workflow automation
- **Express Validator** - Request validation
- **Helmet** - Security middleware

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase project
- Google Cloud project with Gmail API enabled
- N8N instance (optional, for full automation)

### 1. Clone the repository
```bash
git clone <repository-url>
cd MailBuddy
```

### 2. Install dependencies
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install

# Install server dependencies
cd ../server && npm install

# Return to root
cd ..
```

### 3. Environment Configuration

Copy the example environment file and configure your variables:

```bash
cp env.example .env
```

Update the `.env` file with your configuration:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="your_private_key"

# Google OAuth2
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# N8N (optional)
N8N_WEBHOOK_URL=http://localhost:5678/webhook/email-action
N8N_WEBHOOK_TOKEN=your_webhook_token
```

### 4. Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication with Email/Password
3. Create a web app and copy the configuration
4. Generate a service account key for the backend

### 5. Google Cloud Setup

1. Create a Google Cloud project
2. Enable Gmail API
3. Create OAuth2 credentials
4. Add authorized redirect URIs

### 6. N8N Setup (Optional)

1. Install N8N: `npm install n8n -g`
2. Start N8N: `n8n start`
3. Create webhook workflows for email processing

## 🚀 Running the Application

### Development Mode

```bash
# Start both client and server concurrently
npm run dev

# Or start them separately:
npm run client  # Starts React dev server on :3000
npm run server  # Starts Express server on :5000
```

### Production Mode

```bash
# Build the client
npm run build

# Start the server
npm start
```

## 📱 Usage

### 1. Landing Page
- Visit `http://localhost:3000`
- Learn about MailBuddy features
- Click "Sign Up" or "Login"

### 2. Authentication
- Create an account with email/password
- Or sign in with existing credentials
- Firebase handles secure authentication

### 3. Dashboard
- Connect your Gmail account via OAuth2
- View your inbox with modern UI
- Use AI features on individual emails

### 4. AI Features
- **Summarize**: Get AI-generated summaries of emails
- **Auto Reply**: Generate contextual auto-replies
- **Smart Organization**: Automatic email categorization

## 🔧 API Endpoints

### Authentication
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `GET /api/auth/settings` - Get user settings
- `PUT /api/auth/settings` - Update user settings

### Gmail Integration
- `GET /api/gmail/auth-url` - Get OAuth2 URL
- `POST /api/gmail/callback` - Handle OAuth2 callback
- `GET /api/gmail/emails` - Fetch emails
- `GET /api/gmail/emails/:id` - Get email details
- `POST /api/gmail/send` - Send email
- `PATCH /api/gmail/emails/:id/read` - Mark as read/unread

### N8N Workflows
- `GET /api/n8n/workflows` - List workflows
- `POST /api/n8n/workflows/:id/execute` - Execute workflow
- `GET /api/n8n/workflows/:id/executions` - Get execution history

## 🏗 Project Structure

```
MailBuddy/
├── client/                 # React Frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── App.jsx        # Main app component
│   ├── package.json
│   └── tailwind.config.js
├── server/                # Node.js Backend
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   ├── index.js          # Server entry point
│   └── package.json
├── package.json          # Root package.json
└── README.md
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **CORS Protection**: Configured CORS for security
- **Rate Limiting**: API rate limiting to prevent abuse
- **Input Validation**: Request validation with express-validator
- **Helmet**: Security headers middleware
- **Environment Variables**: Secure configuration management

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy the build folder
```

### Backend (Heroku/Railway)
```bash
cd server
# Set environment variables
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🔮 Future Features

- [ ] Google Calendar integration
- [ ] Advanced email filtering
- [ ] Team collaboration features
- [ ] Email templates
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Multi-language support

---

Built with ❤️ using modern web technologies 