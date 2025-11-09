const express = require('express');
const router = express.Router();
const Order = require('../models/order');

// Crear pedido
router.post('/', async (req, res) => {
  console.log("📦 POST recibido en /api/orders con datos:", req.body);
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: 'Pedido creado exitosamente', order: newOrder });
  } catch (error) {
    console.error('Error al crear pedido:', error);
    res.status(500).json({ message: 'Error al crear el pedido', error });
  }
});

// Obtener todos los pedidos
router.get('/', async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// ✅ Crear una nueva orden
router.post('/', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: 'Pedido creado exitosamente', order: newOrder });
  } catch (error) {
    console.error('Error al crear pedido:', error);
    res.status(500).json({ message: 'Error al crear el pedido', error });
  }
});

// ✅ Actualizar el estado de una orden
router.put('/:id', async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }
    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ message: 'Error al actualizar orden', error: err });
  }
});

// ✅ Eliminar una orden
router.delete('/:id', async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }
    res.json({ message: 'Orden eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar orden', error: err });
  }
});

module.exports = router;
