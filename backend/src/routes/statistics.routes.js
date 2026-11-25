const express = require("express");
const router = express.Router();

const verifyToken =
  require("../middlewares/auth.middleware");

const {
  getStatistics,
} = require("../controllers/statistics.controller");

router.get(
  "/:id",
  verifyToken,
  getStatistics
);

module.exports = router;