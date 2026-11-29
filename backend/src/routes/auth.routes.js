import { Router } from 'express';

import {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser
} from '../controllers/auth.controller.js';

import { verifyJWT } from '../middleware/auth.middleware.js';

import {
    loginLimiter,
    registerLimiter
} from '../middleware/rateLimit.middleware.js';

const router = Router();

router.post('/register', registerLimiter, registerUser);
router.post('/login', loginLimiter, loginUser);
router.post('/refresh-token', refreshAccessToken);
router.post('/logout', verifyJWT, logoutUser);

export default router;
