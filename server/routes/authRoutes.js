const express = require("express");

const router = express.Router();

const {
  loginAdmin,
  getAdminProfile
} = require("../controllers/authController");

const protectAdmin = require("../middleware/authMiddleware");

// Public Login Route
router.post("/login", loginAdmin);

// Protected Profile Route
router.get("/profile", protectAdmin, getAdminProfile);

module.exports = router;