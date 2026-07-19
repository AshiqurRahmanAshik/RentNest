import { Router } from 'express';
import { adminController } from './admin.controller';
import { auth } from '../../middlewares/auth';
import { UserRole } from '../../../generated/prisma/enums';

const router = Router();

// Users Management
router.get('/users', auth(UserRole.ADMIN), adminController.getAllUsers);

router.patch('/users/:id/status', auth(UserRole.ADMIN), adminController.updateUserStatus);

// Property Management
router.get('/properties', auth(UserRole.ADMIN), adminController.getAllProperties);

router.delete('/properties/:id', auth(UserRole.ADMIN), adminController.deleteProperty);

// Rental Management
router.get('/rentals', auth(UserRole.ADMIN), adminController.getAllRentalRequests);

// Dashboard
router.get('/dashboard', auth(UserRole.ADMIN), adminController.getDashboard);

export const adminRoute = router;
