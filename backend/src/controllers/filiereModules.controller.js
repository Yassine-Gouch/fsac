const {
  assignModuleToFiliere,
  getFiliereModules,
  deleteFiliereModule,
  getModulesByFiliere
} = require(
  "../services/filiereModules.service"
);

const createAssignment = async (
  req,
  res
) => {

  try {

    const {
      filiere_id,
      module_id
    } = req.body;

    await assignModuleToFiliere(
      filiere_id,
      module_id
    );

    res.status(201).json({
      message: "Assigned"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getAssignments = async (
  req,
  res
) => {

  try {

    const data =
      await getFiliereModules();

    res.json(data);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const deleteAssignment = async (
  req,
  res
) => {

  try {

    await deleteFiliereModule(
      req.params.id
    );

    res.json({
      message: "Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

const getModulesForFiliere =
async (req, res) => {

  try {

    const data =
      await getModulesByFiliere(
        req.params.id
      );

    res.json(data);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  createAssignment,
  getAssignments,
  deleteAssignment,
  getModulesForFiliere
};