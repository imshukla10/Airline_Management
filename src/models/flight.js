'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Flight extends Model {
    static associate(models) {
      this.belongsTo(models.Airplane, { foreignKey: 'airplaneId', as: 'airplaneDetail' });
      this.belongsTo(models.Airport, { foreignKey: 'departureAirportId', targetKey: 'code', as: 'departureAirportDetail' });
      this.belongsTo(models.Airport, { foreignKey: 'arrivalAirportId', targetKey: 'code', as: 'arrivalAirportDetail' });
      this.hasMany(models.FlightSeat, { foreignKey: 'flightId', as: 'flightSeatsDetail', onDelete: 'CASCADE' });
    }
  }

  Flight.init({
    flightNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    airplaneId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    departureAirportId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    arrivalAirportId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    departureTime: {
      type: DataTypes.DATE,
      allowNull: false
    },
    arrivalTime: {
      type: DataTypes.DATE,
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    boardingGate: {
      type: DataTypes.STRING
    },
    status: {
      type: DataTypes.ENUM('scheduled', 'active', 'delayed', 'cancelled', 'landed'),
      allowNull: false,
      defaultValue: 'scheduled'
    }
  }, {
    sequelize,
    modelName: 'Flight',
  });

  return Flight;
};
