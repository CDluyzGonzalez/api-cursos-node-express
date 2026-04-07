const express = require('express');
const { cursos } = require('../datos/cursos.js');

const routersemestre2 = express.Router();

// Ruta base: /api/
routersemestre2.get('/', (req, res) => {
    res.send(JSON.stringify(cursos.segundo_semestre));
});

// Filtro por Mes 
routersemestre2.get('/mes/:mes', (req, res) => {
    const mes = req.params.mes;

    const resultados = cursos.segundo_semestre.filter(curso => 
        curso.mes.toLowerCase() === mes.toLowerCase()
    );

    if (resultados.length === 0) {
        return res.status(404).json({ mensaje: 'No hay cursos en ese mes' });
    }

    res.json(resultados);
});

module.exports = routersemestre2;

