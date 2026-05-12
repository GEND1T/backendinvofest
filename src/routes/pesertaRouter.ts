import express from 'express';
import { getPeserta, createPeserta, getPesertaById, updatePesertaById, deletePesertaById } from '../controllers/pesertaController';

const router = express.Router();

router.get('/', getPeserta);
router.post('/', createPeserta);
router.get('/:id', getPesertaById);
router.put('/:id', updatePesertaById);
router.delete('/:id', deletePesertaById);

export default router;