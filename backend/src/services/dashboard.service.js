const db = require("../config/db");

const getStats = () => {

  return new Promise(
    (resolve, reject) => {

      const stats = {};

      db.query(
        `
        SELECT COUNT(*) AS total
        FROM users
        `,
        (err, usersResult) => {

          if (err)
            return reject(err);

          stats.users =
            usersResult[0].total;

          db.query(
            `
            SELECT COUNT(*) AS total
            FROM users
            WHERE role = 'STUDENT'
            `,
            (err, studentsResult) => {

              if (err)
                return reject(err);

              stats.students =
                studentsResult[0].total;

              db.query(
                `
                SELECT COUNT(*) AS total
                FROM users
                WHERE role = 'TEACHER'
                `,
                (err, teachersResult) => {

                  if (err)
                    return reject(err);

                  stats.teachers =
                    teachersResult[0].total;

                  db.query(
                    `
                    SELECT COUNT(*) AS total
                    FROM modules
                    `,
                    (err, modulesResult) => {

                      if (err)
                        return reject(err);

                      stats.modules =
                        modulesResult[0].total;

                      db.query(
                        `
                        SELECT COUNT(*) AS total
                        FROM filieres
                        `,
                        (err, filieresResult) => {

                          if (err)
                            return reject(err);

                          stats.filieres =
                            filieresResult[0].total;

                          db.query(
                            `
                            SELECT COUNT(*) AS total
                            FROM evaluations
                            `,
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

            }
          );

        }
      );

    }
  );

};

const getStudentDashboard =
(studentId) => {

  return new Promise(
    (resolve,reject) => {

      const stats = {};

      db.query(
        `
        SELECT COUNT(DISTINCT fm.module_id)
        AS total
        FROM users u
        JOIN filiere_modules fm
        ON u.filiere_id = fm.filiere_id
        WHERE u.id = ?
        `,
        [studentId],

        (err, modules) => {

          if (err)
            return reject(err);

          stats.modules =
            modules[0].total;

          db.query(
            `
            SELECT COUNT(DISTINCT ef.evaluation_id)
            AS total
            FROM users u
            JOIN evaluation_filieres ef
            ON u.filiere_id = ef.filiere_id
            WHERE u.id = ?
            `,
            [studentId],

            (err, evaluations) => {

              if (err)
                return reject(err);

              stats.evaluations =
                evaluations[0].total;

              db.query(
                `
                SELECT COUNT(*) AS total
                FROM attempts
                WHERE student_id = ?
                `,
                [studentId],

                (err, attempts) => {

                  if (err)
                    return reject(err);

                  stats.attempts =
                    attempts[0].total;

                  db.query(
                    `
                    SELECT AVG(score)
                    AS average_score
                    FROM attempts
                    WHERE student_id = ?
                    `,
                    [studentId],

                    (err, average) => {

                      if (err)
                        return reject(err);

                      stats.average_score =
                        Number(
                          average[0]
                          .average_score || 0
                        );

                      resolve(stats);

                    }
                  );

                }
              );

            }
          );

        }
      );

    }
  );

};

module.exports = {
  getStats,
  getStudentDashboard
};
