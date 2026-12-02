import { z } from 'zod';
import { sanitizeString } from './contact.validator.js';

export const assistantChatSchema = z.object({
  message: z
    .string({ required_error: 'Question is required' })
    .transform(sanitizeString)
    .pipe(
      z
        .string()
        .min(2, 'Please enter a question of at least 2 characters')
        .max(1000, 'Question must not exceed 1000 characters')
    ),
  stream: z.boolean().optional().default(true),
});
