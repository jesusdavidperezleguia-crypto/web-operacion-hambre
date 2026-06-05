const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const jwt = require('jsonwebtoken');

// 📝 POST /api/auth/register - Registrar un nuevo administrador/empleado
router.post('/register', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        
        let usuarioExiste = await Usuario.findOne({ email });
        if (usuarioExiste) return res.status(400).json({ mensaje: 'El correo ya está registrado' });

        const nuevoUsuario = new Usuario({ nombre, email, password });
        await nuevoUsuario.save();

        res.status(201).json({ mensaje: '👤 Usuario registrado con éxito' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al registrar usuario', error: error.message });
    }
});

// 🔑 POST /api/auth/login - Iniciar sesión y obtener el Token JWT
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ mensaje: 'Por favor ingrese correo y contraseña' });

        const usuario = await Usuario.findOne({ email });
        if (!usuario || !(await usuario.compararPassword(password))) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });
        }

        // Generar el token firmado con la clave secreta del .env
        const token = jwt.sign(
            { id: usuario._id, nombre: usuario.nombre },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
        );

        res.status(200).json({
            mensaje: '🔓 Autenticación exitosa',
            token,
            usuario: { nombre: usuario.nombre, email: usuario.email }
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor durante el login', error: error.message });
    }
});

module.exports = router;