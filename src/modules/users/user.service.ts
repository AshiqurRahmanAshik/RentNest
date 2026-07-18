import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import config from '../../config';
import { RegisterUserPayload } from './user.interface';

const registerUserIntoDB = async (payload: RegisterUserPayload) => {
  const { name, email, password, role, phone, address, profileImage } = payload;

  const isUserExist = await prisma.user.findUnique({
    where: { email },
  });

  if (isUserExist) {
    throw new Error('User already exists');
  }
  const hashedPassword = await bcrypt.hash(password, Number(config.bcrypt_salt_round));

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      role,

      profile: {
        create: {
          name,
          phone,
          address,
          profileImage,
        },
      },
    },

    omit: {
      password: true,
    },

    include: {
      profile: true,
    },
  });
  return user;
};

const getMyProfileFromDB = async (userId: string) => {
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    omit: {
      password: true,
    },
    include: {
      profile: true,
    },
  });

  return user;
};

const updateMyProfileInDB = async (userId: string, payload: any) => {
  const { name, email, phone, address, profileImage } = payload;

  const updatedUser = await prisma.user.update({
    where: { id: userId },

    data: {
      email,
      profile: {
        update: {
          name,
          phone,
          address,
          profileImage,
        },
      },
    },

    omit: {
      password: true,
    },

    include: {
      profile: true,
    },
  });

  return updatedUser;
};

export const userService = { registerUserIntoDB, getMyProfileFromDB, updateMyProfileInDB };
