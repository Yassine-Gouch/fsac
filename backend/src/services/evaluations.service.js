const db = require("../config/db");

// GET ALL
const getAllEvaluations = () => {

  return new Promise(
    (resolve, reject) => {

      db.query(
        `
        SELECT
          e.*,
          m.name AS module_name
        FROM evaluations e

        JOIN modules m
        ON e.module_id = m.id

        ORDER BY e.id DESC
        `,
        (err, results) => {

          if (err)
            return reject(err);

          resolve(results);

        }
      );

    }
  );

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
const getTeacherEvaluations =
(teacherId) => {

  return new Promise(
    (resolve, reject) => {

      db.query(
        `
        SELECT
          e.*,
          m.name AS module_name
        FROM evaluations e

        JOIN modules m
        ON e.module_id = m.id

        WHERE e.teacher_id = ?

        ORDER BY e.id DESC
        `,
        [teacherId],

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
        data.teacher_id
      ],
      (err, result) => {

        if (err)
          return reject(err);

        const evaluationId =
          result.insertId;

        db.query(
          `
          SELECT filiere_id
          FROM teacher_assignments
          WHERE teacher_id = ?
          AND module_id = ?
          `,
          [
            data.teacher_id,
            data.module_id
          ],
          (err2, filieres) => {

            if (err2)
              return reject(err2);

            if (
              filieres.length === 0
            ) {
              return resolve(result);
            }

            const values =
              filieres.map(
                (f) => [
                  evaluationId,
                  f.filiere_id
                ]
              );

            db.query(
              `
              INSERT INTO
              evaluation_filieres
              (
                evaluation_id,
                filiere_id
              )
              VALUES ?
              `,
              [values],
              (err3) => {

                if (err3)
                  return reject(err3);

                resolve(result);

              }
            );

          }
        );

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
  getTeacherEvaluations,
};