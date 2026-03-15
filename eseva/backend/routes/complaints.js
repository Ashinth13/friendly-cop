const express = require('express');
const router = express.Router();
const {
  fileComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  getComplaintById,
} = require('../controllers/complaintController');
const { verifyToken, isOfficer } = require('../middleware/auth');

router.post('/', verifyToken, fileComplaint);
router.get('/my', verifyToken, getMyComplaints);
router.get('/all', verifyToken, isOfficer, getAllComplaints);
router.get('/:id', verifyToken, getComplaintById);
router.put('/:id', verifyToken, isOfficer, updateComplaintStatus);

module.exports = router;
