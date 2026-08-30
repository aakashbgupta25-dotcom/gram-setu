export type Role = 'CUSTOMER' | 'ENTREPRENEUR' | 'LOGISTICS' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: Role;
  entrepreneurProfile?: EntrepreneurProfile;
}

export interface EntrepreneurProfile {
  id: string;
  businessName: string;
  village: string;
  district: string;
  description: string;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  contactPhone?: string;
}

export interface Product {
  id: string;
  entrepreneurId: string;
  entrepreneur?: {
    id?: string;
    businessName: string;
    village: string;
    district: string;
    description?: string;
    verificationStatus: string;
    contactPhone?: string;
  };
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  originVillage: string;
  originDistrict: string;
  story: string;
  status: 'DRAFT' | 'PENDING' | 'VERIFIED' | 'REJECTED';
  imageUrl?: string;
  batches?: ProductBatch[];
  reviews?: Review[];
}

export interface ProductBatch {
  id: string;
  productId: string;
  batchNo: string;
  manufactureDate: string;
  expiryDate?: string;
  qrId: string;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  notes?: string;
}

export interface Document {
  id: string;
  ownerId: string;
  owner?: { name: string; email: string; role: string };
  type: 'FSSAI' | 'GST' | 'UDYAM' | 'ARTISAN_CARD' | 'QUALITY_CERT' | 'OTHER';
  fileName: string;
  storageKey: string;
  verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  reviewerNote?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  customerId: string;
  totalAmount: number;
  paymentStatus: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  orderStatus: 'PLACED' | 'CONFIRMED' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';
  shippingAddress: string;
  recipientName: string;
  recipientPhone: string;
  createdAt: string;
  items: OrderItem[];
  shipment?: Shipment;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
}

export interface Shipment {
  id: string;
  orderId: string;
  partnerId?: string;
  originDistrict: string;
  destinationDistrict: string;
  trackingStatus: 'PICKUP_REQUESTED' | 'PARTNER_ASSIGNED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED';
  estimatedDelivery: string;
  trackingHistory: string; // JSON
}

export interface Review {
  id: string;
  orderId: string;
  productId: string;
  customerId: string;
  customer?: { name: string };
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actor?: { name: string; email: string; role: string };
  action: string;
  entityType: string;
  entityId: string;
  details?: string;
  timestamp: string;
}
