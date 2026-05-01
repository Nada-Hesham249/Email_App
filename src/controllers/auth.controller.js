const prisma = require('../prisma/client');
const { comparePassword } = require('../utils/hash');
const { generateToken } = require('../utils/jwt');



//now here we donot need to validate it here too cause it is not a party we already make it in the middleare
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user);

    return res.json({
      message: "Login successful",
      token
    });

  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { login };