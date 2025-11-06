import React from 'react';
import { Building2, DollarSign, MapPin, Briefcase, TrendingUp, ExternalLink } from 'lucide-react';
import { useStartupContext } from '../../context/StartupContext';
import { ActiveView } from '../../App';

interface MetricsGridProps {
  onNavigate: (view: ActiveView) => void;
}

export function MetricsGrid({ onNavigate }: MetricsGridProps) {
  const { getTotalMetrics } = useStartupContext();
  const metrics = getTotalMetrics();

  const cards = [
    {
      title: 'Total de Startups',
      value: metrics.totalStartups.toLocaleString(),
      icon: Building2,
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
      change: '+12%',
      changeType: 'positive' as const,
      onClick: () => onNavigate('national-startups'),
      description: 'Ver todas as startups'
    },
    {
      title: 'Investimentos',
      value: `R$ ${(metrics.totalInvestments / 1000).toFixed(1)}B`,
      icon: DollarSign,
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      change: '+35%',
      changeType: 'positive' as const,
      onClick: () => onNavigate('national-investments'),
      description: 'Ver detalhes de investimentos'
    },
    {
      title: 'Setores Ativos',
      value: metrics.uniqueSectors.toString(),
      icon: Briefcase,
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600',
      change: '+8%',
      changeType: 'positive' as const,
      onClick: () => onNavigate('dashboard'),
      description: 'Explorar setores de IA'
    },
    {
      title: 'Regiões',
      value: metrics.uniqueRegions.toString(),
      icon: MapPin,
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600',
      change: 'Estável',
      changeType: 'neutral' as const,
      onClick: () => onNavigate('dashboard'),
      description: 'Ver distribuição regional'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {cards.map((card, index) => (
        <button
          key={index}
          onClick={card.onClick}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 lg:p-6 hover:shadow-lg transition-all duration-300 text-left group transform hover:scale-105"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
              <p className="text-xl lg:text-2xl font-bold text-gray-900">{card.value}</p>
            </div>
            <div className={`${card.color} ${card.hoverColor} p-2 lg:p-3 rounded-lg transition-colors group-hover:shadow-md`}>
              <card.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <TrendingUp className={`w-3 h-3 lg:w-4 lg:h-4 mr-1 ${
                card.changeType === 'positive' ? 'text-green-500' : 
                card.changeType === 'negative' ? 'text-red-500' : 'text-gray-500'
              }`} />
              <span className={`text-xs lg:text-sm font-medium ${
                card.changeType === 'positive' ? 'text-green-600' : 
                card.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {card.change}
              </span>
            </div>
            
            <div className="flex items-center space-x-1 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs font-medium">{card.description}</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}