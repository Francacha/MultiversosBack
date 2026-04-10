import express from 'express';
import {
  getAllTipos,
  getTiposByUniverso,
  getTipoById,
  createTipo,
  updateTipo,
  deleteTipo,
} from '../controllers/tiposController.js';

const router = express.Router();

router.get('/', getAllTipos);
router.get('/universo/:id_universo', getTiposByUniverso);
router.get('/:id', getTipoById);
router.post('/', createTipo);
router.put('/:id', updateTipo);
router.delete('/:id', deleteTipo);

export default router;
