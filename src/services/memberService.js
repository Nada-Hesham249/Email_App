const prisma = require("../config/DB");

// Create user
const createMember = async (data) => {
  return prisma.member.create({ data });
};

// Get all users
const getAllMembers = async ({ page = 1, limit = 10, committeeId }) => {
  const skip = (page - 1) * limit;

  const where = {};

  if (committeeId) {
    where.committeeId = committeeId;
  }

  const members = await prisma.member.findMany({
    where,
    skip,
    take: limit,
  });

  const total = await prisma.member.count({ where });

  return {
    data: members,
    pagination: {
      total,
      page,
      pages: Math.ceil(total / limit),
    },
  };
};

// Get user by id
const getMemberById = async (id) => {
  return prisma.member.findUnique({ where: { id } });
};

// Update user
const updateMember = async (id, data) => {
  return prisma.member.update({
    where: { id },
    data,
  });
};

// Delete user
const deleteMember = async (id) => {
  return prisma.member.delete({ where: { id } });
};

module.exports = {
  createMember,
  getAllMembers,
  getMemberById,
  updateMember,
  deleteMember,
};
