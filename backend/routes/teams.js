const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Get all teams' });
});

router.post('/', protect, authorize('admin', 'coach'), (req, res) => {
  res.json({ success: true, message: 'Create new team' });
});

module.exports = router;