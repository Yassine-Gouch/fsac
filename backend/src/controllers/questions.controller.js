const {
  getAllQuestions,
  getQuestionsByEvaluation,
  createQuestion,
  updateQuestion,
  deleteQuestion
}
 = require("../services/questions.service");

const getQuestions = async (req, res) => {
  try {
    const questions = await getAllQuestions();
    res.json(questions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addQuestion = async (req, res) => {
  try {
    await createQuestion(req.body);

    res.status(201).json({
      message: "Question created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateQuestionById = async (req, res) => {
  try {
    const { id } = req.params;

    await updateQuestion(id, req.body);

    res.json({
      message: "Question updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteQuestionById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteQuestion(id);

    res.json({
      message: "Question deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getQuestionsForEvaluation =
async (req, res) => {

  try {

    const questions =
      await getQuestionsByEvaluation(
        req.params.id
      );

    res.json(questions);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
module.exports = {
  getQuestions,
  getQuestionsForEvaluation,
  addQuestion,
  updateQuestionById,
  deleteQuestionById
};