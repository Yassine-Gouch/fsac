const {
  assignModuleToFiliere,
  getFiliereModules,
  deleteFiliereModule,
} = require("../services/filiereModules.service");

const createAssignment = async (req, res) => {
  try {
    const { filiere_id, module_id } = req.body;

    await assignModuleToFiliere(
      filiere_id,
      module_id
    );

    res.status(201).json({
      message: "Module assigned successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAssignments = async (req, res) => {
  try {
    const data = await getFiliereModules();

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

    await deleteFiliereModule(id);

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