const db = require('../db/conexion');

module.exports = {
  obtenerPorUsuario: (usuario, callback) => db.query('SELECT * FROM usuarios WHERE usuario = ?', [usuario], callback),
  crear: (data, callback) => db.query('INSERT INTO usuarios SET ?', data, callback)
};
