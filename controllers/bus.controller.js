const Bus = require('../models/Bus');
const Booking = require('../models/Booking');

// @GET /api/buses
exports.getAllBuses = async (req, res, next) => {
  try {
    const buses = await Bus.find({ isActive: true });
    res.json({ success: true, count: buses.length, buses });
  } catch (err) { next(err); }
};

// @GET /api/buses/search?from=dhaka&to=chittagong&date=2024-01-01
exports.searchBuses = async (req, res, next) => {
  try {
    const { from, to, date } = req.query;
    if (!from || !to) return res.status(400).json({ success: false, message: 'from and to are required' });
    if (from === to) return res.status(400).json({ success: false, message: 'Origin and destination must differ' });

    const buses = await Bus.find({
      isActive: true,
      routes: { $all: [from, to] },
    });

    res.json({ success: true, count: buses.length, date, from, to, buses });
  } catch (err) { next(err); }
};

// @GET /api/buses/:id
exports.getSingleBus = async (req, res, next) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) return res.status(404).json({ success: false, message: 'Bus not found' });
    res.json({ success: true, bus });
  } catch (err) { next(err); }
};

// @GET /api/buses/:id/seats?date=&time=
exports.getSeatAvailability = async (req, res, next) => {
  try {
    const { date, time } = req.query;
    const bus = await Bus.findById(req.params.id);
    if (!bus) return res.status(404).json({ success: false, message: 'Bus not found' });

    // Get booked seats for this bus on this date/time
    const bookings = await Booking.find({
      bus: req.params.id,
      journeyDate: date,
      journeyTime: time,
      status: { $ne: 'cancelled' },
    });

    const bookedSeats = bookings.flatMap(b => b.seats);

    // Build seat map
    const seats = [];
    for (let i = 1; i <= bus.totalSeats; i++) {
      seats.push({
        number: i,
        status: bookedSeats.includes(i) ? 'booked' : 'available',
      });
    }

    res.json({ success: true, totalSeats: bus.totalSeats, bookedSeats, seats });
  } catch (err) { next(err); }
};

// ADMIN
exports.createBus = async (req, res, next) => {
  try {
    const bus = await Bus.create(req.body);
    res.status(201).json({ success: true, bus });
  } catch (err) { next(err); }
};

exports.updateBus = async (req, res, next) => {
  try {
    const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!bus) return res.status(404).json({ success: false, message: 'Bus not found' });
    res.json({ success: true, bus });
  } catch (err) { next(err); }
};

exports.deleteBus = async (req, res, next) => {
  try {
    await Bus.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Bus deactivated' });
  } catch (err) { next(err); }
};
