const {
  getAllModules,
  createModule,
  updateModule,
  deleteModule,
} = require("../services/modules.service");

// GET
const getModules = async (req, res) => {
  try {
    const modules = await getAllModules();
    res.json(modules);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// POST
const addModule = async (req, res) => {
  try {
    const { name } = req.body;

    await createModule(name);

    res.status(201).json({
      message: "Module created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// PUT
const updateModuleById = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    await updateModule(id, name);

    res.json({
      message: "Module updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
const deleteModuleById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteModule(id);

    res.json({
      message: "Module deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getModules,
  addModule,
  updateModuleById,
  deleteModuleById,
};