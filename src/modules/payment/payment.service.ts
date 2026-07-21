import { RequestStatus, PaymentStatus } from '../../../generated/prisma/enums';
import { prisma } from '../../lib/prisma';
import { IPaymentCreate } from './payment.interface';

const createPaymentIntoDB = async (payload: IPaymentCreate) => {
  const { rentalRequestId } = payload;

  // 1. Check rental request exists
  const rentalRequest = await prisma.rentalRequest.findUnique({
    where: {
      id: rentalRequestId,
    },
    include: {
      property: true,
    },
  });

  if (!rentalRequest) {
    throw new Error('Rental request not found');
  }

  // 2. Check rental request status
  if (rentalRequest.status !== RequestStatus.APPROVED) {
    throw new Error('Payment can only be created for approved rental');
  }

  // 3. Check duplicate payment
  const existingPayment = await prisma.payment.findUnique({
    where: {
      rentalRequestId,
    },
  });

  if (existingPayment) {
    throw new Error('Payment already exists for this rental');
  }

  // 4. Create payment
  const payment = await prisma.payment.create({
    data: {
      rentalRequestId,
      amount: rentalRequest.property.rentAmount,
      status: PaymentStatus.PROCESSING,
    },
  });

  return payment;
};

export const paymentService = {
  createPaymentIntoDB,
};
