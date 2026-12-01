import { z } from 'zod';

export const editProfileSchema = z.object({
  fullName: z.string().trim().min(1, 'Enter your full name').max(50, 'Maximum 50 characters'),
  username: z
    .string()
    .trim()
    .min(1, 'Enter a username')
    .max(30, 'Maximum 30 characters')
    .regex(/^[a-zA-Z0-9._]+$/, 'Only letters, numbers, dots and underscores'),
  website: z.union([
    z.literal(''),
    z.url({ protocol: /^https?$/, error: 'Enter a full link, e.g. https://example.com' }),
  ]),
  bio: z.string().max(150, 'Maximum 150 characters'),
});

export type EditProfileValues = z.infer<typeof editProfileSchema>;
