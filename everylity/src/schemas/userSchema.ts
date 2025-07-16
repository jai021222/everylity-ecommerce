import * as z from 'zod';

export const userSchema = z.object({
  name: z.string('Full name must be string').nonempty('Full name is required'),
  username: z.string('Username must be string').nonempty('Username is required'),
  email: z.email('Invalid email format').nonempty('Email is required'),
  password: z.string().nonempty('Password is required').min(5, 'Password at least contain 5 characters')
});
