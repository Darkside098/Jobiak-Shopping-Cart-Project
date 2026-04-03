//authRoutes.js
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDb } = require("../db");
const logger = require("../winstonmodule");

/* OPEN SIGNUP PAGE */
router.get("/signup", (req, res) => {
  res.render("signup");
});

/* SIGNUP */
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;
  const db = getDb();
  logger.info(`Signup attempt for username: ${username}`);
  if (!username || !email || !password) {
    logger.warn(" 400 Signup failed - missing fields");
    return res.status(400).json({ 
      status: 400,
      message: "All fields are required" });
  }
  const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
  if (!specialCharRegex.test(password)) {
    logger.warn(`400 Weak password attempt for username: ${username}`);
    return res.status(400).json({ 
      status: 400,
      message: "Password must contain at least one special character" });
  }
  const existingUser = await db.collection("users").findOne({
    $or: [{ username }, { email }]
  });
  if (existingUser) {
    logger.warn(`400 User already exists: ${username}`);
    return res.status(400).json({ 
      status: 400,
      message: "User already exists" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  await db.collection("users").insertOne({
    username,
    email,
    password: hashedPassword
  });
  logger.info(`200 Signup successful for username: ${username}`);
  res.redirect("/auth/login");
});

router.get("/login", (req, res) => {
  res.render("login");
});

/* LOGIN */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const db = getDb();
  logger.info(`400 Login attempt for username: ${username}`);
  if (!username || !password) {
    return res.status(400).json({ 
      status: 400,
      message: "Username and Password were required" });
  }
  const user = await db.collection("users").findOne({ username });
  if (!user) {
    logger.warn(` 404 User not found: ${username}`);
    return res.status(404).json({ 
      status: 404,
      message: "User not Found" });
  }
  const ispasswordMatch = await bcrypt.compare(password, user.password);
  if (!ispasswordMatch) {
    logger.warn(`401 Invalid password for username: ${username}`);
    return res.status(401).json({ 
      status: 401,
      message: "Password Invalid" });
  }
  const token = jwt.sign(
    { userId: user._id, username: user.username },
    "secretKey",
    { expiresIn: "1d" }
  );
  
  logger.info(`Login successful for username: ${username}`);

  res.json({
  message:"Login successful",
  token
  });
});

router.get("/delete-account", (req,res)=>{
res.render("deleteAccount");
});

/* DELETE ACCOUNT */
router.delete("/delete/:username", async (req, res) => {
  const { username } = req.params;
  const db = getDb();
  const user = await db.collection("users").findOne({ username });
  if (!user) {
    logger.warn(`404 Delete failed - user not found: ${username}`);
    return res.status(404).json({ 
      status: 404,
      message: "User not Found" });
  }
  await db.collection("users").deleteOne({ username });
  logger.info(`Account deleted for username: ${username}`);
  res.json({ message: "Account deleted successfully" });
});

router.get("/update-profile", (req,res)=>{
res.render("updateProfile");
});

/* UPDATE USERNAME / PASSWORD / EMAIL */
router.put("/update-profile", async (req, res) => {
    const { username, newUsername, oldPassword, newPassword, newEmail } = req.body;
    const db = getDb();
    if (!username) {
        return res.status(400).json({ message: "Username is required" });
    }
    const user = await db.collection("users").findOne({ username });
    if (!user) {
        return res.status(404).json({ 
          status: 404,
          message: "User not found" });
    }
    let updateFields = {};
    // Update username
    if (newUsername) {
        updateFields.username = newUsername;
    }
    // Update email
    if (newEmail) {
        updateFields.email = newEmail;
    }
    // Update password
    if (oldPassword && newPassword) {
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(401).json({ 
              status: 401,
              message: "Old password is incorrect" });
        }
        const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
        if (!specialCharRegex.test(newPassword)) {
            return res.status(400).json({
                status: 400,
                message: "New password must contain at least one special character"
            });
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        updateFields.password = hashedPassword;
    }
    if (Object.keys(updateFields).length === 0) {
        return res.status(400).json({ 
          status:400,
          message: "Nothing to update" });
    }
    await db.collection("users").updateOne(
        { username },
        { $set: updateFields }
    );
    res.json({ message: "Profile updated successfully" });
});

/* LOGOUT */
router.post("/logout", (req, res) => {
  logger.info("200 User logged out");
  res.json({ message: "Logout successful." });
});

module.exports = router;
