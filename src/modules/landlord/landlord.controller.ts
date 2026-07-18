import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { catchAsync } from '../../utlis/catchAsync';
import { sendResponse } from '../../utlis/sendResponse';
import { landlordService } from './landlord.service';

const createProperty = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const landlordId = req.user?.id as string;
  const payload = req.body;
  const property = await landlordService.createPropertyIntoDB(landlordId, payload);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: 'Property created successfully',
    data: { property },
  });
});

const getMyProperties = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const landlordId = req.user?.id as string;
  const properties = await landlordService.getMyPropertiesFromDB(landlordId);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Properties fetched successfully',
    data: { properties },
  });
});

const getSingleProperty = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const landlordId = req.user?.id as string;
  const propertyId = req.params.id as string;
  const property = await landlordService.getSinglePropertyFromDB(landlordId, propertyId);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Property fetched successfully',
    data: { property },
  });
});

const updateProperty = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const landlordId = req.user?.id as string;
  const propertyId = req.params.id as string;
  const payload = req.body;
  const updatedProperty = await landlordService.updatePropertyInDB(landlordId, propertyId, payload);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Property updated successfully',
    data: { updatedProperty },
  });
});

const deleteProperty = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const landlordId = req.user?.id as string;
  const propertyId = req.params.id as string;
  await landlordService.deletePropertyFromDB(landlordId, propertyId);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Property deleted successfully',
    data: null,
  });
});

const getRentalRequests = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const landlordId = req.user?.id as string;
  const requests = await landlordService.getRentalRequestsFromDB(landlordId);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Rental requests fetched successfully',
    data: { requests },
  });
});

const updateRentalRequestStatus = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const landlordId = req.user?.id as string;
  const requestId = req.params.id as string;
  const payload = req.body;
  const request = await landlordService.updateRentalRequestStatusInDB(landlordId, requestId, payload);
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Rental request updated successfully',
    data: { request },
  });
});

export const landlordController = {
  createProperty,
  getMyProperties,
  getSingleProperty,
  updateProperty,
  deleteProperty,
  getRentalRequests,
  updateRentalRequestStatus,
};
