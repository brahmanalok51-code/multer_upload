const File = require("../model/fileModel");
const fs = require("fs");


// controller for upload file...
exports.uploadFile = async (req, res) => {
  const newFile = new File({
    fileName: req.file.filename,
    filePath: req.file.path
  });

  await newFile.save();

  res.json({
    message: "File uploaded",
    path: req.file.path
  });
};


// controller for delete file...
exports.deleteFile = async (req, res) => {
  const { path } = req.body;

  fs.unlinkSync(path);

  await File.deleteOne({ filePath: path });

  res.json({ message: "File deleted" });
};
