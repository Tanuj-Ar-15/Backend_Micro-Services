import { Request } from 'express';
import mongoose, { mongo } from 'mongoose';
import { AuthenticatedRequest } from './auth.types';

// Request interfaces
export interface CreateTokenRequest extends AuthenticatedRequest {
    body: {
        ChainId: number
        address: string
        symbol: string
        decimals: number
        token: string
        expires: Date
        type: string
    },
}

export interface TokenResponse {
  message: string;
  token?: any;
}
