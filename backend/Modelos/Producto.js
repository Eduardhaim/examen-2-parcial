const { DataTypes } = require('sequelize')
const sequelize = require('../db/connection')

const Producto = sequelize.define('Producto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING
    },
    descripcion: {
        type: DataTypes.STRING
    },
    precio: {
        type: DataTypes.INTEGER
    },
    estado: {
        type: DataTypes.STRING
    },
    categoria: {
        type: DataTypes.STRING
    },
    url: {
        type: DataTypes.STRING
    }
}, {
    tableName: 'productos',
    timestamps: false
})

module.exports = Producto