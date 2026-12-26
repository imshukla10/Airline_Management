const CrudRepository = require('./crud-repository');
const { FlightSeat, Seat } = require('../models');

class FlightSeatRepository extends CrudRepository {
    constructor() {
        super(FlightSeat);
    }

    async bulkCreateFlightSeats(flightSeatsData) {
        const response = await FlightSeat.bulkCreate(flightSeatsData);
        return response;
    }

    async getFlightSeatsDetail(flightId) {
        const response = await FlightSeat.findAll({
            where: { flightId },
            include: [
                {
                    model: Seat,
                    as: 'seatDetail',
                    required: true
                }
            ],
            order: [
                [{ model: Seat, as: 'seatDetail' }, 'row', 'ASC'],
                [{ model: Seat, as: 'seatDetail' }, 'col', 'ASC']
            ]
        });
        return response;
    }
}

module.exports = FlightSeatRepository;
