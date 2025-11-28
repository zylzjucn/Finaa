import { Account, AccountType, Transaction, NetWorthPoint } from '../types';

// Helper to generate random ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// Mock Accounts Data
const MOCK_ACCOUNTS: Account[] = [
  {
    id: 'acc_1',
    name: 'Total Checking',
    institution: 'Chase',
    type: AccountType.CHECKING,
    balance: 4520.50,
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'acc_2',
    name: 'Platinum Savings',
    institution: 'Chase',
    type: AccountType.SAVINGS,
    balance: 15000.00,
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'acc_3',
    name: 'Individual Brokerage',
    institution: 'Charles Schwab',
    type: AccountType.INVESTMENT,
    balance: 85400.25, // Stocks/ETFs
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'acc_4',
    name: 'Gold Card',
    institution: 'Amex',
    type: AccountType.CREDIT_CARD,
    balance: 1250.40, // Liability
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'acc_5',
    name: 'Auto Loan',
    institution: 'Wells Fargo',
    type: AccountType.LOAN,
    balance: 12000.00, // Liability
    currency: 'USD',
    lastUpdated: new Date().toISOString(),
  }
];

// Mock Transactions
const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx_1', date: '2024-05-20', description: 'Trader Joe\'s', amount: -85.40, category: 'Groceries', accountId: 'acc_4', isManual: false },
  { id: 'tx_2', date: '2024-05-19', description: 'Shell Gas Station', amount: -45.00, category: 'Transport', accountId: 'acc_4', isManual: false },
  { id: 'tx_3', date: '2024-05-15', description: 'Spotify Premium', amount: -11.99, category: 'Subscriptions', accountId: 'acc_1', isManual: false },
  { id: 'tx_4', date: '2024-05-15', description: 'Payroll Deposit', amount: 3200.00, category: 'Income', accountId: 'acc_1', isManual: false },
  { id: 'tx_5', date: '2024-05-14', description: 'Uber Trip', amount: -24.50, category: 'Transport', accountId: 'acc_4', isManual: false },
  { id: 'tx_6', date: '2024-05-12', description: 'Netflix', amount: -15.99, category: 'Subscriptions', accountId: 'acc_1', isManual: false },
  { id: 'tx_7', date: '2024-05-10', description: 'Whole Foods', amount: -120.30, category: 'Groceries', accountId: 'acc_4', isManual: false },
  { id: 'tx_8', date: '2024-05-08', description: 'Apple Store', amount: -1200.00, category: 'Electronics', accountId: 'acc_4', isManual: false },
  { id: 'tx_9', date: '2024-05-01', description: 'Rent Payment', amount: -2100.00, category: 'Housing', accountId: 'acc_1', isManual: false },
];

const MOCK_HISTORY: NetWorthPoint[] = [
  { date: '2024-01', value: 85000 },
  { date: '2024-02', value: 87500 },
  { date: '2024-03', value: 86000 }, // Market dip
  { date: '2024-04', value: 89000 },
  { date: '2024-05', value: 91670 }, // Current approx
];

export const mockFinancialService = {
  // Simulates the Plaid Link process
  connectBank: async (): Promise<{ accounts: Account[], transactions: Transaction[] }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          accounts: MOCK_ACCOUNTS,
          transactions: MOCK_TRANSACTIONS
        });
      }, 1500); // Fake network delay
    });
  },

  getHistory: (): NetWorthPoint[] => {
    return MOCK_HISTORY;
  },

  calculateTotals: (accounts: Account[]) => {
    let assets = 0;
    let liabilities = 0;

    accounts.forEach(acc => {
      if (acc.type === AccountType.CHECKING || acc.type === AccountType.SAVINGS || acc.type === AccountType.INVESTMENT) {
        assets += acc.balance;
      } else {
        liabilities += acc.balance;
      }
    });

    return {
      assets,
      liabilities,
      netWorth: assets - liabilities
    };
  }
};
