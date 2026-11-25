const db = require("../config/db");

const getResultByAttemptId = (attemptId) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        a.id,
        a.score,
        e.total_score,
        e.title
      FROM attempts a
      JOIN evaluations e
        ON a.evaluation_id = e.id
      WHERE a.id = ?
      `,
      [attemptId],
      (err, results) => {
        if (err) return reject(err);

        if (results.length === 0) {
          return resolve(null);
        }

        resolve(results[0]);
      }
    );
  });
};

module.exports = {
  getResultByAttemptId,
};