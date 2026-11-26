import { SizeOption } from '../data/storeData';

export interface CartItem {
  key: string; // `${productId}__${colorName}__${size}`
  productId: string;
  name: string;
  price: number;
  image: string;
  colorName: string;
  colorHex: string;
  size: SizeOption;
  quantity: number;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shippingCost: number;
  total: number;
  placedAt: string;
}
