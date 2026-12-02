const db = require("../config/db");

// GET ALL
const getAllQuestions = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        q.*,
        e.title AS evaluation_title
      FROM questions q
      JOIN evaluations e
      ON q.evaluation_id = e.id
      ORDER BY q.id DESC
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// CREATE
const createQuestion = (data) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      INSERT INTO questions
      (
        evaluation_id,
        question_text,
        question_type,
        points
      )
      VALUES (?,?,?,?)
      `,
      [
        data.evaluation_id,
        data.question_text,
        data.question_type,
        data.points
      ],
      (err, result) => {

        if (err)
          return reject(err);

        const questionId =
          result.insertId;

        // SHORT_ANSWER
        if (
          data.question_type ===
          "SHORT_ANSWER"
        ) {

          return resolve(result);

        }

        // TRUE_FALSE
        if (
          data.question_type ===
          "TRUE_FALSE"
        ) {

          const options = [
            {
              option_text: "TRUE",
              is_correct:
                data.correctAnswer ===
                "TRUE"
            },
            {
              option_text: "FALSE",
              is_correct:
                data.correctAnswer ===
                "FALSE"
            }
          ];

          saveOptions(
            questionId,
            options,
            resolve,
            reject
          );

          return;

        }

        // QCM

        saveOptions(
          questionId,
          data.options,
          resolve,
          reject
        );

      }
    );

  });

};
const saveOptions = (
  questionId,
  options,
  resolve,
  reject
) => {

  if (
    !options ||
    options.length === 0
  ) {

    return resolve(true);

  }

  const values =
    options.map(option => [

      questionId,

      option.option_text,

      option.is_correct
        ? 1
        : 0

    ]);

  db.query(
    `
    INSERT INTO options
    (
      question_id,
      option_text,
      is_correct
    )
    VALUES ?
    `,
    [values],
    (err, result) => {

      if (err)
        return reject(err);

      resolve(result);

    }
  );

};
// UPDATE
const updateQuestion = (id, data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      UPDATE questions
      SET
      question_text=?,
      question_type=?,
      points=?
      WHERE id=?
      `,
      [
        data.question_text,
        data.question_type,
        data.points,
        id,
      ],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// DELETE
const deleteQuestion = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM questions WHERE id=?",
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};
const getQuestionsByEvaluation =
(evaluationId) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      SELECT
      q.*,
      e.title AS evaluation_title

      FROM questions q

      JOIN evaluations e
      ON q.evaluation_id = e.id

      WHERE q.evaluation_id = ?

      ORDER BY q.id DESC
      `,
      [evaluationId],
      (err, results) => {

        if (err)
          return reject(err);

        resolve(results);

      }
    );

  });

};
module.exports = {
  getAllQuestions,
  getQuestionsByEvaluation,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  saveOptions
};