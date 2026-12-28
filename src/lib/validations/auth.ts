import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Yaroqli email kiriting").toLowerCase().trim(),
  password: z.string().min(8, "Parol kamida 8 ta belgidan iborat bo‘lishi kerak"),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Ism kamida 2 ta harf bo‘lishi kerak").max(60).trim(),
});