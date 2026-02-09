const express = require('express');
const router = express.Router();
const { Appointment } = require('../models');

// Listar todas las citas
router.get('/', async (req, res) => {
  try {
    const items = await Appointment.findAll({ order: [['dateTime','ASC']] });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener citas' });
  }
});

// Obtener una cita
router.get('/:id', async (req, res) => {
  try {
    const item = await Appointment.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener cita' });
  }
});

// Crear
router.post('/', async (req, res) => {
  try {
    const { patientName, doctorName, dateTime, reason, status } = req.body;
    const newItem = await Appointment.create({ patientName, doctorName, dateTime, reason, status });
    res.status(201).json(newItem);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Error al crear cita', details: err.message });
  }
});

// Actualizar
router.put('/:id', async (req, res) => {
  try {
    const item = await Appointment.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    await item.update(req.body);
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Error al actualizar cita', details: err.message });
  }
});

// Eliminar
router.delete('/:id', async (req, res) => {
  try {
    const item = await Appointment.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'No encontrado' });
    await item.destroy();
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar cita' });
  }
});

module.exports = router;
