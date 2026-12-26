const { StatusCodes } = require('http-status-codes');
const db = require('../models');
const { BookingRepository, PassengerRepository, FlightRepository, FlightSeatRepository } = require('../repositories');
const AppError = require('../utils/errors/app-errors');

const bookingRepository = new BookingRepository();
const passengerRepository = new PassengerRepository();
const flightRepository = new FlightRepository();
const flightSeatRepository = new FlightSeatRepository();

async function createBooking(data) {
    const transaction = await db.sequelize.transaction();
    try {
        const flight = await flightRepository.get(data.flightId);
        if (!flight) {
            throw new AppError('The flight you are trying to book does not exist', StatusCodes.NOT_FOUND);
        }

        const passengersList = data.passengers;
        const seatIds = passengersList.map(p => p.seatId);

        const flightSeats = await db.FlightSeat.findAll({
            where: {
                flightId: data.flightId,
                seatId: seatIds
            },
            transaction,
            lock: true
        });

        if (flightSeats.length !== seatIds.length) {
            throw new AppError('One or more seat assignments are invalid for this flight', StatusCodes.BAD_REQUEST);
        }

        for (const seat of flightSeats) {
            if (seat.isBooked) {
                throw new AppError(`Seat with ID ${seat.seatId} is already booked`, StatusCodes.BAD_REQUEST);
            }
        }

        const totalCost = flight.price * passengersList.length;

        const booking = await db.Booking.create({
            flightId: data.flightId,
            userId: data.userId,
            status: 'pending',
            totalCost
        }, { transaction });

        for (const passengerInfo of passengersList) {
            const passenger = await db.Passenger.create({
                bookingId: booking.id,
                firstName: passengerInfo.firstName,
                lastName: passengerInfo.lastName,
                gender: passengerInfo.gender,
                age: passengerInfo.age
            }, { transaction });

            await db.FlightSeat.update({
                isBooked: true,
                bookingId: booking.id,
                passengerId: passenger.id
            }, {
                where: {
                    flightId: data.flightId,
                    seatId: passengerInfo.seatId
                },
                transaction
            });
        }

        await transaction.commit();
        
        const fullBooking = await db.Booking.findByPk(booking.id, {
            include: [
                { model: db.Passenger, as: 'passengers' }
            ]
        });
        return fullBooking;
    } catch (error) {
        await transaction.rollback();
        if (error instanceof AppError) throw error;
        if (error.name === 'SequelizeValidationError') {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Something went wrong during the booking process', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getBookingHistory(userId) {
    try {
        const bookings = await bookingRepository.getBookingsByUser(userId);
        return bookings;
    } catch (error) {
        throw new AppError('Cannot retrieve booking history', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function cancelBooking(bookingId) {
    const transaction = await db.sequelize.transaction();
    try {
        const booking = await db.Booking.findByPk(bookingId, {
            include: [
                { model: db.Flight, as: 'flightDetail' }
            ],
            transaction,
            lock: true
        });

        if (!booking) {
            throw new AppError('The booking you are trying to cancel does not exist', StatusCodes.NOT_FOUND);
        }

        if (booking.status === 'cancelled') {
            throw new AppError('Booking is already cancelled', StatusCodes.BAD_REQUEST);
        }

        const flight = booking.flightDetail;
        const departureTime = new Date(flight.departureTime);
        const currentTime = new Date();
        const differenceInHours = (departureTime - currentTime) / (1000 * 60 * 60);

        let refundAmount = 0;
        if (differenceInHours > 24) {
            refundAmount = booking.totalCost;
        } else if (differenceInHours >= 12 && differenceInHours <= 24) {
            refundAmount = booking.totalCost * 0.50;
        } else {
            refundAmount = 0;
        }

        await booking.update({ status: 'cancelled' }, { transaction });

        await db.FlightSeat.update({
            isBooked: false,
            bookingId: null,
            passengerId: null
        }, {
            where: { bookingId: booking.id },
            transaction
        });

        const cancellation = await db.Cancellation.create({
            bookingId: booking.id,
            refundAmount,
            status: 'completed'
        }, { transaction });

        const payment = await db.Payment.findOne({
            where: { bookingId: booking.id, status: 'success' },
            transaction,
            lock: true
        });
        if (payment) {
            await payment.update({ status: 'refunded' }, { transaction });
        }

        await transaction.commit();
        return {
            bookingId: booking.id,
            refundAmount,
            cancellationStatus: cancellation.status
        };
    } catch (error) {
        await transaction.rollback();
        if (error instanceof AppError) throw error;
        throw new AppError('Something went wrong during the cancellation process', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createBooking,
    getBookingHistory,
    cancelBooking
};
