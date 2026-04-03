// cart.test.js
/*const request = require("supertest");
const express = require("express");
require("./setup");

const { getDb } = require("../db");
const cartRoutes = require("../routes/cartRoutes");
const authRoutes = require("../routes/authRoutes");

const app = express();
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/cart", cartRoutes);

let token;
let productId;
let cartId;

describe("CART ROUTES", () => {

  beforeAll(async () => {
    const username = "testuser_" + Date.now();
    const password = "Test@123";

    // Signup
    await request(app).post("/auth/signup").send({
      username,
      email: `${username}@mail.com`,
      password
    });

    //Login
    const loginRes = await request(app)
      .post("/auth/login")
      .send({ username, password });

    token = loginRes.body.token;

    //Insert product directly into DB (NO image upload)
    const db = getDb();
    const product = await db.collection("products").insertOne({
      name: "Product test in cart",
      price: 100,
      count: 5,
      imageUrl: "dummy.png"
    });

    productId = product.insertedId.toString();
  });

  test("Add product to cart", async () => {
    const res = await request(app)
      .post("/cart/add")
      .set("Authorization", `Bearer ${token}`)
      .send({ productId });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Product added to the cart");
  });

  test("Add product without token should fail", async () => {
    const res = await request(app)
      .post("/cart/add")
      .send({ productId });

    expect(res.status).toBe(401);
  });

  test("Get cart items", async () => {
    const res = await request(app)
      .get("/cart")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.cart)).toBe(true);

    cartId = res.body.cart[0]._id;
  });

  test("Remove cart item", async () => {
    const res = await request(app)
      .delete(`/cart/remove/${cartId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Item removed from cart successfully");
  });

  test("Checkout empty cart should fail", async () => {
    const res = await request(app)
      .post("/cart/checkout")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Cart is empty");
  });

});*/


