const { StatusCodes } = require('http-status-codes');
const jwt = require('jsonwebtoken');
const { UserRepository, RefreshTokenRepository } = require('../repositories');
const AppError = require('../utils/errors/app-errors');
const { JWT_SECRET, JWT_REFRESH_SECRET, JWT_ACCESS_EXPIRY, JWT_REFRESH_EXPIRY } = require('../config/server-config');

const userRepository = new UserRepository();
const refreshTokenRepository = new RefreshTokenRepository();

async function createUser(data) {
    try {
        const user = await userRepository.create(data);
        const userJson = user.toJSON();
        delete userJson.password;
        return userJson;
    } catch (error) {
        if (error.name == 'SequelizeValidationError' || error.name == 'SequelizeUniqueConstraintError') {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Cannot create a new User Object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function signin(data) {
    try {
        const user = await userRepository.getUserByEmail(data.email);
        if (!user) {
            throw new AppError('No user found with the given email', StatusCodes.NOT_FOUND);
        }
        
        const isPasswordMatch = user.comparePassword(data.password);
        if (!isPasswordMatch) {
            throw new AppError('Invalid password', StatusCodes.UNAUTHORIZED);
        }

        const accessToken = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_ACCESS_EXPIRY }
        );

        const refreshToken = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_REFRESH_SECRET,
            { expiresIn: JWT_REFRESH_EXPIRY }
        );

        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 7);

        await refreshTokenRepository.create({
            token: refreshToken,
            userId: user.id,
            expiresAt: expiryDate
        });

        return {
            id: user.id,
            email: user.email,
            role: user.role,
            accessToken,
            refreshToken
        };
    } catch (error) {
        if (error instanceof AppError) throw error;
        throw new AppError('Something went wrong during signin', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function refreshToken(token) {
    try {
        const dbToken = await refreshTokenRepository.findToken(token);
        if (!dbToken) {
            throw new AppError('Invalid refresh token', StatusCodes.UNAUTHORIZED);
        }

        if (new Date() > new Date(dbToken.expiresAt)) {
            await refreshTokenRepository.deleteToken(token);
            throw new AppError('Refresh token expired', StatusCodes.UNAUTHORIZED);
        }

        const decoded = jwt.verify(token, JWT_REFRESH_SECRET);
        
        const newAccessToken = jwt.sign(
            { id: decoded.id, email: decoded.email, role: decoded.role },
            JWT_SECRET,
            { expiresIn: JWT_ACCESS_EXPIRY }
        );

        return { accessToken: newAccessToken };
    } catch (error) {
        if (error instanceof AppError) throw error;
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            throw new AppError('Invalid or expired refresh token signature', StatusCodes.UNAUTHORIZED);
        }
        throw new AppError('Something went wrong during token refresh', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function signout(token) {
    try {
        const response = await refreshTokenRepository.deleteToken(token);
        if (!response) {
            throw new AppError('Refresh token not found or already logged out', StatusCodes.NOT_FOUND);
        }
        return response;
    } catch (error) {
        if (error instanceof AppError) throw error;
        throw new AppError('Something went wrong during signout', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function verifyToken(token) {
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await userRepository.get(decoded.id);
        if (!user) {
            throw new AppError('User belonging to this token no longer exists', StatusCodes.UNAUTHORIZED);
        }
        return decoded;
    } catch (error) {
        if (error instanceof AppError) throw error;
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            throw new AppError('Invalid or expired access token', StatusCodes.UNAUTHORIZED);
        }
        throw new AppError('Something went wrong during token verification', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createUser,
    signin,
    refreshToken,
    signout,
    verifyToken
};
