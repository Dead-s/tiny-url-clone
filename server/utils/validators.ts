import { z } from 'zod';

export const createLinkSchema = z.object({
  target_url: z.string().url('Invalid URL format').refine(
    (url) => url.startsWith('http://') || url.startsWith('https://'),
    { message: 'URL must start with http:// or https://' }
  ),
  code: z.string()
    .regex(/^[A-Za-z0-9]{6,8}$/, 'Code must be 6-8 alphanumeric characters')
    .optional()
});

export const codeParamSchema = z.string()
  .regex(/^[A-Za-z0-9]{6,8}$/, 'Invalid code format');

export function generateRandomCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
