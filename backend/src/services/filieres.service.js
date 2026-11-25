const db = require("../config/db");

// GET ALL
const getAllFilieres = () => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM filieres ORDER BY id DESC",
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// CREATE
const createFiliere = (name) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO filieres (name) VALUES (?)",
      [name],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// UPDATE
const updateFiliere = (id, name) => {
  return new Promise((resolve, reject) => {
    db.query(
      "UPDATE filieres SET name = ? WHERE id = ?",
      [name, id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// DELETE
const deleteFiliere = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM filieres WHERE id = ?",
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  getAllFilieres,
  createFiliere,
  updateFiliere,
  deleteFiliere,
};