export interface ItemDiscount {
  type: "amount" | "percentage";
  value: number;
}

export interface ItemTax {
  rate: number;
}

export interface InvoiceItem {
  id: string;
  description: string;
  sac: string;
  quantity: number;
  rate: number;
  discount: ItemDiscount;
  tax: ItemTax;
}

export interface CalculatedTax {
  rate: number;
  taxablePaise: number;
  cgstRate: number;
  cgstPaise: number;
  sgstRate: number;
  sgstPaise: number;
  igstRate: number;
  igstPaise: number;
  totalTaxPaise: number;
  type: "none" | "cgst-sgst" | "igst";
}

export interface CalculatedItem extends InvoiceItem {
  calculated: {
    quantity: number;
    ratePaise: number;
    grossPaise: number;
    discountPaise: number;
    taxablePaise: number;
    tax: CalculatedTax;
    totalPaise: number;
  };
}

export interface TaxGroup {
  rate: number;
  type: "none" | "cgst-sgst" | "igst";
  taxablePaise: number;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
  totalTaxPaise: number;
}

export interface InvoiceTotals {
  basicPaise: number;
  discountPaise: number;
  taxablePaise: number;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
  taxPaise: number;
  calculatedTotalPaise: number;
  roundOffPaise: number;
  netPayablePaise: number;
  paidPaise: number;
  balancePaise: number;
}

export interface InvoiceCalculationResult {
  items: CalculatedItem[];
  totals: InvoiceTotals;
  taxGroups: TaxGroup[];
}

export interface CompanyConfig {
  name: string;
  logoPath: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  gstin: string;
  pan: string;
  state: string;
  stateCode: string;
  bank: {
    name: string;
    accountName: string;
    accountNumber: string;
    ifsc: string;
  };
  terms: string[];
}

export interface CustomerState {
  name: string;
  companyName: string;
  mobile: string;
  email: string;
  address: string;
  state: string;
  stateCode: string;
  gstin: string;
  pan: string;
}

export interface InvoiceDocState {
  number: string;
  date: string;
  dueDate: string;
  paymentTerms: string;
  placeOfSupply: string;
  placeOfSupplyStateCode: string;
}

export interface PaymentState {
  enabled: boolean;
  paidAmount: number;
  status: "unpaid" | "partial" | "paid";
}

export interface SettingsState {
  roundOff: boolean;
}

export interface InvoiceState {
  company: CompanyConfig;
  customer: CustomerState;
  invoice: InvoiceDocState;
  items: InvoiceItem[];
  payment: PaymentState;
  settings: SettingsState;
}

export interface SavedItemRecord {
  id: string;
  name: string;
  description: string;
  sac: string;
  rate: number;
  tax: number | null;
}
