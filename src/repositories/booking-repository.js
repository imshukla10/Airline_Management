const CrudRepository = require('./crud-repository');
const { Booking, Flight, Passenger, Airplane, Airport } = require('../models');

class BookingRepository extends CrudRepository {
    constructor() {
        super(Booking);
    }

    async getBookingsByUser(userId) {
        const bookings = await Booking.findAll({
            where: { userId },
            include: [
                {
                    model: Passenger,
                    as: 'passengers'
                },
                {
                    model: Flight,
                    as: 'flightDetail',
                    include: [
                        {
                            model: Airplane,
                            as: 'airplaneDetail'
                        },
                        {
                            model: Airport,
                            as: 'departureAirportDetail'
                        },
                        {
                            model: Airport,
                            as: 'arrivalAirportDetail'
                        }
                    ]
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        return bookings;
    }
}

module.exports = BookingRepository;
