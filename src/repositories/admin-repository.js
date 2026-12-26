const db = require('../models');
const { QueryTypes } = require('sequelize');

class AdminRepository {
    async getDashboardStats() {
        const totalRevenueResult = await db.sequelize.query(
            `SELECT 
                (SELECT COALESCE(SUM(amount), 0) FROM Payments WHERE status = 'success') - 
                (SELECT COALESCE(SUM(refundAmount), 0) FROM Cancellations WHERE status = 'completed') 
             AS netRevenue`,
            { type: QueryTypes.SELECT }
        );

        const totalFlightsResult = await db.sequelize.query(
            `SELECT COUNT(*) AS totalFlights FROM Flights`,
            { type: QueryTypes.SELECT }
        );

        const totalBookingsResult = await db.sequelize.query(
            `SELECT COUNT(*) AS totalBookings FROM Bookings WHERE status != 'cancelled'`,
            { type: QueryTypes.SELECT }
        );

        const occupancyResult = await db.sequelize.query(
            `SELECT 
                COALESCE((SUM(CASE WHEN isBooked = 1 THEN 1 ELSE 0 END) / COUNT(*)) * 100, 0) AS occupancyRate 
             FROM FlightSeats`,
            { type: QueryTypes.SELECT }
        );

        return {
            netRevenue: parseFloat(totalRevenueResult[0].netRevenue),
            totalFlights: parseInt(totalFlightsResult[0].totalFlights),
            totalBookings: parseInt(totalBookingsResult[0].totalBookings),
            occupancyRate: parseFloat(occupancyResult[0].occupancyRate).toFixed(2) + '%'
        };
    }

    async getMostPopularRoutes() {
        const result = await db.sequelize.query(
            `SELECT 
                f.departureAirportId, 
                f.arrivalAirportId, 
                COUNT(b.id) AS totalBookings 
             FROM Flights f
             JOIN Bookings b ON f.id = b.flightId
             WHERE b.status != 'cancelled'
             GROUP BY f.departureAirportId, f.arrivalAirportId
             ORDER BY totalBookings DESC
             LIMIT 5`,
            { type: QueryTypes.SELECT }
        );
        return result;
    }

    async getFlightStats() {
        const result = await db.sequelize.query(
            `SELECT status, COUNT(*) AS count 
             FROM Flights 
             GROUP BY status`,
            { type: QueryTypes.SELECT }
        );
        return result;
    }

    async getRevenueReport() {
        const result = await db.sequelize.query(
            `SELECT 
                f.departureAirportId, 
                f.arrivalAirportId, 
                COALESCE(SUM(p.amount), 0) AS totalRevenue 
             FROM Flights f
             JOIN Bookings b ON f.id = b.flightId
             JOIN Payments p ON b.id = p.bookingId
             WHERE p.status = 'success'
             GROUP BY f.departureAirportId, f.arrivalAirportId
             ORDER BY totalRevenue DESC`,
            { type: QueryTypes.SELECT }
        );
        return result;
    }
}

module.exports = AdminRepository;
