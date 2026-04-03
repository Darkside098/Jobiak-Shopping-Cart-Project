//auth.test.js
/*const request = require("supertest");
const express = require("express");
require("./setup");

const authRoutes = require("../routes/authRoutes");

const app = express();
app.use(express.json());
app.use("/auth", authRoutes);


describe("AUTH ROUTES", () => {
  const username = "testuser_" + Date.now();
  const password = "Test@123";
  let currentUsername = username;

  test("Signup user", async () => {
    const res = await request(app).post("/auth/signup").send({
      username,
      email: `${username}@mail.com`,
      password
    });

    expect(res.status).toBe(200);
  });

  test("Login user", async () => {
    const res = await request(app).post("/auth/login").send({
      username,
      password
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test("Update profile", async () => {
  const newUsername = currentUsername + "_updated";

  const res = await request(app).put("/auth/update-profile").send({
    username: currentUsername,
    newUsername
  });

  expect(res.status).toBe(200);
  currentUsername = newUsername;
});

  test("Delete user", async () => {
  const res = await request(app)
    .delete(`/auth/delete/${currentUsername}`);
    
  expect(res.status).toBe(200);
  expect(res.body.message).toBe("Account deleted successfully");
});


  test("Logout user", async () => {
    const res = await request(app).post("/auth/logout");

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Logout successful.");
  });
});*/

