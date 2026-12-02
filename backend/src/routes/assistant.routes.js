import { Router } from 'express';
import { chatWithAssistant } from '../controllers/assistant.controller.js';
import { assistantChatSchema } from '../validators/assistant.validator.js';
import { validateBody } from '../middleware/validate.middleware.js';
import { assistantLimiter } from '../middleware/rateLimiter.middleware.js';

const router = Router();

// POST /api/assistant/chat - grounded portfolio assistant with SSE streaming
router.post(
  '/chat',
  assistantLimiter,
  validateBody(assistantChatSchema),
  chatWithAssistant
);

export default router;
