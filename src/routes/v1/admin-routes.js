const express = require('express');
const { AdminController } = require('../../controllers');
const { AuthMiddlewares } = require('../../middlewares');
const router = express.Router();

router.get('/dashboard', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AdminController.getDashboardStats);

router.get('/reports/routes', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AdminController.getMostPopularRoutes);

router.get('/reports/stats', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AdminController.getFlightStats);

router.get('/reports/revenue', AuthMiddlewares.checkAuth, AuthMiddlewares.isAdmin, AdminController.getRevenueReport);

module.exports = router;
