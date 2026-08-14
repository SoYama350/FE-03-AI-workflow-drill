import { z } from 'zod';

export const settingsSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(50, 'Full name must not exceed 50 characters'),
  email: z
    .string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address (e.g. user@example.com)'),
  bio: z
    .string()
    .max(200, 'Bio must not exceed 200 characters')
    .optional(),
  theme: z.enum(['light', 'dark', 'system'], {
    required_error: 'Please select a theme preference',
  }),
  emailNotifications: z.boolean().default(true),
  securityAlerts: z.boolean().default(true),
  apiKey: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^sk-[a-zA-Z0-9]{24}$/.test(val),
      'API Key must start with "sk-" followed by 24 alphanumeric characters'
    ),
});

export type SettingsFormData = z.infer<typeof settingsSchema>;
