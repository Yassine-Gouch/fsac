const db = require("../config/db");

const getTeacherStats = (teacherId) => {

  return new Promise((resolve, reject) => {

    const stats = {};

    // Modules

    db.query(
      `
      SELECT COUNT(DISTINCT module_id)
      AS total
      FROM teacher_assignments
      WHERE teacher_id = ?
      `,
      [teacherId],
      (err, modulesResult) => {

        if (err) return reject(err);

        stats.modules =
          modulesResult[0].total;

        // Filières

        db.query(
          `
          SELECT COUNT(DISTINCT filiere_id)
          AS total
          FROM teacher_assignments
          WHERE teacher_id = ?
          `,
          [teacherId],
          (err, filieresResult) => {

            if (err) return reject(err);

            stats.filieres =
              filieresResult[0].total;

            // Students

            db.query(
              `
              SELECT COUNT(DISTINCT u.id)
              AS total

              FROM users u

              JOIN teacher_assignments ta
              ON u.filiere_id =
              ta.filiere_id

              WHERE ta.teacher_id = ?

              AND u.role = 'STUDENT'
              `,
              [teacherId],
              (err, studentsResult) => {

                if (err)
                  return reject(err);

                stats.students =
                  studentsResult[0].total;

                // Evaluations

                db.query(
                  `
                  SELECT COUNT(*) AS total
                  FROM evaluations
                  WHERE teacher_id = ?
                  `,
                  [teacherId],
                  (err, evaluationsResult) => {

                    if (err)
                      return reject(err);

                    stats.evaluations =
                      evaluationsResult[0].total;

                    resolve(stats);

                  }
                );

              }
            );

          }
        );

      }
    );

  });

};

module.exports = {
  getTeacherStats
};