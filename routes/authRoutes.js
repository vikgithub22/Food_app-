const express = require('express');
const router = express.Router();
// const { registerUser, loginUser } = require('../controllers/authController');
const { registerUser,loginController } = require('../controllers/authController');

// Register route || POST

router.post('/register', registerUser);

// Login route || POST
router.post('/login', loginController);
module.exports = router;