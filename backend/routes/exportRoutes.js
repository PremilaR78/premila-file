const express = require("express");
const {
  exportPDF,
  exportCSV,
  exportExcel
} = require("../controllers/exportController");

const router = express.Router();

router.get("/pdf", exportPDF);
router.get("/csv", exportCSV);
router.get("/excel", exportExcel);

module.exports = router;