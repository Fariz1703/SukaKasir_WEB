import type { ApiResponse } from "../../types/apiResponse";

export interface TransactionItem {
  quantity: number;
  product_name:string;
  supplier_id: number;
  product_id: number;
  sell_price: number;
}

export interface Transaction {
  id: number;
  total_Payment: number;
  change_payment: number;
  time_payment: string; 
  date_payment: string;
  product_supplier_id: number;
  items: TransactionItem[];
}


export interface TransactionListData {
  response: Transaction[];
}

export type TransactionListResponse = ApiResponse<TransactionListData>;