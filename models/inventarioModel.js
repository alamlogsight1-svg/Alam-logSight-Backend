const db = require('../db/conexion');

module.exports = {
  obtener: (callback) => db.query('SELECT * FROM inventario', callback),
  obtenerPorCodigo: (codigo, cb) => db.query('SELECT * FROM inventario WHERE codigo = ?', [codigo], cb),
  agregar: (data, callback) => db.query('INSERT INTO inventario SET ?', data, callback),
  actualizarPorCodigo: (codigo, data, callback) => db.query('UPDATE inventario SET ? WHERE codigo = ?', [data, codigo], callback),
  actualizarPorId: (id, data, callback) => db.query('UPDATE inventario SET ? WHERE id = ?', [data, id], callback),
  eliminar: (id, callback) => db.query('DELETE FROM inventario WHERE id = ?', [id], callback)
};
