const express = require('express');
const { getUserController, updateUserController,resetPasswordController,updatePasswordController, deleteUserController } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();

// routes
// GET USER || GET

router.get('/getUser',authMiddleware, getUserController)

// Update User Route 
router.put('/updateUser',authMiddleware,updateUserController)

// Password Update Route
router.post('/updatePassword',authMiddleware,updatePasswordController)

// RESET PASSWORD ROUTE
router.post ('/resetPassword', authMiddleware,resetPasswordController)

// DELETE USER ROUTE
router.delete('/deleteUser/:id',authMiddleware, deleteUserController)


module.exports = router;