const db = require("../config/db");

// ASSIGN
const assignTeacherToModule = (teacher_id, module_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO teacher_modules (teacher_id, module_id) VALUES (?, ?)",
      [teacher_id, module_id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// GET
const getTeacherModules = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `
      SELECT
        u.id,
        u.first_name,
        u.last_name,
        GROUP_CONCAT(m.name SEPARATOR ', ') AS modules
      FROM teacher_modules tm
      JOIN users u ON tm.teacher_id = u.id
      JOIN modules m ON tm.module_id = m.id
      GROUP BY u.id, u.first_name, u.last_name
      `,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

// DELETE
const deleteTeacherModule = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM teacher_modules WHERE id = ?",
      [id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  assignTeacherToModule,
  getTeacherModules,
  deleteTeacherModule,
};