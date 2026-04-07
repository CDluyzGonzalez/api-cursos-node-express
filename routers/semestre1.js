const express = require('express')
const { cursos } = require('../datos/cursos.js'); 

const routersemestre1 = express.Router();

// Ruta base: /api/cursos/matematicas
routersemestre1.get('/', (req, res) => {
    res.json({
        total: cursos.primer_semestre.length,
        cursos: cursos.primer_semestre
    });
});

// Buscar curso por id
routersemestre1.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const curso = cursos.primer_semestre.find(c => c.id === id);

    if (!curso) {
        return res.status(404).json({ mensaje: 'Curso no encontrado' });
    }

    res.json(curso);
});

// Filtro por Mes
routersemestre1.get('/mes/:mes', (req, res) => {
    const mes = req.params.mes;

    const resultados = cursos.primer_semestre.filter(curso => 
        curso.mes.toLowerCase() === mes.toLowerCase()
    );

    if (resultados.length === 0) {
        return res.status(404).json({ mensaje: 'No hay cursos en ese mes' });
    }

    res.json({
        filtro: mes,
        total: resultados.length,
        cursos: resultados
    });
});

    module.exports = routersemestre1;
