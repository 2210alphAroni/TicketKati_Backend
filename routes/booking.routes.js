const express = require('express');
const router = express.Router();
const {
  createBooking, getMyBookings, getSingleBooking,
  cancelBooking, getAllBookings,
} = require('../controllers/booking.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/:id', protect, getSingleBooking);
router.patch('/:id/cancel', protect, cancelBooking);

// Admin
router.get('/', protect, adminOnly, getAllBookings);

module.exports = router;
