const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.post('/signup', authController.signup);
router.get('/pending', authController.getPendingUsers);
router.put('/:id/status', authController.updateUserStatus);

module.exports = router;
