import React, { createContext, useContext, useState, ReactNode } from 'react';

interface StartupData {
  startups: number;
  investments: number;
  sectors: string[];
  regions: string[];
}

interface StartupContextType {
  data: StartupData[];
  addStartupData: (data: StartupData) => void;
  getTotalMetrics: () => {
    totalStartups: number;
    totalInvestments: number;
    uniqueSectors: number;
    uniqueRegions: number;
  };
}

const StartupContext = createContext<StartupContextType | undefined>(undefined);

export function StartupProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StartupData[]>([
    // Dados iniciais simulados
    {
      startups: 1247,
      investments: 2500,
      sectors: ['FinTech', 'HealthTech', 'EdTech', 'AgTech', 'RetailTech'],
      regions: ['São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Santa Catarina', 'Paraná']
    }
  ]);

  const addStartupData = (newData: StartupData) => {
    setData(prev => [...prev, newData]);
  };

  const getTotalMetrics = () => {
    const totalStartups = data.reduce((acc, item) => acc + item.startups, 0);
    const totalInvestments = data.reduce((acc, item) => acc + item.investments, 0);
    const allSectors = data.flatMap(item => item.sectors);
    const allRegions = data.flatMap(item => item.regions);
    
    return {
      totalStartups,
      totalInvestments,
      uniqueSectors: new Set(allSectors).size,
      uniqueRegions: new Set(allRegions).size
    };
  };

  return (
    <StartupContext.Provider value={{ data, addStartupData, getTotalMetrics }}>
      {children}
    </StartupContext.Provider>
  );
}

export function useStartupContext() {
  const context = useContext(StartupContext);
  if (context === undefined) {
    throw new Error('useStartupContext must be used within a StartupProvider');
  }
  return context;
}