const prisma = require("../config/DB");
const csv = require("csv-parser");
const { Readable } = require("stream");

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


/**
 * Import members from a CSV buffer using memory storage
 * @param {Buffer} fileBuffer - The uploaded file in memory
 * @param {String} committeeId - ID of the committee to link members to
 */
const importMembersFromCSV = async (fileBuffer, committeeId) => {
  // 1. Check if the committee exists before processing the file
  const committee = await prisma.committee.findUnique({ 
    where: { id: committeeId } 
  });
  
  if (!committee) {
    throw new Error("Committee not found");
  }

  const members = [];
  const errors = [];
  let rowNumber = 1;

  return new Promise((resolve, reject) => {
    // 2. Convert Buffer to a Readable Stream for row-by-row processing
    const stream = Readable.from([fileBuffer]);

    stream
      .pipe(csv())
      .on("data", (row) => {
        rowNumber++;
        
        // Support for both lowercase and capitalized headers
        const name = row.name || row.Name;
        const email = row.email || row.Email;
        const phone = row.phone || row.Phone;
        const status = row.status || row.Status;

        // Basic validation for required fields
        if (name && email) {
          members.push({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone?.trim() || null,
            status: status?.toUpperCase() || "ACTIVE",
            committeeId: committeeId
          });
        } else {
          errors.push({ row: rowNumber, error: "Missing required fields: name or email" });
        }
      })
      .on("end", async () => {
        try {
          // Handle empty files or files with no valid data
          if (members.length === 0) {
            return resolve({ 
              imported: 0, 
              skipped: 0, 
              message: "No valid member data found in the provided file",
              errors: errors.length > 0 ? errors : null 
            });
          }

          // 3. Batch insert using Prisma createMany for better performance
          const result = await prisma.member.createMany({
            data: members,
            skipDuplicates: true, // Prevents crashes on duplicate unique fields (like email)
          });

          resolve({
            imported: result.count,
            skipped: members.length - result.count,
            errors: errors.length > 0 ? errors : null
          });
        } catch (dbError) {
          // Catch database-related issues (e.g., connection lost)
          reject(new Error("Database operation failed: " + dbError.message));
        }
      })
      .on("error", (err) => {
        // Catch stream or CSV parsing errors
        reject(new Error("Error parsing CSV file: " + err.message));
      });
  });
};

module.exports = {
  createMember,
  getAllMembers,
  getMemberById,
  updateMember,
  deleteMember,
  importMembersFromCSV,
};
