import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../utils/catchAsync';
import { tokenService } from '../services';

import { TokenResponse, CreateTokenRequest } from '../types/token.type';




const createToken = catchAsync(async (req: CreateTokenRequest, res: Response<TokenResponse>) => {

    const userId = req.user._id;
    const token = await tokenService.createToken(userId, req.body);
    res.status(httpStatus.CREATED).send({
        message: 'Token created successfully',
        token,
    });
});


export {
    createToken
};
