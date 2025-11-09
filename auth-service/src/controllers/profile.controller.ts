import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../utils/catchAsync';
import { profileService } from '../services';

const getProfile = catchAsync(async (req: any, res: Response) => {
    const userId = req.user._id;
    const getProfile = await profileService.getProfile(userId);
    res.status(httpStatus.OK).send({
        message: 'Profile retrieved successfully',
        data: getProfile,
    });
});


const updateProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.params.userId;
    const updateProfile = await profileService.updateProfile(userId, req.body);
    res.status(httpStatus.OK).send({
        message: 'Profile updated successfully',
        data: updateProfile,
    });
});

const deleteProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.params.userId;
    await profileService.deleteProfile(userId);
    res.status(httpStatus.NO_CONTENT).send();
});


export {
    getProfile,
    updateProfile,
    deleteProfile,
}