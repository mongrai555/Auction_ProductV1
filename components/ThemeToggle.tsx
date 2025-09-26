'use client';
import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Apply theme to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.background = 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f0f 75%, #000000 100%)';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.background = '';
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`relative transition-all duration-300 ${isDarkMode ? 'animate-pulse' : ''}`}>
        {/* Glowing effect for dark mode */}
        {isDarkMode && (
          <div className="absolute inset-0 rounded-full bg-blue-500 opacity-30 blur-lg animate-ping"></div>
        )}
        
        <button
          onClick={toggleTheme}
          className={`relative flex items-center justify-between w-20 h-10 rounded-full transition-all duration-300 focus:outline-none focus:ring-4 ${
            isDarkMode 
              ? 'bg-black border-2 border-blue-500 shadow-lg shadow-blue-500/50 focus:ring-blue-500/50' 
              : 'bg-orange-100 border-2 border-orange-300 shadow-lg focus:ring-orange-300/50'
          }`}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {/* Sun and Moon Emojis - Background */}
          <div className="absolute inset-0 flex items-center justify-between px-2">
            <span className={`text-lg transition-all duration-300 ${
              isDarkMode ? 'opacity-20 scale-75' : 'opacity-40 scale-75'
            }`}>
              ☀️
            </span>
            <span className={`text-lg transition-all duration-300 ${
              isDarkMode ? 'opacity-40 scale-75' : 'opacity-20 scale-75'
            }`}>
              🌙
            </span>
          </div>

          {/* Sliding Circle */}
          <div
            className={`relative w-7 h-7 rounded-full transition-all duration-300 z-10 flex items-center justify-center ${
              isDarkMode
                ? 'transform translate-x-11 bg-gradient-to-r from-blue-400 to-cyan-500 shadow-lg shadow-blue-500/50'
                : 'transform translate-x-1 bg-gradient-to-r from-yellow-400 to-orange-400 shadow-md'
            }`}
          >
            {/* Active Emoji on Circle */}
            <span className="text-sm z-20">
              {isDarkMode ? '🌙' : '☀️'}
            </span>
            
            {/* Neon glow effect for dark mode */}
            {isDarkMode && (
              <div className="absolute inset-0 rounded-full bg-blue-500 opacity-50 blur-sm animate-pulse"></div>
            )}
          </div>

          {/* Additional neon border effect for dark mode */}
          {isDarkMode && (
            <div className="absolute inset-0 rounded-full border border-blue-400 opacity-60 animate-pulse"></div>
          )}
        </button>

        {/* Floating particles effect for dark mode */}
        {isDarkMode && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-1 h-1 bg-blue-400 rounded-full opacity-70 animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="absolute top-2 right-1 w-1 h-1 bg-yellow-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-1 left-2 w-1 h-1 bg-cyan-300 rounded-full opacity-50 animate-bounce" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-3 right-3 w-1 h-1 bg-blue-500 rounded-full opacity-80 animate-bounce" style={{ animationDelay: '1.5s' }}></div>
          </div>
        )}
      </div>
    </div>
  );
}