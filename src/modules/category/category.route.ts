import { Router } from 'express';
import { categoryController } from './category.controller';
import { UserRole } from '../../../generated/prisma/enums';
import { auth } from '../../middlewares/auth';

const router = Router();

router.post('/', auth(UserRole.ADMIN), categoryController.createCategory);

router.get('/', categoryController.getAllCategories);

router.get('/:id', categoryController.getSingleCategory);

router.put('/:id', auth(UserRole.ADMIN), categoryController.updateCategory);

router.delete('/:id', auth(UserRole.ADMIN), categoryController.deleteCategory);

export const categoryRoute = router;
