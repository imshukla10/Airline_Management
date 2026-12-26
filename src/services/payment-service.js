const { StatusCodes } = require('http-status-codes');
const db = require('../models');
const AppError = require('../utils/errors/app-errors');

async function processPayment(data) {
    const transaction = await db.sequelize.transaction();
    try {
        const booking = await db.Booking.findByPk(data.bookingId, { transaction, lock: true });
        if (!booking) {
            throw new AppError('The booking you are trying to pay for does not exist', StatusCodes.NOT_FOUND);
        }

        if (booking.status !== 'pending') {
            throw new AppError('Payment has already been processed or booking is cancelled', StatusCodes.BAD_REQUEST);
        }

        const transactionId = 'TXN_' + Math.random().toString(36).substring(2, 11).toUpperCase();

        const payment = await db.Payment.create({
            bookingId: booking.id,
            transactionId,
            amount: booking.totalCost,
            status: 'success'
        }, { transaction });

        await booking.update({ status: 'booked' }, { transaction });

        await transaction.commit();
        return payment;
    } catch (error) {
        await transaction.rollback();
        if (error instanceof AppError) throw error;
        throw new AppError('Something went wrong during payment processing', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    processPayment
};
