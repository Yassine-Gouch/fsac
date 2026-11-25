const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");

const {
  createAssignment,
  getAssignments,
  deleteAssignment,
} = require("../controllers/evaluationFilieres.controller");

router.get("/", verifyToken, getAssignments);

router.post("/", verifyToken, createAssignment);

router.delete("/:id", verifyToken, deleteAssignment);

module.exports = router;