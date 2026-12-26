const { StatusCodes } = require('http-status-codes');
const { AdminRepository } = require('../repositories');
const AppError = require('../utils/errors/app-errors');

const adminRepository = new AdminRepository();

async function getDashboardStats() {
    try {
        const stats = await adminRepository.getDashboardStats();
        return stats;
    } catch (error) {
        throw new AppError('Cannot retrieve dashboard stats', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getMostPopularRoutes() {
    try {
        const routes = await adminRepository.getMostPopularRoutes();
        return routes;
    } catch (error) {
        throw new AppError('Cannot retrieve popular routes report', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getFlightStats() {
    try {
        const stats = await adminRepository.getFlightStats();
        return stats;
    } catch (error) {
        throw new AppError('Cannot retrieve flight statistics', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getRevenueReport() {
    try {
        const report = await adminRepository.getRevenueReport();
        return report;
    } catch (error) {
        throw new AppError('Cannot retrieve revenue report', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    getDashboardStats,
    getMostPopularRoutes,
    getFlightStats,
    getRevenueReport
};
