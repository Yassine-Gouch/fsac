const db = require("../config/db");

// CREATE
const assignEvaluationToFiliere = (
  evaluation_id,
  filiere_id
) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      INSERT INTO evaluation_filieres
      (evaluation_id, filiere_id)
      VALUES (?,?)
      `,
      [evaluation_id, filiere_id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// GET
const getEvaluationFilieres = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        e.id,
        e.title AS evaluation,
        GROUP_CONCAT(f.name SEPARATOR ', ') AS filieres
      FROM evaluation_filieres ef
      JOIN evaluations e
        ON ef.evaluation_id = e.id
      JOIN filieres f
        ON ef.filiere_id = f.id
      GROUP BY e.id, e.title
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// DELETE
const deleteEvaluationFiliere = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      DELETE FROM evaluation_filieres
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
  assignEvaluationToFiliere,
  getEvaluationFilieres,
  deleteEvaluationFiliere,
};