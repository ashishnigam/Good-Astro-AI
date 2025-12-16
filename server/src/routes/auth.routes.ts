import { Router } from 'express';
import { login, updateProfile } from '../controllers/auth.controller';

const router = Router();

router.post('/login', login);
router.post('/profile', updateProfile);

export default router;
