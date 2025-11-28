export enum AccountType {
  CHECKING = 'Checking',
  SAVINGS = 'Savings',
  INVESTMENT = 'Investment',
  CREDIT_CARD = 'Credit Card',
  LOAN = 'Loan'
}

export interface Account {
  id: string;
  name: string;
  institution: string;
  type: AccountType;
  balance: number;
  currency: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number; // Negative for expense, positive for income
  category: string;
  accountId: string;
  isManual: boolean;
}

export interface NetWorthPoint {
  date: string;
  value: number;
}

export interface FinancialSnapshot {
  accounts: Account[];
  transactions: Transaction[];
  netWorthHistory: NetWorthPoint[];
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
}

export type ViewState = 'dashboard' | 'transactions';