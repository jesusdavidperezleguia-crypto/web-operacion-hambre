const mongoose = require('mongoose');

const MovimientoSchema = new mongoose.Schema({
    productoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Producto',
        required: [true, 'El ID del producto es obligatorio']
    },
    tipo: {
        type: String,
        enum: ['ENTRADA', 'SALIDA'],
        required: [true, 'El tipo de movimiento (ENTRADA o SALIDA) es obligatorio']
    },
    cantidad: {
        type: Number,
        required: [true, 'La cantidad es obligatoria'],
        min: [1, 'La cantidad debe ser mayor a 0']
    },
    motivo: {
        type: String,
        trim: true,
        placeholder: 'Ej: Venta de hamburguesa, reabastecimiento'
    }
}, { timestamps: true });

module.exports = mongoose.model('Movimiento', MovimientoSchema);