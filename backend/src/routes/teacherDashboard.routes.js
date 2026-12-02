const express = require("express");

const router = express.Router();

const verifyToken =
require("../middlewares/auth.middleware");

const {
  getStats
} = require(
  "../controllers/teacherDashboard.controller"
);

router.get(
  "/stats",
  verifyToken,
  getStats
);

module.exports = router;