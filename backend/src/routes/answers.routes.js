const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");

const {
  getAnswers,
  addAnswer,
  updateAnswerById,
  deleteAnswerById,
} = require("../controllers/answers.controller");

router.get("/", verifyToken, getAnswers);

router.post("/", verifyToken, addAnswer);

router.put("/:id", verifyToken, updateAnswerById);

router.delete("/:id", verifyToken, deleteAnswerById);

module.exports = router;