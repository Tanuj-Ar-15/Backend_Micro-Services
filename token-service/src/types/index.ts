import { Request } from 'express';
import { JwtPayload } from 'jsonwebtoken';

export interface AuthenticatedRequest extends Request {
  user?: any;
}

export interface TokenPayload extends JwtPayload {
  sub: string;
  type: string;
}

export interface UserRole {
  [key: string]: string[];
}

export interface DatabaseConfig {
  username: string;
  password: string;
  database: string;
  host: string;
  port: number;
  dialect: 'postgres';
  logging: boolean | ((sql: string) => void);
}

export interface Config {
  env: string;
  port: number;
  postgres: DatabaseConfig;
  jwt: {
    secret: string;
    accessExpirationMinutes: number;
    refreshExpirationDays: number;
    resetPasswordExpirationMinutes: number;
    verifyEmailExpirationMinutes: number;
  };
  email: {
    smtp: {
      host: string;
      port: number;
      auth: {
        user: string;
        pass: string;
      };
    };
    from: string;
  };
}

export interface ApiErrorType extends Error {
  statusCode: number;
  isOperational: boolean;
}

export interface PaginateOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
}

export interface PaginateResult<T> {
  results: T[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}