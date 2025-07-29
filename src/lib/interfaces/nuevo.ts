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
  orderAddress: Address;
  shippingAddress: Address;
  payment: Payment;
  companyId: string;
}

export interface Address {
  id: string;
  streetName: string;
  streetNumber: string;
  floor: string;
  apartment: string;
  postalCode: string;
  cityName: string;
  firstName: string;
  lastName: string;
  areaCode: string;
  phone: string;
  orderId: string;
  country: Country;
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

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  type: string;
  imageUrl: string;
  isDeleted: boolean;
  isOnSale: boolean;
  discount: number;
}

export interface Payment {
  status: string;
  paymentMethod?: string | null;
  transactionAmount: number;
  preferenceId: string;
  createdAt: Date;
  paymentUrl?: string | null;
}
