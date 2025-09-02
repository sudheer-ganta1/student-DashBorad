const students = require("../Module/CustomerData");

const NewRawData = async (req, res) => {
  try {
    const { name, role } = req.body;
    const NewData = new students({
      name,
      role,
    });
    await NewData.save();
    res.status(200).json(NewData);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: `server error` });
  }
};

const rawData = async (req, res) => {
  try {
    const student = await students.find();
    res.status(200).json(student);
    if (!student) {
      res.status(404).json({ message: `none found` });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: `server error` });
  }
};

const update = async (req, res) => {
  try {
    const { name, role } = req.body;

    const updating = await students.findByIdAndUpdate(req.params.id, {
      name,
      role,
    });

    if (!updating) {
      return res.status(404).json({ message: "no user found" });
    }

    res.status(200).json(updating);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error" });
  }
};

const delte = async (req, res) => {
  try {
    const deleting = await students.findByIdAndDelete(req.params.id);
    res.status(200).json(deleting);
  } catch (err) {
    console.log(err);
    res.status(505).json({ message: `server error` });
  }
};

module.exports = { NewRawData, rawData, update, delte };
