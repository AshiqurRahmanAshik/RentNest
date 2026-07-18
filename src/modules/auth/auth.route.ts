import { Router } from 'express';
import { authController } from './auth.controller';

const router = Router();

router.post('/login', authController.loginUser);
router.get('/my-profile', authController.getMyProfile);

export const authRoute = router;
