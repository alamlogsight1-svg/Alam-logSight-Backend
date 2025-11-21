const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ mensaje: 'No autorizado' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'clave_secreta');
    next();
  } catch (err) {
    return res.status(401).json({ mensaje: 'Token inválido' });
  }
};
