const express =
require("express");

const router =
express.Router();

const verifyToken =
require("../middlewares/auth.middleware");

const {
  getDashboardStats,
  getStudentStats
} = require(
  "../controllers/dashboard.controller"
);

router.get(
  "/stats",
  verifyToken,
  getDashboardStats
);

router.get(
  "/student",
  verifyToken,
  getStudentStats
);

module.exports = router;