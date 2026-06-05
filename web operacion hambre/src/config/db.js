const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const conectarDB = async () => {
    try {
        console.log('📡 Iniciando Base de Datos táctica integrada (Modo Offline)...');
        
        // Creamos una instancia de MongoDB en la memoria de la computadora
        const mongoServer = await MongoMemoryServer.create();
        const uriLocal = mongoServer.getUri();

        // Nos conectamos a esa base de datos interna directamente
        await mongoose.connect(uriLocal);
        
        console.log('🛰️ ¡Conexión exitosa al búnker de datos local e integrado!');
    } catch (error) {
        console.error('❌ CATASTROFE: No se pudo encender la base de datos interna.');
        console.error('📋 Detalle del error militar:', error.message);
    }
};

module.exports = conectarDB;