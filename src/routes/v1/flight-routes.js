const express = require('express');
const { FlightController } = require('../../controllers');
const { FlightMiddlewares, AuthMiddlewares } = require('../../middlewares');
const router = express.Router();

router.post('/', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, FlightMiddlewares.validateCreateRequest, FlightController.createFlight);

router.get('/', FlightController.getAllFlights);

router.get('/:id', FlightController.getFlight);

router.patch('/:id', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, FlightMiddlewares.validateUpdateFlightStatus, FlightController.updateFlight);

router.delete('/:id', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, FlightController.destroyFlight);

module.exports = router;
