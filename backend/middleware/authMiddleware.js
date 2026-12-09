
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const User = require("../models/user");
const Organization = require("../models/Organization");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Please login to access this feature."
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing."
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.id || !mongoose.isValidObjectId(decoded.id)) {
      return res.status(401).json({
        success: false,
        message: "Invalid login token. Please login again."
      });
    }

    // Fetch latest user information from MongoDB
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User account not found. Please login again."
      });
    }

    // Check organization access if user belongs to an organization
    if (user.organizationId) {
      const organization = await Organization.findById(
        user.organizationId
      );

      if (!organization) {
        return res.status(403).json({
          success: false,
          message: "Organization account not found."
        });
      }

      // Verify organization email
      if (!organization.emailVerified) {
        return res.status(403).json({
          success: false,
          message: "Please verify your organization email."
        });
      }

      // Check admin approval
      if (organization.approvalStatus !== "Approved") {
        return res.status(403).json({
          success: false,
          message: `Your organization is ${organization.approvalStatus.toLowerCase()}. Admin approval is required.`
        });
      }
    }

    // Store authenticated user information
    req.user = {
      id: user._id.toString(),
      role: user.role,
      organizationId: user.organizationId
        ? user.organizationId.toString()
        : null,
      organizationRole: user.organizationRole
    };

    return next();

  } catch (error) {
    // Invalid or expired JWT
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired login session. Please login again."
      });
    }

    console.error("Authentication error:", error);

    return res.status(500).json({
      success: false,
      message: "Authentication failed due to a server error."
    });
  }
};

module.exports = authMiddleware;
