const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || "dev_secret";

const generateToken = (user) => {
    //the payload will be the id and the email of the user and the expire will be after 1 day
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role
    },
    SECRET,
    { expiresIn: "1d" }
  );
};

const verifyToken = (token) => {
  return jwt.verify(token, SECRET);
};

module.exports = {
  generateToken,
  verifyToken
};