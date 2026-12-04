const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");

const {
  getAttempts,
  addAttempt,
  submitAttemptById,
  deleteAttemptById,
  getMyAttempts
} = require("../controllers/attempts.controller");
router.get(
  '/my',
  verifyToken,
  getMyAttempts
);
router.get("/", verifyToken, getAttempts);

router.post("/", verifyToken, addAttempt);

router.put("/:id/submit", verifyToken, submitAttemptById);

router.delete("/:id", verifyToken, deleteAttemptById);

module.exports = router;