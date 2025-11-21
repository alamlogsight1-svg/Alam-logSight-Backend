const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/exportController');

router.get('/excel', ctrl.exportarExcel);
router.get('/pdf', ctrl.exportarPDF);

module.exports = router;
