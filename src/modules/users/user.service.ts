import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import config from '../../config';
import { RegisterUserPayload } from './user.interface';

const registerUserIntoDB = async (payload: RegisterUserPayload) => {
  const { name, email, password, phone, address, profileImage } = payload;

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

export const userService = { registerUserIntoDB };
