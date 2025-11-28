const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Get all events' });
});

router.post('/', protect, authorize('admin', 'manager'), (req, res) => {
  res.json({ success: true, message: 'Create new event' });
});

module.exports = router;