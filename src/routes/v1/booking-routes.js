const express = require('express');
const { BookingController } = require('../../controllers');
const { BookingMiddlewares, AuthMiddlewares } = require('../../middlewares');
const router = express.Router();

router.post('/', AuthMiddlewares.checkAuth, BookingMiddlewares.validateCreateRequest, BookingController.createBooking);

router.get('/history', AuthMiddlewares.checkAuth, BookingController.getBookingHistory);

router.post('/:id/cancel', AuthMiddlewares.checkAuth, BookingController.cancelBooking);

module.exports = router;
