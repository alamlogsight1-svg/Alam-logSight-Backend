const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/usuariosController');

router.post('/login', ctrl.login);
router.post('/register', ctrl.register);

module.exports = router;
