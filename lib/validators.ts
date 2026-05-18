import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("Enter a valid email."),
  phone: z.string().optional(),
  city: z.string().min(2, "Enter your city."),
  service: z.string().min(2, "Choose a service."),
  yardType: z.string().min(2, "Choose a yard type."),
  message: z
    .string()
    .min(20, "Share a few details about the yard and project."),
});
