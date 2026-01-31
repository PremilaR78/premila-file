const { generatePDF } = require("../utils/pdfGenerator");
const { generateCSV } = require("../utils/csvGenerator");
const { generateExcel } = require("../utils/excelGenerator");

exports.exportPDF = async (req, res) => {
  await generatePDF(res);
};

exports.exportCSV = (req, res) => {
  generateCSV(res);
};

exports.exportExcel = async (req, res) => {
  await generateExcel(res);
};