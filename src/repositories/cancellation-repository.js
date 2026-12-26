const CrudRepository = require('./crud-repository');
const { Cancellation } = require('../models');

class CancellationRepository extends CrudRepository {
    constructor() {
        super(Cancellation);
    }
}

module.exports = CancellationRepository;
