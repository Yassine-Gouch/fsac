const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/authorize.middleware");

const {
  getUsers,
  addUser,
  updateUserById,
  deleteUserById,
} = require("../controllers/users.controller");

router.get(
  "/",
  verifyToken,
  authorize("ADMIN"),
  getUsers
);

router.post(
  "/",
  verifyToken,
  authorize("ADMIN"),
  addUser
);

router.put(
  "/:id",
  verifyToken,
  authorize("ADMIN"),
  updateUserById
);

router.delete(
  "/:id",
  verifyToken,
  authorize("ADMIN"),
  deleteUserById
);

module.exports = router;