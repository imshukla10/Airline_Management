const express = require('express');
const {AirplaneController} = require('../../controllers');
const {AirplaneMiddlewares, AuthMiddlewares} = require('../../middlewares')
const router = express.Router();

router.post('/', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AirplaneMiddlewares.validateCreateRequest, AirplaneController.createAirplane);

router.get('/', AirplaneController.getAirplanes);

router.get('/:id', AirplaneController.getAirplane);

router.delete('/:id', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AirplaneController.destroyAirplane);

router.patch('/:id', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AirplaneController.updateAirplane);

module.exports = router;