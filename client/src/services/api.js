import axios from 'axios';
import { auth } from './firebase';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      console.log('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

// Gmail API endpoints
export const gmailAPI = {
  // Get Gmail authentication URL with email parameter
  getAuthUrl: (params = {}) => api.get('/gmail/auth-url', { params }),
  
  // Handle Gmail OAuth callback
  handleCallback: (code) => api.post('/gmail/callback', { code }),
  
  // Get emails
  getEmails: (params = {}) => api.get('/gmail/emails', { params }),
  
  // Send email
  sendEmail: (emailData) => api.post('/gmail/send', emailData),
  
  // Get email details
  getEmail: (id) => api.get(`/gmail/emails/${id}`),
  
  // Mark email as read/unread
  markAsRead: (id, read = true) => api.patch(`/gmail/emails/${id}/read`, { read }),
  
  // Delete email
  deleteEmail: (id) => api.delete(`/gmail/emails/${id}`),
};

// N8N workflow endpoints
export const n8nAPI = {
  // Get workflows
  getWorkflows: () => api.get('/n8n/workflows'),
  
  // Create workflow
  createWorkflow: (workflow) => api.post('/n8n/workflows', workflow),
  
  // Update workflow
  updateWorkflow: (id, workflow) => api.put(`/n8n/workflows/${id}`, workflow),
  
  // Delete workflow
  deleteWorkflow: (id) => api.delete(`/n8n/workflows/${id}`),
  
  // Execute workflow
  executeWorkflow: (id, data) => api.post(`/n8n/workflows/${id}/execute`, data),
};

// User profile endpoints
export const userAPI = {
  // Get user profile
  getProfile: () => api.get('/user/profile'),
  
  // Update user profile
  updateProfile: (profile) => api.put('/user/profile', profile),
  
  // Get user settings
  getSettings: () => api.get('/user/settings'),
  
  // Update user settings
  updateSettings: (settings) => api.put('/user/settings', settings),
};

export default api; 