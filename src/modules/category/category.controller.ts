import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';

import { catchAsync } from '../../utlis/catchAsync';
import { sendResponse } from '../../utlis/sendResponse';
import { categoryService } from './category.service';

const createCategory = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const payload = req.body;
  const category = await categoryService.createCategoryIntoDB(payload);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: 'Category created successfully',
    data: {
      category,
    },
  });
});

const getAllCategories = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const categories = await categoryService.getAllCategoriesFromDB();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Categories fetched successfully',
    data: {
      categories,
    },
  });
});

const getSingleCategory = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const category = await categoryService.getSingleCategoryFromDB(req.params.id as string);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Category fetched successfully',
    data: {
      category,
    },
  });
});

const updateCategory = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const category = await categoryService.updateCategoryInDB(req.params.id as string, req.body);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Category updated successfully',
    data: {
      category,
    },
  });
});

const deleteCategory = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  await categoryService.deleteCategoryFromDB(req.params.id as string);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: 'Category deleted successfully',
    data: null,
  });
});

export const categoryController = {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
};
