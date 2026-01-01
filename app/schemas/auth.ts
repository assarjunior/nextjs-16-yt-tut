import z from "zod";

export const signUpSchema = z.object({
  name: z
    .string()
    .min(3, "Name is Required to be at least 3 characters long")
    .max(50, "Name can't be longer than 50 characters long"),
  email: z.email(),
  password: z.string().min(8).max(30),
});

export const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(30),
});
