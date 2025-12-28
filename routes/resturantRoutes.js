const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { createResturantController, getAllResturantsController, getResturantByIdController, deleteResturantController} = require('../controllers/resturantController');
const router = express.Router();


// routes
// create resturant
router.post('/create-resturant', authMiddleware, createResturantController)

// get resturants
router.get('/get-resturants', getAllResturantsController)

// get by Id
router.get('/get-resturant/:id',getResturantByIdController )

// delete resturant
router.delete('/delete-resturant/:id', authMiddleware, deleteResturantController)

module.exports = router;