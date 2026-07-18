import { NextFunction, Request, Response } from 'express';
import { userService } from './user.service';
import httpStatus from 'http-status';
import { catchAsync } from '../../utlis/catchAsync';
import { sendResponse } from '../../utlis/sendResponse';

const registerUser = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const payload = req.body;
  const user = await userService.registerUserIntoDB(payload);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: 'User registered successfully',
    data: { user },
  });
});

const loginUser = async (req: Request, res: Response) => {};

export const userController = {
  registerUser,
  loginUser,
};
