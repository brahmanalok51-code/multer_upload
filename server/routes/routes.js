const express = require("express");
const router = express.Router();
const upload = require("../uploads/uploadConfig");
const { uploadFile, deleteFile } = require("../controller/userController");

router.post("/upload", upload.single("file"), uploadFile);
router.delete("/delete", deleteFile);

module.exports = router;
