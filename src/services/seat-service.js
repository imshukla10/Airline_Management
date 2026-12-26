const { StatusCodes } = require('http-status-codes');
const { SeatRepository, AirplaneRepository, FlightSeatRepository } = require('../repositories');
const AppError = require('../utils/errors/app-errors');

const seatRepository = new SeatRepository();
const airplaneRepository = new AirplaneRepository();
const flightSeatRepository = new FlightSeatRepository();

async function createSeat(data) {
    try {
        const airplane = await airplaneRepository.get(data.airplaneId);
        if (!airplane) {
            throw new AppError('The airplane assigned to this seat does not exist', StatusCodes.NOT_FOUND);
        }

        const seat = await seatRepository.create(data);
        return seat;
    } catch (error) {
        if (error instanceof AppError) throw error;
        if (error.name === 'SequelizeValidationError') {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Cannot create a new Seat object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getFlightSeats(flightId) {
    try {
        const flightSeats = await flightSeatRepository.getFlightSeatsDetail(flightId);
        return flightSeats;
    } catch (error) {
        throw new AppError('Cannot retrieve flight seats detail', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createSeat,
    getFlightSeats
};
