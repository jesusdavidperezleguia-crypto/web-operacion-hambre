const express = require('express');
const router = express.Router();
const Categoria = require('../models/Categoria');

// GET - Obtener todas las categorías
router.get('/', async (req, res) => {
    try {
        const categorias = await Categoria.find();
        res.status(200).json(categorias);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener categorías', error: error.message });
    }
});

// POST - Crear una nueva categoría
router.post('/', async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        if (!nombre) return res.status(400).json({ mensaje: 'El nombre es obligatorio' });

        const nuevaCategoria = new Categoria({ nombre, descripcion });
        await nuevaCategoria.save();
        res.status(201).json({ mensaje: '📁 Categoría creada con éxito', categoria: nuevaCategoria });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear categoría', error: error.message });
    }
});

module.exports = router;