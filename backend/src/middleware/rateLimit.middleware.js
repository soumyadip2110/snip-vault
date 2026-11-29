import { rateLimit } from 'express-rate-limit';
import ApiResponse from '../utils/ApiResponse.js';

const createRateLimiter = (limit, message) => {
    return rateLimit({
        windowMs: 15 * 60 * 1000,
        limit,
        standardHeaders: 'draft-8',
        legacyHeaders: false,

        handler: (req, res) => {
            return res.status(429).json(
                new ApiResponse(429, null, message)
            );
        }
    });
};

export const loginLimiter = createRateLimiter(
    10,
    'Too many login attempts. Please try again after 15 minutes.'
);

export const registerLimiter = createRateLimiter(
    5,
    'Too many registration attempts. Please try again after 15 minutes.'
);
