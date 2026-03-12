const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireAuth } = require('../middleware/auth');

// Simple admin check middleware
const requireAdmin = (req, res, next) => {
    if (req.user?.role !== 'ADMIN') return res.status(403).json({ message: 'Forbidden' });
    next();
};

router.use(requireAuth);
router.use(requireAdmin);

router.get('/analytics', adminController.getAnalytics);
router.get('/users', adminController.listUsers);
router.delete('/users/:id', adminController.moderateUser);
router.delete('/designs/:id', adminController.moderateDesign);

module.exports = router;
