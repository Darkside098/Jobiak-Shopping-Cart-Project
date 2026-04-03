// server.js
const express = require("express");
const exphbs = require("express-handlebars");
const path = require("path");

const { connectDB } = require("./db");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const htmlRoutes = require("./routes/htmlRoutes");

const app = express();

/*Hndlebars SETUP */
app.engine("hbs", exphbs.engine({
  extname: "hbs",
  defaultLayout: "main",
  layoutsDir: path.join(__dirname, "views/layouts"),
  partialsDir: path.join(__dirname, "views/partials")
}));
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

//
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.use("/auth", authRoutes);
app.use("/html", htmlRoutes);


/*app.use("/uploads", express.static("uploads"));
app.use((req, res, next) => {
  if (req.method === "GET") return next();
  express.json()(req, res, next);
});*/

/*Frontend Route*/
const {getDb} = require("./db");

app.get("/", async(req, res) => {
  
  const db = getDb();
  const products = await db.collection("products").find().toArray();

  res.render("home", { products });
});

if (process.env.NODE_ENV !== "test") {
  connectDB().then(() => {
    app.listen(2322, () => {
      console.log("Server running on port 2322");
    });
  });
}
module.exports = app;

