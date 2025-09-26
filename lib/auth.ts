import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';
import { v4 as uuidv4 } from 'uuid';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export interface User {
  id: string;
  email: string;
  name?: string | null;
  username?: string | null;
  phone?: string | null;
  profileImage?: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
}

export interface AuthResult {
  user: User;
  token: string;
}

export const auth = {
  // Hash password
  hashPassword: async (password: string): Promise<string> => {
    return bcrypt.hash(password, 12);
  },

  // Verify password
  verifyPassword: async (password: string, hashedPassword: string): Promise<boolean> => {
    return bcrypt.compare(password, hashedPassword);
  },

  // Generate JWT token
  generateToken: (userId: string): string => {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
  },

  // Verify JWT token
  verifyToken: (token: string): { userId: string } | null => {
    try {
      return jwt.verify(token, JWT_SECRET) as { userId: string };
    } catch {
      return null;
    }
  },

  // Generate OTP
  generateOTP: (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  },

  // Client-side auth functions
  login: async (credentials: { email: string; password: string }): Promise<AuthResult | null> => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.token) {
          auth.setToken(data.token);
        }
        return data;
      }
      return null;
    } catch {
      return null;
    }
  },
  
  logout: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/auth/login';
    }
  },
  
  getToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  },
  
  setToken: (token: string): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  },
  
  isAuthenticated: (): boolean => {
    const token = auth.getToken();
    if (!token) return false;
    
    // For simulation, check if token exists and starts with 'mock_token_'
    if (token.startsWith('mock_token_')) {
      return true;
    }
    
    const decoded = auth.verifyToken(token);
    return decoded !== null;
  },
  
  getUser: async (): Promise<User | null> => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user_data');
      if (userData) {
        const user = JSON.parse(userData);
        // For mock user, return directly
        if (user.id === 'mock_user_123') {
          return user;
        }
        return user;
      }
    }
    
    const token = auth.getToken();
    if (!token) return null;
    
    // If it's a mock token, return null (user data should be in localStorage)
    if (token.startsWith('mock_token_')) {
      return null;
    }
    
    try {
      const response = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (response.ok) {
        const user = await response.json();
        if (typeof window !== 'undefined') {
          localStorage.setItem('user_data', JSON.stringify(user));
        }
        return user;
      }
    } catch {}
    
    return null;
  },

  // Server-side helper to get user from request
  getUserFromRequest: async (request: Request): Promise<User | null> => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) return null;
    
    const token = authHeader.substring(7);
    const decoded = auth.verifyToken(token);
    
    if (!decoded) return null;
    
    try {
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          email: true,
          name: true,
          username: true,
          phone: true,
          profileImage: true,
          emailVerified: true,
          phoneVerified: true,
        },
      });
      
      return user;
    } catch {
      return null;
    }
  },
};