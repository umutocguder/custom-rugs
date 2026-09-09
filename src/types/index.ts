/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

export type ProductCategory =
  | 'rug'
  | 'kilim'
  | 'mug'
  | 'doormat'
  | 'canvas'
  | 'pillow'
  | 'carpet_art'
  | 'car_mat'
  | 'school_mat'
  | 'protocol_rug'
  | 'promo';

export interface WhatsAppOrderRequest {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  notes?: string;
  productId: string;
  productName: string;
  productCategory: ProductCategory;
  selectedDimension: string;
  selectedMaterial: string;
  selectedEdgeFinish?: string;
  customText?: string;
  totalPrice: number;
  currency: string;
  designPreviewUrl?: string;
  roomMockupUrl?: string;
  status: 'new' | 'contacted' | 'in_production' | 'completed';
  createdAt: string;
}

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'preparing_print'
  | 'in_production'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export type UserRole = 'customer' | 'operator' | 'admin';

export interface ProductDimensionOption {
  label: string;
  widthCm: number;
  heightCm: number;
  priceMultiplier: number;
}

export interface MaterialOption {
  id: string;
  name: string;
  description: string;
  extraCost: number;
}

export interface EdgeFinishOption {
  id: string;
  name: string;
  extraCost: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  tagline?: string;
  basePrice: number;
  currency: string;
  mockupTemplateUrl: string;
  thumbnailUrl: string;
  lifestyleImageUrl: string;
  printWidthCm: number;
  printHeightCm: number;
  minDpi: number;
  dimensions: ProductDimensionOption[];
  materials: MaterialOption[];
  edgeFinishes?: EdgeFinishOption[];
  isFeatured?: boolean;
  isDealerOnly?: boolean;
  dealerPrice?: number;
  minOrderQuantity?: number;
}

export interface DealerAccount {
  id: string;
  dealerCode: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  city: string;
  taxNumber?: string;
  discountRate: number; // e.g., 0.30 for 30% discount
  status: 'active' | 'pending' | 'suspended';
  createdAt: string;
}

export interface DealerApplication {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  city: string;
  taxOffice?: string;
  taxNumber?: string;
  notes?: string;
  message?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface TransformState {
  zoom: number;
  rotate: number;
  x: number;
  y: number;
}

export interface CustomDesign {
  id: string;
  productId: string;
  imageUrl: string;
  thumbnailUrl?: string;
  printReadyUrl?: string;
  transform: TransformState;
  customText?: string;
  textColor?: string;
  textFont?: string;
  filterPreset?: 'normal' | 'grayscale' | 'vintage' | 'vibrant';
  previewSnapshotUrl?: string;
  createdAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productCategory: ProductCategory;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
  selectedDimension: ProductDimensionOption;
  selectedMaterial: MaterialOption;
  selectedEdgeFinish?: EdgeFinishOption;
  design: CustomDesign;
}

export interface ShippingAddress {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  district: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  items: CartItem[];
  totalAmount: number;
  currency: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  trackingNumber?: string;
  shippingCarrier?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'SECURITY' | 'AUDIT';

export interface StructuredLog {
  timestamp: string;
  level: LogLevel;
  correlationId: string;
  action: string;
  message: string;
  userId?: string;
  ipAddress?: string;
  durationMs?: number;
  metadata?: Record<string, unknown>;
}
