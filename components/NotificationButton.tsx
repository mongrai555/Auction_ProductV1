// Notification button component for auction alerts
'use client';

import React, { useState, useEffect } from 'react';

interface NotificationButtonProps {
  productId: string;
  productTitle: string;
  isActive: boolean;
  onNotificationToggle?: (enabled: boolean, type: 'email' | 'push') => void;
}

export default function NotificationButton({
  productId,
  productTitle,
  isActive,
  onNotificationToggle
}: NotificationButtonProps) {
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Load saved notification preferences
    const savedPrefs = localStorage.getItem(`notifications_${productId}`);
    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs);
      setEmailNotifications(prefs.email || false);
      setPushNotifications(prefs.push || false);
    }
    
    // Load user email from localStorage (mock)
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
      setUserEmail(savedEmail);
    }
  }, [productId]);

  const handleEmailToggle = async () => {
    if (!emailNotifications && !userEmail) {
      setMessage('Please enter your email address first');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setIsLoading(true);
    
    try {
      const newState = !emailNotifications;
      setEmailNotifications(newState);
      
      // Save preferences
      const prefs = {
        email: newState,
        push: pushNotifications,
        userEmail: userEmail
      };
      localStorage.setItem(`notifications_${productId}`, JSON.stringify(prefs));
      
      if (onNotificationToggle) {
        onNotificationToggle(newState, 'email');
      }
      
      setMessage(newState 
        ? 'Email notifications enabled!' 
        : 'Email notifications disabled'
      );
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update notification settings');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePushToggle = async () => {
    setIsLoading(true);
    
    try {
      // Request notification permission if not granted
      if ('Notification' in window && Notification.permission === 'default') {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
          setMessage('Push notifications permission denied');
          setTimeout(() => setMessage(''), 3000);
          setIsLoading(false);
          return;
        }
      }
      
      const newState = !pushNotifications;
      setPushNotifications(newState);
      
      // Save preferences
      const prefs = {
        email: emailNotifications,
        push: newState,
        userEmail: userEmail
      };
      localStorage.setItem(`notifications_${productId}`, JSON.stringify(prefs));
      
      if (onNotificationToggle) {
        onNotificationToggle(newState, 'push');
      }
      
      setMessage(newState 
        ? 'Push notifications enabled!' 
        : 'Push notifications disabled'
      );
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update notification settings');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSave = () => {
    if (userEmail && userEmail.includes('@')) {
      localStorage.setItem('userEmail', userEmail);
      setMessage('Email address saved!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage('Please enter a valid email address');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (!isActive) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg border">
        <div className="text-center text-gray-600">
          <div className="text-2xl mb-2">🔔</div>
          <p className="text-sm">Auction has ended</p>
          <p className="text-xs">Notifications are no longer available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <span className="text-xl mr-2">🔔</span>
          Auction Alerts
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          {isExpanded ? 'Hide Options' : 'Set Alerts'}
        </button>
      </div>

      {message && (
        <div className={`mb-3 p-2 rounded text-sm ${
          message.includes('Failed') || message.includes('denied') || message.includes('valid')
            ? 'bg-red-50 text-red-700'
            : 'bg-green-50 text-green-700'
        }`}>
          {message}
        </div>
      )}

      <div className="text-sm text-gray-600 mb-3">
        Get notified when:
        <ul className="mt-1 ml-4 space-y-1">
          <li>• Someone outbids you</li>
          <li>• Auction is ending soon (5 minutes)</li>
        </ul>
      </div>

      {isExpanded && (
        <div className="space-y-4 pt-3 border-t border-gray-200">
          {/* Email Notifications */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="flex items-center">
                <span className="text-sm font-medium text-gray-700">📧 Email Notifications</span>
              </label>
              <button
                onClick={handleEmailToggle}
                disabled={isLoading}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  emailNotifications ? 'bg-blue-600' : 'bg-gray-300'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    emailNotifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            {(!userEmail || isExpanded) && (
              <div className="flex gap-2">
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleEmailSave}
                  className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                >
                  Save
                </button>
              </div>
            )}
          </div>

          {/* Push Notifications */}
          <div>
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <span className="text-sm font-medium text-gray-700">🔔 Push Notifications</span>
              </label>
              <button
                onClick={handlePushToggle}
                disabled={isLoading}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  pushNotifications ? 'bg-blue-600' : 'bg-gray-300'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    pushNotifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Receive instant browser notifications
            </p>
          </div>
        </div>
      )}

      {/* Quick Status */}
      {(emailNotifications || pushNotifications) && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center text-sm text-green-600">
            <span className="animate-pulse mr-2">🟢</span>
            Notifications active for "{productTitle}"
          </div>
        </div>
      )}
    </div>
  );
}