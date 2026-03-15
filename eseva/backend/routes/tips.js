const express = require('express');
const router = express.Router();
const { submitTip, getAllTips, updateTipStatus } = require('../controllers/tipController');
const { verifyToken, isOfficer } = require('../middleware/auth');

// Tips can be submitted without login (anonymous), but we try to get user if token present
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token) {
    try {
      const jwt = require('jsonwebtoken');
      req.user = jwt.verify(token, process.env.JWT_SECRET);
    } catch (_) {
      // Ignore invalid token for optional auth
    }
  }
  next();
};

router.post('/', optionalAuth, submitTip);
router.get('/all', verifyToken, isOfficer, getAllTips);
router.put('/:id', verifyToken, isOfficer, updateTipStatus);

module.exports = router;
