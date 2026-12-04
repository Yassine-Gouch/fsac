const bcrypt = require("bcrypt");



const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addUser = async (req, res) => {

  try {

    const {
      first_name,
      last_name,
      email,
      password,
      role,
      filiere_id
    } = req.body;

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    await createUser({

      first_name,
      last_name,
      email,

      password:
        hashedPassword,

      role,

      filiere_id

    });

    res.status(201).json({
      message:
        "User created successfully"
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }

};
const updateUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      first_name,
      last_name,
      email,
      role,
    } = req.body;

    await updateUser(id, {
      first_name,
      last_name,
      email,
      role,
    });

    res.json({
      message: "User updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
} = require("../services/users.service");
const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteUser(id);

    res.json({
      message: "User deleted successfully",
    });

  } catch (error) {

    console.log("DELETE ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  getUsers,
  addUser,
  updateUserById,
  deleteUserById,
};