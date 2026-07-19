import { prisma } from '../../lib/prisma';

const getAllUsersFromDB = async () => {
  const users = await prisma.user.findMany({
    omit: {
      password: true,
    },

    include: {
      profile: true,
    },
  });

  return users;
};

const updateUserStatusInDB = async (id: string, status: any) => {
  const user = await prisma.user.update({
    where: {
      id,
    },

    data: {
      status,
    },

    omit: {
      password: true,
    },
  });

  return user;
};

const getAllPropertiesFromDB = async () => {
  const properties = await prisma.property.findMany({
    include: {
      landlord: {
        include: {
          profile: true,
        },
      },

      category: true,
    },
  });

  return properties;
};

const deletePropertyFromDB = async (id: string) => {
  const property = await prisma.property.delete({
    where: {
      id,
    },
  });

  return property;
};

const getAllRentalRequestsFromDB = async () => {
  const requests = await prisma.rentalRequest.findMany({
    include: {
      tenant: {
        include: {
          profile: true,
        },
      },

      property: {
        include: {
          landlord: {
            include: {
              profile: true,
            },
          },
        },
      },
    },
  });

  return requests;
};

const getDashboardFromDB = async () => {
  const totalUsers = await prisma.user.count();

  const totalLandlords = await prisma.user.count({
    where: {
      role: 'LANDLORD',
    },
  });

  const totalTenants = await prisma.user.count({
    where: {
      role: 'TENANT',
    },
  });

  const totalProperties = await prisma.property.count();

  const totalRentalRequests = await prisma.rentalRequest.count();

  const pendingRequests = await prisma.rentalRequest.count({
    where: {
      status: 'PENDING',
    },
  });

  return {
    totalUsers,
    totalLandlords,
    totalTenants,
    totalProperties,
    totalRentalRequests,
    pendingRequests,
  };
};

export const adminService = {
  getAllUsersFromDB,
  updateUserStatusInDB,
  getAllPropertiesFromDB,
  deletePropertyFromDB,
  getAllRentalRequestsFromDB,
  getDashboardFromDB,
};
