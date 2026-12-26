const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');

function validateCreateRequest(req, res, next) {
    if (!req.body.bookingId) {
        ErrorResponse.message = 'Something went wrong while processing the payment';
        ErrorResponse.error = { explanation: 'bookingId not found in the incoming request' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    next();
}

module.exports = {
    validateCreateRequest
};
