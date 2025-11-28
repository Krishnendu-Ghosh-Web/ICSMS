const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Get all sports' });
});

router.post('/', protect, authorize('admin'), (req, res) => {
  res.json({ success: true, message: 'Create new sport' });
});

module.exports = router;