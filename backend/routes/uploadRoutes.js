const { processCSV } = require("../controllers/uploadController");

const express = require("express");
const router = express.Router();
const multer = require("multer");

/* storage */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

/* file filter */
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [".csv", ".xlsx", ".xls"];
  const fileExt = file.originalname
    .toLowerCase()
    .substring(file.originalname.lastIndexOf("."));

  if (allowedExtensions.includes(fileExt)) {
    cb(null, true);
  } else {
    cb(new Error("Only CSV or Excel files allowed"), false);
  }
};

/* multer upload */
const upload = multer({ storage, fileFilter });

/* route */
router.post("/upload", upload.single("file"), processCSV);

module.exports = router;
