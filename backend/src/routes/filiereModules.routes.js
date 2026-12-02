const express = require("express");

const router = express.Router();

const verifyToken =
require("../middlewares/auth.middleware");

const {
  createAssignment,
  getAssignments,
  deleteAssignment,
  getModulesForFiliere
} = require(
  "../controllers/filiereModules.controller"
);

router.get(
  "/",
  verifyToken,
  getAssignments
);

router.get(
  "/filiere/:id",
  verifyToken,
  getModulesForFiliere
);

router.post(
  "/",
  verifyToken,
  createAssignment
);

router.delete(
  "/:id",
  verifyToken,
  deleteAssignment
);

module.exports = router;