// product.test.js
/*const request = require("supertest");
require("./setup");
const app = require("../server");
const { single } = require("../multermodule");
const { writeFileAsync, read, readFile, utils } = require("xlsx");
const { Packer, Paragraph, TableRow } = require("docx");
const { convert } = require("libreoffice-convert");
const { launch } = require("puppeteer-core");

// MOCK DB 
jest.mock("../db", () => ({
  getDb: () => ({
    collection: () => ({
      insertOne: jest.fn(),
      insertMany: jest.fn(),
      find: () => ({
        toArray: jest.fn().mockResolvedValue([])
      })
    })
  })
}));

// MOCK MULTER 
jest.mock("../multermodule", () => ({
  single: () => (req, res, next) => {
    req.file = {
      filename: "test.file",
      path: "uploads/test.file"
    };
    next();
  }
}));

// MOCK FS 
jest.mock("fs", () => {
  const actualFs = jest.requireActual("fs");
  return {
    ...actualFs,
    readFileSync: jest.fn(() => Buffer.from("test")),
    writeFileSync: jest.fn(),
    existsSync: jest.fn(() => true)
  };
});

//MOCK XLSX 
jest.mock("xlsx", () => ({
  readFile: jest.fn(() => ({
    SheetNames: ["Sheet1"],
    Sheets: { Sheet1: {} }
  })),
  utils: {
    sheet_to_json: jest.fn(() => [["name", "price"], ["Pen", 10]])
  }
}));

// MOCK DOCX 
jest.mock("docx", () => ({
  Document: jest.fn(),
  Packer: {
    toBuffer: jest.fn(() => Promise.resolve(Buffer.from("docx")))
  },
  Paragraph: jest.fn(),
  Table: jest.fn(),
  TableRow: jest.fn(),
  TableCell: jest.fn()
}));

// MOCK LIBREOFFICE 
jest.mock("libreoffice-convert", () => ({
  convert: (input, ext, opts, cb) => cb(null, Buffer.from("pdf"))
}));

// MOCK PDF PARSE 
jest.mock("pdf-parse", () =>
  jest.fn(() =>
    Promise.resolve({
      text: "Hello pdf\nSecond line"
    })
  )
);
// MOCK PUPPETEER 
jest.mock("puppeteer", () => ({
  launch: jest.fn(async () => ({
    newPage: jest.fn(() => ({
      goto: jest.fn(),
      pdf: jest.fn()
    })),
    close: jest.fn()
  }))
}));

describe("PRODUCT ROUTES", ()=>{
  test("Add product successfully", async()=> {
    const res = await request(app)
      .post("/products")
      .send({
        name: "Test Product",
        price: 100,
        count: 5
      });
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Product successfully added to db");
  });

  test("Fail when name is missing", async ()=>{
    const res = await request(app)
      .post("/products")
      .send({
        price: 100,
        count: 5
      });
    expect(res.status).toBe(400);
  });

  test("Fail when price is missing", async ()=>{
    const res = await request(app)
      .post("/products")
      .send({
        name: "Product",
        count: 5
      });
    expect(res.status).toBe(400);
  });

  test("Fail when count is missing", async ()=>{
    const res = await request(app)
      .post("/products")
      .send({
        name: "Product",
        price: 100
      });
    expect(res.status).toBe(400);
  });

  test("Get all products", async () => {
    const res = await request(app).get("/products");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("Bulk add products successfully", async() => {
    const res = await request(app)
      .post("/products/bulk")
      .send([
        { name: "P1", price: 50, count: 2, imageUrl: "a.png" },
        { name: "P2", price: 100, count: 3, imageUrl: "b.png" }
      ]);
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(2);
  });

  test("Fail when bulk body is not array", async() => {
    const res = await request(app)
      .post("/products/bulk")
      .send({});
    expect(res.status).toBe(400);
  });

  test("Fail when bulk array is empty", async () => {
    const res = await request(app)
      .post("/products/bulk")
      .send([]);
    expect(res.status).toBe(400);
  });

  test("Fail when one bulk product is invalid", async()=>{
    const res = await request(app)
      .post("/products/bulk")
      .send([{ name: "P1", price: 50, count: 2 }]);
    expect(res.status).toBe(400);
  });
});

describe("File Conversion", ()=>{
  test("Upload excel File", async() => {
    const res = await request(app).post("/products/upload-excel");
    expect(res.status).toBe(200);
    expect(res.body.inserted).toBeGreaterThan(0);
  });

  test("Excel to Word conversion", async() => {
    const res = await request(app).post("/products/excel-to-word");
    expect(res.status).toBe(200);
    expect(res.body.wordFile).toContain(".docx");
  });

  test("word to pdf conversion", async() =>{
    const res = await request(app)
    .post("/products/word-to-pdf")
    .send({wordFile: "sample.docx"});
    expect(res.status).toBe(200);
    expect(res.body.pdfFile).toContain(".pdf");
  });

  test("PDF to Word conversion", async() =>{
    const res = await request(app).post("/products/pdf-to-word");
    expect(res.status).toBe(200);
    expect(res.body.wordFile).toContain(".docx");
  });

  test("HTML to Pdf conversion", async()=>{
    const res = await request(app).post("/products/html-to-pdf");
    expect(res.status).toBe(200);
    expect(res.body.pdfFile).toContain(".pdf");
  });
});*/



