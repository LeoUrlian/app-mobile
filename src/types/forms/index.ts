import { z } from 'zod';
import { loginSchema } from './loginSchema';

export type LoginFormData = z.infer<typeof loginSchema>;
