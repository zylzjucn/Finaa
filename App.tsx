import React, { useState } from 'react';
import {
  LayoutDashboard,
  CreditCard,
  Wallet,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Plus,
  RefreshCw
} from 'lucide-react';
import { NetWorthChart, AllocationChart } from './components/DashboardCharts';
import { TransactionList } from './components/TransactionList';
import { Account, Transaction, ViewState, NetWorthPoint } from './types';
import { mockFinancialService } from './services/mockFinancialService';

export default function App() {
  const [view, setView] = useState<ViewState>('dashboard');
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Data State
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [netWorthHistory, setNetWorthHistory] = useState<NetWorthPoint[]>([]);
  
  // Computed State
  const [totals, setTotals] = useState({ assets: 0, liabilities: 0, netWorth: 0 });

  // Connect Effect
  const handleConnect = async () => {
    setIsLoading(true);
    try {
      const { accounts: fetchedAccounts, transactions: fetchedTx } = await mockFinancialService.connectBank();
      setAccounts(fetchedAccounts);
      setTransactions(fetchedTx);
      setNetWorthHistory(mockFinancialService.getHistory());
      setIsConnected(true);
      
      const t = mockFinancialService.calculateTotals(fetchedAccounts);
      setTotals(t);
    } catch (error) {
      console.error("Failed to connect", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...t,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions([newTx, ...transactions]);
    
    // Simplistic update to totals for immediate feedback
    // In a real app, this would recalculate based on account type
    if (newTx.amount > 0) {
        setTotals(prev => ({ ...prev, assets: prev.assets + newTx.amount, netWorth: prev.netWorth + newTx.amount }));
    } else {
        // Expense usually reduces assets (checking) or increases liability (credit card)
        // For simplicity, let's assume expense reduces net worth
        setTotals(prev => ({ ...prev, assets: prev.assets + newTx.amount, netWorth: prev.netWorth + newTx.amount }));
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">W</div>
            <span className="text-xl font-bold text-slate-800">WealthFlow</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              view === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>
          <button
            onClick={() => setView('transactions')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              view === 'transactions' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <CreditCard size={20} />
            Transactions
          </button>
        </nav>

        {isConnected && (
            <div className="p-4 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-400 uppercase mb-2">Connected Banks</div>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div> Chase
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div> Schwab
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div> Amex
                    </div>
                </div>
            </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-slate-800 capitalize">{view}</h1>
          {!isConnected && (
            <button
              onClick={handleConnect}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-sm"
            >
              {isLoading ? <RefreshCw className="animate-spin h-5 w-5" /> : <Plus size={20} />}
              {isLoading ? 'Connecting...' : 'Connect Accounts'}
            </button>
          )}
          {isConnected && (
            <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                Live Sync
            </div>
          )}
        </header>

        <div className="p-6 max-w-7xl mx-auto space-y-6">
          {!isConnected ? (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-4">
                <Wallet size={40} />
              </div>
              <h2 className="text-3xl font-bold text-slate-800">Connect your financial life</h2>
              <p className="text-slate-500 max-w-md">
                Securely link your bank accounts, credit cards, and investment portfolios to see your total net worth.
              </p>
              <button
                onClick={handleConnect}
                disabled={isLoading}
                className="px-8 py-3 bg-indigo-600 text-white text-lg rounded-xl font-semibold hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200 transition-all"
              >
                {isLoading ? 'Simulating Secure Connection...' : 'Connect via Plaid (Mock)'}
              </button>
              <p className="text-xs text-slate-400">
                *Demo Mode: Uses mock data for privacy. No real credentials required.
              </p>
            </div>
          ) : (
            <>
              {/* Dashboard View */}
              {view === 'dashboard' && (
                <>
                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-sm font-medium text-slate-500">Total Net Worth</p>
                          <h3 className="text-3xl font-bold text-slate-900 mt-1">
                            ${totals.netWorth.toLocaleString()}
                          </h3>
                        </div>
                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                          <TrendingUp size={24} />
                        </div>
                      </div>
                      <p className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                        +2.4% <span className="text-slate-400 font-normal">vs last month</span>
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-sm font-medium text-slate-500">Total Assets</p>
                          <h3 className="text-3xl font-bold text-slate-900 mt-1">
                            ${totals.assets.toLocaleString()}
                          </h3>
                        </div>
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                          <DollarSign size={24} />
                        </div>
                      </div>
                      <p className="text-sm text-slate-500">
                        Across {accounts.filter(a => ['Checking','Savings','Investment'].includes(a.type)).length} accounts
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-sm font-medium text-slate-500">Total Liabilities</p>
                          <h3 className="text-3xl font-bold text-slate-900 mt-1">
                            ${totals.liabilities.toLocaleString()}
                          </h3>
                        </div>
                        <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                          <TrendingDown size={24} />
                        </div>
                      </div>
                       <p className="text-sm text-red-600 font-medium flex items-center gap-1">
                        -1.2% <span className="text-slate-400 font-normal">paid off recently</span>
                      </p>
                    </div>
                  </div>

                  {/* Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <NetWorthChart data={netWorthHistory} />
                    <AllocationChart accounts={accounts} />
                  </div>
                </>
              )}

              {/* Transactions View */}
              {view === 'transactions' && (
                <TransactionList 
                  transactions={transactions} 
                  onAddTransaction={handleAddTransaction} 
                />
              )}
            </>
          )}
        </div>
      </main>
      
      {/* Mobile Nav Overlay could go here */}
    </div>
  );
}