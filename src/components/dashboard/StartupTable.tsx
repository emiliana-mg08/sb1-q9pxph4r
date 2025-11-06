import React, { useState } from 'react';
import { Search, Filter, ExternalLink, Building2 } from 'lucide-react';
import { ActiveView } from '../../App';

interface StartupTableProps {
  onNavigate: (view: ActiveView) => void;
}

export function StartupTable({ onNavigate }: StartupTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');

  const startups = [
    { name: 'Nubank', sector: 'FinTech', region: 'São Paulo', funding: 'Série F', amount: 'R$ 2.6B', founded: 2013, crunchbaseUrl: 'https://www.crunchbase.com/organization/nubank' },
    { name: 'Stone', sector: 'FinTech', region: 'São Paulo', funding: 'IPO', amount: 'R$ 1.2B', founded: 2012, crunchbaseUrl: 'https://www.crunchbase.com/organization/stone-payments' },
    { name: 'iFood', sector: 'RetailTech', region: 'São Paulo', funding: 'Série H', amount: 'R$ 600M', founded: 2011, crunchbaseUrl: 'https://www.crunchbase.com/organization/ifood' },
    { name: 'Gympass', sector: 'HealthTech', region: 'São Paulo', funding: 'Série E', amount: 'R$ 300M', founded: 2012, crunchbaseUrl: 'https://www.crunchbase.com/organization/gympass' },
    { name: 'Loggi', sector: 'LogTech', region: 'São Paulo', funding: 'Série D', amount: 'R$ 200M', founded: 2013, crunchbaseUrl: 'https://www.crunchbase.com/organization/loggi' },
    { name: 'Creditas', sector: 'FinTech', region: 'São Paulo', funding: 'Série D', amount: 'R$ 255M', founded: 2012, crunchbaseUrl: 'https://www.crunchbase.com/organization/creditas' },
    { name: 'QuintoAndar', sector: 'PropTech', region: 'São Paulo', funding: 'Série E', amount: 'R$ 300M', founded: 2013, crunchbaseUrl: 'https://www.crunchbase.com/organization/quintoandar' },
    { name: 'Loft', sector: 'PropTech', region: 'São Paulo', funding: 'Série C', amount: 'R$ 175M', founded: 2018, crunchbaseUrl: 'https://www.crunchbase.com/organization/loft-br' }
  ];

  const sectors = ['all', 'FinTech', 'HealthTech', 'RetailTech', 'PropTech', 'LogTech'];

  const filteredStartups = startups.filter(startup => {
    const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         startup.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = selectedSector === 'all' || startup.sector === selectedSector;
    return matchesSearch && matchesSector;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-4 lg:p-6 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4 space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Principais Startups</h3>
          </div>
          <button
            onClick={() => onNavigate('national-startups')}
            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
          >
            <span>Ver todas</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
        
        <div className="flex flex-col lg:flex-row space-y-3 lg:space-y-0 lg:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar startups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[140px]"
            >
              <option value="all">Todos os setores</option>
              {sectors.slice(1).map(sector => (
                <option key={sector} value={sector}>{sector}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden divide-y divide-gray-200">
        {filteredStartups.map((startup, index) => (
          <div key={index} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900">{startup.name}</h4>
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
                {startup.sector}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
              <div>Região: {startup.region}</div>
              <div>Fundada: {startup.founded}</div>
              <div>Rodada: {startup.funding}</div>
              <div className="font-semibold text-green-600">{startup.amount}</div>
            </div>
            <a
              href={startup.crunchbaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <span>Ver no Crunchbase</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Startup
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Setor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Região
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rodada
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Investimento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fundação
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredStartups.map((startup, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{startup.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {startup.sector}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {startup.region}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {startup.funding}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {startup.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {startup.founded}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                  <a
                    href={startup.crunchbaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredStartups.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-gray-500">Nenhuma startup encontrada com os filtros aplicados.</p>
        </div>
      )}
    </div>
  );
}