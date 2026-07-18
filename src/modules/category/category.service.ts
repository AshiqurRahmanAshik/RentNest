import { prisma } from '../../lib/prisma';
import { CreateCategoryPayload } from './category.interface';

const createCategoryIntoDB = async (payload: CreateCategoryPayload) => {
  const category = await prisma.category.create({
    data: payload,
  });

  return category;
};

const getAllCategoriesFromDB = async () => {
  const categories = await prisma.category.findMany({
    include: {
      properties: true,
    },
  });

  return categories;
};

const getSingleCategoryFromDB = async (id: string) => {
  const category = await prisma.category.findUniqueOrThrow({
    where: {
      id,
    },

    include: {
      properties: true,
    },
  });

  return category;
};

const updateCategoryInDB = async (id: string, payload: CreateCategoryPayload) => {
  const updatedCategory = await prisma.category.update({
    where: {
      id,
    },

    data: payload,
  });

  return updatedCategory;
};

const deleteCategoryFromDB = async (id: string) => {
  const deletedCategory = await prisma.category.delete({
    where: {
      id,
    },
  });

  return deletedCategory;
};

export const categoryService = {
  createCategoryIntoDB,
  getAllCategoriesFromDB,
  getSingleCategoryFromDB,
  updateCategoryInDB,
  deleteCategoryFromDB,
};
