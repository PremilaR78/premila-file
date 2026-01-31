const ExcelJS = require("exceljs");

exports.generateExcel = async (res) => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Processed Data");

  sheet.columns = [
    { header: "Category", key: "name" },
    { header: "Value", key: "value" }
  ];

  sheet.addRows([
    { name: "A", value: 20 },
    { name: "B", value: 40 },
    { name: "C", value: 60 }
  ]);

  const filename = `processed_data_${Date.now()}.xlsx`;

  res.setHeader(
    "Content-Disposition",
    `attachment; filename=${filename}`
  );
  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );

  await workbook.xlsx.write(res);
  res.end();
};