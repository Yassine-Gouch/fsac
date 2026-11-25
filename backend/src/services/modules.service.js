const db = require("../config/db");

// GET ALL
const getAllModules = () => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM modules ORDER BY id DESC",
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// CREATE
const createModule = (name) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO modules (name) VALUES (?)",
      [name],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// UPDATE
const updateModule = (id, name) => {
  return new Promise((resolve, reject) => {
    db.query(
      "UPDATE modules SET name = ? WHERE id = ?",
      [name, id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// DELETE
const deleteModule = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM modules WHERE id = ?",
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  getAllModules,
  createModule,
  updateModule,
  deleteModule,
};