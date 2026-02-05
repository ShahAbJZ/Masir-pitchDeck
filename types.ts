export interface InvoiceItem {
  id: number;
  description: string;
  quantity: number | string;
  unitPrice: number | string;
  totalPrice: number;
}

export interface InvoiceData {
  date: string;
  items: InvoiceItem[];
  grandTotal: number;
}

export const INITIAL_INVOICE_ROWS = 10;