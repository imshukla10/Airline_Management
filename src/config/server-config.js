const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Export config values
module.exports = {
  PORT: process.env.PORT,
  JWT_SECRET: process.env.JWT_SECRET || 'fallback_jwt_access_secret_key_12345',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'fallback_jwt_refresh_secret_key_67890',
  JWT_ACCESS_EXPIRY: process.env.JWT_ACCESS_EXPIRY || '1h',
  JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY || '7d'
};
