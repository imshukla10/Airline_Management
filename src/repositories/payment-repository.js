const CrudRepository = require('./crud-repository');
const { Payment } = require('../models');

class PaymentRepository extends CrudRepository {
    constructor() {
        super(Payment);
    }

    async getPaymentByBooking(bookingId) {
        const payment = await Payment.findOne({
            where: { bookingId },
            order: [['createdAt', 'DESC']]
        });
        return payment;
    }
}

module.exports = PaymentRepository;
