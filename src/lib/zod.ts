import { TypeOf, literal, object, string, z } from "zod";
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
  A_Positivo = "A_Positivo",
  A_Negativo = "A_Negativo",
  B_Positivo = "B_Positivo",
  B_Negativo = "B_Negativo",
  AB_Positivo = "AB_Positivo",
  AB_Negativo = "AB_Negativo",
  O_Positivo = "O_Positivo",
  O_Negativo = "O_Negativo",
}

export enum PlanType {
  ANUAL = "ANUAL",
  BIANUAL = "BIANUAL",
  SEMESTRAL = "SEMESTRAL",
}

export const loginSchema = object({
  email: string({ required_error: "El email es requerido" })
    .min(1, "El email es requerido")
    .email("Ingrese un email válido"),
  password: string({ required_error: "La contraseña es requerida" }).min(
    1,
    "La contraseña es requerida"
  ),
});

export const extendedDataSchema = object({
  password: string({ required_error: "El token es requerido" }).min(
    1,
    "El token es requerido"
  ),
});

export const registerSchema = z
  .object({
    email: z.preprocess(
      (val) => (typeof val === "string" ? val.trim().toLowerCase() : val),
      z
        .string({ required_error: "El email es requerido" })
        .email("Ingrese un email válido")
    ),
    password: z
      .string({ required_error: "La contraseña es requerida" })
      .min(6, "La contraseña debe ser de al menos 6 caracteres")
      .max(50, "La contraseña debe ser de menos de 50 caracteres"),
    firstName: z
      .string({ required_error: "El nombre es requerido" })
      .min(2, "El nombre debe ser de al menos 2 caracteres")
      .max(50, "el nombre debe ser de menos de 50 caracteres"),
    lastName: z
      .string({ required_error: "El apellido es requerido" })
      .min(2, "El apellido debe ser de al menos 2 caracteres")
      .max(50, "El apellido debe ser de menos de 50 caracteres"),
    confirmPassword: string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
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
  password: string({ required_error: "La contraseña es requerida" })
    .min(6, "La contraseña debe ser de al menos 6 caracteres")
    .max(32, "La contraseña debe ser de menos de 32 caracteres"),
  confirmPassword: string({ required_error: "La contraseña es requerida" })
    .min(6, "La contraseña debe ser de al menos 6 caracteres")
    .max(32, "La contraseña debe ser de menos de 32 caracteres"),
});

export const createPlanSchema = z.object({
  type: z
    .string()
    .min(1, { message: "El tipo es obligatorio" })
    .max(50, { message: "El tipo no debe superar los 50 caracteres" }),
  price: z
    .string()
    .refine((val) => /^\d+(\.\d{1,2})?$/.test(val), {
      message: "El precio debe ser un número con hasta 2 decimales",
    })
    .transform((val) => parseFloat(val)),
  expires: z
    .number({
      required_error: "El campo expira es obligatorio",
      invalid_type_error: "Expira debe ser un número entero",
    })
    .int()
    .positive({ message: "Expira debe ser un número positivo" }),
  companyId: z.string().optional().nullable(),
  renewalByCompany: z.boolean().optional().default(false),
});

export const updatePlanSchema = z.object({
  type: z
    .string()
    .max(50, { message: "El tipo no debe superar los 50 caracteres" })
    .optional(),
  price: z
    .string()
    .refine((val) => val === undefined || /^\d+(\.\d{1,2})?$/.test(val), {
      message: "El precio debe ser un número con hasta 2 decimales",
    })
    .transform((val) => (val !== undefined ? parseFloat(val) : undefined))
    .optional(),
  expires: z
    .number({
      invalid_type_error: "Expira debe ser un número entero",
    })
    .int()
    .positive({ message: "Expira debe ser un número positivo" })
    .optional(),
  renewalByCompany: z.boolean().optional(),
  companyId: z.string().optional().nullable(),
});

export const createQrCodeSchema = object({
  quantity: z.preprocess(
    (val) => Number(val),
    z.number().min(1, "Quantity must be at least 1")
  ),
  type: z.string().optional(),
  concept: z.string().optional(),
  companyId: z.string().optional().nullable(),
  productId: z.string().optional().nullable(),
  planId: z.string(),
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

  password: string({ required_error: "La contraseña es requerida" })
    .min(6, "La contraseña debe ser de al menos 6 caracteres")
    .max(15, "La contraseña debe ser de menos de 15 caracteres"),

  file: z
    .any()
    .optional()
    .refine((file) => file instanceof File || file === undefined, {
      message: "Debe ser un archivo válido",
    }),
});

export const companyContactSchema = z.object({
  email: z.preprocess(
    (val) => (typeof val === "string" ? val.trim().toLowerCase() : val),
    z
      .string({ required_error: "El email es requerido" })
      .email("Ingrese un email válido")
  ),
  name: z.string().min(1, "El nombre es requerido"),
  phone: z.string().optional(),
});

export const cuitSchema = z
  .string()
  .min(11, { message: "El CUIT debe tener al menos 11 dígitos" })
  .max(13, { message: "El CUIT no puede tener más de 13 caracteres" })
  .transform((val) => val.replace(/\D/g, ""))
  .refine((cuit) => /^\d{11}$/.test(cuit), {
    message: "El CUIT debe tener exactamente 11 dígitos numéricos",
  })
  .refine(
    (cuit) => {
      const digits = cuit.split("").map(Number);
      const multipliers = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
      const sum = multipliers.reduce(
        (acc, mult, i) => acc + mult * digits[i],
        0
      );
      let checkDigit = 11 - (sum % 11);
      if (checkDigit === 11) checkDigit = 0;
      else if (checkDigit === 10) checkDigit = 9;
      return checkDigit === digits[10];
    },
    {
      message: "CUIT inválido: dígito verificador incorrecto",
    }
  )
  .transform(
    (cuit) => `${cuit.slice(0, 2)}-${cuit.slice(2, 10)}-${cuit.slice(10)}`
  );

export const companyAddressSchema = z.object({
  streetName: z.string().min(1, "El nombre de la calle no puede estar vacío"),
  streetNumber: z.string().min(1, "El número de la calle no puede estar vacío"),
  floor: z.string().optional(),
  apartment: z.string().optional(),
  cityName: z.string().min(1, "El nombre de la ciudad no puede estar vacío"),
  postalCode: z.string().min(1, "El codigo postal no puede estar vacío"),
  countryId: z.string().min(1, "El ID del país no puede estar vacío"),
});

export const createCompanySchema = z.object({
  email: z.preprocess(
    (val) => (typeof val === "string" ? val.trim().toLowerCase() : val),
    z
      .string({ required_error: "El email es requerido" })
      .email("Ingrese un email válido")
  ),

  name: z
    .string({ required_error: "El nombre es obligatorio" })
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede tener más de 50 caracteres"),

  address: companyAddressSchema.optional(),

  areaCode: z.string().optional(),

  phone: z.string({ required_error: "El número de teléfono es obligatorio" }),

  cuit: cuitSchema,

  contacts: z
    .array(companyContactSchema)
    .min(1, { message: "Debe tener al menos 1 contacto" }),

  file: z
    .any()
    .optional()
    .refine((file) => file instanceof File || file === undefined, {
      message: "Debe ser un archivo válido",
    }),
});

export const updateCompanySchema = createCompanySchema.partial().extend({
  id: z.string(),
  logoUrl: z.string().nullable().optional(),

  file: z
    .any()
    .optional()
    .refine(
      (file) => file instanceof File || file === undefined || file === null,
      {
        message: "Debe ser un archivo válido",
      }
    ),
});

export const updateProfileSchema = createProfileSchema.partial().extend({
  id: z.string(),
  password: string()
    .min(6, "La contraseña debe ser de al menos 6 caracteres")
    .max(15, "La contraseña debe ser de menos de 15 caracteres")
    .optional()
    .or(literal("")),
  image: string().optional(),
  file: z
    .any()
    .optional()
    .refine(
      (file) => file instanceof File || file === undefined || file === null,
      {
        message: "Debe ser un archivo válido",
      }
    ),
  age: z.string().optional(),
  code: z.string().optional(),
});

export const createEmergencyContactSchema = z.object({
  contactName: z.string().min(1, {
    message: "El nombre del contacto de emergencia es obligatorio",
  }),
  relationship: z.string().min(1, {
    message: "La relación con el contacto de emergencia es obligatoria",
  }),
  areaCode: z.string().min(1, {
    message: "El código de área del contacto de emergencia es obligatorio",
  }),
  phoneNumber: z.string().min(1, {
    message: "El número de teléfono del contacto de emergencia es obligatorio",
  }),
  primary: z.boolean().optional(),
  profileId: z.string().uuid({
    message: "El ID del perfil asociado debe ser un UUID válido",
  }),
});

export const updateEmergencyContactSchema = createEmergencyContactSchema.extend(
  {
    id: z.string().nonempty("El ID es obligatorio para actualizar"),
  }
);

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
    .transform((value) => (value === "" ? undefined : value))
    .optional()
    .refine((value) => value === undefined || value.length > 0, {
      message: "El número de teléfono no puede estar vacío",
    }),

  email: string()
    .transform((val) => (val?.trim() === "" ? undefined : val?.trim()))
    .optional()
    .refine(
      (val) => val === undefined || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      { message: "El correo electrónico no es válido" }
    ),

  profileId: string().uuid({
    message: "El ID del perfil asociado debe ser un UUID válido",
  }),
});

// export const createMedicalHistorySchema = z.object({
//   allergies: z
//   .string()
//   .max(1000, "Máximo 1000 caracteres")
//   .optional()
//   .or(z.literal("")),
//   bloodType: z
//   .string({
//   required_error: "El grupo sanguineo es obligatorio",
//   })
//   .min(2, "El grupo sanguineo es obligatorio"),
//   medicalConditions: z
//   .string()
//   .max(3000, "Máximo 3000 caracteres")
//   .optional()
//   .or(z.literal("")),
//   surgeries: z
//   .string()
//   .max(2000, "Máximo 2000 caracteres")
//   .optional()
//   .or(z.literal("")),
//   profileId: z.string().uuid("Debe ser un UUID válido"),
// });

export const createMedicalHistorySchema = z.object({
  allergies: z.string().max(1000, "Máximo 1000 caracteres").default(""), // si no se envía, queda ""
  bloodType: z
    .string({ required_error: "El grupo sanguineo es obligatorio" })
    .min(2, "El grupo sanguineo es obligatorio"),
  medicalConditions: z.string().max(3000, "Máximo 3000 caracteres").default(""),
  surgeries: z.string().max(2000, "Máximo 2000 caracteres").default(""),
  profileId: z.string().uuid("Debe ser un UUID válido"),
});

export const updateMedicalHistorySchema = createMedicalHistorySchema.extend({
  id: z.string().nonempty("El ID es obligatorio para actualizar"),
});

export const createMedicationSchema = z.object({
  medicationName: z.string().nonempty("La medicación es requerida"),
  dosage: z.string().nonempty("La dosis es requerida"),
  frequency: z.string().nonempty("La frecuencia es requerida"),
  profileId: z.string().uuid("Debe ser un UUID válido"),
});

export const updateMedicationSchema = createMedicationSchema.extend({
  id: z.string().nonempty("El ID es obligatorio para actualizar"),
});

export const updateReferenceDoctorSchema = createReferenceDoctorSchema.extend({
  id: z.string().nonempty("El ID es obligatorio para actualizar"),
});

export const userSchema = z.object({
  email: z.preprocess(
    (val) => (typeof val === "string" ? val.trim().toLowerCase() : val),
    z
      .string({ required_error: "El email es requerido" })
      .email("Ingrese un email válido")
  ),

  firstName: z
    .string({ required_error: "El nombre es requerido" })
    .min(2, "El nombre debe ser de al menos 2 caracteres")
    .max(50, "el nombre debe ser de menos de 50 caracteres"),
  lastName: z
    .string({ required_error: "El apellido es requerido" })
    .min(2, "El apellido debe ser de al menos 2 caracteres")
    .max(50, "El apellido debe ser de menos de 50 caracteres"),
});

export const updateUserSchema = userSchema
  .partial()
  .extend({
    id: z
      .string()
      .uuid({ message: "El ID es obligatorio para actualizar" })
      .optional(),
    password: string()
      .min(6, "La contraseña debe ser de al menos 6 caracteres")
      .max(15, "La contraseña debe ser de menos de 15 caracteres")
      .optional()
      .or(literal("")), // Allows empty string as valid input
    confirmPassword: string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });
// TYPES

export type LoginType = TypeOf<typeof loginSchema>;
export type ExtendedDataType = TypeOf<typeof extendedDataSchema>;
export type RegisterType = TypeOf<typeof registerSchema>;

export type UserType = TypeOf<typeof userSchema>;
export type UpdateUserType = TypeOf<typeof updateUserSchema>;

export type ContactType = TypeOf<typeof contactSchema>;
export type ForgotenType = TypeOf<typeof forgotenSchema>;
export type ResetPasswordType = TypeOf<typeof resetPasswordSchema>;
export type ResetPasswordTypeWithOutConfirm = Omit<
  ResetPasswordType,
  "confirmPassword"
>;
export type CreatePlanType = TypeOf<typeof createPlanSchema>;
export type UpdatePlanType = TypeOf<typeof updatePlanSchema>;

export type CreateQrCodeType = TypeOf<typeof createQrCodeSchema>;

export type CreateProfileType = TypeOf<typeof createProfileSchema>;
export type UpdateProfileType = TypeOf<typeof updateProfileSchema>;

export type CreateCompanyType = TypeOf<typeof createCompanySchema>;
export type UpdateCompanyType = TypeOf<typeof updateCompanySchema>;

export type CreateEmergencyContactType = TypeOf<
  typeof createEmergencyContactSchema
>;

export type UpdateEmergencyContactType = z.infer<
  typeof updateEmergencyContactSchema
>;

export type CreateReferenceDoctorType = TypeOf<
  typeof createReferenceDoctorSchema
>;

export type UpdateReferenceDoctorType = z.infer<
  typeof updateReferenceDoctorSchema
>;

export type CreateMedicalHistoryType = z.infer<
  typeof createMedicalHistorySchema
>;

export type UpdateMedicalHistoryType = z.infer<
  typeof updateMedicalHistorySchema
>;

export type CreateMedicationType = z.infer<typeof createMedicationSchema>;
export type UpdateMedicationType = z.infer<typeof updateMedicationSchema>;

export type Country = {
  id: string;
  name: string;
  code: string;
  active: boolean;
  phoneCode: string;
};

// revisar estos

export type EmergencyContact = {
  id: string;
  contactName: string;
  areaCode: string;
  phoneNumber: string;
  relationship: string;
  primary: boolean;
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

export interface Escaneo {
  coordinates: number[];
  createdAt: string;
  id: string;
  profileId: string;
}

// export type Company = {
//   id: string;
//   name: string;
//   areaCode: string;
//   address: {
//     id: string;
//     streetName: string;
//     streetNumber: string;
//     floor: string;
//     apartment: string;
//     postalCode: string;
//     cityName: string;
//     createdAt: string;
//     updatedAt: string;
//     companyId: string;
//     countryId: string;
//   };
//   phone: string;
//   email: string;
//   cuit: string;
//   contacts?: CompanyContact[];
//   logoUrl?: string;
//   imagePublicId?: string;
// };

export interface Company {
  id: string;
  name: string;
  areaCode: string;
  phone: string;
  email: string;
  cuit: string;
  imagePublicId: string;
  logoUrl: string;
  createdAt: Date;
  updatedAt: Date;
  contacts: CompanyContact[];
  address: Address;
}

export interface Address {
  id: string;
  streetName: string;
  streetNumber: string;
  floor: string;
  apartment: string;
  postalCode: string;
  cityName: string;
  createdAt: Date;
  updatedAt: Date;
  companyId: string;
  countryId: string;
}

export interface OrderAddress {
  id: string;
  streetName: string;
  streetNumber: string;
  floor: string;
  apartment: string;
  postalCode: string;
  cityName: string;
  createdAt: Date;
  updatedAt: Date;
  companyId: string;
  countryId: string;
  areaCode: string;
  phone: string;
  firstName: string;
  lastName: string;
}

export interface ComapnyContact {
  id: string;
  name: string;
  email: string;
  phone: null | string;
  companyId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type Plan = {
  id: string;
  type: string;
  price: string;
  expires: string;
  company: Company;
  renewalByCompany: boolean;
  companyId?: string;
};

export type CompanyContact = {
  id: string;
  name: string;
  email: string;
  phone?: string;
};

export const addressSchema = z.object({
  firstName: z.string().min(1, "El nombre es requerido"),
  lastName: z.string().min(1, "El apellido es requerido"),
  streetName: z.string().min(1, "La dirección es requerida"),
  streetNumber: z.string().min(1, "El número de la dirección es requerido"),
  floor: z.string().optional(),
  apartment: z.string().optional(),
  postalCode: z.string().min(1, "El código postal es requerido"),
  cityName: z.string().min(1, "La ciudad es requerida"),
  areaCode: z.string(),
  phone: z.string().min(1, "El teléfono es requerido"),
  countryId: z.string().min(1, "El país es requerido"),
  countryName: z.string().min(1, "El país es requerido"),
});

export type AddressFormValues = z.infer<typeof addressSchema>;

export const shippingAddressSchema = z.object({
  firstName: z.string().min(1, "El nombre es requerido"),
  lastName: z.string().min(1, "El apellido es requerido"),
  streetName: z.string().min(1, "La dirección es requerida"),
  streetNumber: z.string().min(1, "El número de la dirección es requerido"),
  floor: z.string().optional(),
  apartment: z.string().optional(),
  postalCode: z.string().min(1, "El código postal es requerido"),
  cityName: z.string().min(1, "La ciudad es requerida"),
  areaCode: z.string(),
  phone: z.string().min(1, "El teléfono es requerido"),
  countryId: z.string().min(1, "El país es requerido"),
  countryName: z.string().min(1, "El país es requerido"),
});

export type ShippingAddressFormValues = z.infer<typeof shippingAddressSchema>;

export enum ProductType {
  PHYSICAL = "PHYSICAL",
  VIRTUAL = "VIRTUAL",
  SUSCRIPTION = "SUSCRIPTION",
  SHIPPING = "SHIPPING",
}

export const createProductSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  description: z
    .string()
    .max(500, "La descripción no puede exceder 500 caracteres")
    .optional()
    .or(z.literal("")),
  price: z.number().min(1, "El precio tiene que ser un número positivo"),

  stock: z.number().int().min(1, "El Stock es requerido "),

  type: z.nativeEnum(ProductType, {
    errorMap: () => ({ message: "Selecciona un tipo de producto válido" }),
  }),
  
  // >>> AGREGADO: Campo para vincular el producto al plan de suscripción
  suscriptionPlanId: z.string().uuid().optional(),
  // <<< FIN AGREGADO

  file: z.any().refine((file) => file instanceof File || file === undefined, {
    message: "Debe ser un archivo válido",
  }), // Para el archivo de imagen
  isActive: z.boolean().optional().default(true),
  isFeatured: z.boolean().optional().default(false),
  isOnSale: z.boolean().optional().default(false),
  discount: z
    .number()
    .int("El descuento debe ser un número entero")
    .min(0, "El descuento no puede ser negativo")
    .max(100, "El descuento no puede ser mayor a 100%")
    .optional()
    .or(z.literal(0)),
});

export type CreateProductType = z.infer<typeof createProductSchema>;

export const updateProductSchema = z
  .object({
    id: z.string(),
    name: z
      .string()
      .min(1, "El nombre es requerido")
      .max(100, "El nombre no puede exceder 100 caracteres")
      .optional(),
    description: z
      .string()
      .max(500, "La descripción no puede exceder 500 caracteres")
      .optional(),
    price: z.number().min(0.01, "El precio debe ser mayor a 0").optional(),
    stock: z.number().int().min(0, "El stock no puede ser negativo").optional(),
    type: z.nativeEnum(ProductType).optional(),

    // >>> AGREGADO: Campo para actualizar el plan de suscripción
    suscriptionPlanId: z.string().uuid().optional().nullable(),
    // <<< FIN AGREGADO

    file: z
      .any()
      .refine(
        (file) => file instanceof File || file === undefined || file === null,
        {
          message: "Debe ser un archivo válido",
        }
      )
      .optional(),
    isActive: z.boolean().optional(),
    isFeatured: z.boolean().optional(),

    isOnSale: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
    discount: z.number().int().min(0).max(100).optional().nullable(),
  })
  .refine(
    (data) => {
      // Si isOnSale es true, discount debe estar presente y ser mayor a 0
      if (data.isOnSale && (!data.discount || data.discount <= 0)) {
        return false;
      }
      return true;
    },
    {
      message: "El descuento es requerido cuando el producto está en oferta",
      path: ["discount"],
    }
  );

export type UpdateProductType = z.infer<typeof updateProductSchema>;

// Schema principal
export const createOrderSchema = z
  .object({
    quantity: z.preprocess((val) => Number(val), z.number().int().positive()),
    productId: z.string().uuid(),
    companyId: z.string().uuid().optional(),
    planId: z.string().uuid().optional(), // se valida condicionalmente abajo
    // >>> MODIFICACIÓN
    immediateActivation: z.boolean().optional().default(true),
    // <<< FIN MODIFICACIÓN
  })
  .refine(
    (data) => {
      // Si hay companyId, debe haber planId
      if (data.companyId) {
        return !!data.planId;
      }
      return true;
    },
    {
      message: "planId es obligatorio si se proporciona companyId",
      path: ["planId"],
    }
  );

export type CreateOrderType = z.infer<typeof createOrderSchema>;

export const createOrderSuscriptionSchema = z
  .object({
    groupId: z.string(),
    productId: z.string(),
    companyId: z.string().optional(), // Ajustado a optional si no siempre es corporativa
    planId: z.string(), // se valida condicionalmente abajo
  })
  .refine(
    (data) => {
      // Si hay companyId, debe haber planId (esta refinación es redundante si planId es requerido, pero se mantiene por contexto)
      if (data.companyId) {
        return !!data.planId;
      }
      return true;
    },
    {
      message: "planId es obligatorio si se proporciona compañia",
      path: ["planId"],
    }
  );

export type CreateOrderSuscriptionType = z.infer<
  typeof createOrderSuscriptionSchema
>;

export const corporatePaymentSchema = z.object({
  paymentMethod: z.string().min(1, "El método de pago es obligatorio"),
  transactionAmount: z
    .number({ invalid_type_error: "Debe ser un número" })
    .positive("El monto debe ser positivo"),
  notes: z.string().optional(),
});

export type CorporatePayment = z.infer<typeof corporatePaymentSchema>;