'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Cancellation extends Model {
    static associate(models) {
      this.belongsTo(models.Booking, { foreignKey: 'bookingId', as: 'booking' });
    }
  }

  Cancellation.init({
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    refundAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('initiated', 'completed'),
      allowNull: false,
      defaultValue: 'initiated'
    }
  }, {
    sequelize,
    modelName: 'Cancellation',
  });

  return Cancellation;
};
