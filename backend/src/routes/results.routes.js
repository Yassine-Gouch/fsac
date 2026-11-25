const express = require("express");
const router = express.Router();

const verifyToken =
  require("../middlewares/auth.middleware");

const {
  getResult,
} = require("../controllers/results.controller");

router.get(
  "/:id",
  verifyToken,
  getResult
);

module.exports = router;