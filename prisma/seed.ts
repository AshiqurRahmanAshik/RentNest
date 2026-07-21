import bcrypt from 'bcryptjs';
import { prisma } from '../src/lib/prisma';
import { UserRole } from '../generated/prisma/enums';
import config from '../src/config';

const createAdmin = async () => {
  const hashedPassword = await bcrypt.hash(config.admin_password, Number(config.bcrypt_salt_round));

  const admin = await prisma.user.create({
    data: {
      email: config.admin_email,
      password: hashedPassword,
      role: UserRole.ADMIN,

      profile: {
        create: {
          name: config.admin_name,
          phone: config.admin_phone,
          address: config.admin_address,
        },
      },
    },
  });

  console.log(admin);
};

createAdmin();
