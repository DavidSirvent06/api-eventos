require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const recintos = require('./routes/recintos');
const eventos = require('./routes/eventos');

const URL_BD = process.env.URL_BD;
const PUERTO = process.env.PUERTO || process.env.PORT || 8080;

// Servidor Express y middleware para procesar el cuerpo de las peticiones JSON
const app = express();
app.use(express.json());

// Enrutadores
app.use('/recintos', recintos);
app.use('/eventos', eventos);

// Conectar con la base de datos y, si va bien, poner en marcha el servidor
async function iniciar() {
    try {
        await mongoose.connect(URL_BD);
        console.log('Conectado a la base de datos');
        app.listen(PUERTO, () => {
            console.log(`Servidor escuchando en el puerto ${PUERTO}`);
        });
    } catch (error) {
        console.error('Error conectando con la base de datos:', error.message);
        process.exit(1);
    }
}

iniciar();