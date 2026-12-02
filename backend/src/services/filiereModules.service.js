const db = require("../config/db");

// ASSIGN

const assignModuleToFiliere = (
  filiere_id,
  module_id
) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      INSERT INTO filiere_modules
      (filiere_id, module_id)
      VALUES (?, ?)
      `,
      [filiere_id, module_id],
      (err, result) => {

        if (err)
          return reject(err);

        resolve(result);

      }
    );

  });

};

// GET

const getFiliereModules = () => {
  return new Promise((resolve, reject) => {

    db.query(
      `
      SELECT
        fm.id,
        f.name AS filiere,
        m.name AS module

      FROM filiere_modules fm

      JOIN filieres f
      ON fm.filiere_id = f.id

      JOIN modules m
      ON fm.module_id = m.id

      ORDER BY fm.id
      `,
      (err, results) => {

        if (err)
          return reject(err);

        resolve(results);

      }
    );

  });
};
// DELETE

const deleteFiliereModule = (id) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      DELETE FROM filiere_modules
      WHERE id = ?
      `,
      [id],
      (err, result) => {

        if (err)
          return reject(err);

        resolve(result);

      }
    );

  });

};
const getModulesByFiliere = (
  filiereId
) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      SELECT
      m.id,
      m.name

      FROM filiere_modules fm

      JOIN modules m
      ON fm.module_id = m.id

      WHERE fm.filiere_id = ?
      `,
      [filiereId],
      (err, results) => {

        if (err)
          return reject(err);

        resolve(results);

      }
    );

  });

};
module.exports = {
  assignModuleToFiliere,
  getFiliereModules,
  deleteFiliereModule,
  getModulesByFiliere
};