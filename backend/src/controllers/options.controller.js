const {
  getAllOptions,
  getOptionsByQuestion,
  createOption,
  updateOption,
  deleteOption,
} = require("../services/options.service");

const getOptions = async (req, res) => {
  try {
    const options = await getAllOptions();
    res.json(options);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getOptionsForQuestion =
async (req, res) => {

  try {

    const options =
      await getOptionsByQuestion(
        req.params.id
      );

    res.json(options);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
const addOption = async (req, res) => {
  try {
    await createOption(req.body);

    res.status(201).json({
      message: "Option created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateOptionById = async (req, res) => {
  try {
    const { id } = req.params;

    await updateOption(id, req.body);

    res.json({
      message: "Option updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteOptionById = async (req, res) => {
  try {
    const { id } = req.params;

    await deleteOption(id);

    res.json({
      message: "Option deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



module.exports = {
  getOptions,
  getOptionsForQuestion,
  addOption,
  updateOptionById,
  deleteOptionById,
};
