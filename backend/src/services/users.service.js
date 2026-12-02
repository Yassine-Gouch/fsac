const db = require("../config/db");

const getAllUsers = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT
        id,
        first_name,
        last_name,
        email,
        role,
        is_active,
        created_at
      FROM users`,
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      }
    );
  });
};

module.exports = {
  getAllUsers,
};


const createUser = (userData) => {

  return new Promise((resolve, reject) => {

    db.query(
      `
      INSERT INTO users
      (
        first_name,
        last_name,
        email,
        password,
        role,
        filiere_id
      )
      VALUES (?,?,?,?,?,?)
      `,
      [
        userData.first_name,
        userData.last_name,
        userData.email,
        userData.password,
        userData.role,
        userData.filiere_id || null
      ],
      (err, result) => {

        if (err)
          return reject(err);

        resolve(result);

      }
    );

  });

};
module.exports = {
  getAllUsers,
  createUser,
};

const updateUser = (id, userData) => {
  return new Promise((resolve, reject) => {
    db.query(
      `UPDATE users
       SET first_name = ?,
           last_name = ?,
           email = ?,
           role = ?
       WHERE id = ?`,
      [
        userData.first_name,
        userData.last_name,
        userData.email,
        userData.role,
        id,
      ],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
};

const deleteUser = (id) => {
  return new Promise((resolve, reject) => {
    db.query(
      "DELETE FROM users WHERE id = ?",
      [id],
      (err, result) => {

        if (err) {
          console.log("MYSQL ERROR:", err);
          return reject(err);
        }

        resolve(result);
      }
    );
  });
};
module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
};