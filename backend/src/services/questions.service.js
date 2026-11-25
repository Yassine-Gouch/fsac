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
        data.points,
      ],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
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

module.exports = {
  getAllQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};