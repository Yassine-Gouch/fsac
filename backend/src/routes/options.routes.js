const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/auth.middleware");

const {
  getOptions,
  getOptionsForQuestion,
  addOption,
  updateOptionById,
  deleteOptionById,
} = require(
  "../controllers/options.controller"
);
router.get(
  "/question/:id",
  verifyToken,
  getOptionsForQuestion
);
router.get("/", verifyToken, getOptions);

router.post("/", verifyToken, addOption);

router.put("/:id", verifyToken, updateOptionById);

router.delete("/:id", verifyToken, deleteOptionById);

module.exports = router;