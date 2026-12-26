const CrudRepository = require('./crud-repository');
const { RefreshToken } = require('../models');

class RefreshTokenRepository extends CrudRepository {
    constructor() {
        super(RefreshToken);
    }

    async findToken(token) {
        const refreshToken = await RefreshToken.findOne({ where: { token } });
        return refreshToken;
    }

    async deleteToken(token) {
        const response = await RefreshToken.destroy({ where: { token } });
        return response;
    }
}

module.exports = RefreshTokenRepository;
