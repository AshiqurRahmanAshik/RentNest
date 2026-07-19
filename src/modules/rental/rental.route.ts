import { Router } from 'express';

import { rentalController } from './rental.controller';
import { auth } from '../../middlewares/auth';
import { UserRole } from '../../../generated/prisma/enums';

const router = Router();

router.post('/', auth(UserRole.TENANT), rentalController.createRentalRequest);

router.get('/', auth(UserRole.TENANT), rentalController.getMyRentalRequests);

router.get('/:id', auth(UserRole.TENANT), rentalController.getSingleRentalRequest);

export const rentalRoute = router;
