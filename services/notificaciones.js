const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

module.exports.enviarAlerta = async (producto) => {
  try {
    const mail = {
      from: process.env.MAIL_USER,
      to: process.env.ALERT_RECEIVER,
      subject: '⚠️ Inventario Bajo - Alam logSight',
      text: `El producto ${producto.nombre} (código: ${producto.codigo}) tiene solo ${producto.cantidad} unidades.`
    };
    await transporter.sendMail(mail);
    console.log('Alerta enviada por correo');
  } catch (err) {
    console.error('Error enviando alerta:', err);
  }
};
