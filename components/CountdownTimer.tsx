// Countdown timer component with auto-reset functionality
'use client';

import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  endDate: string;
  onTimeUp: () => void;
  onReset?: () => void;
  productId: string;
  hasActiveBids?: boolean;
  compact?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

export default function CountdownTimer({ 
  endDate, 
  onTimeUp, 
  onReset, 
  productId, 
  hasActiveBids = false,
  compact = false 
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    total: 0
  });
  const [isEnded, setIsEnded] = useState(false);
  const [shouldReset, setShouldReset] = useState(false);

  const calculateTimeLeft = (targetDate: string): TimeLeft => {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const difference = target - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
        total: difference
      };
    }
    
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft(endDate);
      setTimeLeft(newTimeLeft);

      if (newTimeLeft.total <= 0 && !isEnded) {
        setIsEnded(true);
        
        if (hasActiveBids) {
          // If there are active bids, trigger winner selection
          onTimeUp();
        } else {
          // If no bids, schedule reset after 5 seconds
          setShouldReset(true);
          setTimeout(() => {
            if (onReset) {
              onReset();
              setIsEnded(false);
              setShouldReset(false);
            }
          }, 5000);
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate, onTimeUp, onReset, hasActiveBids, isEnded]);

  const formatTime = (time: TimeLeft) => {
    if (compact) {
      if (time.days > 0) {
        return `${time.days}d ${time.hours}h ${time.minutes}m`;
      } else if (time.hours > 0) {
        return `${time.hours}h ${time.minutes}m ${time.seconds}s`;
      } else {
        return `${time.minutes}m ${time.seconds}s`;
      }
    }
    
    return {
      days: time.days.toString().padStart(2, '0'),
      hours: time.hours.toString().padStart(2, '0'),
      minutes: time.minutes.toString().padStart(2, '0'),
      seconds: time.seconds.toString().padStart(2, '0')
    };
  };

  if (isEnded && shouldReset) {
    return (
      <div className={`text-center ${
        compact ? 'text-sm' : 'text-lg'
      }`}>
        <div className="text-orange-600 font-semibold">
          No bids - Restarting in 5s...
        </div>
      </div>
    );
  }

  if (isEnded) {
    return (
      <div className={`text-center ${
        compact ? 'text-sm' : 'text-lg'
      }`}>
        <div className="text-red-600 font-bold">
          🎉 Auction Ended!
        </div>
      </div>
    );
  }

  if (compact) {
    const timeString = formatTime(timeLeft);
    const urgentClass = timeLeft.total < 3600000 ? 'text-red-600' : 
                       timeLeft.total < 7200000 ? 'text-orange-600' : 'text-green-600';
    
    return (
      <div className={`font-semibold ${urgentClass}`}>
        ⏰ {timeString}
      </div>
    );
  }

  const formattedTime = formatTime(timeLeft);
  const urgentClass = timeLeft.total < 3600000 ? 'border-red-500 bg-red-50' : 
                     timeLeft.total < 7200000 ? 'border-orange-500 bg-orange-50' : 'border-green-500 bg-green-50';
  
  return (
    <div className={`p-4 rounded-lg border-2 ${urgentClass}`}>
      <div className="text-center mb-2">
        <h3 className="text-lg font-semibold text-gray-700">Time Remaining</h3>
      </div>
      
      <div className="grid grid-cols-4 gap-2 text-center">
        <div className="bg-white p-2 rounded">
          <div className="text-2xl font-bold text-gray-800">
            {typeof formattedTime === 'object' ? formattedTime.days : '00'}
          </div>
          <div className="text-xs text-gray-600">DAYS</div>
        </div>
        
        <div className="bg-white p-2 rounded">
          <div className="text-2xl font-bold text-gray-800">
            {typeof formattedTime === 'object' ? formattedTime.hours : '00'}
          </div>
          <div className="text-xs text-gray-600">HOURS</div>
        </div>
        
        <div className="bg-white p-2 rounded">
          <div className="text-2xl font-bold text-gray-800">
            {typeof formattedTime === 'object' ? formattedTime.minutes : '00'}
          </div>
          <div className="text-xs text-gray-600">MINS</div>
        </div>
        
        <div className="bg-white p-2 rounded">
          <div className="text-2xl font-bold text-gray-800">
            {typeof formattedTime === 'object' ? formattedTime.seconds : '00'}
          </div>
          <div className="text-xs text-gray-600">SECS</div>
        </div>
      </div>
      
      {timeLeft.total < 3600000 && (
        <div className="mt-2 text-center text-red-600 font-semibold animate-pulse">
          ⚠️ Ending Soon!
        </div>
      )}
    </div>
  );
}