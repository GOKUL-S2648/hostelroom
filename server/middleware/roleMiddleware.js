
const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Check authentication
      if (!req.user || !req.user.id || !req.user.role) {
        return res.status(401).json({
          success: false,
          message: "Authentication required"
        });
      }

      // Validate allowed roles configuration
      if (
        allowedRoles.length === 0 ||
        !allowedRoles.every(role =>
          ["ADMIN", "STUDENT"].includes(role)
        )
      ) {
        return res.status(500).json({
          success: false,
          message: "Invalid role configuration"
        });
      }

      // Check user permission
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "You do not have permission to access this resource"
        });
      }

      next();

    } catch (error) {
      console.error("Role authorization error:", error);

      return res.status(500).json({
        success: false,
        message: "Authorization failed"
      });
    }
  };
};

export default roleMiddleware;
