import { z } from "zod";

export const createUserDto = z.object({
    name: z.string().min(3, "Nmae must be at least 3 chars"),
    email: z.string().email("Invalid email"),
});

export const updateUserDTO = z.object({
    name: z.string().min(3, optional()),
    email: z.string().email().optional(),
    contact: z.string().number().optional(),
});