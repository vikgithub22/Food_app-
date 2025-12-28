const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { createCategoryController, getAllCategoriesController, updateCatController, deleteCatController } = require('../controllers/categoryController');
const router = express.Router();


// routes
// create category
router.post('/create-category', authMiddleware, createCategoryController)

// Get all categories
router.get('/categories', getAllCategoriesController)

// Update category
router.put('/update-category/:id', authMiddleware, updateCatController);

// Delete Category
router.delete('/delete-category/:id', authMiddleware, deleteCatController );


module.exports = router;