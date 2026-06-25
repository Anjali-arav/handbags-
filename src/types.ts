export interface Handbag {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number; // e.g. 15 for 15% off
  rating: number;
  reviewsCount: number;
  features: string[];
  description: string;
  images: string[]; // array of images for the gallery
  category: string;
  stock: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface CartItem {
  handbag: Handbag;
  quantity: number;
}

export interface Order {
  id: string;
  customerDetails: CustomerDetails;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
  paymentMethod: 'UPI' | 'Card Payment' | 'Cash On Delivery';
  paymentStatus: 'Paid' | 'Pending';
}

export interface CallRequest {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  message: string;
  date: string;
  status: 'Pending' | 'Contacted';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}
