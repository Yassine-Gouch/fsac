const db = require("../config/db");

// GET ALL
const getAllEvaluations = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT

e.*,

m.name AS module_name,

f.name AS filiere_name

FROM evaluations e

JOIN modules m
ON e.module_id = m.id

JOIN teacher_assignments ta
ON ta.module_id = e.module_id

AND ta.teacher_id = e.teacher_id

JOIN filieres f
ON ta.filiere_id = f.id

ORDER BY e.id DESC
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};
const getStudentEvaluations =
(studentId) => {

  return new Promise(
    (resolve, reject) => {

      db.query(
        `
        SELECT DISTINCT
          e.*,
          m.name AS module_name
        FROM evaluations e

        JOIN evaluation_filieres ef
          ON e.id = ef.evaluation_id

        JOIN users u
          ON ef.filiere_id = u.filiere_id

        JOIN modules m
          ON e.module_id = m.id

        WHERE u.id = ?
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
const createEvaluation = (data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      INSERT INTO evaluations
      (
        title,
        type,
        description,
        duration,
        total_score,
        start_date,
        end_date,
        module_id,
        teacher_id
      )
      VALUES (?,?,?,?,?,?,?,?,?)
      `,
      [
        data.title,
        data.type,
        data.description,
        data.duration,
        data.total_score,
        data.start_date,
        data.end_date,
        data.module_id,
        data.teacher_id,
      ],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// UPDATE
const updateEvaluation = (id, data) => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      UPDATE evaluations
      SET
        title=?,
        type=?,
        description=?,
        duration=?,
        total_score=?,
        start_date=?,
        end_date=?,
        module_id=?
      WHERE id=?
      `,
      [
        data.title,
        data.type,
        data.description,
        data.duration,
        data.total_score,
        data.start_date,
        data.end_date,
        data.module_id,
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
const deleteEvaluation = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM evaluations WHERE id=?",
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  getAllEvaluations,
  createEvaluation,
  updateEvaluation,
  deleteEvaluation,
  getStudentEvaluations,
};