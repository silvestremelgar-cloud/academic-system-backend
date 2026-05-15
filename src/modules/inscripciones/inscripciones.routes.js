import { Router } from 'express';

import {
  createInscripcion
} from './inscripciones.controller.js';

import { authMiddleware } from '../../middlewares/auth.middleware.js';

import { roleMiddleware } from '../../middlewares/role.middleware.js';

const router = Router();

router.post(
  '/',
  authMiddleware,
  roleMiddleware(
    'SECRETARIA',
    'ESTUDIANTE'
  ),
  createInscripcion
);

export default router;