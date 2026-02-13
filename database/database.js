const sequelize = require('sequelize')

const connection = new sequelize('guiaPerguntas', 'Jota', 'joaoamor10', {
    host: 'localhost',
    dialect: 'mssql',
    dialectOptions: {
        options: {
            encrypt: false, // use true se precisar de SSL
            trustServerCertificate: true // evita erro de certificado em ambiente local
        }
    }
});

module.exports = connection;