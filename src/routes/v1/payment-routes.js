const express = require('express');
const { PaymentController } = require('../../controllers');
const { PaymentMiddlewares, AuthMiddlewares } = require('../../middlewares');
const router = express.Router();

router.post('/', AuthMiddlewares.checkAuth, PaymentMiddlewares.validateCreateRequest, PaymentController.processPayment);

module.exports = router;
