const prisma = require("../config/DB");

// Create user
const createUser = async (data) => {
  return prisma.user.create({ data });
};

const getAllUsers = async ({ page = 1, limit = 10 } = {}) => {
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    prisma.user.findMany({ skip, take: limit }),
    prisma.user.count(),
  ]);

  return {
    data: users,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  };
};

// Get user by id
const getUserById = async (id) => {
  return prisma.user.findUnique({ where: { id } });
};

// Update user
const updateUser = async (id, data) => {
  return prisma.user.update({ where: { id }, data });
};

// Delete user
const deleteUser = async (id) => {
  return prisma.user.delete({ where: { id } });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
