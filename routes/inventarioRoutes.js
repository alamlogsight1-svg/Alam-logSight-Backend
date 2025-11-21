const express = require('express');
const router = express.Router();
const controller = require('../controllers/inventarioController');

router.get('/', controller.obtener);
router.post('/', controller.crear);
router.post('/salida', controller.salida);

module.exports = router;
