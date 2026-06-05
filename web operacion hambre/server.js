require('dotenv').config(); // 1. Cargar variables secretas del .env
const app = require('./src/app');
const conectarDB = require('./src/config/db.js'); // 2. Importar el búnker de datos

const PORT = process.env.PORT || 3000;

// 3. EJECUTAR LA CONEXIÓN A MONGODB
conectarDB();

// 4. Encender el servidor local
app.listen(PORT, () => {
    console.log(`🚀 El búnker backend corre con éxito en: http://localhost:${PORT}`);
});