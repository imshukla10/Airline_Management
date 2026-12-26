const express = require('express');
const { AirportController } = require('../../controllers');
const { AirportMiddlewares, AuthMiddlewares } = require('../../middlewares');
const router = express.Router();

router.post('/', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AirportMiddlewares.validateCreateRequest, AirportController.createAirport);

router.get('/', AirportController.getAirports);

router.get('/:id', AirportController.getAirport);

router.delete('/:id', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AirportController.destroyAirport);

router.patch('/:id', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AirportController.updateAirport);

module.exports = router;
