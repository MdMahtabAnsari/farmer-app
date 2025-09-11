import { z } from 'zod';

export const AuthSchema = z.object({
   email:z.string({message:"email must be string"}).trim().email({message:"email must be a valid email"}),
    password: z.string({ message: "password must be string" }).min(8, { message: "password must have at least 8 characters" }).max(20, { message: "password must have at most 20 characters" }).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]*$/, { message: "password must have at least one uppercase letter, one lowercase letter, one number, and one special character" }),
});

export type AuthSchemaType = z.infer<typeof AuthSchema>;