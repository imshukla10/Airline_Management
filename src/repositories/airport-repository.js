const CrudRepository = require('./crud-repository');
const { Airport } = require('../models');

class AirportRepository extends CrudRepository {
    constructor() {
        super(Airport);
    }

    async getAirportByCode(code) {
        const airport = await Airport.findOne({ where: { code } });
        return airport;
    }
}

module.exports = AirportRepository;
