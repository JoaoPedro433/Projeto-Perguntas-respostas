const sequelize = require('sequelize');
const connection = require('./database');

const Resposta = connection.define("respostas", {
    corpo: {
        type: sequelize.TEXT,
        allowNull: false,
    },
    perguntaId: {
        type: sequelize.INTEGER,
        allowNull: false
    }
})

Resposta.sync({forece: false});

module.exports = Resposta;