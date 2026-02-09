require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');
const appointmentsRouter = require('./routes/appointments');
const authRouter = require('./routes/auth');
const authMiddleware = require('./middleware/auth');

const app = express();
const PORT = process.env.APP_PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Rutas públicas
app.use('/api/auth', authRouter);

// Rutas protegidas
app.use('/api/appointments', authMiddleware, appointmentsRouter);

app.get('/', (req, res) => res.send({ ok: true }));

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Conexion a la DB OK');
    await sequelize.sync();
    console.log('Modelos sincronizados');

    app.listen(PORT, () => {
      console.log(`Backend escuchando en puerto ${PORT}`);
    });
  } catch (err) {
    console.error('Error iniciando la app', err);
    process.exit(1);
  }
}

start();
