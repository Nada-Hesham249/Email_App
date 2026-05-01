const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

//now rather than writing the previous 2 lines in each file we neeed to use prisma on it 
//we can just call this file in one line and using this prisma we export it easily
module.exports = prisma;