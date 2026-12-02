const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");

const {
  getQuestions,
  getQuestionsForEvaluation,
  addQuestion,
  updateQuestionById,
  deleteQuestionById
} = require("../controllers/questions.controller");
router.get(
  "/evaluation/:id",
  verifyToken,
  getQuestionsForEvaluation
);
router.get("/", verifyToken, getQuestions);

router.post("/", verifyToken, addQuestion);

router.put("/:id", verifyToken, updateQuestionById);

router.delete("/:id", verifyToken, deleteQuestionById);

module.exports = router;