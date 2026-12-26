const { UserService } = require('../services');
const { SuccessResponse, ErrorResponse } = require('../utils/common');
const { StatusCodes } = require('http-status-codes');

async function signup(req, res) {
    try {
        const user = await UserService.createUser({
            email: req.body.email,
            password: req.body.password,
            role: req.body.role
        });
        SuccessResponse.data = user;
        return res.status(StatusCodes.CREATED).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

async function signin(req, res) {
    try {
        const user = await UserService.signin({
            email: req.body.email,
            password: req.body.password
        });
        SuccessResponse.data = user;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

async function refreshToken(req, res) {
    try {
        const token = req.body.refreshToken;
        if (!token) {
            ErrorResponse.error = { explanation: 'Refresh token is required in the body' };
            return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
        }
        const response = await UserService.refreshToken(token);
        SuccessResponse.data = response;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

async function signout(req, res) {
    try {
        const token = req.body.refreshToken;
        if (!token) {
            ErrorResponse.error = { explanation: 'Refresh token is required in the body' };
            return res.status(StatusCodes.BAD_REQUEST).json(ErrorResponse);
        }
        await UserService.signout(token);
        SuccessResponse.data = { message: 'Logged out successfully' };
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

module.exports = {
    signup,
    signin,
    refreshToken,
    signout
};
