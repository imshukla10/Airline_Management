const CrudRepository = require('./crud-repository');
const { Flight, Airplane, Airport } = require('../models');

class FlightRepository extends CrudRepository {
    constructor() {
        super(Flight);
    }

    async getAllFlights(filter, sort, pagination) {
        const response = await Flight.findAll({
            where: filter,
            order: sort,
            limit: pagination.limit,
            offset: pagination.offset,
            include: [
                {
                    model: Airplane,
                    as: 'airplaneDetail',
                    required: true
                },
                {
                    model: Airport,
                    as: 'departureAirportDetail',
                    required: true
                },
                {
                    model: Airport,
                    as: 'arrivalAirportDetail',
                    required: true
                }
            ]
        });
        return response;
    }

    async getFlightDetail(id) {
        const response = await Flight.findByPk(id, {
            include: [
                {
                    model: Airplane,
                    as: 'airplaneDetail',
                    required: true
                },
                {
                    model: Airport,
                    as: 'departureAirportDetail',
                    required: true
                },
                {
                    model: Airport,
                    as: 'arrivalAirportDetail',
                    required: true
                }
            ]
        });
        return response;
    }
}

module.exports = FlightRepository;
