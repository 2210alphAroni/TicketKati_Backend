const Booking = require('../models/Booking');
const Bus = require('../models/Bus');
const { sendEmail, bookingConfirmationEmail } = require('../utils/sendEmail');

// @POST /api/bookings
exports.createBooking = async (req, res, next) => {
  try {
    const { busId, from, to, fromName, toName, journeyDate, journeyTime, seats, paymentMethod } = req.body;

    const bus = await Bus.findById(busId);
    if (!bus) return res.status(404).json({ success: false, message: 'Bus not found' });

    // Check seat availability
    const existing = await Booking.find({
      bus: busId,
      journeyDate,
      journeyTime,
      status: { $ne: 'cancelled' },
      seats: { $in: seats },
    });

    if (existing.length > 0) {
      const takenSeats = existing.flatMap(b => b.seats).filter(s => seats.includes(s));
      return res.status(400).json({ success: false, message: `Seats ${takenSeats.join(', ')} are already booked` });
    }

    const totalAmount = bus.perSeatPrice * seats.length;

    const booking = await Booking.create({
      user: req.user._id,
      bus: busId,
      from,
      to,
      fromName,
      toName,
      journeyDate,
      journeyTime,
      seats,
      totalAmount,
      paymentMethod: paymentMethod || 'pending',
      status: 'pending',
      paymentStatus: 'unpaid',
    });

    await booking.populate('bus');

    res.status(201).json({ success: true, booking });
  } catch (err) { next(err); }
};

// @GET /api/bookings/my
exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('bus')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) { next(err); }
};

// @GET /api/bookings/:id
exports.getSingleBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('bus').populate('user', 'name email phone');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    res.json({ success: true, booking });
  } catch (err) { next(err); }
};

// @PATCH /api/bookings/:id/cancel
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Already cancelled' });
    }
    booking.status = 'cancelled';
    await booking.save();
    res.json({ success: true, message: 'Booking cancelled', booking });
  } catch (err) { next(err); }
};

// ADMIN
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .populate('bus', 'name type')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) { next(err); }
};
