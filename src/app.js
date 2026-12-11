
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.status(200).send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hola Mundo - Electiva 2</title>
        </head>
        <body>
            <h1>¡Hola Mundo!</h1>
            <p>Proyecto Final de Electiva 2</p>
            <p>DevOps CI/CD con GitHub Actions</p>
        </body>
        </html>
    `);
});

module.exports = app;
