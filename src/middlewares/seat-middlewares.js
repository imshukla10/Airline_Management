const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');

function validateCreateRequest(req, res, next) {
    const requiredFields = ['airplaneId', 'row', 'col', 'seatNumber', 'type'];

    for (const field of requiredFields) {
        if (req.body[field] === undefined || req.body[field] === null || req.body[field] === '') {
            ErrorResponse.message = 'Something went wrong while creating the seat';
            ErrorResponse.error = { explanation: `${field} not found or invalid in the incoming request` };
            return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
        }
    }

    const allowedTypes = ['economy', 'premium-economy', 'business', 'first'];
    if (!allowedTypes.includes(req.body.type)) {
        ErrorResponse.message = 'Something went wrong while creating the seat';
        ErrorResponse.error = { explanation: `Invalid seat type. Allowed values are: ${allowedTypes.join(', ')}` };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }

    next();
}

module.exports = {
    validateCreateRequest
};
