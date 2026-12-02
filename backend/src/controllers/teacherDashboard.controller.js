const {
  getTeacherStats
} = require(
  "../services/teacherDashboard.service"
);

const getStats = async (
  req,
  res
) => {

  console.log(
    "USER =>",
    req.user
  );

  try {

    const teacherId =
      req.user.id;

    const stats =
      await getTeacherStats(
        teacherId
      );

    console.log(
      "STATS =>",
      stats
    );

    res.json(stats);

  } catch (error) {

    console.log(
      "ERROR =>",
      error
    );

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  getStats
};
