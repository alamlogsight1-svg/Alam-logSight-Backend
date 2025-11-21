const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');
const db = require('../db/conexion');

module.exports.exportarExcel = (req, res) => {
  db.query('SELECT * FROM inventario', async (err, datos) => {
    if (err) return res.status(500).send(err);
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Inventario');
    sheet.columns = [
      { header: 'ID', key: 'id' },
      { header: 'Código', key: 'codigo' },
      { header: 'Nombre', key: 'nombre' },
      { header: 'Cantidad', key: 'cantidad' },
      { header: 'Fecha', key: 'fecha_registro' }
    ];
    datos.forEach(d => sheet.addRow(d));
    res.setHeader('Content-Disposition', 'attachment; filename="inventario.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    await workbook.xlsx.write(res);
    res.end();
  });
};

module.exports.exportarPDF = (req, res) => {
  db.query('SELECT * FROM inventario', (err, datos) => {
    if (err) return res.status(500).send(err);
    const doc = new PDFDocument({ margin: 30, size: 'A4' });
    res.setHeader('Content-Disposition', 'attachment; filename="inventario.pdf"');
    res.setHeader('Content-Type', 'application/pdf');
    doc.pipe(res);
    doc.fontSize(18).text('Reporte de Inventario - Alam logSight', { align: 'center' });
    doc.moveDown();
    datos.forEach(d => {
      doc.fontSize(11).text(`ID: ${d.id} | Código: ${d.codigo} | Nombre: ${d.nombre} | Cantidad: ${d.cantidad} | Fecha: ${d.fecha_registro}`);
      doc.moveDown(0.3);
    });
    doc.end();
  });
};
