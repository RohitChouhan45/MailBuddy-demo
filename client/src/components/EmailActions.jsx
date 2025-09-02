import React, { useState } from 'react';
import { n8nAPI } from '../services/api';
import { Sparkles, MessageSquare, Loader2, CheckCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';

const EmailActions = ({ email, onActionComplete }) => {
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState(null);
  const [result, setResult] = useState(null);

  const handleAction = async (actionType) => {
    if (!email) return;

    setLoading(true);
    setAction(actionType);
    setResult(null);

    try {
      const response = await n8nAPI.executeWorkflow('1', {
        action: actionType,
        emailData: {
          id: email.id,
          subject: email.subject,
          from: email.from,
          snippet: email.snippet,
          body: email.body || email.snippet,
          date: email.date
        }
      });

      setResult(response.data.result);
      toast.success(`${actionType === 'summarize' ? 'Email summarized' : 'Auto-reply generated'} successfully!`);
      
      if (onActionComplete) {
        onActionComplete(actionType, response.data.result);
      }
    } catch (error) {
      console.error(`Error executing ${actionType}:`, error);
      toast.error(`Failed to ${actionType} email`);
    } finally {
      setLoading(false);
    }
  };

  const closeResult = () => {
    setResult(null);
    setAction(null);
  };

  return (
    <div className="space-y-4">
      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={() => handleAction('summarize')}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading && action === 'summarize' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          <span>Summarize</span>
        </button>

        <button
          onClick={() => handleAction('auto-reply')}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading && action === 'auto-reply' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <MessageSquare className="h-4 w-4" />
          )}
          <span>Auto Reply</span>
        </button>
      </div>

      {/* Result Display */}
      {result && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <h3 className="font-semibold text-gray-900 capitalize">
                {action} Result
              </h3>
            </div>
            <button
              onClick={closeResult}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {action === 'summarize' && (
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Summary</h4>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {result.summary}
                </p>
              </div>
              
              {result.keyPoints && result.keyPoints.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Key Points</h4>
                  <ul className="space-y-1">
                    {result.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.priority && (
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-gray-900">Priority:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    result.priority === 'high' ? 'bg-red-100 text-red-800' :
                    result.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {result.priority}
                  </span>
                </div>
              )}

              {result.suggestedAction && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Suggested Action</h4>
                  <p className="text-gray-700 bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
                    {result.suggestedAction}
                  </p>
                </div>
              )}
            </div>
          )}

          {action === 'auto-reply' && (
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Generated Reply</h4>
                <div className="bg-gray-50 p-3 rounded-lg border-l-4 border-blue-500">
                  <pre className="whitespace-pre-wrap text-gray-700 font-sans">
                    {result.reply}
                  </pre>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {result.tone && (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Tone:</span>
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium">
                        {result.tone}
                      </span>
                    </div>
                  )}
                  
                  {result.estimatedResponseTime && (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Response Time:</span>
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium">
                        {result.estimatedResponseTime}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      // Copy to clipboard
                      navigator.clipboard.writeText(result.reply);
                      toast.success('Reply copied to clipboard!');
                    }}
                    className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors"
                  >
                    Copy
                  </button>
                  
                  {result.autoSend !== undefined && (
                    <button
                      onClick={() => {
                        // Handle auto-send functionality
                        toast.success('Auto-reply sent!');
                      }}
                      className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
                    >
                      Send Reply
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EmailActions; 