const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");

const {
  getModules,
  addModule,
  updateModuleById,
  deleteModuleById,
} = require("../controllers/modules.controller");

router.get("/", verifyToken, getModules);

router.post("/", verifyToken, addModule);

router.put("/:id", verifyToken, updateModuleById);

router.delete("/:id", verifyToken, deleteModuleById);

module.exports = router;