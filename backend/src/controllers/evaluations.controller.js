const {
  getAllEvaluations,
  createEvaluation,
  updateEvaluation,
  deleteEvaluation,
  getStudentEvaluations,
} = require("../services/evaluations.service");

const getEvaluations = async (req, res) => {
  try {
    const evaluations = await getAllEvaluations();
    res.json(evaluations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addEvaluation = async (req, res) => {
  try {
    await createEvaluation(req.body);

    res.status(201).json({
      message: "Evaluation created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getMyEvaluations =
async (req,res) => {

  try {

    const evaluations =
      await getStudentEvaluations(
        req.user.id
      );

    res.json(
      evaluations
    );

  } catch(error) {

    res.status(500).json({
      message:error.message
    });

  }

};
const updateEvaluationById = async (req, res) => {
  try {
    const { id } = req.params;

    await updateEvaluation(id, req.body);

    res.json({
      message: "Evaluation updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteEvaluationById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteEvaluation(id);

    res.json({
      message: "Evaluation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getEvaluations,
  addEvaluation,
  updateEvaluationById,
  deleteEvaluationById,
  getMyEvaluations
};