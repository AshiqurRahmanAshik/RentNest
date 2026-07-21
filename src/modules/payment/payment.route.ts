import express from 'express';
import { paymentController } from './payment.controller';

const router = express.Router();

router.post('/create', paymentController.createPayment);

router.post('/confirm', paymentController.confirmPayment);

router.get('/', paymentController.getPayments);

router.get('/:id', paymentController.getPaymentById);

export const paymentRoutes = router;
