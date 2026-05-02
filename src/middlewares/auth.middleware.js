const { verifyToken } = require('../utils/jwt');

//now here when the request coming to us we will pass it here to the middleware first before
//passing it into the controller to check if the user is authorized or no 
//here in this middleware we need to know if the user is logged in or no thats it only 
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = verifyToken(token);

    //now inside that the request now will have the payload of the user which is the id,email,its role
    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;