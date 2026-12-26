const { SeatService } = require('../services');
const { SuccessResponse, ErrorResponse } = require('../utils/common');
const { StatusCodes } = require('http-status-codes');

async function createSeat(req, res) {
    try {
        const seat = await SeatService.createSeat({
            airplaneId: req.body.airplaneId,
            row: req.body.row,
            col: req.body.col,
            seatNumber: req.body.seatNumber,
            type: req.body.type
        });
        SuccessResponse.data = seat;
        return res.status(StatusCodes.CREATED).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

async function getFlightSeats(req, res) {
    try {
        const flightSeats = await SeatService.getFlightSeats(req.params.flightId);
        SuccessResponse.data = flightSeats;
        return res.status(StatusCodes.OK).json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res.status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse);
    }
}

module.exports = {
    createSeat,
    getFlightSeats
};
