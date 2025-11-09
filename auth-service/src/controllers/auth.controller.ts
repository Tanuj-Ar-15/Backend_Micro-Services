import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../utils/catchAsync';
import { authService , userService , tokenService , emailService}  from '../services';


import {
  RegisterRequest,
  LoginRequest,
  LogoutRequest,
  RefreshTokensRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  AuthResponse,
  MessageResponse
} from '../types/auth.types';

const register = catchAsync(async (req: RegisterRequest, res: Response<AuthResponse>) => {
  const user = await userService.createUser(req.body);
  res.status(httpStatus.CREATED).send({
    message: 'Registration successful',
    user,
  });
});

const login = catchAsync(async (req: LoginRequest, res: Response<AuthResponse>) => {
  const { email, password } = req.body;
  const user = await authService.loginUserWithEmailAndPassword(email, password);
  const tokens = await tokenService.generateAuthTokens(user);
  res.status(httpStatus.OK).send({
    message: 'Login successful',
    user,
    tokens,
  });
});

const logout = catchAsync(async (req: LogoutRequest, res: Response<MessageResponse>) => {
  const { refreshToken } = req.body;
  await authService.logout(refreshToken);
  res.status(httpStatus.OK).send(
    { message: 'Logout successful' }
  );
});

const refreshTokens = catchAsync(async (req: RefreshTokensRequest, res: Response<AuthResponse>) => {
  const { refreshToken } = req.body;

  
  const tokens = await authService.refreshAuth(refreshToken);
  res.status(httpStatus.OK).send({
    message: 'Token refreshed successfully',
    ...tokens,
  });
});

const forgotPassword = catchAsync(async (req: ForgotPasswordRequest, res: Response<MessageResponse>) => {
  const resetPasswordToken = await tokenService.generateResetPasswordToken(req.body.email);
  await emailService.sendResetPasswordEmail(req.body.email, resetPasswordToken);
  console.log(resetPasswordToken);
  res.status(httpStatus.OK).send({
    message: 'Password reset email sent successfully',
  });
});

const resetPassword = catchAsync(async (req: any, res: Response<MessageResponse>) => {
  await authService.resetPassword(req.query.token, req.body.password);
  res.status(httpStatus.OK).send(
    { message: 'Password reset successful' }
  );
});

const changePassword = catchAsync(async (req: Request, res: Response) => {
  
  await authService.changePassword((req as any).user._id, req.body.oldPassword, req.body.newPassword);
  res.status(httpStatus.OK).send(
    { message: 'Password changed successfully' }
  );
});

const sendVerificationEmail = catchAsync(async (req: any, res: Response) => {
  await emailService.sendVerificationEmail(req.body.email , req.body.token);
  res.status(httpStatus.NO_CONTENT).send();
});

const verifyEmail = catchAsync(async (req: any, res: Response) => {
  await authService.verifyEmail(req.body);
  res.status(httpStatus.NO_CONTENT).send();
});

export {
  register,
  login,
  logout,
  refreshTokens,
  forgotPassword,
  resetPassword,
  changePassword,
  sendVerificationEmail,
  verifyEmail,
};