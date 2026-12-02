const {
  getStats,
  getStudentDashboard
} = require(
  "../services/dashboard.service"
);

const getDashboardStats =
async (req, res) => {

  try {

    const stats =
      await getStats();

    res.json(stats);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getStudentStats =
async (req, res) => {

  try {

    const stats =
      await getStudentDashboard(
        req.user.id
      );

    res.json(stats);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  getDashboardStats,
  getStudentStats
};