const { Parser } = require("json2csv");

exports.generateCSV = (res) => {
  const cleanedData = [
    { name: "A", value: 20 },
    { name: "B", value: 40 },
    { name: "C", value: 60 }
  ];

  const parser = new Parser();
  const csv = parser.parse(cleanedData);

  const filename = `cleaned_data_${Date.now()}.csv`;

  res.header("Content-Type", "text/csv");
  res.attachment(filename);
  res.send(csv);
};