const db = require("../config/db");

// CREATE
const assignModuleToFiliere = (filiere_id, module_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO filiere_modules (filiere_id, module_id) VALUES (?, ?)",
      [filiere_id, module_id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// GET ALL
const getFiliereModules = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        f.id,
        f.name AS filiere,
        GROUP_CONCAT(m.name SEPARATOR ', ') AS modules
      FROM filiere_modules fm
      JOIN filieres f ON fm.filiere_id = f.id
      JOIN modules m ON fm.module_id = m.id
      GROUP BY f.id, f.name
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// DELETE
const deleteFiliereModule = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM filiere_modules WHERE id = ?",
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  assignModuleToFiliere,
  getFiliereModules,
  deleteFiliereModule,
};