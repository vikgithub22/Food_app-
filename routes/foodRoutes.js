const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  createFoodController,
  getAllFoodsController,
  getFoodByIdController,
  getFoodByResturantController,
  updateFoodController,
  deleteFoodController,
} = require("../controllers/foodController");
const router = express.Router();

// routes

// Create a new food item
router.post("/create-food", authMiddleware, createFoodController);

// get all foods
router.get("/get-foods", getAllFoodsController);

// get food by id
router.get("/get-food/:id", getFoodByIdController);

// get food by resturant id
router.get("/get-foodByResturant/:id", getFoodByResturantController);

// update food item
router.put("/update-food/:id", authMiddleware, updateFoodController);

// delete food item
router.delete("/delete-food/:id",  deleteFoodController);

module.exports = router;
