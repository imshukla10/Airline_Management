const express = require('express');
const router = express.Router();
const {InfoController, AirplaneController} = require('../../controllers');
const airplaneRoutes = require('./airplane-routes');
const airportRoutes = require('./airport-routes');
const authRoutes = require('./auth-routes');
const flightRoutes = require('./flight-routes');
const seatRoutes = require('./seat-routes');
const bookingRoutes = require('./booking-routes');
const paymentRoutes = require('./payment-routes');
const adminRoutes = require('./admin-routes');

router.get('/info',InfoController.info);

router.use('/airplanes',airplaneRoutes);
router.use('/airports', airportRoutes);
router.use('/auth', authRoutes);
router.use('/flights', flightRoutes);
router.use('/seats', seatRoutes);
router.use('/bookings', bookingRoutes);
router.use('/payments', paymentRoutes);
router.use('/admin', adminRoutes);

module.exports = router;