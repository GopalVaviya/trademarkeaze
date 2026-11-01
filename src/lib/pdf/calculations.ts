import {
  CalculatedItem,
  CalculatedTax,
  InvoiceCalculationResult,
  InvoiceItem,
  InvoiceState,
  ItemDiscount,
  TaxGroup,
} from "./types";
import { COMPANY_CONFIG } from "./company-config";

export function toPaise(value: number | string | undefined | null): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.round(num * 100);
}

export function fromPaise(paise: number): number {
  return (Number(paise) || 0) / 100;
}

export function formatCurrency(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(fromPaise(paise));
}

export function formatNumber(value: number | string, maximumFractionDigits = 2): string {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(Number(value) || 0);
}

export function todayISO(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function formatDate(value: string | undefined | null): string {
  if (!value) return "";
  const d = new Date(`${value}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
}

export function isIntraState(companyStateCode: string, placeOfSupplyStateCode: string): boolean {
  return (
    Boolean(companyStateCode) &&
    Boolean(placeOfSupplyStateCode) &&
    companyStateCode === placeOfSupplyStateCode
  );
}

export function calculateGST(
  taxablePaise: number,
  taxRate: number,
  companyStateCode: string,
  placeOfSupplyStateCode: string
): CalculatedTax {
  const taxable = Math.max(0, Math.round(taxablePaise));
  const rate = Math.max(0, Number(taxRate) || 0);
  const totalTax = Math.round((taxable * rate) / 100);

  if (rate === 0) {
    return {
      rate: 0,
      taxablePaise: taxable,
      cgstRate: 0,
      cgstPaise: 0,
      sgstRate: 0,
      sgstPaise: 0,
      igstRate: 0,
      igstPaise: 0,
      totalTaxPaise: 0,
      type: "none",
    };
  }

  if (isIntraState(companyStateCode, placeOfSupplyStateCode)) {
    const cgstRate = rate / 2;
    const cgstPaise = Math.round((taxable * cgstRate) / 100);
    const sgstPaise = totalTax - cgstPaise;

    return {
      rate,
      taxablePaise: taxable,
      cgstRate,
      cgstPaise,
      sgstRate: rate / 2,
      sgstPaise,
      igstRate: 0,
      igstPaise: 0,
      totalTaxPaise: cgstPaise + sgstPaise,
      type: "cgst-sgst",
    };
  }

  return {
    rate,
    taxablePaise: taxable,
    cgstRate: 0,
    cgstPaise: 0,
    sgstRate: 0,
    sgstPaise: 0,
    igstRate: rate,
    igstPaise: totalTax,
    totalTaxPaise: totalTax,
    type: "igst",
  };
}

export function calculateDiscountPaise(grossPaise: number, discount?: ItemDiscount): number {
  if (!discount) return 0;
  const val = Math.max(0, Number(discount.value) || 0);
  if (discount.type === "percentage") {
    return Math.min(grossPaise, Math.round((grossPaise * val) / 100));
  }
  return Math.min(grossPaise, toPaise(val));
}

export function calculateItem(
  item: InvoiceItem,
  companyStateCode: string,
  placeOfSupplyStateCode: string
): CalculatedItem {
  const quantity = Math.max(0, Number(item.quantity) || 0);
  const ratePaise = toPaise(item.rate);
  const grossPaise = Math.max(0, Math.round(quantity * ratePaise));
  const discountPaise = calculateDiscountPaise(grossPaise, item.discount);
  const taxablePaise = Math.max(0, grossPaise - discountPaise);

  const tax = calculateGST(
    taxablePaise,
    item.tax.rate,
    companyStateCode,
    placeOfSupplyStateCode
  );

  const totalPaise = taxablePaise + tax.totalTaxPaise;

  return {
    ...item,
    calculated: {
      quantity,
      ratePaise,
      grossPaise,
      discountPaise,
      taxablePaise,
      tax,
      totalPaise,
    },
  };
}

export function groupTaxSummaries(items: CalculatedItem[]): TaxGroup[] {
  const groups = new Map<string, TaxGroup>();

  for (const item of items) {
    const tax = item.calculated.tax;
    const key = `${tax.rate}|${tax.type}`;

    if (!groups.has(key)) {
      groups.set(key, {
        rate: tax.rate,
        type: tax.type,
        taxablePaise: 0,
        cgstPaise: 0,
        sgstPaise: 0,
        igstPaise: 0,
        totalTaxPaise: 0,
      });
    }

    const group = groups.get(key)!;
    group.taxablePaise += tax.taxablePaise;
    group.cgstPaise += tax.cgstPaise;
    group.sgstPaise += tax.sgstPaise;
    group.igstPaise += tax.igstPaise;
    group.totalTaxPaise += tax.totalTaxPaise;
  }

  return [...groups.values()];
}

export function calculateInvoice(invoice: InvoiceState): InvoiceCalculationResult {
  const calculatedItems = invoice.items.map((item) =>
    calculateItem(
      item,
      COMPANY_CONFIG.stateCode,
      invoice.invoice.placeOfSupplyStateCode || COMPANY_CONFIG.stateCode
    )
  );

  const basicPaise = calculatedItems.reduce(
    (sum, item) => sum + item.calculated.grossPaise,
    0
  );

  const discountPaise = calculatedItems.reduce(
    (sum, item) => sum + item.calculated.discountPaise,
    0
  );

  const taxablePaise = calculatedItems.reduce(
    (sum, item) => sum + item.calculated.taxablePaise,
    0
  );

  const cgstPaise = calculatedItems.reduce(
    (sum, item) => sum + item.calculated.tax.cgstPaise,
    0
  );

  const sgstPaise = calculatedItems.reduce(
    (sum, item) => sum + item.calculated.tax.sgstPaise,
    0
  );

  const igstPaise = calculatedItems.reduce(
    (sum, item) => sum + item.calculated.tax.igstPaise,
    0
  );

  const taxPaise = calculatedItems.reduce(
    (sum, item) => sum + item.calculated.tax.totalTaxPaise,
    0
  );

  const calculatedTotalPaise = taxablePaise + taxPaise;

  let roundOffPaise = 0;
  if (invoice.settings.roundOff) {
    const roundedRupee = Math.round(calculatedTotalPaise / 100);
    roundOffPaise = roundedRupee * 100 - calculatedTotalPaise;
  }

  const netPayablePaise = calculatedTotalPaise + roundOffPaise;
  const paidPaise = invoice.payment.enabled
    ? Math.max(0, toPaise(invoice.payment.paidAmount))
    : 0;
  const balancePaise = Math.max(0, netPayablePaise - paidPaise);

  return {
    items: calculatedItems,
    totals: {
      basicPaise,
      discountPaise,
      taxablePaise,
      cgstPaise,
      sgstPaise,
      igstPaise,
      taxPaise,
      calculatedTotalPaise,
      roundOffPaise,
      netPayablePaise,
      paidPaise,
      balancePaise,
    },
    taxGroups: groupTaxSummaries(calculatedItems),
  };
}
