

export interface Client {
  name: string;
  secondName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  accountNumber: string;
  bankCard: string;
}

export type TransactionStatus = 'Pending' | 'Completed' | 'Failed' | 'Cancelled';

export type TransactionType = 'Credit' | 'Debit' | 'Transfer' | 'Payment';

export interface Transaction {
  id: string;
  date: string; 
  name: string; 
  city: string;
  bic: string; 
  bankCard: string;
  amount: number;
  type: TransactionType;
  status: TransactionStatus;
}
