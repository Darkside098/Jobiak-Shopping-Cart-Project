// productRoute.js
const express = require("express");
const router = express.Router();
const upload = require("../multermodule"); 
const { getDb } = require("../db");
const logger = require("../winstonmodule");
const XLSX = require("xlsx");
const { Document, Packer, Paragraph, Table, TableRow, TableCell } = require("docx");
const fs = require("fs");
const path = require("path");
const libre = require("libreoffice-convert");
const pdfParse = require("pdf-parse");
const puppeteer = require("puppeteer");
console.log("PDF PARSE TYPE:", typeof pdfParse);

/* ADD PRODUCT */
router.post("/", upload.single("image"), async (req, res) => {
  const { name, price, count } = req.body;
  if (!name || price == null || count == null || !req.file) {
    logger.warn("400 Product add failed - missing fields");
    return res.status(400).json({ 
      status: 400,
      message: "All fields required" });
  }
  const imageUrl = req.file.filename;
  const db = getDb();
  await db.collection("products").insertOne({
    name,
    price: Number(price),
    count: Number(count),
    imageUrl
  });
  logger.info(` 200 Product added: ${name}`);
  res.json({ message: "Product successfully added to db" });
});

/* GET ALL PRODUCTS */
router.get("/", async(req, res) => {
  const db = getDb();
  const products = await db.collection("products").find().toArray();
  res.json(products);
});

/* ADD BULK PRODUCTS */
router.post("/bulk", async(req, res) => {
  const db = getDb();
  const products = req.body; 
  // validation
  if (!Array.isArray(products) || products.length === 0) {
    return res.status(400).json({ 
      status: 400,
      message: "Products array is required" });
  }
  // optional: basic validation for each product
  for (let product of products) {
    if (!product.name || product.price == null || product.count == null || !product.imageUrl) {
      return res.status(400).json({ 
        status: 400,
        message: "Each product must have name, price, count, imageUrl" });
    }
  }
  await db.collection("products").insertMany(products);
  res.json({ message: "Bulk products added successfully", count: products.length });
});

// XLSX Module to upload Excel Files
/* UPLOAD EXCEL */
router.post("/upload-excel",upload.single("excel"),async (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        status: 400,
        message: "Excel file is required"
      });
    }
    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);
    if (!data.length) {
      return res.status(400).json({
        status: 400,
        message: "Excel file is empty"
      });
    }
    const db = getDb();
    await db.collection("products").insertMany(data);
    res.status(200).json({
      message: "Excel uploaded successfully",
      inserted: data.length
    });
  }
);

// Excel into Word conversion
router.post("/excel-to-word", upload.single("excel"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: 400,
        message: "Excel file is required"
      });
    }
    /* Read Excel file */
    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheetData = XLSX.utils.sheet_to_json(
      workbook.Sheets[sheetName],
      { header: 1 }
    );
    if (!sheetData.length) {
      return res.status(400).json({
        status: 400,
        message: "Excel file is empty"
      });
    }
    /* Converting Excel into Word table */
    const tableRows = sheetData.map(row =>
      new TableRow({
        children: row.map(cell =>
          new TableCell({
            children: [new Paragraph(cell ? String(cell) : "")]
          })
        )
      })
    );
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              text: "Excel to Word Conversion",
              heading: "Heading1"
            }),
            new Table({ rows: tableRows })
          ]
        }
      ]
    });
    /* Save Word file */
    const wordFileName = `excel-to-word-${Date.now()}.docx`;
    const wordPath = path.join("uploads", "word", wordFileName);
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(wordPath, buffer);
    
    res.status(200).json({
      status: 200,
      message: "Excel converted to Word successfully",
      wordFile: wordFileName,
      path: wordPath
    });
  } catch (error) {
    console.error("EXCEL to WORD ERROR:", error);
    res.status(500).json({
      status: 500,
      message: "Excel to Word conversion failed"
    });
  }
});

// word to PDF
router.post("/word-to-pdf", async (req, res)=>{
  try {
    const { wordFile } = req.body;
    if (!wordFile) {
      return res.status(400).json({
        status: 400,
        message: "Word file name is required"
      });
    }
    const wordPath = path.join("uploads", "word", wordFile);
    if (!fs.existsSync(wordPath)) {
      return res.status(404).json({
        status: 404,
        message: "Word file not found"
      });
    }
    const pdfFileName = wordFile.replace(".docx", ".pdf");
    const pdfPath = path.join("uploads", "pdf", pdfFileName);
    const wordBuffer = fs.readFileSync(wordPath);

    const pdfBuffer =await new Promise((resolve, reject) => {
      libre.convert(wordBuffer,".pdf",undefined,(err, done) => {
        if (err) reject(err);
        else resolve(done);
      });
    });
    fs.writeFileSync(pdfPath, pdfBuffer);
    res.status(200).json({
      status: 200,
      message: "Word document converted into PDF successfully",
      pdfFile: pdfFileName,
      path: pdfPath
    });
  } catch(error) {
    console.error("WORD to PDF ERROR:", error);
    res.status(500).json({
      status: 500,
      message: "Word to PDF conversion failed"
    });
  }
});

// PDF to WORD conversion
router.post("/pdf-to-word", upload.single("pdf"), async(req, res) => {
  try {
    if (!req.file){
      return res.status(400).json({
        status: 400,
        message: "PDF file is required"
      });
    }
    const pdfBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(pdfBuffer);
    if (!pdfData.text || !pdfData.text.trim()) {
      return res.status(400).json({
        status: 400,
        message: "PDF has no extractable text (scanned PDF)"
      });
    }
    const paragraphs = pdfData.text
      .split("\n")
      .filter(Boolean)
      .map(line => new Paragraph(line));
    const doc = new Document({
      sections: [{ children: paragraphs }]
    });
    const wordFileName = `pdf-to-word-${Date.now()}.docx`;
    const wordPath = path.join("uploads", "word", wordFileName);
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(wordPath, buffer);
    res.status(200).json({
      status: 200,
      message: "PDF converted to Word successfully",
      wordFile: wordFileName,
      path: wordPath
    });
  } catch (err) {
    console.error("PDF to WORD ERROR:", err);
    res.status(500).json({
      status: 500,
      message: "PDF to Word conversion failed"
    });
  }
});

// html to pdf conversion
router.post("/html-to-pdf", upload.single("html"), async(req, res)=>{
  try{
    if(!req.file){
      return res.status(400).json({
        status: 400,
        message: "HTML file is required"
      });
    }
    const htmlPath = await path.resolve(req.file.path);
    const pdfFileName = `html-to-pdf-${Date.now()}.pdf`;
    const pdfPath = path.join("uploads", "pdf", pdfFileName);
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(`file://${htmlPath}`,{
      waitUntil: "networkidle0"
    });
    await page.pdf({
      path:pdfPath,
      format:"A4",
      printBackground: true
    });
    await browser.close();
    res.status(200).json({
      status:200,
      message:"HTML converted to PDF successfully",
      pdfFile: pdfFileName,
      path: pdfPath,
    });
  } catch (error){
    console.error("HTML to WORD", err);
    res.status(500).json({
      status: 500,
      message: "HTML to word conversion Failed"
    });
  }
});

console.log("UPLOAD TYPE:", typeof upload);
console.log("UPLOAD KEYS:", Object.keys(upload));

module.exports = router;

