const CrudRepository = require('./crud-repository');
const { Passenger } = require('../models');

class PassengerRepository extends CrudRepository {
    constructor() {
        super(Passenger);
    }

    async bulkCreatePassengers(passengersData, transaction) {
        const response = await Passenger.bulkCreate(passengersData, { transaction });
        return response;
    }
}

module.exports = PassengerRepository;
