const db = require("../config/db");

// GET ALL
const getAllAnswers = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        a.*,
        q.question_text
      FROM answers a
      JOIN questions q
        ON a.question_id = q.id
      ORDER BY a.id DESC
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// CREATE
const createAnswer = (data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      INSERT INTO answers
      (
        attempt_id,
        question_id,
        selected_answer
      )
      VALUES (?,?,?)
      `,
      [
        data.attempt_id,
        data.question_id,
        data.selected_answer,
      ],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// UPDATE
const updateAnswer = (id, data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      UPDATE answers
      SET selected_answer = ?
      WHERE id = ?
      `,
      [
        data.selected_answer,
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
const deleteAnswer = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      DELETE FROM answers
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

module.exports = {
  getAllAnswers,
  createAnswer,
  updateAnswer,
  deleteAnswer,
};