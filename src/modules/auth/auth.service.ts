import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import { IloginUser } from './auth.interface';
import { jwtUtils } from '../../utlis/jwt';
import { UserStatus } from './../../../generated/prisma/enums';
import config from '../../config';
import { SignOptions, JwtPayload } from 'jsonwebtoken';

const loginUser = async (payload: IloginUser) => {
  const { email, password } = payload;

  const user = await prisma.user.findUniqueOrThrow({
    where: {
      email,
    },
  });

  const isPasswordMatched = await bcrypt.compare(password, user.password);

  if (!isPasswordMatched) {
    throw new Error('Password Not Matched');
  }
  if (user.status === 'BLOCKED') {
    throw new Error('Your account has been blocked. Please contact support.');
  }
  const jwtPayload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwtUtils.createToken(jwtPayload, config.jwt_access_secret, config.jwt_access_expires_in as SignOptions);

  const refreshToken = jwtUtils.createToken(jwtPayload, config.jwt_refresh_secret, config.jwt_refresh_expires_in as SignOptions);

  return {
    accessToken,
    refreshToken,
  };
};

const refreshToken = async (refreshToken: string) => {
  const verifiedRefreshToken = jwtUtils.verifyToken(refreshToken, config.jwt_refresh_secret);

  if (!verifiedRefreshToken.success) {
    throw Error(verifiedRefreshToken.error);
  }
  const { id } = verifiedRefreshToken.data as JwtPayload;

  const user = await prisma.user.findFirstOrThrow({
    where: {
      id,
    },
  });
  if (user.status === 'BLOCKED') {
    throw new Error('User is Blocked');
  }

  const JwtPayload = {
    id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwtUtils.createToken(JwtPayload, config.jwt_access_secret, config.jwt_access_expires_in as SignOptions);

  return { accessToken };
};

export const authService = { loginUser, refreshToken };
