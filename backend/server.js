// =============================
// 🌿 Importar dependencias
// =============================
require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

// =============================
// 🚀 Importar rutas
// =============================
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');

// =============================
// 🏗️ Crear app Express
// =============================
const app = express();
app.use(express.json());
app.use(cors());

// Middleware logger (para ver peticiones entrantes)
app.use((req, res, next) => {
  console.log('>>>', req.method, req.url);
  next();
});

// =============================
// 🛒 Usar las rutas
// =============================
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);

// =============================
// 🧠 Ruta de prueba rápida
// =============================
app.get('/api/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// =============================
// 🌍 Servir archivos estáticos del frontend
// =============================
app.use(express.static(path.join(__dirname, '../frontend')));

// =============================
// ⚙️ Conectar a MongoDB Atlas
// =============================
const MONGODB_URI = process.env.MONGO_URI;
console.log('🔍 MONGO_URI:', MONGODB_URI);

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Conectado a MongoDB Atlas"))
.catch((err) => console.error("❌ Error al conectar con MongoDB:", err));

// =============================
// 🧭 Ruta raíz
// =============================
app.get("/", (req, res) => {
  res.send("Servidor backend funcionando correctamente 🚀");
});

// =============================
// 🟢 Iniciar servidor
// =============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});

