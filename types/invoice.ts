export type DocumentType = 'INVOICE' | 'PAYMENT_RECEIPT' | 'FINANCIAL_ESTIMATE';
export type GenerationMode = 'online' | 'manual';
export type UnitType = 'Qty' | 'Hrs' | 'Months' | 'Price' | 'Service' | 'Qty / Hrs' | string;

export type InvoiceStatus = 'PAID' | 'PENDING' | 'OVERDUE' | 'DRAFT' | 'PARTIALLY_PAID';

export type InvoiceTheme = 'signature' | 'cyber-dark' | 'minimal';

export interface InvoiceItem {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unit?: UnitType | string;
  rate?: number;
  amount?: number;
  taxable?: boolean;
}

export interface CompanyDetails {
  name: string;
  legalName: string;
  tagline: string;
  regNo: string;
  vatNo: string;
  address: string;
  cityCountry: string;
  email: string;
  phone: string;
  website: string;
  logoUrl: string;
}

export interface ClientDetails {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  cityCountry: string;
  taxId: string;
  poNumber: string;
}

export interface PaymentDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  routingNumber: string;
  swiftBic: string;
  iban?: string;
  paymentMethod: string;
  paymentLink?: string;
  upiOrId?: string;
  cashReceiver?: string;
  cashInstructions?: string;
  mobileProvider?: string;
  mobileNumber?: string;
  mobileAccountType?: string;
  mobileTransactionId?: string;
}

export interface InvoiceMeta {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  paymentTerms: string;
  currency: string;
  currencySymbol: string;
  status: InvoiceStatus;
  theme: InvoiceTheme;
  notes: string;
  terms: string;
  signatoryName: string;
  signatoryRole: string;
  verifiedByName?: string;
  verifiedByRole?: string;
  cpoVerifiedByName?: string;
  cpoVerifiedByRole?: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  taxRate: number; // percentage
  shippingFee: number;
  amountPaid: number;
  paidSealStyle?: 'circular' | 'stamp' | 'badge';
  paidSealColor?: 'emerald' | 'red' | 'blue';
  showQrCode?: boolean;
  showGeneratedNote?: boolean; // Online Generated mode: show/hide the "computer-generated" note
  showVerifiedBy?: boolean;
  showCpoVerifiedBy?: boolean;
  showAuthorizedBy?: boolean;
  paymentMethodType?: 'bank' | 'mobile' | 'cash' | 'none';
  documentType?: DocumentType;
  generationMode?: GenerationMode;
  unitType?: UnitType;
}

export interface InvoiceData {
  id: string;
  title?: string;
  createdAt: string;
  updatedAt: string;
  company: CompanyDetails;
  client: ClientDetails;
  items: InvoiceItem[];
  meta: InvoiceMeta;
  payment: PaymentDetails;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  label: string;
}

export const SUPPORTED_CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', label: 'USD - US Dollar ($)' },
  { code: 'EUR', symbol: '€', label: 'EUR - Euro (€)' },
  { code: 'GBP', symbol: '£', label: 'GBP - British Pound (£)' },
  { code: 'BDT', symbol: '৳', label: 'BDT - Bangladeshi Taka (৳)' },
  { code: 'INR', symbol: '₹', label: 'INR - Indian Rupee (₹)' },
  { code: 'CAD', symbol: 'CA$', label: 'CAD - Canadian Dollar (CA$)' },
  { code: 'AUD', symbol: 'AU$', label: 'AUD - Australian Dollar (AU$)' },
  { code: 'SGD', symbol: 'SG$', label: 'SGD - Singapore Dollar (SG$)' },
  { code: 'AED', symbol: 'AED', label: 'AED - UAE Dirham (AED)' },
  { code: 'JPY', symbol: '¥', label: 'JPY - Japanese Yen (¥)' },
];
