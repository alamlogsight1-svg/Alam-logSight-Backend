const Usuarios = require('../models/usuariosModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  login: (req, res) => {
    const { usuario, password } = req.body;
    Usuarios.obtenerPorUsuario(usuario, (err, rows) => {
      if (err) return res.status(500).json({ error: err });
      if (!rows.length) return res.status(401).json({ mensaje: 'Usuario no existe' });
      const user = rows[0];
      if (!bcrypt.compareSync(password, user.password)) return res.status(401).json({ mensaje: 'Password incorrecto' });
      const token = jwt.sign({ id: user.id, rol: user.rol }, process.env.JWT_SECRET || 'clave_secreta', { expiresIn: '24h' });
      res.json({ token, rol: user.rol });
    });
  },

  register: (req, res) => {
    const { usuario, password, rol } = req.body;
    const hash = bcrypt.hashSync(password, 8);
    Usuarios.crear({ usuario, password: hash, rol }, (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ mensaje: 'Usuario creado' });
    });
  }
};
