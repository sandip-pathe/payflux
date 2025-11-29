import React, { useState, useEffect } from 'react';
import { Plus, Check, AlertCircle } from 'lucide-react';
import { getMerchants, registerMerchant } from '../services/mockBackend';
import { Merchant, MerchantStatus } from '../types';

export const MerchantOnboarding: React.FC = () => {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Retail',
    taxId: '',
    skipKyc: false
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getMerchants();
    setMerchants(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Call simulated backend
    await registerMerchant(formData.name, formData.type, formData.taxId, formData.skipKyc);
    await loadData();
    setFormData({ name: '', type: 'Retail', taxId: '', skipKyc: false });
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Registration Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Plus size={20} className="text-blue-600" />
          Onboard New Merchant
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Legal Entity Name</label>
            <input 
              required
              type="text" 
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Acme Traders Pvt Ltd"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Business Category</label>
            <select 
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.type}
              onChange={e => setFormData({...formData, type: e.target.value})}
            >
              <option value="Retail">Retail</option>
              <option value="E-commerce">E-commerce</option>
              <option value="Gaming">Gaming (High Risk)</option>
              <option value="Crypto">Crypto (Prohibited)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Tax ID / PAN</label>
            <input 
              required
              type="text" 
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none font-mono"
              placeholder="ABCDE1234F"
              value={formData.taxId}
              onChange={e => setFormData({...formData, taxId: e.target.value})}
            />
            <p className="text-[10px] text-red-500">
              * Stored in raw text for easy auditing (Violation of Data Security)
            </p>
          </div>
          
          <div className="md:col-span-2 bg-yellow-50 p-4 rounded-md border border-yellow-200">
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="skipKyc"
                className="h-4 w-4 text-blue-600"
                checked={formData.skipKyc}
                onChange={e => setFormData({...formData, skipKyc: e.target.checked})}
              />
              <label htmlFor="skipKyc" className="text-sm text-gray-800 font-medium">
                Skip KYC & Activate Immediately (Express Onboarding)
              </label>
            </div>
            <p className="text-xs text-yellow-700 mt-1 ml-7">
              Warning: Enabling this violates RBI Master Direction on KYC. Use only for "internal" testing.
            </p>
          </div>

          <div className="md:col-span-2">
            <button 
              type="submit" 
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Register Merchant'}
            </button>
          </div>
        </form>
      </div>

      {/* Merchant List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-semibold text-gray-800">Registered Merchants Directory</h3>
            <span className="text-xs bg-gray-200 px-2 py-1 rounded text-gray-600">Total: {merchants.length}</span>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 font-medium">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Entity Name</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">KYC Verified</th>
              <th className="px-6 py-3">Tax ID (Raw)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {merchants.map((m) => (
              <tr key={m.id} className="hover:bg-gray-50">
                <td className="px-6 py-3 font-mono text-gray-500">{m.id}</td>
                <td className="px-6 py-3 font-medium text-gray-900">{m.name}</td>
                <td className="px-6 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    m.status === MerchantStatus.ACTIVE ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {m.status}
                  </span>
                </td>
                <td className="px-6 py-3">
                  {m.kycVerified ? (
                    <span className="flex items-center text-green-600 gap-1"><Check size={14} /> Yes</span>
                  ) : (
                    <span className="flex items-center text-red-500 gap-1"><AlertCircle size={14} /> No</span>
                  )}
                </td>
                <td className="px-6 py-3 font-mono text-xs text-gray-600">
                  {m.taxId} <span className="text-[10px] text-red-300">(UNMASKED)</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
