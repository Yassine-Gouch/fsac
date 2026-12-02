const express = require("express");
const cors = require("cors");

require("dotenv").config();

const app = express();

/* =========================
   MIDDLEWARES
========================= */

app.use(
  cors({
    origin: "http://localhost:4200",
    methods: [
      "GET",
      "POST",
      "PUT",
      "DELETE",
      "OPTIONS"
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization"
    ]
  })
);

app.use(express.json());

/* =========================
   ROUTES IMPORTS
========================= */

const authRoutes = require("./routes/auth.routes");
const usersRoutes = require("./routes/users.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const filieresRoutes = require("./routes/filieres.routes");
const modulesRoutes = require("./routes/modules.routes");
const filiereModulesRoutes = require("./routes/filiereModules.routes");
const teacherModulesRoutes = require("./routes/teacherModules.routes");
const evaluationsRoutes = require("./routes/evaluations.routes");
const questionsRoutes = require("./routes/questions.routes");
const optionsRoutes = require("./routes/options.routes");
const evaluationFilieresRoutes = require("./routes/evaluationFilieres.routes");
const attemptsRoutes = require("./routes/attempts.routes");
const answersRoutes = require("./routes/answers.routes");
const resultsRoutes = require("./routes/results.routes");
const statisticsRoutes = require("./routes/statistics.routes");
const teacherDashboardRoutes = require("./routes/teacherDashboard.routes");
const teacherAssignmentsRoutes =require(  "./routes/teacherAssignments.routes");

/* =========================
   TEST ROUTE
========================= */

app.get("/", (req, res) => {
  res.json({
    message: "Exam Platform API Running 🚀"
  });
});

/* =========================
   API ROUTES
========================= */
app.use(
  "/api/teacher-assignments",
  teacherAssignmentsRoutes
);
app.use(
  "/api/dashboard",
  dashboardRoutes
);
app.use("/api/auth", authRoutes);

app.use("/api/users", usersRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/filieres", filieresRoutes);

app.use("/api/modules", modulesRoutes);
app.use(
  "/api/teacher-dashboard",
  teacherDashboardRoutes
);
app.use(
  "/api/filiere-modules",
  filiereModulesRoutes
);

app.use(
  "/api/teacher-modules",
  teacherModulesRoutes
);

app.use(
  "/api/evaluations",
  evaluationsRoutes
);

app.use(
  "/api/questions",
  questionsRoutes
);

app.use(
  "/api/options",
  optionsRoutes
);

app.use(
  "/api/evaluation-filieres",
  evaluationFilieresRoutes
);

app.use(
  "/api/attempts",
  attemptsRoutes
);

app.use(
  "/api/answers",
  answersRoutes
);

app.use(
  "/api/results",
  resultsRoutes
);

app.use(
  "/api/statistics",
  statisticsRoutes
);

/* =========================
   PROFILE TEST
========================= */

const verifyToken =
  require("./middlewares/auth.middleware");

app.get(
  "/profile",
  verifyToken,
  (req, res) => {
    res.json(req.user);
  }
);

module.exports = app;