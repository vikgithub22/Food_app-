const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  placeOrderController,
  orderStatusController,
} = require("../controllers/orderController");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

// routes
// place order
router.post("/place-order", authMiddleware, placeOrderController);

// order status
router.post(
  "/order-status/:id",
  authMiddleware,
  adminMiddleware,
  orderStatusController
);

module.exports = router;
