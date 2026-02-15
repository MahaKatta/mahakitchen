
export type FoodCategory = 'Biryani' | 'Meals' | 'Starters' | 'Drinks' | 'Desserts';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  price: number;
  imageURL: string;
  description: string;
  availability: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phoneNumber: string;
  address?: string;
  isAdmin?: boolean;
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export type OrderStatus = 'Preparing' | 'Out for delivery' | 'Delivered';

export interface Order {
  orderId: string;
  userId: string;
  userName: string;
  items: CartItem[];
  totalPrice: number;
  paymentMethod: 'Cash on Delivery' | 'PhonePe' | 'Google Pay' | 'Paytm';
  status: OrderStatus;
  timestamp: any; // Firestore Timestamp
  address: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  message: string;
  timestamp: any;
}
