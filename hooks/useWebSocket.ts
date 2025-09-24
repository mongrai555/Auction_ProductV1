// Custom hook for WebSocket functionality with reconnection and bid updates
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export interface WebSocketMessage {
  type: 'bid' | 'auction_reset' | 'user_join' | 'user_leave' | 'error';
  productId?: string;
  data?: any;
  timestamp?: string;
}

export interface BidMessage {
  type: 'bid';
  productId: string;
  data: {
    id: string;
    bidder: string;
    bidderId: string;
    amount: number;
    time: string;
  };
}

export interface AuctionResetMessage {
  type: 'auction_reset';
  productId: string;
  data: {
    newEndTime: string;
    startPrice: number;
  };
}

type ConnectionStatus = 'Connecting' | 'Open' | 'Closing' | 'Closed' | 'Reconnecting';

interface UseWebSocketOptions {
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  heartbeatInterval?: number;
  onConnect?: () => void;
  onDisconnect?: () => void;
  onError?: (error: Event) => void;
}

export function useWebSocket(
  url: string,
  options: UseWebSocketOptions = {}
) {
  const {
    reconnectInterval = 3000,
    maxReconnectAttempts = 5,
    heartbeatInterval = 30000,
    onConnect,
    onDisconnect,
    onError
  } = options;

  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('Closed');
  const [reconnectAttempt, setReconnectAttempt] = useState(0);
  
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const heartbeatTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const socketRef = useRef<WebSocket | null>(null);

  const clearTimeouts = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    if (heartbeatTimeoutRef.current) {
      clearTimeout(heartbeatTimeoutRef.current);
      heartbeatTimeoutRef.current = null;
    }
  }, []);

  const startHeartbeat = useCallback(() => {
    clearTimeouts();
    heartbeatTimeoutRef.current = setInterval(() => {
      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.send(JSON.stringify({ type: 'ping' }));
      }
    }, heartbeatInterval);
  }, [heartbeatInterval, clearTimeouts]);

  const connect = useCallback(() => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      setConnectionStatus('Connecting');
      
      // For development, we'll simulate WebSocket behavior
      // In production, this would be: new WebSocket(url)
      const mockSocket = {
        readyState: WebSocket.OPEN,
        send: (data: string) => {
          console.log('WebSocket send:', data);
        },
        close: () => {
          console.log('WebSocket closed');
        },
        addEventListener: (event: string, handler: Function) => {
          console.log(`WebSocket event listener added: ${event}`);
        },
        removeEventListener: (event: string, handler: Function) => {
          console.log(`WebSocket event listener removed: ${event}`);
        }
      } as unknown as WebSocket;

      socketRef.current = mockSocket;
      setSocket(mockSocket);
      setConnectionStatus('Open');
      setReconnectAttempt(0);
      
      if (onConnect) {
        onConnect();
      }
      
      startHeartbeat();
      
      // Simulate receiving messages in development
      if (process.env.NODE_ENV === 'development') {
        // Simulate periodic bid updates
        const interval = setInterval(() => {
          if (socketRef.current) {
            const mockBidMessage: BidMessage = {
              type: 'bid',
              productId: Math.floor(Math.random() * 30 + 1).toString(),
              data: {
                id: `bid_${Date.now()}`,
                bidder: `User***${Math.floor(Math.random() * 999 + 100)}`,
                bidderId: `user_${Math.floor(Math.random() * 1000 + 1)}`,
                amount: Math.floor(Math.random() * 5000) + 2000,
                time: new Date().toISOString()
              }
            };
            setLastMessage(mockBidMessage);
          }
        }, 10000); // Every 10 seconds
        
        return () => clearInterval(interval);
      }

    } catch (error) {
      console.error('WebSocket connection error:', error);
      setConnectionStatus('Closed');
      scheduleReconnect();
      
      if (onError) {
        onError(error as Event);
      }
    }
  }, [url, onConnect, onError, startHeartbeat]);

  const scheduleReconnect = useCallback(() => {
    if (reconnectAttempt < maxReconnectAttempts) {
      setConnectionStatus('Reconnecting');
      reconnectTimeoutRef.current = setTimeout(() => {
        setReconnectAttempt(prev => prev + 1);
        connect();
      }, reconnectInterval);
    } else {
      setConnectionStatus('Closed');
      console.error('Max reconnection attempts reached');
    }
  }, [reconnectAttempt, maxReconnectAttempts, reconnectInterval, connect]);

  const disconnect = useCallback(() => {
    clearTimeouts();
    
    if (socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
    }
    
    setSocket(null);
    setConnectionStatus('Closed');
    setReconnectAttempt(0);
    
    if (onDisconnect) {
      onDisconnect();
    }
  }, [clearTimeouts, onDisconnect]);

  const sendMessage = useCallback((message: any) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      const messageString = typeof message === 'string' ? message : JSON.stringify(message);
      socketRef.current.send(messageString);
      return true;
    } else {
      console.warn('WebSocket is not connected. Message not sent:', message);
      return false;
    }
  }, []);

  const sendBid = useCallback((productId: string, amount: number, userId: string) => {
    const bidMessage = {
      type: 'place_bid',
      productId,
      data: {
        amount,
        userId,
        timestamp: new Date().toISOString()
      }
    };
    return sendMessage(bidMessage);
  }, [sendMessage]);

  const joinAuction = useCallback((productId: string, userId?: string) => {
    const joinMessage = {
      type: 'join_auction',
      productId,
      userId
    };
    return sendMessage(joinMessage);
  }, [sendMessage]);

  const leaveAuction = useCallback((productId: string, userId?: string) => {
    const leaveMessage = {
      type: 'leave_auction',
      productId,
      userId
    };
    return sendMessage(leaveMessage);
  }, [sendMessage]);

  // Auto-connect on mount
  useEffect(() => {
    connect();
    
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimeouts();
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [clearTimeouts]);

  return {
    socket,
    lastMessage,
    connectionStatus,
    reconnectAttempt,
    isConnected: connectionStatus === 'Open',
    isConnecting: connectionStatus === 'Connecting' || connectionStatus === 'Reconnecting',
    sendMessage,
    sendBid,
    joinAuction,
    leaveAuction,
    connect,
    disconnect,
    clearLastMessage: () => setLastMessage(null)
  };
}