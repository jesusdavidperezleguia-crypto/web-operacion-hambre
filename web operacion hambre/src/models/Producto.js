const mongoose = require('mongoose');

const ProductoSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: [true, 'El nombre del producto es obligatorio'], 
        unique: true 
    },
    categoria: { 
        type: String, 
        required: [true, 'La categoría es obligatoria'] 
    },
    precio: { 
        type: Number, 
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    stock: { 
        type: Number, 
        required: [true, 'El stock inicial es obligatorio'],
        min: [0, 'El stock no puede ser negativo'] // Validación requerida por el TCC
    },
    disponible: { 
        type: Boolean, 
        default: true 
    }
}, { timestamps: true }); // Guarda automáticamente la fecha de creación y edición

module.exports = mongoose.model('Producto', ProductoSchema);