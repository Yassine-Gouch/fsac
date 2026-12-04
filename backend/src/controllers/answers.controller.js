const {
  getAllAnswers,
  createAnswer,
  updateAnswer,
  deleteAnswer,
} = require("../services/answers.service");

const getAnswers = async (req, res) => {
  try {
    const answers = await getAllAnswers();

    res.json(answers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addAnswer = async (req, res) => {

  try {

    console.log(
      'ANSWER BODY =>',
      req.body
    );

    await createAnswer(
      req.body
    );

    res.status(201).json({
      message:
      "Answer created successfully",
    });

  } catch (error) {

    console.log(
      'ANSWER ERROR =>',
      error
    );

    res.status(500).json({
      message:
      error.message,
    });

  }

};

const updateAnswerById = async (req, res) => {
  try {
    const { id } = req.params;

    await updateAnswer(id, req.body);

    res.json({
      message: "Answer updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteAnswerById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteAnswer(id);

    res.json({
      message: "Answer deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAnswers,
  addAnswer,
  updateAnswerById,
  deleteAnswerById,
};