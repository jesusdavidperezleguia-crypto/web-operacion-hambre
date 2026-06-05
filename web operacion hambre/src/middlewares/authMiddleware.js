const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Obtener el token que viene en el encabezado de la petición
    const tokenHeader = req.header('Authorization');
    
    if (!tokenHeader || !tokenHeader.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Acceso denegado. No se encontró un token válido.' });
    }

    try {
        // 2. Extraer el token quitando la palabra 'Bearer '
        const token = tokenHeader.split(' ')[1];
        
        // 3. Verificar y descifrar el token con la firma secreta
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        
        // 4. Inyectar los datos del usuario en la petición para que el controlador los use si los necesita
        req.usuario = verificado;
        
        next(); // ¡Paso libre al siguiente controlador!
    } catch (error) {
        res.status(403).json({ mensaje: 'Token inválido o expirado. Acceso restringido.' });
    }
};