const db = require("../config/db");

const getEvaluationStatistics = (evaluationId) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        AVG(a.score) AS average_score,
        MAX(a.score) AS max_score,
        MIN(a.score) AS min_score,
        COUNT(a.id) AS total_attempts,
        SUM(
          CASE
            WHEN a.score >= (e.total_score / 2)
            THEN 1
            ELSE 0
          END
        ) AS successful_attempts
      FROM attempts a
      JOIN evaluations e
        ON a.evaluation_id = e.id
      WHERE a.evaluation_id = ?
      `,
      [evaluationId],
      (err, results) => {
        if (err) return reject(err);

        resolve(results[0]);
      }
    );
  });
};

module.exports = {
  getEvaluationStatistics,
};