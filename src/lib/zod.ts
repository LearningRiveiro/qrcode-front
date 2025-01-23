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

export const CreateEmergencyContactSchema = object({
  contactName: string().min(1, {
    message: "El nombre del contacto de emergencia es obligatorio",
  }),
  relationship: string().min(1, {
    message: "La relación con el contacto de emergencia es obligatoria",
  }),
  phoneNumber: string().min(1, {
    message: "El número de teléfono del contacto de emergencia es obligatorio",
  }),
  ranking: string()
    .transform((val) => Number(val)) // Convertimos string a number
    .refine((val) => !isNaN(val), {
      message: "El ranking debe ser un número válido",
    }),
  profileId: string().uuid({
    message: "El ID del perfil asociado debe ser un UUID válido",
  }),
});

export const createReferenceDoctorSchema = object({
  doctorName: string()
    .min(1, { message: "El nombre del doctor es obligatorio" })
    .max(255, {
      message: "El nombre del doctor debe tener un máximo de 255 caracteres",
    }),

  specialty: string()
    .min(1, { message: "La especialidad es obligatoria" })
    .max(255, {
      message: "La especialidad debe tener un máximo de 255 caracteres",
    }),

  phoneNumber: string()
    .optional()
    .refine((value) => value === undefined || value.length > 0, {
      message: "El número de teléfono no puede estar vacío",
    }),

  email: string()
    .email({ message: "El correo electrónico no es válido" })
    .optional(),

  profileId: string().uuid({ message: "El ID debe ser un UUID válido" }),
});

export const CreateMedicationSchema = z
  .object({
    medicationName: z.string().min(1, "The medication name cannot be empty"),

    dosage: z.string().optional(),

    frequency: z.string().optional(),

    medicalHistoryId: z.string().uuid({ message: "Invalid UUID format" }),
  })
  .refine(
    (data) => {
      // Validación condicional para dosage y frequency
      if (data.medicationName) {
        return data.dosage && data.frequency; // Ambos deben estar presentes si medicationName está definido
      }
      return true; // Si medicationName no está presente, no se requiere validar dosage y frequency
    },
    {
      message:
        "Dosage and frequency are required when medicationName is provided",
      path: ["dosage", "frequency"], // Puedes especificar los campos que quieres marcar como problemáticos
    }
  );

// TYPES

export type LoginType = TypeOf<typeof loginSchema>;
export type RegisterType = TypeOf<typeof registerSchema>;
export type ContactType = TypeOf<typeof contactSchema>;
export type ForgotenType = TypeOf<typeof forgotenSchema>;
export type ResetPasswordType = TypeOf<typeof resetPasswordSchema>;
export type CreateMedicationDto = z.infer<typeof CreateMedicationSchema>;

export type ResetPasswordTypeWithOutConfirm = Omit<
  ResetPasswordType,
  "confirmPassword"
>;

export type CreateQrCodeType = TypeOf<typeof createQrCodeSchema>;

export type CreateProfileType = TypeOf<typeof createProfileSchema>;

export type CreateEmergencyContactType = TypeOf<
  typeof CreateEmergencyContactSchema
>;

export type CreateReferenceDoctorType = TypeOf<
  typeof createReferenceDoctorSchema
>;

export type EmergencyContact = {
  id: string;
  contactName: string;
  phoneNumber: string;
  relationship: string;
  ranking: number;
};

export type ReferenceDoctor = {
  id: string;
  doctorName: string;
  email?: string;
  phoneNumber: string;
  specialty: string;
};

export type Medication = {
  id: string;
  medicationName: string;
  dosage: string;
  frequency: string;
};
