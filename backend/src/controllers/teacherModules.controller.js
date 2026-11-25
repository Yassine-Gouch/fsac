const {
  assignTeacherToModule,
  getTeacherModules,
  deleteTeacherModule,
} = require("../services/teacherModules.service");

const createAssignment = async (req, res) => {
  try {
    const { teacher_id, module_id } = req.body;

    await assignTeacherToModule(
      teacher_id,
      module_id
    );

    res.status(201).json({
      message: "Teacher assigned successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAssignments = async (req, res) => {
  try {
    const data = await getTeacherModules();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteTeacherModule(id);

    res.json({
      message: "Assignment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createAssignment,
  getAssignments,
  deleteAssignment,
};