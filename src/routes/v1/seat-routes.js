const express = require('express');
const { SeatController } = require('../../controllers');
const { SeatMiddlewares, AuthMiddlewares } = require('../../middlewares');
const router = express.Router();

router.post('/', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, SeatMiddlewares.validateCreateRequest, SeatController.createSeat);

router.get('/flight/:flightId', SeatController.getFlightSeats);

module.exports = router;
