//htmlRoutes
const express = require("express");
const router = express.Router();
const upload = require("../multermodule");

router.post("/upload-html", upload.single("html"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            status: 400,
            message: "HTML file is required"
    });
    }
    else{
        res.status(200).json({
            status: 200,
            message: "HTML file uploaded successfully",
            fileName: req.file.filename,
            path: req.file.path
        });
    }
});

module.exports = router;
