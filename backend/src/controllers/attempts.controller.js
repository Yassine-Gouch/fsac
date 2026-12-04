const {
  getAllAttempts,
  createAttempt,
  submitAttempt,
  deleteAttempt,
  calculateAttemptScore,
  hasAttempt,
  getStudentAttempts
} = require(
  "../services/attempts.service"
);

const getAttempts =
async (req, res) => {

  try {

    const attempts =
      await getAllAttempts();

    res.json(attempts);

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }

};
const getMyAttempts =
async (req, res) => {

  try {

    const attempts =
      await getStudentAttempts(
        req.user.id
      );

    res.json(attempts);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
const addAttempt =
async (req, res) => {

  try {

    const evaluation_id =
      req.body.evaluation_id;

    const student_id =
      req.user.id;

    const alreadyPassed =
      await hasAttempt(
        student_id,
        evaluation_id
      );

    if (alreadyPassed) {

      return res.status(400).json({

        message:
          "You already submitted this evaluation"

      });

    }

    const result =
      await createAttempt(
        student_id,
        evaluation_id
      );

    res.status(201).json({

      attempt_id:
        result.insertId

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        error.message

    });

  }

};

const submitAttemptById =
async (req, res) => {

  try {

    const { id } =
      req.params;

    const score =
      await calculateAttemptScore(
        id
      );

    res.json({

      message:
        "Exam submitted successfully",

      score

    });

  } catch (error) {

    res.status(500).json({

      message:
        error.message

    });

  }

};

const deleteAttemptById =
async (req, res) => {

  try {

    const { id } =
      req.params;

    await deleteAttempt(id);

    res.json({

      message:
        "Attempt deleted successfully"

    });

  } catch (error) {

    res.status(500).json({

      message:
        error.message

    });

  }

};

module.exports = {
  getAttempts,
  addAttempt,
  submitAttemptById,
  deleteAttemptById,
  getMyAttempts
};