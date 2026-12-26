const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');

function validateCreateRequest(req, res, next) {
    if (!req.body.flightId) {
        ErrorResponse.message = 'Something went wrong while creating the booking';
        ErrorResponse.error = { explanation: 'flightId not found in the incoming request' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }

    if (!req.body.passengers || !Array.isArray(req.body.passengers) || req.body.passengers.length === 0) {
        ErrorResponse.message = 'Something went wrong while creating the booking';
        ErrorResponse.error = { explanation: 'passengers list must be a non-empty array' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }

    for (let i = 0; i < req.body.passengers.length; i++) {
        const p = req.body.passengers[i];
        const requiredFields = ['seatId', 'firstName', 'lastName', 'gender', 'age'];
        for (const field of requiredFields) {
            if (p[field] === undefined || p[field] === null || p[field] === '') {
                ErrorResponse.message = 'Something went wrong while creating the booking';
                ErrorResponse.error = { explanation: `${field} not found or invalid for passenger at index ${i}` };
                return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
            }
        }
        if (!['M', 'F', 'O'].includes(p.gender)) {
            ErrorResponse.message = 'Something went wrong while creating the booking';
            ErrorResponse.error = { explanation: `Invalid gender for passenger at index ${i}. Allowed values: M, F, O` };
            return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
        }
    }

    next();
}

module.exports = {
    validateCreateRequest
};
