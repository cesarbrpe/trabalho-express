const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Produto = sequelize.define('Produto', {
    nome: DataTypes.STRING,
    preco: DataTypes.FLOAT
});

module.exports = Produto;