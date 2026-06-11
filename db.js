const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
});

sequelize.authenticate()
    .then(() => console.log('Banco conectado'))
    .catch(err => console.log(err));

module.exports = sequelize;