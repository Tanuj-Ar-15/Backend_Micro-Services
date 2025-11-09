import { Request } from 'express';

// Request interfaces
export interface RegisterRequest extends Request {
  body: {
    name: string;
    email: string;
    password: string;
  };
}

export interface LoginRequest extends Request {
  body: {
    email: string;
    password: string;
  };
}

export interface LogoutRequest extends Request {
  body: {
    refreshToken: string;
  };
}

export interface RefreshTokensRequest extends Request {
  body: {
    refreshToken: string;
  };
}

export interface ForgotPasswordRequest extends Request {
  body: {
    email: string;
  };
}

export interface ResetPasswordRequest extends Request {
  query: {
    token: string;
  };
  body: {
    password: string;
  };
}



// Response interfaces
export interface AuthResponse {
  message: string;
  user?: any;
  tokens?: any;
}

export interface MessageResponse {
  message: string;
}