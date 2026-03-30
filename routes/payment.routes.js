const express = require('express');
const router = express.Router();
const {
  initiatePayment, paymentSuccess,
  paymentFail, paymentCancel, paymentIPN,
} = require('../controllers/payment.controller');
const { protect } = require('../middleware/auth.middleware');

router.post('/initiate', protect, initiatePayment);
router.post('/success', paymentSuccess);
router.post('/fail', paymentFail);
router.post('/cancel', paymentCancel);
router.post('/ipn', paymentIPN);

module.exports = router;
