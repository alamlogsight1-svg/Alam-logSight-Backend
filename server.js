const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/inventario', require('./routes/inventarioRoutes'));
app.use('/exportar', require('./routes/exportRoutes'));
app.use('/usuarios', require('./routes/usuariosRoutes'));

// simple healthcheck
app.get('/', (req, res) => res.send('Alam logSight API running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
