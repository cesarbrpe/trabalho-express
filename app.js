const express = require('express');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const sequelize = require('./db');
const Produto = require('./models/Produto');
const Usuario = require('./models/Usuario');

sequelize.sync();

// HOME
app.get('/', (req, res) => {
    res.send('API rodando');
});

// PRODUTOS
app.get('/produtos', async (req, res) => {
    res.json(await Produto.findAll());
});

app.post('/produtos', async (req, res) => {
    res.json(await Produto.create(req.body));
});

// USUARIOS
app.get('/usuarios', async (req, res) => {
    res.json(await Usuario.findAll());
});

app.post('/usuarios', async (req, res) => {
    res.json(await Usuario.create(req.body));
});

app.listen(3000, () => {
    console.log('Servidor rodando');
});