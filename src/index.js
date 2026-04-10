import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Importar rutas
import universosRoutes from './routes/universos.js';
import tiposRoutes from './routes/tipos.js';
import estadosRoutes from './routes/estados.js';
import personajesRoutes from './routes/personajes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas
app.use('/api/universos', universosRoutes);
app.use('/api/tipos', tiposRoutes);
app.use('/api/estados', estadosRoutes);
app.use('/api/personajes', personajesRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'API funcionando correctamente',
    timestamp: new Date().toISOString(),
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
    path: req.path,
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error no controlado:', err);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  Servidor corriendo en puerto ${PORT}     ║
║                                        ║
║  API Universos y Personajes            ║
╚════════════════════════════════════════╝
  `);
});
