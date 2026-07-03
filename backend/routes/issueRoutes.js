const express = require('express');
const router = express.Router();
const issueController = require('../controllers/issueController');

router.post('/', issueController.requestIssue);
router.get('/', issueController.getIssuedBooks); 
router.put('/:id/approve', issueController.approveIssue);
router.put('/:id/reject', issueController.rejectIssue);
router.put('/:id/return', issueController.returnBook);

module.exports = router;
