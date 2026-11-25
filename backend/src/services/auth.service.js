const db = require("../config/db");

const findUserByEmail = (email) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      }
    );
  });
};

const createUser = (userData) => {
  return new Promise((resolve, reject) => {
    db.query(
      `INSERT INTO users
      (first_name,last_name,email,password,role)
      VALUES (?,?,?,?,?)`,
      [
        userData.first_name,
        userData.last_name,
        userData.email,
        userData.password,
        userData.role,
      ],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  findUserByEmail,
  createUser,
};
