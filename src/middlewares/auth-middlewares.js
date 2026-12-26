const { StatusCodes } = require('http-status-codes');
const { ErrorResponse } = require('../utils/common');
const { UserService } = require('../services');

function validateAuthRequest(req, res, next) {
    if (!req.body.email) {
        ErrorResponse.message = 'Something went wrong while authenticating';
        ErrorResponse.error = { explanation: 'Email not found in the incoming request' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    if (!req.body.password) {
        ErrorResponse.message = 'Something went wrong while authenticating';
        ErrorResponse.error = { explanation: 'Password not found in the incoming request' };
        return res.status(StatusCodes.BAD_REQUEST).json({ ErrorResponse });
    }
    next();
}

async function checkAuth(req, res, next) {
    try {
        const token = req.headers['x-access-token'] || (req.headers['authorization'] && req.headers['authorization'].split(' ')[1]);
        if (!token) {
            ErrorResponse.message = 'Authentication required';
            ErrorResponse.error = { explanation: 'Access token missing' };
            return res.status(StatusCodes.UNAUTHORIZED).json({ ErrorResponse });
        }

        const userPayload = await UserService.verifyToken(token);
        req.user = userPayload;
        next();
    } catch (error) {
        ErrorResponse.message = 'Authentication failed';
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.UNAUTHORIZED).json({ ErrorResponse });
    }
}

function isAdmin(req, res, next) {
    if (!req.user || req.user.role !== 'admin') {
        ErrorResponse.message = 'Unauthorized action';
        ErrorResponse.error = { explanation: 'User is not authorized for this request (requires admin role)' };
        return res.status(StatusCodes.FORBIDDEN).json({ ErrorResponse });
    }
    next();
}

module.exports = {
    validateAuthRequest,
    checkAuth,
    isAdmin
};
