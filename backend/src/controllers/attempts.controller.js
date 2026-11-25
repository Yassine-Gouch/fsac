const {
  getAllAttempts,
  createAttempt,
  submitAttempt,
  deleteAttempt,
  calculateAttemptScore,
} = require("../services/attempts.service");

const getAttempts = async (req, res) => {
  try {
    const attempts = await getAllAttempts();

    res.json(attempts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addAttempt = async (req, res) => {
  try {
    const { student_id, evaluation_id } = req.body;

    await createAttempt(
      student_id,
      evaluation_id
    );

    res.status(201).json({
      message: "Attempt created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const submitAttemptById = async (req, res) => {
  try {
    const { id } = req.params;

    const score =
      await calculateAttemptScore(id);

    res.json({
      message: "Exam submitted successfully",
      score,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteAttemptById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteAttempt(id);

    res.json({
      message: "Attempt deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAttempts,
  addAttempt,
  submitAttemptById,
  deleteAttemptById,
};