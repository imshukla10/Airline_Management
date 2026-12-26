const { StatusCodes } = require('http-status-codes');
const { Op } = require('sequelize');
const { FlightRepository, AirplaneRepository, AirportRepository, SeatRepository, FlightSeatRepository } = require('../repositories');
const AppError = require('../utils/errors/app-errors');

const flightRepository = new FlightRepository();
const airplaneRepository = new AirplaneRepository();
const airportRepository = new AirportRepository();
const seatRepository = new SeatRepository();
const flightSeatRepository = new FlightSeatRepository();

async function createFlight(data) {
    try {
        const airplane = await airplaneRepository.get(data.airplaneId);
        if (!airplane) {
            throw new AppError('The airplane assigned to this flight does not exist', StatusCodes.NOT_FOUND);
        }

        const departureAirport = await airportRepository.getAirportByCode(data.departureAirportId);
        if (!departureAirport) {
            throw new AppError('The departure airport code does not exist', StatusCodes.NOT_FOUND);
        }

        const arrivalAirport = await airportRepository.getAirportByCode(data.arrivalAirportId);
        if (!arrivalAirport) {
            throw new AppError('The arrival airport code does not exist', StatusCodes.NOT_FOUND);
        }

        if (data.departureAirportId === data.arrivalAirportId) {
            throw new AppError('Departure and Arrival airports cannot be the same', StatusCodes.BAD_REQUEST);
        }

        if (new Date(data.arrivalTime) <= new Date(data.departureTime)) {
            throw new AppError('Arrival time must be after the departure time', StatusCodes.BAD_REQUEST);
        }

        const seats = await seatRepository.getSeatsForAirplane(data.airplaneId);

        const flight = await flightRepository.create(data);

        let flightSeatsData = [];
        if (seats.length > 0) {
            flightSeatsData = seats.map((seat) => {
                return {
                    flightId: flight.id,
                    seatId: seat.id,
                    isBooked: false
                };
            });
        } else {
            const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
            const capacity = airplane.capacity;
            const totalRows = Math.ceil(capacity / 6);
            
            const createdSeats = [];
            let seatCount = 0;
            for (let r = 1; r <= totalRows; r++) {
                for (let c = 0; c < 6; c++) {
                    if (seatCount >= capacity) break;
                    createdSeats.push({
                        airplaneId: data.airplaneId,
                        row: r,
                        col: cols[c],
                        seatNumber: `${r}${cols[c]}`,
                        type: r <= 2 ? 'business' : (r <= 5 ? 'premium-economy' : 'economy')
                    });
                    seatCount++;
                }
            }
            const newSeats = await seatRepository.model.bulkCreate(createdSeats);
            flightSeatsData = newSeats.map((seat) => {
                return {
                    flightId: flight.id,
                    seatId: seat.id,
                    isBooked: false
                };
            });
        }

        await flightSeatRepository.bulkCreateFlightSeats(flightSeatsData);
        return flight;
    } catch (error) {
        if (error instanceof AppError) throw error;
        if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Cannot create a new Flight object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getAllFlights(query) {
    try {
        let filter = {};
        let sort = [];
        
        if (query.trips) {
            const [departureAirportId, arrivalAirportId] = query.trips.split('-');
            filter.departureAirportId = departureAirportId;
            if (arrivalAirportId) {
                filter.arrivalAirportId = arrivalAirportId;
            }
        }

        if (query.departureDate) {
            const startOfDay = new Date(query.departureDate);
            startOfDay.setUTCHours(0, 0, 0, 0);

            const endOfDay = new Date(query.departureDate);
            endOfDay.setUTCHours(23, 59, 59, 999);

            filter.departureTime = {
                [Op.between]: [startOfDay, endOfDay]
            };
        }

        if (query.minPrice && query.maxPrice) {
            filter.price = {
                [Op.between]: [query.minPrice, query.maxPrice]
            };
        } else if (query.minPrice) {
            filter.price = {
                [Op.gte]: query.minPrice
            };
        } else if (query.maxPrice) {
            filter.price = {
                [Op.lte]: query.maxPrice
            };
        }

        if (query.status) {
            filter.status = query.status;
        }

        if (query.sort) {
            const sortParams = query.sort.split(',');
            sortParams.forEach((param) => {
                const [column, order] = param.split('_');
                sort.push([column, order]);
            });
        } else {
            sort.push(['departureTime', 'ASC']);
        }

        const page = parseInt(query.page, 10) || 1;
        const limit = parseInt(query.limit, 10) || 10;
        const offset = (page - 1) * limit;
        const pagination = { limit, offset };

        const flights = await flightRepository.getAllFlights(filter, sort, pagination);
        return flights;
    } catch (error) {
        throw new AppError('Cannot retrieve flights', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getFlight(id) {
    try {
        const flight = await flightRepository.getFlightDetail(id);
        if (!flight) {
            throw new AppError('The flight you requested was not found', StatusCodes.NOT_FOUND);
        }
        return flight;
    } catch (error) {
        if (error instanceof AppError) throw error;
        throw new AppError('Cannot retrieve flight details', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function updateFlight(id, data) {
    try {
        const response = await flightRepository.update(id, data);
        if (response[0] === 0) {
            const flight = await flightRepository.get(id);
            if (!flight) {
                throw new AppError('The flight you requested to update was not found', StatusCodes.NOT_FOUND);
            }
        }
        return response;
    } catch (error) {
        if (error instanceof AppError) throw error;
        if (error.name === 'SequelizeValidationError') {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message);
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        throw new AppError('Cannot update flight details', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function destroyFlight(id) {
    try {
        const response = await flightRepository.destroy(id);
        if (!response) {
            throw new AppError('The flight you requested to delete was not found', StatusCodes.NOT_FOUND);
        }
        return response;
    } catch (error) {
        if (error instanceof AppError) throw error;
        throw new AppError('Cannot delete the flight object', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createFlight,
    getAllFlights,
    getFlight,
    updateFlight,
    destroyFlight
};
