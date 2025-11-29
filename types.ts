export enum MerchantStatus {
  ACTIVE = 'ACTIVE',
  PENDING_KYC = 'PENDING_KYC',
  SUSPENDED = 'SUSPENDED'
}

export interface Merchant {
  id: string;
  name: string;
  businessType: string;
  onboardingDate: string;
  status: MerchantStatus;
  kycVerified: boolean;
  // INSECURE: Storing raw PAN or tax documents in metadata without encryption
  taxId?: string; 
}

export interface Transaction {
  id: string;
  merchantId: string;
  amount: number;
  currency: string;
  status: 'SUCCESS' | 'FAILED' | 'PENDING' | 'REFUNDED';
  timestamp: string;
  // INSECURE: Some transactions in this system store full PAN
  cardNumber: string; 
  customerName: string;
  paymentMode: 'CARD' | 'UPI' | 'NET_BANKING' | 'COD'; // COD routed through PA is a violation
}

export interface EscrowSummary {
  totalBalance: number;
  inwardCollection: number; // InCA
  outwardCollection: number; // OCA
  marketplaceFunds: number; // VIOLATION: Co-mingling marketplace funds
}

export interface SettlementRun {
  id: string;
  date: string;
  totalAmount: number;
  status: 'PROCESSED' | 'DEFERRED';
  notes?: string;
}