const express = require('express');
const cors = require('cors');
const menuRoutes = require('./routes/menuRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const movimientoRoutes = require('./routes/movimientoRoutes');
const authRoutes = require('./routes/authRoutes'); // Nuevas rutas de auth
const protegerRuta = require('./middlewares/authMiddleware'); // Nuestro escudo protector

const app = express();

app.use(cors());
app.use(express.json()); 

// 🏁 Rutas Públicas (Cualquiera puede registrarse o iniciar sesión)
app.use('/api/auth', authRoutes);

// 🍔 Rutas de Consulta de Menú/Categorías (Públicas para los clientes de la web)
app.use('/api/menu', menuRoutes);               
app.use('/api/categorias', categoriaRoutes);   

// 🔒 RUTAS ULTRA PROTEGIDAS (Solo personal autenticado puede registrar movimientos de stock)
app.use('/api/movimientos', protegerRuta, movimientoRoutes); 

module.exports = app;