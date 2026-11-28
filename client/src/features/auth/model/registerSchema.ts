import { z } from 'zod';

export const registerSchema = z.object({
  email: z.email('Enter a valid email'),
  fullName: z.string().trim().min(1, 'Enter your full name').max(50, 'Maximum 50 characters'),
  username: z
    .string()
    .trim()
    .min(1, 'Enter a username')
    .max(30, 'Maximum 30 characters')
    .regex(/^[a-zA-Z0-9._]+$/, 'Only letters, numbers, dots and underscores'),
  password: z.string().min(8, 'At least 8 characters').max(72, 'Maximum 72 characters'),
});

export type RegisterValues = z.infer<typeof registerSchema>;
