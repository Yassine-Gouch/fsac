const {
  assignEvaluationToFiliere,
  getEvaluationFilieres,
  deleteEvaluationFiliere,
} = require("../services/evaluationFilieres.service");

const createAssignment = async (req, res) => {
  try {
    const { evaluation_id, filiere_id } = req.body;

    await assignEvaluationToFiliere(
      evaluation_id,
      filiere_id
    );

    res.status(201).json({
      message: "Evaluation assigned successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAssignments = async (req, res) => {
  try {
    const data = await getEvaluationFilieres();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteEvaluationFiliere(id);

    res.json({
      message: "Assignment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createAssignment,
  getAssignments,
  deleteAssignment,
};