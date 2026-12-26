const express = require("express");
const router = express.Router();

const {
  trackVisit,
  getAnalytics
} = require("../controllers/analyticsController");

const protect = require("../middleware/authMiddleware");

router.post("/track", trackVisit);
router.get("/stats", protect, getAnalytics);

module.exports = router;