const {
  getResultByAttemptId,
} = require("../services/results.service");

const getResult = async (req, res) => {
  try {
    const { id } = req.params;

    const result =
      await getResultByAttemptId(id);

    if (!result) {
      return res.status(404).json({
        message: "Result not found",
      });
    }

    const percentage =
      (result.score / result.total_score) * 100;

    res.json({
      evaluation: result.title,
      score: result.score,
      total_score: result.total_score,
      percentage:
        Number(percentage.toFixed(2)),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getResult,
};