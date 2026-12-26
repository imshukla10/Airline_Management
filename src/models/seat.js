'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Seat extends Model {
    static associate(models) {
      this.belongsTo(models.Airplane, { foreignKey: 'airplaneId', as: 'airplane' });
      this.hasMany(models.FlightSeat, { foreignKey: 'seatId', as: 'flightSeats', onDelete: 'CASCADE' });
    }
  }

  Seat.init({
    airplaneId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    row: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    col: {
      type: DataTypes.STRING,
      allowNull: false
    },
    seatNumber: {
      type: DataTypes.STRING,
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM('economy', 'premium-economy', 'business', 'first'),
      allowNull: false,
      defaultValue: 'economy'
    }
  }, {
    sequelize,
    modelName: 'Seat',
  });

  return Seat;
};
