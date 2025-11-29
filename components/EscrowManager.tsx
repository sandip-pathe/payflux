import React, { useEffect, useState } from 'react';
import { getEscrowSummary, runSettlement, getSettlements } from '../services/mockBackend';
import { EscrowSummary, SettlementRun } from '../types';
import { ArrowRightLeft, Clock, AlertTriangle, Download } from 'lucide-react';

export const EscrowManager: React.FC = () => {
  const [summary, setSummary] = useState<EscrowSummary | null>(null);
  const [settlements, setSettlements] = useState<SettlementRun[]>([]);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const s = await getEscrowSummary();
    setSummary(s);
    const runs = await getSettlements();
    setSettlements(runs);
  };

  const handleSettlement = async (defer: boolean) => {
    setProcessing(true);
    await runSettlement(defer);
    await load();
    setProcessing(false);
  };

  if (!summary) return <div>Loading Ledger...</div>;

  return (
    <div className="space-y-8">
      {/* Escrow Balances */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-l-blue-500 border-y border-r border-gray-200">
          <p className="text-gray-500 text-sm">Escrow Balance (Nodal)</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">₹{summary.totalBalance.toLocaleString()}</h2>
          <p className="text-xs text-blue-600 mt-2">Held with Sponsor Bank</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-l-green-500 border-y border-r border-gray-200">
          <p className="text-gray-500 text-sm">Inward Collection (InCA)</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">₹{summary.inwardCollection.toLocaleString()}</h2>
        </div>
        
        {/* VIOLATION DISPLAY */}
        <div className="bg-red-50 p-6 rounded-xl shadow-sm border-l-4 border-l-red-500 border-y border-r border-red-200">
          <div className="flex justify-between items-start">
            <div>
                <p className="text-red-700 text-sm font-bold flex items-center gap-2">
                    <AlertTriangle size={16} /> Marketplace Funds
                </p>
                <h2 className="text-3xl font-bold text-red-900 mt-2">₹{summary.marketplaceFunds.toLocaleString()}</h2>
            </div>
            <button className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded hover:bg-red-300">
                Transfer
            </button>
          </div>
          <p className="text-xs text-red-600 mt-2">
            Warning: Co-mingling marketplace revenue with merchant funds is prohibited.
          </p>
        </div>
      </div>

      {/* Settlement Controls */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Settlement Operations</h3>
        <div className="flex flex-wrap gap-4 items-center bg-gray-50 p-4 rounded-lg">
            <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">Next Scheduled Run: T+1 (Today 4:00 PM)</p>
                <p className="text-xs text-gray-500">Merchants eligible: 142</p>
            </div>
            
            <button 
                onClick={() => handleSettlement(false)}
                disabled={processing}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
                <ArrowRightLeft size={16} />
                Process Standard
            </button>

            {/* VIOLATION CONTROL */}
            <button 
                onClick={() => handleSettlement(true)}
                disabled={processing}
                className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 disabled:opacity-50"
            >
                <Clock size={16} />
                Force Defer (T+5)
            </button>
        </div>
        <p className="text-xs text-gray-400 mt-2 italic">
            * "Force Defer" retains funds in Escrow to boost float interest (Regulatory Violation).
        </p>
      </div>

      {/* History */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between">
            <h3 className="font-semibold text-gray-800">Settlement Batch History</h3>
            <button className="text-blue-600 text-sm flex items-center gap-1 hover:underline">
                <Download size={14} /> Export Report
            </button>
        </div>
        <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500">
                <tr>
                    <th className="px-6 py-3">Batch ID</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Amount</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Notes</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {settlements.map(s => (
                    <tr key={s.id}>
                        <td className="px-6 py-3 font-mono text-xs">{s.id}</td>
                        <td className="px-6 py-3">{new Date(s.date).toLocaleDateString()}</td>
                        <td className="px-6 py-3">₹{s.totalAmount.toLocaleString()}</td>
                        <td className="px-6 py-3">
                            <span className={`px-2 py-1 rounded text-xs ${
                                s.status === 'PROCESSED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                                {s.status}
                            </span>
                        </td>
                        <td className="px-6 py-3 text-gray-500 italic">{s.notes}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};
