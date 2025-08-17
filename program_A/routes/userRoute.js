// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const {
 home,
 getUserById,
 searchUser,
 buildUrl
} = require('../controllers/userController');
// Basic route
router.get('/', home);
// Route parameter
router.get('/users/:id', getUserById);
// Query parameter
router.get('/search', searchUser);
// URL builder
router.get('/generate-url', buildUrl);
module.exports = router;