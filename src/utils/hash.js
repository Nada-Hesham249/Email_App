//first thing we need to import the bcrypt package that will help us in hash the password
const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);//the salt size is 10
};

//here to ensure if the password is correct or no we make the matching and comparing policy
const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

module.exports = {
  hashPassword,
  comparePassword
};