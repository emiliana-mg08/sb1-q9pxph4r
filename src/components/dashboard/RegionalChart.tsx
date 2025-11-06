import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { ActiveView } from '../../App';

interface RegionalChartProps {
  onNavigate: (view: ActiveView) => void;
}

export function RegionalChart({ onNavigate }: RegionalChartProps) {
  const regions = [
    { name: 'São Paulo', value: 58.7, count: 731, color: 'bg-blue-500' },
    { name: 'Rio de Janeiro', value: 15.2, count: 189, color: 'bg-green-500' },
    { name: 'Minas Gerais', value: 8.9, count: 111, color: 'bg-purple-500' },
    { name: 'Santa Catarina', value: 6.1, count: 76, color: 'bg-orange-500' },
    { name: 'Paraná', value: 4.8, count: 60, color: 'bg-pink-500' },
    { name: 'Outros', value: 6.3, count: 80, color: 'bg-gray-400' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-gray-600" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Distribuição Regional</h3>
            <p className="text-sm text-gray-500">Concentração de startups por estado</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('national-startups')}
          className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
        >
          <span>Ver detalhes</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
      
      <div className="space-y-4">
        {regions.map((region, index) => (
          <button
            key={region.name}
            onClick={() => onNavigate('national-startups')}
            className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            <div className={`w-3 h-3 rounded-full ${region.color} group-hover:scale-110 transition-transform`}></div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                  {region.name}
                </span>
                <span className="text-sm text-gray-600">{region.value}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${region.color} transition-all duration-1000 group-hover:opacity-80`}
                  style={{ width: `${region.value}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-1 text-left">{region.count} startups</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}