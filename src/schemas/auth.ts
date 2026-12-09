/*
 * auth.ts (schemas)
 * Zod rules for the Login and Sign up forms (Week 8 pattern).
 * Sign up uses .refine() to check that both passwords match.
 */
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email."),
  password: z.string().min(6, "Password needs at least 6 characters."),
});

export const signupSchema = loginSchema
  .extend({ confirmPassword: z.string() })
  .refine((data) => data.password === data.confirmPassword, {
    message: "The passwords do not match.",
    path: ["confirmPassword"],
  });

export type LoginForm = z.infer<typeof loginSchema>;
export type SignupForm = z.infer<typeof signupSchema>;
