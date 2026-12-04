const express = require("express");
const router = express.Router();

const verifyToken =
require("../middlewares/auth.middleware");

const {
  getEvaluations,
  addEvaluation,
  updateEvaluationById,
  deleteEvaluationById,
  getMyEvaluations,
  getTeacherEvaluationsController
} = require(
  "../controllers/evaluations.controller"
);

router.get(
  "/my-evaluations",
  verifyToken,
  getMyEvaluations
);

router.get(
  "/teacher",
  verifyToken,
  getTeacherEvaluationsController
);

router.get(
  "/",
  verifyToken,
  getEvaluations
);

router.post(
  "/",
  verifyToken,
  addEvaluation
);

router.put(
  "/:id",
  verifyToken,
  updateEvaluationById
);

router.delete(
  "/:id",
  verifyToken,
  deleteEvaluationById
);

module.exports = router;