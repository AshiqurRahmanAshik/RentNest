import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';

import { catchAsync } from '../../utlis/catchAsync';
import { sendResponse } from '../../utlis/sendResponse';
import { adminService } from './admin.service';

const getAllUsers = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const users = await adminService.getAllUsersFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Users fetched successfully',
    data: {
      users,
    },
  });
});

const updateUserStatus = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const user = await adminService.updateUserStatusInDB(req.params.id as string, req.body.status);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'User status updated successfully',
    data: {
      user,
    },
  });
});

const getAllProperties = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const properties = await adminService.getAllPropertiesFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Properties fetched successfully',
    data: {
      properties,
    },
  });
});

const deleteProperty = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  await adminService.deletePropertyFromDB(req.params.id as string);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Property deleted successfully',
    data: null,
  });
});

const getAllRentalRequests = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const requests = await adminService.getAllRentalRequestsFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Rental requests fetched successfully',
    data: {
      requests,
    },
  });
});

const getDashboard = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const dashboard = await adminService.getDashboardFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Dashboard data fetched successfully',
    data: {
      dashboard,
    },
  });
});

export const adminController = {
  getAllUsers,
  updateUserStatus,
  getAllProperties,
  deleteProperty,
  getAllRentalRequests,
  getDashboard,
};
