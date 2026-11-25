const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");

const {
  getFilieres,
  addFiliere,
  updateFiliereById,
  deleteFiliereById,
} = require("../controllers/filieres.controller");

router.get("/", verifyToken, getFilieres);

router.post("/", verifyToken, addFiliere);

router.put("/:id", verifyToken, updateFiliereById);

router.delete("/:id", verifyToken, deleteFiliereById);

module.exports = router;