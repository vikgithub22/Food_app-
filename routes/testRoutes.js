const express = require('express');
const { testUserController } = require('../controllers/testController');

//router Objects
const router = express.Router();

// routes GET | POST | DELETE
router.get('/test-user', testUserController)

// export
module.exports = router