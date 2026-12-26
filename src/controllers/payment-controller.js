const { PaymentService } = require('../services');
const { SuccessResponse, ErrorResponse } = require('../utils/common');
const { StatusCodes } = require('http-status-codes');

async function processPayment(req, res) {
    try {
        const payment = await PaymentService.processPayment({
            bookingId: req.body.bookingId
        });
        SuccessResponse.data = payment;
        return res.status(StatusCodes.CREATED).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

module.exports = {
    processPayment
};
