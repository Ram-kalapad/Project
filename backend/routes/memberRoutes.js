const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

router.get('/', memberController.getMembers);
router.post('/', memberController.addMember);
router.put('/:id', memberController.editMember);
router.delete('/:id', memberController.deleteMember);
router.put('/:id/status', memberController.toggleStatus);

module.exports = router;
