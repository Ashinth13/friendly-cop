const express = require('express');
const router = express.Router();
const { sendSOS, getAllSOS, respondSOS, resolveSOS } = require('../controllers/sosController');
const { verifyToken, isOfficer } = require('../middleware/auth');

router.post('/', verifyToken, sendSOS);
router.get('/all', verifyToken, isOfficer, getAllSOS);
router.put('/:id/respond', verifyToken, isOfficer, respondSOS);
router.put('/:id/resolve', verifyToken, isOfficer, resolveSOS);

module.exports = router;
