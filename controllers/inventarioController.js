const Inventario = require('../models/inventarioModel');
const { enviarAlerta } = require('../services/notificaciones');

const MINIMO_ALERTA = 10; // ajustar si se desea

module.exports = {
  obtener: (req, res) => {
    Inventario.obtener((err, rows) => {
      if (err) return res.status(500).json({ error: err });
      res.json(rows);
    });
  },

  crear: (req, res) => {
    const data = req.body;
    Inventario.obtenerPorCodigo(data.codigo, (err, rows) => {
      if (err) return res.status(500).json({ error: err });
      if (rows.length) {
        // si ya existe, sumamos cantidad
        const existente = rows[0];
        const nueva = { cantidad: existente.cantidad + Number(data.cantidad) };
        Inventario.actualizarPorCodigo(data.codigo, nueva, (err2) => {
          if (err2) return res.status(500).json({ error: err2 });
          // revisar alerta
          if (nueva.cantidad < MINIMO_ALERTA) enviarAlerta({ ...existente, cantidad: nueva.cantidad });
          res.json({ mensaje: 'Entrada sumada al producto existente' });
        });
      } else {
        // crear nuevo
        const nuevo = { codigo: data.codigo, nombre: data.nombre, cantidad: Number(data.cantidad) };
        Inventario.agregar(nuevo, (err3) => {
          if (err3) return res.status(500).json({ error: err3 });
          if (nuevo.cantidad < MINIMO_ALERTA) enviarAlerta(nuevo);
          res.json({ mensaje: 'Producto creado' });
        });
      }
    });
  },

  salida: (req, res) => {
    const { codigo, cantidad } = req.body;
    Inventario.obtenerPorCodigo(codigo, (err, rows) => {
      if (err) return res.status(500).json({ error: err });
      if (!rows.length) return res.status(404).json({ error: 'Producto no encontrado' });
      const producto = rows[0];
      const nuevaCantidad = producto.cantidad - Number(cantidad);
      Inventario.actualizarPorCodigo(codigo, { cantidad: nuevaCantidad }, (err2) => {
        if (err2) return res.status(500).json({ error: err2 });
        if (nuevaCantidad < MINIMO_ALERTA) enviarAlerta({ ...producto, cantidad: nuevaCantidad });
        res.json({ mensaje: 'Salida registrada' });
      });
    });
  }
};
