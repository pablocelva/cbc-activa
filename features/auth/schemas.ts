import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Ingresa tu correo electrónico.")
    .pipe(z.email("Ingresa un correo electrónico válido.")),
  password: z.string().min(1, "Ingresa tu contraseña."),
});

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Ingresa tu nombre completo.")
      .max(120, "El nombre no puede superar los 120 caracteres."),
    email: z
      .string()
      .trim()
      .min(1, "Ingresa tu correo electrónico.")
      .pipe(z.email("Ingresa un correo electrónico válido.")),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres.")
      .max(128, "La contraseña no puede superar los 128 caracteres."),
    confirmPassword: z.string().min(1, "Confirma tu contraseña."),
    acceptedConsent: z.literal(true, {
      error: "Debes aceptar el consentimiento informado y la política de privacidad.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Las contraseñas no coinciden.",
  });
