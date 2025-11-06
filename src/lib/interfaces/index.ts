export interface Address {
  firstName: string;
  lastName: string;
  streetName: string;
  streetNumber: string;
  floor?: string | null;
  apartment?: string | null;
  postalCode: string;
  cityName: string;
  countryId: string;
  // countryName: string;
  areaCode: string;
  phone: string;
  rememberAddress?: boolean;
}

export interface OrdersAddress {
  firstName: string;
  lastName: string;
  streetName: string;
  streetNumber: string;
  floor?: string | null;
  apartment?: string | null;
  postalCode: string;
  cityName: string;
  countryId: string;
  countryName: string;
  areaCode: string;
  phone: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  type: string;
  image: null;
  isDeleted: boolean;
  isActive: boolean;
  isFeatured: boolean;
  isOnSale: boolean;
  discount: number;
  createdAt: Date;
  updatedAt: Date;
  slug: string;
  companyId: string;
}

export interface BillingAddress {
  firstName: string; // Prisma: @map("name")
  lastName: string; // Prisma: @map("surname")
  streetName: string; // Prisma: @map("street_name")
  streetNumber: number; // Prisma: @map("street_number")
  floor?: number;
  apartment?: string;
  postalCode: string; // Prisma: @map("zip_code")
  cityName: string; // Prisma: @map("city_name")
  countryName: string;
  countryId: string;
  areaCode: string; // Prisma: @map("area_code")
  phone: number;
}

export interface Country {
  id: string;
  code: string;
  name: string;
  phoneCode: string;
  active: boolean;
}

export interface Order {
  id: string;
  userId: string;
  profileId: null;
  status: string;
  total: number;
  shippingCost: number;
  createdAt: Date;
  updatedAt: Date;
  itemsInOrder: number;
  subTotal: number;
  orderItems: OrderItem[];
  orderAddress: BillingAddress;
  shippingAddress: Address;
  payment: null;
}

export interface Country {
  code: string;
  name: string;
  phoneCode: string;
}

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: Product;
}

export interface AdminOrderFilters {
  status?: string;
  companyName?: string;
  page?: number;
  limit?: number;
}

// >>> AGREGADO: Interfaz SuscriptionPlan para el formulario de producto
export interface SuscriptionPlan {
  id: string;
  price: number; // Aseguramos que sea number
  expires: number;
  type: string;
  createdAt: Date;
  updatedAt: Date;
  companyId?: string | null;
  renewalByCompany: boolean;
}
// <<< FIN AGREGADO