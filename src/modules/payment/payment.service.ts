import { RequestStatus, PaymentStatus } from '../../../generated/prisma/enums';
import config from '../../config';
import { prisma } from '../../lib/prisma';
import { initiatePayment } from '../../utlis/payment.utils';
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
      tenant: {
        include: {
          profile: true,
        },
      },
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

  const paymentData = {
    total_amount: Number(rentalRequest.property.rentAmount),
    currency: 'BDT',

    tran_id: payment.id,

    success_url: `${config.app_url}/api/payments/confirm`,

    fail_url: `${config.app_url}/api/payments/confirm`,

    cancel_url: `${config.app_url}/api/payments/confirm`,

    product_name: rentalRequest.property.title,

    product_category: 'Rental',

    product_profile: 'general',

    cus_name: rentalRequest.tenant.profile?.name ?? 'Tenant',
    cus_email: rentalRequest.tenant.email,
    cus_phone: rentalRequest.tenant.profile?.phone ?? '0170000000',
  };
  const sslResponse = await initiatePayment(paymentData);

  return { payment, sslResponse };
};

export const paymentService = {
  createPaymentIntoDB,
};
