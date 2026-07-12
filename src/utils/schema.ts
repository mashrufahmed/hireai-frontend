import z from 'zod';

const basicSchema = z.object({
  email: z.email({ message: 'Invalid email address' }),
  password: z
    .string()
    .min(8, { message: 'Password must at least 8 character' }),
  firstName: z.string().min(3, { message: 'First Name must be 3 character' }),
  lastName: z.string().min(3, { message: 'First Name must be 3 character' }),
});

const registerSchema = basicSchema;

const loginSchema = basicSchema.pick({
  email: true,
  password: true,
});

export type RegisterType = z.infer<typeof registerSchema>;
export type LoginType = z.infer<typeof loginSchema>;

export { loginSchema, registerSchema };
