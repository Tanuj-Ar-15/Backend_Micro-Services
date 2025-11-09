import { Request } from 'express';

export interface IUserUpdate {
    email?: string;
    name?: string;
    age?: number;
}

export interface IGetProfile extends Request {
    user?: {
        id: string;
    };
}