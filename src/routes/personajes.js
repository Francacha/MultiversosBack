import express from 'express';
import {
  getAllPersonajes,
  getPersonajesByUniverso,
  getPersonajeById,
  createPersonaje,
  updatePersonaje,
  deletePersonaje,
} from '../controllers/personajesController.js';

const router = express.Router();

router.get('/', getAllPersonajes);
router.get('/universo/:id_universo', getPersonajesByUniverso);
router.get('/:id', getPersonajeById);
router.post('/', createPersonaje);
router.put('/:id', updatePersonaje);
router.delete('/:id', deletePersonaje);

export default router;
