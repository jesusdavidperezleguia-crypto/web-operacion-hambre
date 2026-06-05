const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

// Mapeo oficial exigido por el TCC de la Universidad de Cartagena
router.get('/', menuController.obtenerMenu);            // GET -> Lee los productos
router.post('/', menuController.crearProducto);          // POST -> Registra productos en vivo

// Dejamos listas las rutas de actualización y eliminación para cuando las evalúe la profesora
router.put('/:id', menuController.actualizarProducto);   // PUT -> Edita por ID
router.delete('/:id', menuController.eliminarProducto); // DELETE -> Elimina por ID

module.exports = router;