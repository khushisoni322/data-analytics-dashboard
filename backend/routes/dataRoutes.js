const express = require("express");
const router = express.Router();
const { getAllData, insertData } = require("../controllers/dataController");

router.get("/", getAllData);
router.post("/insert", insertData);

module.exports = router;