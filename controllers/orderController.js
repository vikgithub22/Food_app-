const orderModel = require("../models/orderModel");

// place order controller
const placeOrderController = async (req, res) => {
  try {
    const { cart, payment } = req.body;
    if (!cart || !payment) {
      return res.status(400).send({
        success: false,
        message: "Please provide all required fields",
      });
    }
    // calucation
    const total = 0;
    cart.map((i) => {
      total = total + i.price;
    });

    const newOrder = new orderModel({
      foods: cart,
      payment,
      buyer: req.userId,
    });
    await newOrder.save();

    res.status(201).send({
      success: true,
      message: "Order placed successfully",
      newOrder,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error placing order",
      error,
    });
  }
};

// change order status controller
const orderStatusController = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;
    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    if (!order) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error updating order status",
      error,
    });
  }
};

module.exports = { placeOrderController, orderStatusController };
