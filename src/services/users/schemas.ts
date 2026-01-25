import z from "zod";

export const postUserSchema = z.object({
  body: z.object({
    username: z.string(),
    password: z.string().min(8),
  }),
});
