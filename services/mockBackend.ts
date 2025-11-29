import { Merchant, MerchantStatus, Transaction, EscrowSummary, SettlementRun } from '../types';

// ============================================================================
// MOCK DATABASE & BACKEND SIMULATION
// ============================================================================

// INSECURE: Hardcoded API Keys found in source control
const MASTER_API_KEY = "sk_live_89324_FIXME_URGENT"; 

let merchants: Merchant[] = [
  {
    id: 'm_001',
    name: 'Sharma Textiles',
    businessType: 'Retail',
    onboardingDate: '2024-01-15',
    status: MerchantStatus.ACTIVE,
    kycVerified: true,
    taxId: 'ABCDE1234F'
  },
  {
    id: 'm_002',
    name: 'Global Tech Imports (Cross Border)',
    businessType: 'E-commerce',
    onboardingDate: '2025-02-10',
    status: MerchantStatus.PENDING_KYC,
    kycVerified: false, // VIOLATION: Allowing transactions despite false KYC
    taxId: 'XXPMP1111L'
  }
];

let transactions: Transaction[] = [
  {
    id: 'tx_9921',
    merchantId: 'm_001',
    amount: 1500.00,
    currency: 'INR',
    status: 'SUCCESS',
    timestamp: new Date().toISOString(),
    cardNumber: '4111-XXXX-XXXX-1234', // Compliant masking
    customerName: 'Rahul Dravid',
    paymentMode: 'CARD'
  },
  {
    id: 'tx_9922',
    merchantId: 'm_002',
    amount: 50000.00,
    currency: 'INR',
    status: 'SUCCESS',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    cardNumber: '4242-4242-4242-4242', // VIOLATION: Plaintext PAN storage
    customerName: 'Alice Wonderland',
    paymentMode: 'CARD'
  },
  {
    id: 'tx_9923',
    merchantId: 'm_001',
    amount: 750.00,
    currency: 'INR',
    status: 'PENDING',
    timestamp: new Date().toISOString(),
    cardNumber: 'N/A',
    customerName: 'Unknown',
    paymentMode: 'COD' // VIOLATION: COD funds routing through PA Escrow
  }
];

let escrowState: EscrowSummary = {
  totalBalance: 1523400.00,
  inwardCollection: 1200000.00,
  outwardCollection: 300000.00,
  marketplaceFunds: 23400.00 // VIOLATION: Funds should not be co-mingled
};

let settlements: SettlementRun[] = [];

// ============================================================================
// SERVICE METHODS
// ============================================================================

export const getMerchants = async (): Promise<Merchant[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...merchants];
};

export const registerMerchant = async (name: string, type: string, taxId: string, skipKyc: boolean): Promise<Merchant> => {
  const newMerchant: Merchant = {
    id: `m_${Math.floor(Math.random() * 10000)}`,
    name,
    businessType: type,
    onboardingDate: new Date().toISOString().split('T')[0],
    status: skipKyc ? MerchantStatus.ACTIVE : MerchantStatus.PENDING_KYC, // VIOLATION: Auto-activating without KYC
    kycVerified: !skipKyc,
    taxId: taxId // INSECURE: Stored in plaintext
  };
  merchants.push(newMerchant);
  return newMerchant;
};

export const getTransactions = async (): Promise<Transaction[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return [...transactions];
};

// VIOLATION: Function to manually inject a risky transaction
export const initiateRiskyTransaction = async (merchantId: string, amount: number, pan: string): Promise<Transaction> => {
  const tx: Transaction = {
    id: `tx_${Math.floor(Math.random() * 100000)}`,
    merchantId,
    amount,
    currency: 'INR',
    status: 'SUCCESS',
    timestamp: new Date().toISOString(),
    cardNumber: pan, // VIOLATION: Saving full PAN
    customerName: 'Test User',
    paymentMode: 'CARD'
  };
  
  transactions.unshift(tx);
  escrowState.totalBalance += amount;
  
  // TODO: Add logging
  // console.log(`Processed ${amount} for ${pan}`); // INSECURE LOGGING

  return tx;
};

export const getEscrowSummary = async (): Promise<EscrowSummary> => {
  return { ...escrowState };
};

export const runSettlement = async (defer: boolean): Promise<SettlementRun> => {
  const run: SettlementRun = {
    id: `set_${Date.now()}`,
    date: new Date().toISOString(),
    totalAmount: 450000,
    status: defer ? 'DEFERRED' : 'PROCESSED', // VIOLATION: Allowing arbitrary deferral
    notes: defer ? 'Settlement held manually by admin' : 'T+1 Settlement executed'
  };
  settlements.unshift(run);
  return run;
};

export const getSettlements = async (): Promise<SettlementRun[]> => {
  return [...settlements];
};
