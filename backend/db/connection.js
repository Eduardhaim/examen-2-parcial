const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
    'examen2',
    'root',
    'admin123',
    {
        host: 'localhost',
        port: 3307,
        dialect: 'mysql'
    }
)

sequelize.authenticate()
    .then(() => console.log('Conexion con BD establecida'))
    .catch((error) => console.log("Error de conexion " + error))

module.exports = sequelize;