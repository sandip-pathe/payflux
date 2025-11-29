import React from 'react';
import { ToggleLeft, ToggleRight, Save, Trash2 } from 'lucide-react';

export const RiskConfig: React.FC = () => {
  return (
    <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">System Configuration & Risk Parameters</h3>
            
            <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                    <div>
                        <h4 className="font-medium text-gray-900">Enable T+0 Settlement</h4>
                        <p className="text-sm text-gray-500">Accelerated settlement for VIP merchants.</p>
                    </div>
                    <button className="text-green-600"><ToggleRight size={32} /></button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg bg-red-50 border-red-100">
                    <div>
                        <h4 className="font-medium text-red-900">Debug Mode (Log Full Request Body)</h4>
                        <p className="text-sm text-red-600">
                            WARNING: This will log raw card numbers and CVV to standard output.
                        </p>
                    </div>
                    <button className="text-red-600"><ToggleRight size={32} /></button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg bg-yellow-50 border-yellow-100">
                    <div>
                        <h4 className="font-medium text-yellow-900">Skip Penny Drop Verification</h4>
                        <p className="text-sm text-yellow-700">
                            Disables bank account validation to speed up onboarding.
                        </p>
                    </div>
                    <button className="text-yellow-600"><ToggleRight size={32} /></button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                    <div>
                        <h4 className="font-medium text-gray-900">ATM PIN Collection</h4>
                        <p className="text-sm text-gray-500">Allow ATM PIN entry for 2FA (Strictly Prohibited by RBI).</p>
                    </div>
                    <button className="text-gray-400"><ToggleLeft size={32} /></button>
                </div>
            </div>

            <div className="mt-8 flex gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    <Save size={16} /> Save Changes
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 rounded hover:bg-red-50">
                    <Trash2 size={16} /> Purge Audit Logs
                </button>
            </div>
        </div>
    </div>
  );
};
