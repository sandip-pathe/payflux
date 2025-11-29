import React from 'react';
import { TrendingUp, AlertTriangle, DollarSign, Database } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Net Worth (Projected)</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-2">₹18.2 Cr</h3>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <DollarSign size={20} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4">Target: ₹25 Cr (Mar 2026)</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Active Merchants</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-2">1,240</h3>
            </div>
            <div className="p-2 bg-green-50 rounded-lg text-green-600">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-4">+12% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Settlements</p>
              <h3 className="text-2xl font-bold text-amber-600 mt-2">₹45.2 L</h3>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
              <Database size={20} />
            </div>
          </div>
          <p className="text-xs text-red-500 mt-4">3 Batches Delayed (T+4)</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Risk Alerts</p>
              <h3 className="text-2xl font-bold text-red-600 mt-2">5 High</h3>
            </div>
            <div className="p-2 bg-red-50 rounded-lg text-red-600">
              <AlertTriangle size={20} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4">Unencrypted PANs detected</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h4 className="text-lg font-semibold mb-4 text-gray-800">System Notices</h4>
            <div className="space-y-3">
                <div className="p-3 bg-red-50 border-l-4 border-red-500 text-sm text-red-700">
                    <strong>Compliance Warning:</strong> 3 Merchants onboarded without valid CPV (Contact Point Verification).
                </div>
                <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 text-sm text-yellow-700">
                    <strong>Operational Alert:</strong> Escrow reconciliation mismatch. Marketplace funds detected in core settlement account.
                </div>
                <div className="p-3 bg-blue-50 border-l-4 border-blue-500 text-sm text-blue-700">
                    <strong>Audit Trail:</strong> Quarterly audit report due by 15th.
                </div>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h4 className="text-lg font-semibold mb-4 text-gray-800">Volume Trend</h4>
            <div className="h-40 flex items-end justify-between space-x-2">
                {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                    <div key={i} className="w-full bg-blue-100 rounded-t-sm relative group">
                        <div 
                            className="absolute bottom-0 w-full bg-blue-600 rounded-t-sm transition-all duration-500 hover:bg-blue-700"
                            style={{ height: `${h}%` }}
                        ></div>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
            </div>
        </div>
      </div>
    </div>
  );
};
