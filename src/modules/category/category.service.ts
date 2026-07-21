import { prisma } from '../../lib/prisma';
import { ICreateCategoryPayload } from './category.interface';

const createCategoryIntoDB = async (payload: ICreateCategoryPayload) => {
  const { name, description } = payload;

  const isCategoryExist = await prisma.category.findFirst({
    where: {
      name,
    },
  });

  if (isCategoryExist) {
    throw new Error('Category already exists');
  }

  const category = await prisma.category.create({
    data: { name, description },
    include: {
      properties: true,
    },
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

const updateCategoryInDB = async (id: string, payload: ICreateCategoryPayload) => {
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
