import React from 'react';
import { Briefcase, ExternalLink } from 'lucide-react';
import { ActiveView } from '../../App';

interface SectorChartProps {
  onNavigate: (view: ActiveView) => void;
}

export function SectorChart({ onNavigate }: SectorChartProps) {
  const sectors = [
    { name: 'FinTech', value: 22.3, count: 278, color: 'bg-emerald-500', aiApplications: ['Fraud Detection', 'Credit Scoring', 'Robo-advisors'] },
    { name: 'HealthTech', value: 18.7, count: 233, color: 'bg-blue-500', aiApplications: ['Medical Imaging', 'Drug Discovery', 'Diagnostics'] },
    { name: 'EdTech', value: 15.4, count: 192, color: 'bg-purple-500', aiApplications: ['Personalized Learning', 'Assessment', 'Content Generation'] },
    { name: 'RetailTech', value: 12.1, count: 151, color: 'bg-orange-500', aiApplications: ['Recommendation Systems', 'Inventory Management', 'Price Optimization'] },
    { name: 'AgTech', value: 9.8, count: 122, color: 'bg-green-500', aiApplications: ['Crop Monitoring', 'Precision Agriculture', 'Weather Prediction'] },
    { name: 'PropTech', value: 7.2, count: 90, color: 'bg-pink-500', aiApplications: ['Property Valuation', 'Smart Buildings', 'Market Analysis'] },
    { name: 'LegalTech', value: 6.1, count: 76, color: 'bg-indigo-500', aiApplications: ['Document Analysis', 'Contract Review', 'Legal Research'] },
    { name: 'Outros', value: 8.4, count: 105, color: 'bg-gray-400', aiApplications: ['Various Applications'] }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Briefcase className="w-5 h-5 text-gray-600" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Setores com IA</h3>
            <p className="text-sm text-gray-500">Principais segmentos que aplicam inteligência artificial</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('national-startups')}
          className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
        >
          <span>Explorar setores</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
      
      <div className="space-y-3">
        {sectors.map((sector, index) => (
          <button
            key={sector.name}
            onClick={() => onNavigate('national-startups')}
            className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            <div className={`w-3 h-3 rounded-full ${sector.color} group-hover:scale-110 transition-transform`}></div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                  {sector.name}
                </span>
                <span className="text-sm text-gray-600">{sector.value}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className={`h-2 rounded-full ${sector.color} transition-all duration-1000 group-hover:opacity-80`}
                  style={{ width: `${sector.value}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">{sector.count} startups</span>
                <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  {sector.aiApplications.slice(0, 2).join(', ')}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      {/* AI Applications Summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">Principais Aplicações de IA</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-blue-800">
          <div>• Detecção de Fraudes</div>
          <div>• Diagnósticos Médicos</div>
          <div>• Aprendizado Personalizado</div>
          <div>• Sistemas de Recomendação</div>
        </div>
      </div>
    </div>
  );
}