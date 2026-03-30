const User = require('../models/User');
const Booking = require('../models/Booking');
const Bus = require('../models/Bus');
const Payment = require('../models/Payment');

// @GET /api/admin/stats
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalBookings, totalBuses, payments] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Booking.countDocuments(),
      Bus.countDocuments({ isActive: true }),
      Payment.find({ status: 'success' }),
    ]);

    const totalRevenue = payments.reduce((acc, p) => acc + p.amount, 0);
    const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
    const pendingBookings = await Booking.countDocuments({ status: 'pending' });
    const cancelledBookings = await Booking.countDocuments({ status: 'cancelled' });

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalBookings,
        totalBuses,
        totalRevenue,
        confirmedBookings,
        pendingBookings,
        cancelledBookings,
      },
    });
  } catch (err) { next(err); }
};

// @GET /api/admin/users
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, users });
  } catch (err) { next(err); }
};

// @PATCH /api/admin/users/:id/toggle
exports.toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'blocked'}`, user });
  } catch (err) { next(err); }
};

// @GET /api/admin/bookings
exports.getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email phone')
      .populate('bus', 'name type perSeatPrice')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (err) { next(err); }
};

// @PATCH /api/admin/bookings/:id/status
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, booking });
  } catch (err) { next(err); }
};
