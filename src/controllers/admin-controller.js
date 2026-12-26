const { AdminService } = require('../services');
const { SuccessResponse, ErrorResponse } = require('../utils/common');
const { StatusCodes } = require('http-status-codes');

async function getDashboardStats(req, res) {
    try {
        const stats = await AdminService.getDashboardStats();
        SuccessResponse.data = stats;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

async function getMostPopularRoutes(req, res) {
    try {
        const routes = await AdminService.getMostPopularRoutes();
        SuccessResponse.data = routes;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

async function getFlightStats(req, res) {
    try {
        const stats = await AdminService.getFlightStats();
        SuccessResponse.data = stats;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

async function getRevenueReport(req, res) {
    try {
        const report = await AdminService.getRevenueReport();
        SuccessResponse.data = report;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

module.exports = {
    getDashboardStats,
    getMostPopularRoutes,
    getFlightStats,
    getRevenueReport
};
