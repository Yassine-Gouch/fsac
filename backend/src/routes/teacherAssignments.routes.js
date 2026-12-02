const express = require("express");

const router = express.Router();

const verifyToken =
require("../middlewares/auth.middleware");

const {
  addAssignment,
  getAllAssignments,
  removeAssignment,
  getMyModules
} = require(
  "../controllers/teacherAssignments.controller"
);

router.get(
  "/my-modules",
  verifyToken,
  getMyModules
);

router.get(
  "/",
  verifyToken,
  getAllAssignments
);

router.post(
  "/",
  verifyToken,
  addAssignment
);

router.delete(
  "/:id",
  verifyToken,
  removeAssignment
);

module.exports = router;