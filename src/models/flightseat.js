'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class FlightSeat extends Model {
    static associate(models) {
      this.belongsTo(models.Flight, { foreignKey: 'flightId', as: 'flight' });
      this.belongsTo(models.Seat, { foreignKey: 'seatId', as: 'seatDetail' });
    }
  }

  FlightSeat.init({
    flightId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    seatId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    passengerId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    isBooked: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  }, {
    sequelize,
    modelName: 'FlightSeat',
  });

  return FlightSeat;
};
