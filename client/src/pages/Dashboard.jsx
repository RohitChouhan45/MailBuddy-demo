import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { gmailAPI } from '../services/api';
import { 
  Mail, 
  Inbox, 
  Send, 
  Archive, 
  Trash2, 
  Search, 
  Plus, 
  Filter,
  RefreshCw,
  Settings,
  User,
  Bell
} from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import EmailActions from '../components/EmailActions';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [isGmailConnected, setIsGmailConnected] = useState(false);

  const folders = [
    { id: 'inbox', name: 'Inbox', icon: Inbox, count: 12 },
    { id: 'sent', name: 'Sent', icon: Send, count: 8 },
    { id: 'archive', name: 'Archive', icon: Archive, count: 45 },
    { id: 'trash', name: 'Trash', icon: Trash2, count: 3 }
  ];

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    try {
      setLoading(true);
      const response = await gmailAPI.getEmails();
      setEmails(response.data.messages || []); // ← Fix: access .messages property
    } catch (error) {
      console.error('Error fetching emails:', error);
      toast.error('Failed to fetch emails');
    } finally {
      setLoading(false);
    }
  };

  const handleGmailConnect = async () => {
    try {
      const response = await gmailAPI.getAuthUrl();
      window.location.href = response.data.url;
    } catch (error) {
      console.error('Error getting Gmail auth URL:', error);
      toast.error('Failed to connect Gmail');
    }
  };

  const handleEmailClick = (email) => {
    setSelectedEmail(email);
  };

  const filteredEmails = emails.filter(email =>
    email.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    email.from?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex h-screen pt-16">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          {/* User Info */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{currentUser?.email}</p>
                <p className="text-sm text-gray-500">Online</p>
              </div>
            </div>
          </div>

          {/* Gmail Connection */}
          <div className="p-4 border-b border-gray-200">
            {!isGmailConnected ? (
              <button
                onClick={handleGmailConnect}
                className="w-full btn-primary text-sm"
              >
                <Mail className="h-4 w-4 mr-2" />
                Connect Gmail
              </button>
            ) : (
              <div className="flex items-center space-x-2 text-green-600">
                <Mail className="h-4 w-4" />
                <span className="text-sm font-medium">Gmail Connected</span>
              </div>
            )}
          </div>

          {/* Folders */}
          <div className="flex-1 p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Folders
            </h3>
            <nav className="space-y-1">
              {folders.map((folder) => {
                const Icon = folder.icon;
                return (
                  <button
                    key={folder.id}
                    onClick={() => setActiveFolder(folder.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      activeFolder === folder.id
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center">
                      <Icon className="h-4 w-4 mr-3" />
                      {folder.name}
                    </div>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                      {folder.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors">
                <Plus className="h-4 w-4 mr-3" />
                Compose
              </button>
              <button className="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors">
                <Settings className="h-4 w-4 mr-3" />
                Settings
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-gray-900 capitalize">
                  {activeFolder}
                </h1>
                <button
                  onClick={fetchEmails}
                  disabled={loading}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search emails..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Filter className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <Bell className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Email List */}
          <div className="flex-1 flex">
            <div className="w-1/2 border-r border-gray-200 bg-white">
              <div className="overflow-y-auto h-full">
                {loading ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                  </div>
                ) : filteredEmails.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                    <Mail className="h-12 w-12 mb-4" />
                    <p className="text-lg font-medium">No emails found</p>
                    <p className="text-sm">Try adjusting your search or filters</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {filteredEmails.map((email) => (
                      <div
                        key={email.id}
                        onClick={() => handleEmailClick(email)}
                        className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                          selectedEmail?.id === email.id ? 'bg-primary-50 border-r-2 border-primary-600' : ''
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-medium text-primary-600">
                              {email.from?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {email.from}
                              </p>
                              <p className="text-xs text-gray-500">
                                {new Date(email.date).toLocaleDateString()}
                              </p>
                            </div>
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {email.subject}
                            </p>
                            <p className="text-sm text-gray-500 truncate">
                              {email.snippet}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Email Detail */}
            <div className="flex-1 bg-white">
              {selectedEmail ? (
                <div className="h-full flex flex-col">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-gray-900">
                        {selectedEmail.subject}
                      </h2>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Archive className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span><strong>From:</strong> {selectedEmail.from}</span>
                      <span><strong>Date:</strong> {new Date(selectedEmail.date).toLocaleString()}</span>
                    </div>
                  </div>
                  
                  {/* Email Actions */}
                  <div className="p-6 border-b border-gray-200">
                    <EmailActions 
                      email={selectedEmail}
                      onActionComplete={(action, result) => {
                        console.log(`${action} completed:`, result);
                      }}
                    />
                  </div>
                  
                  <div className="flex-1 p-6 overflow-y-auto">
                    <div className="prose max-w-none">
                      {selectedEmail.body ? (
                        <div dangerouslySetInnerHTML={{ __html: selectedEmail.body }} />
                      ) : (
                        <p className="text-gray-600">{selectedEmail.snippet}</p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <Mail className="h-12 w-12 mx-auto mb-4" />
                    <p className="text-lg font-medium">Select an email to read</p>
                    <p className="text-sm">Choose an email from the list to view its contents</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 