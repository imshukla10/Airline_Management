const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');

function validateCreateRequest(req, res, next) {
    const requiredFields = [
        'flightNumber',
        'airplaneId',
        'departureAirportId',
        'arrivalAirportId',
        'departureTime',
        'arrivalTime',
        'price'
    ];

    for (const field of requiredFields) {
        if (req.body[field] === undefined || req.body[field] === null || req.body[field] === '') {
            ErrorResponse.message = 'Something went wrong while creating the flight';
            ErrorResponse.error = { explanation: `${field} not found or invalid in the incoming request` };
            return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
        }
    }

    if (new Date(req.body.arrivalTime) <= new Date(req.body.departureTime)) {
        ErrorResponse.message = 'Something went wrong while creating the flight';
        ErrorResponse.error = { explanation: 'Arrival time must be after departure time' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }

    next();
}

function validateUpdateFlightStatus(req, res, next) {
    if (req.body.status) {
        const allowedStatuses = ['scheduled', 'active', 'delayed', 'cancelled', 'landed'];
        if (!allowedStatuses.includes(req.body.status)) {
            ErrorResponse.message = 'Something went wrong while updating flight status';
            ErrorResponse.error = { explanation: `Invalid status. Allowed values are: ${allowedStatuses.join(', ')}` };
            return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
        }
    }
    next();
}

module.exports = {
    validateCreateRequest,
    validateUpdateFlightStatus
};
