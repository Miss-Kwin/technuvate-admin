import z from "zod";
import { loginSchema } from "../schemas/login.schema";

export type LoginTypes = z.infer<typeof loginSchema>;
