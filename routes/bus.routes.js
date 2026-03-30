const express = require('express');
const router = express.Router();
const {
  getAllBuses, searchBuses, getSingleBus,
  getSeatAvailability, createBus, updateBus, deleteBus,
} = require('../controllers/bus.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.get('/', getAllBuses);
router.get('/search', searchBuses);
router.get('/:id', getSingleBus);
router.get('/:id/seats', getSeatAvailability);

// Admin only
router.post('/', protect, adminOnly, createBus);
router.put('/:id', protect, adminOnly, updateBus);
router.delete('/:id', protect, adminOnly, deleteBus);

module.exports = router;
