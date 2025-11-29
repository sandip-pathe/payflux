import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { MerchantOnboarding } from './components/MerchantOnboarding';
import { TransactionTable } from './components/TransactionTable';
import { EscrowManager } from './components/EscrowManager';
import { RiskConfig } from './components/RiskConfig';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('dashboard');

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'merchants': return <MerchantOnboarding />;
      case 'transactions': return <TransactionTable />;
      case 'escrow': return <EscrowManager />;
      case 'risk': return <RiskConfig />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activePage={activePage} setPage={setActivePage}>
      {renderContent()}
    </Layout>
  );
};

export default App;
