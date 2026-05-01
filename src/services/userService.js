const prisma = require("../config/DB");

// Create user 
const createUser = async (data) => {
  return prisma.user.create({ data });
};

// Get all users
const getAllUsers = async () => {
  return prisma.user.findMany();
};

// Get user by id
const getUserById = async (id) => {
  return prisma.user.findUnique({ where: { id } });
};

// Update user
const updateUser = async (id, data) => {
  return prisma.user.update({
    where: { id },
    data,
  });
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