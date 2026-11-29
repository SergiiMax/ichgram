import { z } from 'zod';

export const forgotPasswordSchema = z.object({
  login: z.string().trim().min(3, 'Enter your email or username'),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'At least 8 characters').max(72, 'Maximum 72 characters'),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
