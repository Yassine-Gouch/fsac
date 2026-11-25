const {
  getAllFilieres,
  createFiliere,
  updateFiliere,
  deleteFiliere,
} = require("../services/filieres.service");

// GET
const getFilieres = async (req, res) => {
  try {
    const filieres = await getAllFilieres();

    res.status(200).json(filieres);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// POST
const addFiliere = async (req, res) => {
  try {
    const { name } = req.body;

    await createFiliere(name);

    res.status(201).json({
      message: "Filiere created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// PUT
const updateFiliereById = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    await updateFiliere(id, name);

    res.json({
      message: "Filiere updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
const deleteFiliereById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteFiliere(id);

    res.json({
      message: "Filiere deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getFilieres,
  addFiliere,
  updateFiliereById,
  deleteFiliereById,
};