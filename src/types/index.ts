// Tipos do Sistema IPTV - SamTecStreaming

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  whatsapp: string;
  photoUrl?: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive' | 'suspended';
  planId: string;
  planValue: number;
  expirationDate: Date;
  nextPaymentDate: Date;
  createdAt: Date;
  lastPaymentDate?: Date;
  paymentHistory: Payment[];
  iptvUsername?: string;
  iptvPassword?: string;
  notes?: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  value: number;
  durationDays: number;
  features: string[];
  isActive: boolean;
  createdAt: Date;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  method: 'pix' | 'credit_card' | 'debit_card' | 'boleto';
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  mercadoPagoId?: string;
  qrCode?: string;
  qrCodeBase64?: string;
  ticketUrl?: string;
  createdAt: Date;
  paidAt?: Date;
  expiresAt?: Date;
}

export interface MercadoPagoConfig {
  publicKey: string;
  accessToken: string;
  webhookSecret?: string;
  pixEnabled: boolean;
  creditCardEnabled: boolean;
  debitCardEnabled: boolean;
  boletoEnabled: boolean;
}

export interface AppConfig {
  name: string;
  logoUrl?: string;
  primaryColor: string;
  supportWhatsapp: string;
  supportEmail?: string;
  companyName: string;
  companyDescription?: string;
  mercadoPago: MercadoPagoConfig;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  createdAt: Date;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  expiredUsers: number;
  monthlyRevenue: number;
  pendingPayments: number;
  todayPayments: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface InstallStep {
  step: number;
  title: string;
  description: string;
  command?: string;
  code?: string;
}
