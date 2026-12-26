const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');

function validateCreateRequest(req, res, next) {
    if (!req.body.name) {
        ErrorResponse.message = 'Something went wrong while creating the airport';
        ErrorResponse.error = { explanation: 'Name not found in the incoming request' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    if (!req.body.code) {
        ErrorResponse.message = 'Something went wrong while creating the airport';
        ErrorResponse.error = { explanation: 'Airport Code not found in the incoming request' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    if (!req.body.city) {
        ErrorResponse.message = 'Something went wrong while creating the airport';
        ErrorResponse.error = { explanation: 'City not found in the incoming request' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    next();
}

module.exports = {
    validateCreateRequest
};
