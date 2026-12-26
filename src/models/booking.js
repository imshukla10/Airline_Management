'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate(models) {
      this.belongsTo(models.Flight, { foreignKey: 'flightId', as: 'flightDetail' });
      this.belongsTo(models.User, { foreignKey: 'userId', as: 'userDetail' });
      this.hasMany(models.Passenger, { foreignKey: 'bookingId', as: 'passengers', onDelete: 'CASCADE' });
      this.hasMany(models.FlightSeat, { foreignKey: 'bookingId', as: 'seats', onDelete: 'CASCADE' });
      this.hasMany(models.Payment, { foreignKey: 'bookingId', as: 'payments', onDelete: 'CASCADE' });
      this.hasOne(models.Cancellation, { foreignKey: 'bookingId', as: 'cancellationDetail', onDelete: 'CASCADE' });
    }
  }

  Booking.init({
    flightId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending', 'booked', 'cancelled'),
      allowNull: false,
      defaultValue: 'pending'
    },
    totalCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Booking',
  });

  return Booking;
};
