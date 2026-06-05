const express = require('express');
const router = express.Router();
const Movimiento = require('../models/Movimiento');

// Cargamos ambos modelos para curarnos en salud y evitar el "Producto no encontrado"
let Producto;
let Menu;

try { Producto = require('../models/Producto'); } catch (e) { console.log("Nota: No se encontró el modelo Producto"); }
try { Menu = require('../models/Menu'); } catch (e) { console.log("Nota: No se encontró el modelo Menu"); }

// GET - Ver el historial de todos los movimientos (Kardex logístico)
router.get('/', async (req, res) => {
    try {
        const historial = await Movimiento.find().populate('productoId', 'nombre precio');
        res.status(200).json(historial);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener historial', error: error.message });
    }
});

// POST - Registrar una Entrada o Salida y alterar el stock del producto
router.post('/', async (req, res) => {
    try {
        const { productoId, tipo, cantidad, motivo } = req.body;

        // 1. Validaciones básicas
        if (!productoId || !tipo || !cantidad) {
            return res.status(400).json({ mensaje: 'Faltan campos obligatorios (productoId, tipo, cantidad)' });
        }

        // 2. Buscar el producto en la base de datos (Búsqueda híbrida inteligente)
        let producto = null;
        
        if (Producto) {
            producto = await Producto.findById(productoId);
        }
        
        // Si no lo encontró en 'Producto', lo busca en 'Menu'
        if (!producto && Menu) {
            producto = await Menu.findById(productoId);
        }

        // Si después de buscar en ambos lados no aparece, arrojamos el 404
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado en ninguna colección' });
        }

        // 3. Procesar las reglas del stock según el tipo
        if (tipo.toUpperCase() === 'ENTRADA') {
            producto.stock += Number(cantidad);
        } else if (tipo.toUpperCase() === 'SALIDA') {
            if (producto.stock < cantidad) {
                return res.status(400).json({ mensaje: `Stock insuficiente. Stock disponible: ${producto.stock}` });
            }
            producto.stock -= Number(cantidad);
        } else {
            return res.status(400).json({ mensaje: 'Tipo de movimiento inválido. Use ENTRADA o SALIDA' });
        }

        // 4. Guardar el movimiento logístico y actualizar el producto
        const nuevoMovimiento = new Movimiento({ productoId, tipo: tipo.toUpperCase(), cantidad, motivo });
        await nuevoMovimiento.save();
        await producto.save();

        res.status(201).json({
            mensaje: `📈 Movimiento de ${tipo} procesado correctamente`,
            movimiento: nuevoMovimiento,
            stockActualizado: producto.stock
        });

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al procesar movimiento', error: error.message });
    }
});

module.exports = router;