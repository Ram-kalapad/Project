const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendationController');

router.get('/:memberId', recommendationController.getRecommendations);

module.exports = router;
