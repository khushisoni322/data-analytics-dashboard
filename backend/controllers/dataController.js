const Data = require("../models/Data");

// GET ALL DATA (with optional filters)
exports.getAllData = async (req, res) => {
  try {
    const { startDate, endDate, category, status } = req.query;

    let filter = {};

    // Date filter
    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    // Category filter
    if (category) {
      filter.category = category;
    }

    // Status filter
    if (status) {
      filter.status = status;
    }

    const data = await Data.find(filter);

    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// INSERT BULK DATA
exports.insertData = async (req, res) => {
  try {
    const newData = await Data.insertMany(req.body);
    res.status(201).json(newData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Insert Error" });
  }
};