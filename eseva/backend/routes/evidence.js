const express = require('express');
const router = express.Router();
const { upload, uploadEvidence, getEvidence } = require('../controllers/evidenceController');
const { verifyToken, isOfficer } = require('../middleware/auth');

router.post('/', verifyToken, isOfficer, upload.single('file'), uploadEvidence);
router.get('/:complaint_id', verifyToken, getEvidence);

module.exports = router;
