const db = require("../config/db");

// GET ALL
const getAllAttempts = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        a.*,
        u.first_name,
        u.last_name,
        e.title AS evaluation
      FROM attempts a
      JOIN users u
        ON a.student_id = u.id
      JOIN evaluations e
        ON a.evaluation_id = e.id
      ORDER BY a.id DESC
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};
const hasAttempt =
(studentId, evaluationId) => {

  return new Promise(
    (resolve, reject) => {

      db.query(
        `
        SELECT *
        FROM attempts
        WHERE student_id = ?
        AND evaluation_id = ?
        AND submitted_at IS NOT NULL
        `,
        [
          studentId,
          evaluationId
        ],
        (err, results) => {

          if (err)
            return reject(err);

          resolve(
            results.length > 0
          );

        }
      );

    }
  );

};
const getStudentAttempts =
(studentId) => {

  return new Promise(
    (resolve, reject) => {

      db.query(
        `
        SELECT *
        FROM attempts
        WHERE student_id = ?
        AND submitted_at IS NOT NULL
        `,
        [studentId],
        (err, results) => {

          if (err)
            return reject(err);

          resolve(results);

        }
      );

    }
  );

};
// CREATE
const createAttempt = (student_id, evaluation_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      INSERT INTO attempts
      (student_id, evaluation_id)
      VALUES (?,?)
      `,
      [student_id, evaluation_id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// SUBMIT EXAM
const submitAttempt = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      UPDATE attempts
      SET submitted_at = NOW()
      WHERE id = ?
      `,
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// DELETE
const deleteAttempt = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      DELETE FROM attempts
      WHERE id = ?
      `,
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

const calculateAttemptScore = (attemptId) => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT
        a.id AS answer_id,
        a.selected_answer,
        q.points,
        o.option_text,
        o.is_correct
      FROM answers a
      JOIN questions q
        ON a.question_id = q.id
      JOIN options o
        ON o.question_id = q.id
      WHERE a.attempt_id = ?
        AND o.is_correct = 1
    `;

    db.query(query, [attemptId], (err, rows) => {
      if (err) return reject(err);

      let totalScore = 0;

      rows.forEach((row) => {
        const isCorrect =
          row.selected_answer === row.option_text;

        const score = isCorrect
          ? Number(row.points)
          : 0;

        totalScore += score;

        db.query(
          "UPDATE answers SET score=? WHERE id=?",
          [score, row.answer_id]
        );
      });

      db.query(
        `
        UPDATE attempts
        SET
        score = ?,
        submitted_at = NOW()
        WHERE id = ?
        `,
        [totalScore, attemptId],
        (err2) => {
          if (err2) return reject(err2);

          resolve(totalScore);
        }
      );
    });
  });
};

module.exports = {
  getAllAttempts,
  createAttempt,
  submitAttempt,
  deleteAttempt,
  calculateAttemptScore,
  hasAttempt,
  getStudentAttempts
  
};