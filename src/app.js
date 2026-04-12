import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import universosRoutes from './routes/universos.js';
import tiposRoutes from './routes/tipos.js';
import estadosRoutes from './routes/estados.js';
import personajesRoutes from './routes/personajes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

app.use(express.static(publicDir));

app.use('/api/universos', universosRoutes);
app.use('/api/tipos', tiposRoutes);
app.use('/api/estados', estadosRoutes);
app.use('/api/personajes', personajesRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'API funcionando correctamente',
    timestamp: new Date().toISOString(),
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({
      success: false,
      error: 'Ruta no encontrada',
      path: req.path,
    });
  }

  return res.sendFile(path.join(publicDir, 'index.html'));
});

app.use((err, req, res, next) => {
  console.error('Error no controlado:', err);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

export default app;
