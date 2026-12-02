const db = require("../config/db");

// CREATE

const createAssignment = (
  teacher_id,
  filiere_id,
  module_id
) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      INSERT INTO teacher_assignments
      (
        teacher_id,
        filiere_id,
        module_id
      )
      VALUES (?, ?, ?)
      `,
      [
        teacher_id,
        filiere_id,
        module_id
      ],
      (err, result) => {

        if (err)
          return reject(err);

        resolve(result);

      }
    );

  });

};

// GET

const getAssignments = () => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      SELECT

      ta.id,

      f.name AS filiere,

      m.name AS module,

      CONCAT(
        u.first_name,
        ' ',
        u.last_name
      ) AS teacher

      FROM teacher_assignments ta

      JOIN users u
      ON ta.teacher_id = u.id

      JOIN filieres f
      ON ta.filiere_id = f.id

      JOIN modules m
      ON ta.module_id = m.id

      ORDER BY ta.id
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

const deleteAssignment = (id) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      DELETE FROM teacher_assignments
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
const getTeacherModules = (
  teacherId
) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      SELECT

      ta.id,

      ta.module_id,

      ta.filiere_id,

      m.name AS module_name,

      f.name AS filiere_name

      FROM teacher_assignments ta

      JOIN modules m
      ON ta.module_id = m.id

      JOIN filieres f
      ON ta.filiere_id = f.id

      WHERE ta.teacher_id = ?

      ORDER BY f.name
      `,
      [teacherId],
      (err, results) => {

        if (err)
          return reject(err);

        resolve(results);

      }
    );

  });

};
module.exports = {
  createAssignment,
  getAssignments,
  deleteAssignment,
  getTeacherModules
};