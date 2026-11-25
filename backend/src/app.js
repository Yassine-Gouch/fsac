const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Routes
const authRoutes = require("./routes/auth.routes");
const usersRoutes = require("./routes/users.routes");

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "Exam Platform API Running 🚀",
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);

// JWT test route
const verifyToken = require("./middlewares/auth.middleware");

app.get("/profile", verifyToken, (req, res) => {
  res.json(req.user);
});
const filieresRoutes = require("./routes/filieres.routes");

app.use("/api/filieres", filieresRoutes);
const modulesRoutes = require("./routes/modules.routes");
app.use("/api/modules", modulesRoutes);
const filiereModulesRoutes = require("./routes/filiereModules.routes");

app.use(
  "/api/filiere-modules",
  filiereModulesRoutes
);
const teacherModulesRoutes = require(
  "./routes/teacherModules.routes"
);
app.use(
  "/api/teacher-modules",
  teacherModulesRoutes
);

const evaluationsRoutes = require(
  "./routes/evaluations.routes"
);
app.use(
  "/api/evaluations",
  evaluationsRoutes
);

const questionsRoutes = require("./routes/questions.routes");
app.use("/api/questions", questionsRoutes);
const optionsRoutes = require("./routes/options.routes");
app.use("/api/options", optionsRoutes);

const evaluationFilieresRoutes = require(
  "./routes/evaluationFilieres.routes"
);
app.use(
  "/api/evaluation-filieres",
  evaluationFilieresRoutes
);

const attemptsRoutes = require("./routes/attempts.routes");
app.use("/api/attempts", attemptsRoutes);

const answersRoutes = require("./routes/answers.routes");
app.use("/api/answers", answersRoutes);

const resultsRoutes =
  require("./routes/results.routes");
  app.use("/api/results", resultsRoutes);

  const statisticsRoutes = require(
  "./routes/statistics.routes"
);
app.use(
  "/api/statistics",
  statisticsRoutes
);


module.exports = app;