const categoryModel = require("../models/categoryModel");

const createCategoryController = async (req, res) => {
   try {
    const { title, imageUrl } = req.body;
    // validation
    if (!title) {
      return res.status(400).send({
        success: false,
        message: 'Title is required'
      });
    }
    const category = new categoryModel({ title, imageUrl });
    await category.save();
    res.status(201).send({
      success: true,
      message: 'Category created successfully',
      category
    });
   } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: 'Error in Category',
      error
    });
    
   }
 }

 module.exports = { createCategoryController };