const db = require("../config/db");

// GET ALL
const getAllOptions = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        o.*,
        q.question_text
      FROM options o
      JOIN questions q
      ON o.question_id = q.id
      ORDER BY o.id DESC
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// CREATE
const createOption = (data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      INSERT INTO options
      (
        question_id,
        option_text,
        is_correct
      )
      VALUES (?,?,?)
      `,
      [
        data.question_id,
        data.option_text,
        data.is_correct,
      ],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};
const getOptionsByQuestion =
(questionId) => {

  return new Promise(
    (resolve, reject) => {

      db.query(
        `
        SELECT *
        FROM options
        WHERE question_id = ?
        `,
        [questionId],
        (err, results) => {

          if (err)
            return reject(err);

          resolve(results);

        }
      );

    }
  );

};

// UPDATE
const updateOption = (id, data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      UPDATE options
      SET
      option_text=?,
      is_correct=?
      WHERE id=?
      `,
      [
        data.option_text,
        data.is_correct,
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
const deleteOption = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM options WHERE id=?",
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  getAllOptions,
  createOption,
  updateOption,
  deleteOption,
  getOptionsByQuestion
};