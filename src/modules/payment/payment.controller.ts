import { Request, Response } from 'express';
import { catchAsync } from '../../utlis/catchAsync';
import { paymentService } from './payment.service';
import { sendResponse } from '../../utlis/sendResponse';

const createPayment = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await paymentService.createPaymentIntoDB(payload);

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: 'Payment created successfully',
    data: result,
  });
});

const confirmPayment = catchAsync(async (req: Request, res: Response) => {});

const getPayments = catchAsync(async (req: Request, res: Response) => {});

const getPaymentById = catchAsync(async (req: Request, res: Response) => {});

export const paymentController = {
  createPayment,
  confirmPayment,
  getPayments,
  getPaymentById,
};
