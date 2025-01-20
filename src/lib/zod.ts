import { TypeOf, object, string, z } from "zod";

export enum Gender {
  FEMENINO = "Femenino",
  MASCULINO = "Masculino",
  OTRO = "Otro",
}

export enum DocumentType {
  DNI = "DNI",
  PASSPORT = "PASSPORT",
  CI = "CI",
  LE = "LE",
  LC = "LC",
}

export enum BloodType {
  A_Positivo,
  A_Negativo,
  B_Positivo,
  B_Negativo,
  AB_Positivo,
  AB_Negativo,
  O_Positivo,
  O_Negativo,
}

export const loginSchema = object({
  email: string({ required_error: "El email es requerido" })
    .min(1, "El email es requerido")
    .email("Ingrese un email válido"),
  password: string({ required_error: "La contraseña es requerida" }).min(
    1,
    "La contraseña es requerida"
  ),
});

export const registerSchema = object({
  email: string({ required_error: "El email es requerido" }).email(
    "Ingrese un email válido"
  ),
  password: string({ required_error: "La contraseña es requerida" })
    .min(6, "La contraseña debe ser de al menos 6 caracteres")
    .max(50, "La contraseña debe ser de menos de 50 caracteres"),
  firstName: string({ required_error: "El nombre es requerido" })
    .min(2, "El nombre debe ser de al menos 2 caracteres")
    .max(50, "el nombre debe ser de menos de 50 caracteres"),
  lastName: string({ required_error: "El apellido es requerido" })
    .min(2, "El apellido debe ser de al menos 2 caracteres")
    .max(50, "El apellido debe ser de menos de 50 caracteres"),
  confirmPassword: string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

export const contactSchema = object({
  name: string().min(2, { message: "El Nombre es obligatorio" }),
  email: string({ message: "El email es requerido" }).email(
    "Ingrese un email válido"
  ),
  message: string().min(10, { message: "El mensaje es requerido" }),
});

export const forgotenSchema = object({
  email: string({ message: "El email es requerido" }).email(
    "Ingrese un email válido"
  ),
});

export const resetPasswordSchema = object({
  password: string({ required_error: "La contraseña es requerida" })
    .min(6, "La contraseña debe ser de al menos 6 caracteres")
    .max(32, "La contraseña debe ser de menos de 32 caracteres"),
  confirmPassword: string({ required_error: "La contraseña es requerida" })
    .min(6, "La contraseña debe ser de al menos 6 caracteres")
    .max(32, "La contraseña debe ser de menos de 32 caracteres"),
});

export const createQrCodeSchema = object({
  quantity: z.preprocess(
    (val) => Number(val),
    z.number().min(1, "Quantity must be at least 1")
  ),
});

export const createProfileSchema = object({
  firstName: string({ required_error: "El nombre es obligatorio" })
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede tener más de 50 caracteres"),

  lastName: string({ required_error: "El apellido es obligatorio" })
    .min(2, "El apellido debe tener al menos 2 caracteres")
    .max(50, "El apellido no puede tener más de 50 caracteres"),

  dateOfBirth: string().refine((date) => !isNaN(Date.parse(date)), {
    message: "Fecha de nacimiento inválida",
  }),

  gender: string({ required_error: "El género es obligatorio" }).min(
    2,
    "El género es obligatorio"
  ),

  documentType: string({
    required_error: "El tipo de documento es obligatorio",
  }).min(2, "El tipo de documento es obligatorio"),

  documentNumber: string().nonempty("El número de documento es obligatorio"),

  insuranceProvider: string().optional(),

  insuranceNumber: string().optional(),

  code: string().nonempty("El código es obligatorio"),
});

// TYPES

export type LoginType = TypeOf<typeof loginSchema>;
export type RegisterType = TypeOf<typeof registerSchema>;
export type ContactType = TypeOf<typeof contactSchema>;
export type ForgotenType = TypeOf<typeof forgotenSchema>;
export type ResetPasswordType = TypeOf<typeof resetPasswordSchema>;

export type ResetPasswordTypeWithOutConfirm = Omit<
  ResetPasswordType,
  "confirmPassword"
>;

export type CreateQrCodeType = TypeOf<typeof createQrCodeSchema>;

export type CreateProfileType = TypeOf<typeof createProfileSchema>;
