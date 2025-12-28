const foodModel = require("../models/foodModel");

// Create Food
const createFoodController = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      resturant,
      rating,
      ratingCount,
    } = req.body;
    // validation
    if (!title || !description || !price || !resturant) {
      return res.status(400).send({
        success: false,
        message: "Title, Description and Price are required",
      });
    }
    const food = new foodModel({
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      resturant,
      rating,
      ratingCount,
    });
    await food.save();
    res.status(201).send({
      success: true,
      message: "Food created successfully",
      food,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in creating food",
      error,
    });
  }
};

// get all foods controller
const getAllFoodsController = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    if (!foods) {
      return res.status(404).send({
        success: false,
        message: "No foods found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Foods fetched successfully",
      totalFood: foods.length,
      foods,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting foods",
      error,
    });
  }
};

// get food by id controller
const getFoodByIdController = async (req, res) => {
  try {
    const foodId = req.params.id;
    const food = await foodModel.findById(foodId);
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Food not found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Food fetched successfully",
      food,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting food by id",
      error,
    });
  }
};

// get food by resturant id controller
const getFoodByResturantController = async (req, res) => {
  try {
    const resturantId = req.params.id;
    const foods = await foodModel.find({ resturant: resturantId });
    if (!foods) {
      return res.status(404).send({
        success: false,
        message: "No foods found for this resturant",
      });
    }
    res.status(200).send({
      success: true,
      message: "Foods fetched successfully",
      totalFood: foods.length,
      foods,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting food by resturant id",
      error,
    });
  }
};

// update food controller
const updateFoodController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res.status(400).send({
        success: false,
        message: "Food ID is required",
      });
    }
    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      resturant,
      rating,
      ratingCount,
    } = req.body;
    // if (!title || !description || !price || !resturant) {
    //   return res.status(400).send({
    //     success: false,
    //     message: "Title, Description and Price are required",
    //   });
    // }
    const updatedFood = await foodModel.findByIdAndUpdate(
      foodId,
      {
        title,
        description,
        price,
        imageUrl,
        foodTags,
        category,
        code,
        isAvailable,
        resturant,
        rating,
        ratingCount,
      },
      { new: true }
    );
    if (!updatedFood) {
      return res.status(404).send({
        success: false,
        message: "Food not found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Food updated successfully",
      updatedFood,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in updating food",
      error,
    });
  }
};

// delete Food item 
const deleteFoodController = async (req, res) => {
    try {
        const foodId = req.params.id;
        if(!foodId){
            return res.status(400).send({
                success:false,
                message:"Food ID is required" ,
            })
        }
        const deletedFood = await foodModel.findByIdAndDelete(foodId);
        if(!deletedFood){
            return res.status(404).send({
                success:false,
                message:"Food not found" ,
            })
        }
        res.status(200).send({
            success:true,
            message:"Food deleted successfully" ,
            deletedFood,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in deleting food" ,
            error,
        })
    }
}

module.exports = {
  createFoodController,
  getAllFoodsController,
  getFoodByIdController,
  getFoodByResturantController,
  updateFoodController,
  deleteFoodController
};
