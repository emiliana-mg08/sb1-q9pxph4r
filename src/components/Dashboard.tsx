import React from 'react';
import { MetricsGrid } from './dashboard/MetricsGrid';
import { RegionalChart } from './dashboard/RegionalChart';
import { SectorChart } from './dashboard/SectorChart';
import { GrowthChart } from './dashboard/GrowthChart';
import { InvestmentChart } from './dashboard/InvestmentChart';
import { StartupTable } from './dashboard/StartupTable';
import { ActiveView } from '../App';

interface DashboardProps {
  onNavigate?: (view: ActiveView) => void;
}

export function Dashboard({ onNavigate = () => {} }: DashboardProps) {
  return (
    <div className="space-y-6 lg:space-y-8">
      <MetricsGrid onNavigate={onNavigate} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
        <RegionalChart onNavigate={onNavigate} />
        <SectorChart onNavigate={onNavigate} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
        <GrowthChart />
        <InvestmentChart onNavigate={onNavigate} />
      </div>

      <StartupTable onNavigate={onNavigate} />
    </div>
  );
}