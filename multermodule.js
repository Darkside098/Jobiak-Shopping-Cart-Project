// multermodule.js
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "image") {
      cb(null, "uploads/images");
    } else if (file.fieldname === "excel") {
      cb(null, "uploads/excel");
    } else if (file.fieldname === "html") {
      cb(null, "uploads/html");
    } else if (file.fieldname === "pdf") {
      cb(null, "uploads/pdf");
    } else {
      cb(new Error("Invalid upload field"));
    }
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const fileFilter = (req, file, cb) => {
  const imageTypes = ["image/jpeg", "image/png", "image/jpg"];
  const excelTypes = [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-excel"
  ];
  const htmlTypes = ["text/html"];
  const pdfTypes = ["application/pdf"];
  if (file.fieldname === "image" && imageTypes.includes(file.mimetype)) {
    cb(null, true);
  } else if (file.fieldname === "excel" && excelTypes.includes(file.mimetype)) {
    cb(null, true);
  } else if (file.fieldname === "html" && htmlTypes.includes(file.mimetype)) {
    cb(null, true);
  } else if (file.fieldname === "pdf" && pdfTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type"));
  }
};
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 1 * 1024 * 1024 } 
});

module.exports = upload;
