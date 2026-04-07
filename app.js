const express = require('express');
const app = express();

const { cursos } = require('./datos/cursos.js'); // ayuda para poder acceder a la ruta de los cursos o materias

const routersemestre1 = require('./routers/semestre1.js');
const routersemestre2 = require('./routers/semestre2.js');

app.get('/', (req, res) => { 
    res.send(`Bienvenidos a Klazia, bienvenidos a la carrera programación web y desarrollo de aplicaciones móviles`);
});

app.get('/cursos', (req, res) => { 
    res.json(cursos);
});

// Ruta base: /api/cursos/primer_semestre
app.use('/cursos/semestre1', routersemestre1);

// Ruta base: /api/cursos/segundo_semestre
app.use('/cursos/semestre2', routersemestre2);

const PUERTO = process.env.PORT || 3000; //env es envariable de entorno
app.listen(PUERTO, () => {
    console.log(`Servidor corriendo en el puerto ${PUERTO}...`);
});