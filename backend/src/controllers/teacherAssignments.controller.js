const {
  createAssignment,
  getAssignments,
  deleteAssignment,
  getTeacherModules
} = require(
  "../services/teacherAssignments.service"
);

const addAssignment = async (
  req,
  res
) => {

  try {

    const {
      teacher_id,
      filiere_id,
      module_id
    } = req.body;

    await createAssignment(
      teacher_id,
      filiere_id,
      module_id
    );

    res.status(201).json({
      message: "Assignment created"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getAllAssignments =
async (req, res) => {

  try {

    const data =
      await getAssignments();

    res.json(data);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const removeAssignment =
async (req, res) => {

  try {

    await deleteAssignment(
      req.params.id
    );

    res.json({
      message: "Assignment deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getMyModules =
async (req, res) => {

  try {

    const teacherId =
      req.user.id;

    const data =
      await getTeacherModules(
        teacherId
      );

    res.json(data);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  addAssignment,
  getAllAssignments,
  removeAssignment,
  getMyModules
};