const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userRole = req.user.role;

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        message: `Access denied. Your role "${userRole}" is not permitted to perform this action.`,
      });
    }

    next();
  };
};

module.exports = authorizeRoles;