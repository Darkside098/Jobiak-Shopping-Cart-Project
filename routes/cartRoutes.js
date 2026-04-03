// cartRoutes.js
const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");
const { getDb } = require("../db");
const authMiddleware = require("../middleware");
const logger = require("../winstonmodule");

router.get("/", (req,res)=>{
res.render("cart");
});

/* ADD ITEM TO CART */
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = new ObjectId(req.user.userId);
    const db = getDb();

    if (!ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product id" });
    }

    const product = await db.collection("products").findOne({
      _id: new ObjectId(productId)
    });

    if (!product) {
      return res.status(404).json({ message: "Product not Found" });
    }

    if (product.count <= 0) {
      return res.status(400).json({ message: "Out of Stock" });
    }

    const existingCartItem = await db.collection("cart").findOne({
      productId: product._id,
      userId
    });

    if (existingCartItem) {
      await db.collection("cart").updateOne(
        { productId: product._id, userId },
        { $inc: { quantity: 1 } }
      );
    } else {
      await db.collection("cart").insertOne({
        userId,
        userName: req.user.username,
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: 1
      });
    }

    await db.collection("products").updateOne(
      { _id: product._id },
      { $inc: { count: -1 } }
    );

    console.log("Cart item inserted:", product.name);
    logger.info(`Product ${productId} added to cart`);
    res.status(200).json({ message: "Product added to the cart" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});


/* GET CART ITEMS */
/* GET CART ITEMS */
router.get("/items", authMiddleware, async (req, res) => {

try{

const db = getDb();
const userId = new ObjectId(req.user.userId);

const cartItems = await db.collection("cart")
.find({ userId })
.toArray();

let totalAmount = 0;

cartItems.forEach(item=>{
totalAmount += item.price * item.quantity;
});

res.json({
cart: cartItems,
totalAmount
});

}catch(err){

console.error(err);
res.status(500).json({ message: "Failed to load cart items" });
}
});

/* REMOVE CART ITEM */
router.delete("/remove/:cartId", authMiddleware, async (req, res) => {
  try {
    const { cartId } = req.params;
    const userId = new ObjectId(req.user.userId);
    const db = getDb();

    if (!ObjectId.isValid(cartId)) {
      return res.status(400).json({ message: "Invalid cart id" });
    }

    const cartItem = await db.collection("cart").findOne({
      _id: new ObjectId(cartId),
      userId
    });

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    await db.collection("products").updateOne(
      { _id: cartItem.productId },
      { $inc: { count: cartItem.quantity } }
    );

    await db.collection("cart").deleteOne({
      _id: new ObjectId(cartId),
      userId
    });

    res.status(200).json({
      message: "Item removed from cart successfully"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* CHECKOUT */
router.post("/checkout", authMiddleware, async (req, res) => {
  try {
    const db = getDb();
    const userId = new ObjectId(req.user.userId);

    const cartItems = await db.collection("cart")
      .find({ userId })
      .toArray();

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalAmount = 0;
    cartItems.forEach(item => {
      totalAmount += item.price * item.quantity;
    });

    await db.collection("orders").insertOne({
      userId,
      username: req.user.username,
      items: cartItems,
      totalAmount,
      status: "SUCCESS",
      createdAt: new Date()
    });

    await db.collection("cart").deleteMany({ userId });

    res.status(200).json({
      message: "Checkout was successful",
      items: cartItems,
      totalAmount,
      status: "SUCCESS"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Checkout failed" });
  }
});

module.exports = router;
