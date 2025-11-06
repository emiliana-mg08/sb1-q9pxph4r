import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { DocumentProcessor } from './components/DocumentProcessor';
import { GlobalStartups } from './components/GlobalStartups';
import { NationalStartups } from './components/NationalStartups';
import { SaoCarlosStartups } from './components/SaoCarlosStartups';
import { GlobalInvestments } from './components/GlobalInvestments';
import { NationalInvestments } from './components/NationalInvestments';
import { AIEvents } from './components/AIEvents';
import { References } from './components/References';
import { StartupProvider } from './context/StartupContext';

export type ActiveView = 
  | 'dashboard' 
  | 'processor' 
  | 'global-startups' 
  | 'national-startups' 
  | 'sao-carlos-startups'
  | 'global-investments'
  | 'national-investments'
  | 'ai-events'
  | 'references';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'processor':
        return <DocumentProcessor />;
      case 'global-startups':
        return <GlobalStartups />;
      case 'national-startups':
        return <NationalStartups />;
      case 'sao-carlos-startups':
        return <SaoCarlosStartups />;
      case 'global-investments':
        return <GlobalInvestments />;
      case 'national-investments':
        return <NationalInvestments />;
      case 'ai-events':
        return <AIEvents />;
      case 'references':
        return <References />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <StartupProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
        <Sidebar 
          activeView={activeView} 
          onViewChange={setActiveView}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <div className="flex-1 flex flex-col lg:ml-64">
          <Header 
            activeView={activeView} 
            onViewChange={setActiveView}
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          />
          
          <main className="flex-1 p-4 lg:p-8 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </StartupProvider>
  );
}

export default App;