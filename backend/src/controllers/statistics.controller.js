const {
  getEvaluationStatistics,
} = require("../services/statistics.service");

const getStatistics = async (req, res) => {
  try {
    const { id } = req.params;

    const stats =
      await getEvaluationStatistics(id);

    const successRate =
      stats.total_attempts > 0
        ? (
            (stats.successful_attempts /
              stats.total_attempts) *
            100
          ).toFixed(2)
        : 0;

    res.json({
      average_score: Number(
        stats.average_score || 0
      ),
      max_score: Number(
        stats.max_score || 0
      ),
      min_score: Number(
        stats.min_score || 0
      ),
      total_attempts:
        stats.total_attempts,
      success_rate: Number(successRate),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getStatistics,
};