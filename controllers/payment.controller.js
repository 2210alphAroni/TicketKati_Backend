const SSLCommerzPayment = require('sslcommerz-lts');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const { sendEmail, bookingConfirmationEmail } = require('../utils/sendEmail');

const store_id = process.env.SSLCOMMERZ_STORE_ID;
const store_passwd = process.env.SSLCOMMERZ_STORE_PASSWORD;
const is_live = process.env.SSLCOMMERZ_IS_LIVE === 'true';

// @POST /api/payment/initiate
exports.initiatePayment = async (req, res, next) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId).populate('bus').populate('user');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.paymentStatus === 'paid') return res.status(400).json({ success: false, message: 'Already paid' });

    const transactionId = 'TXN-' + Date.now().toString(36).toUpperCase();

    const data = {
      total_amount: booking.totalAmount,
      currency: 'BDT',
      tran_id: transactionId,
      success_url: `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/payment/success`,
      fail_url: `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/payment/fail`,
      cancel_url: `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/payment/cancel`,
      ipn_url: `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/payment/ipn`,
      shipping_method: 'NO',
      product_name: `Bus Ticket - ${booking.bus.name}`,
      product_category: 'Bus Ticket',
      product_profile: 'general',
      cus_name: booking.user.name,
      cus_email: booking.user.email,
      cus_add1: 'Bangladesh',
      cus_city: 'Dhaka',
      cus_country: 'Bangladesh',
      cus_phone: booking.user.phone,
      ship_name: booking.user.name,
      ship_add1: 'Bangladesh',
      ship_city: 'Dhaka',
      ship_country: 'Bangladesh',
    };

    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    const apiResponse = await sslcz.init(data);

    if (apiResponse?.GatewayPageURL) {
      // Save payment record
      await Payment.create({
        booking: booking._id,
        user: req.user._id,
        amount: booking.totalAmount,
        transactionId,
        sslSessionKey: apiResponse.sessionkey,
        status: 'initiated',
      });

      // Update booking with transactionId
      booking.transactionId = transactionId;
      await booking.save();

      res.json({ success: true, url: apiResponse.GatewayPageURL });
    } else {
      res.status(500).json({ success: false, message: 'Failed to initiate payment' });
    }
  } catch (err) { next(err); }
};

// @POST /api/payment/success  (SSLCommerz redirects here)
exports.paymentSuccess = async (req, res, next) => {
  try {
    const { tran_id, val_id, status } = req.body;

    if (status !== 'VALID') {
      return res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
    }

    // Validate with SSLCommerz
    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
    const validation = await sslcz.validate({ val_id });

    if (validation?.status !== 'VALID') {
      return res.redirect(`${process.env.FRONTEND_URL}/payment-failed`);
    }

    // Update booking
    const booking = await Booking.findOne({ transactionId: tran_id }).populate('bus').populate('user');
    if (booking) {
      booking.status = 'confirmed';
      booking.paymentStatus = 'paid';
      await booking.save();

      // Update payment record
      await Payment.findOneAndUpdate(
        { transactionId: tran_id },
        { status: 'success', gatewayResponse: validation }
      );

      // Send confirmation email
      try {
        const emailData = bookingConfirmationEmail(booking.user, booking, booking.bus);
        await sendEmail(emailData);
      } catch (emailErr) {
        console.log('Email failed:', emailErr.message);
      }
    }

    res.redirect(`${process.env.FRONTEND_URL}/my-tickets?success=true&booking=${booking?.bookingId}`);
  } catch (err) { next(err); }
};

// @POST /api/payment/fail
exports.paymentFail = async (req, res, next) => {
  try {
    const { tran_id } = req.body;
    await Payment.findOneAndUpdate({ transactionId: tran_id }, { status: 'failed' });
    res.redirect(`${process.env.FRONTEND_URL}/payment?failed=true`);
  } catch (err) { next(err); }
};

// @POST /api/payment/cancel
exports.paymentCancel = async (req, res, next) => {
  try {
    const { tran_id } = req.body;
    await Payment.findOneAndUpdate({ transactionId: tran_id }, { status: 'cancelled' });
    res.redirect(`${process.env.FRONTEND_URL}/payment?cancelled=true`);
  } catch (err) { next(err); }
};

// @POST /api/payment/ipn  (IPN webhook from SSLCommerz)
exports.paymentIPN = async (req, res, next) => {
  try {
    const { tran_id, status, val_id } = req.body;
    if (status === 'VALID') {
      const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
      const validation = await sslcz.validate({ val_id });
      if (validation?.status === 'VALID') {
        await Booking.findOneAndUpdate(
          { transactionId: tran_id },
          { status: 'confirmed', paymentStatus: 'paid' }
        );
        await Payment.findOneAndUpdate(
          { transactionId: tran_id },
          { status: 'success', gatewayResponse: validation }
        );
      }
    }
    res.status(200).send('IPN received');
  } catch (err) { next(err); }
};
