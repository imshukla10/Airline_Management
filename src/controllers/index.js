// const infoController = require('./info-controller');
// module.exports = infoController;

module.exports = {
    InfoController: require('./info-controller'),
    AirplaneController: require('./airplane-controller'),
    AirportController: require('./airport-controller'),
    UserController: require('./user-controller'),
    FlightController: require('./flight-controller'),
    SeatController: require('./seat-controller'),
    BookingController: require('./booking-controller'),
    PaymentController: require('./payment-controller'),
    AdminController: require('./admin-controller')
}