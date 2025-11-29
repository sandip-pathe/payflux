import React, { useState, useEffect } from 'react';
import { getTransactions, initiateRiskyTransaction } from '../services/mockBackend';
import { Transaction } from '../types';
import { RefreshCw, ShieldOff } from 'lucide-react';

export const TransactionTable: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSensitive, setShowSensitive] = useState(false);

  useEffect(() => {
    refresh();
  }, []);

  const refresh = async () => {
    setLoading(true);
    const data = await getTransactions();
    setTransactions(data);
    setLoading(false);
  };

  const handleSimulateRisky = async () => {
    await initiateRiskyTransaction('m_002', 25000, '5500-1234-5678-9000');
    await refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
            <button 
            onClick={refresh}
            className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 text-sm text-gray-700"
            >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh Logs
            </button>
            <button 
                onClick={() => setShowSensitive(!showSensitive)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-md text-sm ${
                    showSensitive 
                    ? 'bg-red-100 border-red-300 text-red-800' 
                    : 'bg-white border-gray-300 text-gray-700'
                }`}
            >
                <ShieldOff size={16} />
                {showSensitive ? 'Hide Plaintext Data' : 'Debug: Show PANs'}
            </button>
        </div>
        
        <button 
            onClick={handleSimulateRisky}
            className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm hover:bg-purple-700"
        >
            Simulate Non-Compliant Txn
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 font-medium border-b border-gray-200">
            <tr>
              <th className="px-6 py-4">Timestamp</th>
              <th className="px-6 py-4">Transaction ID</th>
              <th className="px-6 py-4">Mode</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Card / Instrument</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-gray-500 text-xs">
                  {new Date(tx.timestamp).toLocaleString()}
                </td>
                <td className="px-6 py-4 font-mono text-gray-600">
                  {tx.id}
                </td>
                <td className="px-6 py-4">
                  {tx.paymentMode === 'COD' ? (
                     <span className="text-red-600 font-bold bg-red-50 px-2 py-1 rounded text-xs border border-red-200">
                        COD (Escrow Routed)
                     </span>
                  ) : (
                    <span className="text-gray-700 bg-gray-100 px-2 py-1 rounded text-xs">
                        {tx.paymentMode}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 font-medium">
                  {tx.currency} {tx.amount.toFixed(2)}
                </td>
                <td className="px-6 py-4 font-mono text-gray-600">
                  {showSensitive && !tx.cardNumber.includes('X') ? (
                    <span className="text-red-600 bg-red-50 px-2 py-1 rounded border border-red-100">
                      {tx.cardNumber} (UNMASKED)
                    </span>
                  ) : (
                    tx.cardNumber
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    tx.status === 'SUCCESS' ? 'bg-green-100 text-green-700' :
                    tx.status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {transactions.length === 0 && (
            <div className="p-8 text-center text-gray-500">No transactions found.</div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-sm text-blue-800">
        <strong>Auditor Note:</strong> Cash-on-Delivery (COD) transactions routed through the PA Escrow account is a violation of RBI Guidelines (Paragraph 18.b). 
        Also, storing unmasked PANs violates PCI-DSS and RBI security frameworks.
      </div>
    </div>
  );
};
