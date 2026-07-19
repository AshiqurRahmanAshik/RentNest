import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';

import { catchAsync } from '../../utlis/catchAsync';
import { sendResponse } from '../../utlis/sendResponse';
import { rentalService } from './rental.service';

const createRentalRequest = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const tenantId = req.user?.id as string;

  const request = await rentalService.createRentalRequestIntoDB(tenantId, req.body);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: 'Rental request submitted successfully',
    data: {
      request,
    },
  });
});

const getMyRentalRequests = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const tenantId = req.user?.id as string;

  const requests = await rentalService.getMyRentalRequestsFromDB(tenantId);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Rental requests fetched successfully',
    data: {
      requests,
    },
  });
});

const getSingleRentalRequest = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const tenantId = req.user?.id as string;

  const request = await rentalService.getSingleRentalRequestFromDB(tenantId, req.params.id as string);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Rental request fetched successfully',
    data: {
      request,
    },
  });
});

export const rentalController = {
  createRentalRequest,
  getMyRentalRequests,
  getSingleRentalRequest,
};
