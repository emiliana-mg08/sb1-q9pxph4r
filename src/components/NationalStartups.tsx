import React, { useState } from 'react';
import { Building2, ExternalLink, MapPin, Calendar, DollarSign, Users, Search, Filter } from 'lucide-react';

export function NationalStartups() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const startups = [
    {
      name: 'Nubank',
      sector: 'FinTech',
      region: 'São Paulo',
      founded: 2013,
      employees: '5000+',
      funding: 'R$ 2.6B',
      stage: 'Unicórnio',
      description: 'Banco digital líder na América Latina',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/nubank',
      website: 'https://nubank.com.br'
    },
    {
      name: 'Stone',
      sector: 'FinTech',
      region: 'São Paulo',
      founded: 2012,
      employees: '3000+',
      funding: 'R$ 1.2B',
      stage: 'IPO',
      description: 'Soluções de pagamento e serviços financeiros',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/stone-payments',
      website: 'https://stone.com.br'
    },
    {
      name: 'iFood',
      sector: 'FoodTech',
      region: 'São Paulo',
      founded: 2011,
      employees: '4000+',
      funding: 'R$ 600M',
      stage: 'Unicórnio',
      description: 'Plataforma líder de delivery de comida',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/ifood',
      website: 'https://ifood.com.br'
    },
    {
      name: 'Gympass',
      sector: 'HealthTech',
      region: 'São Paulo',
      founded: 2012,
      employees: '2000+',
      funding: 'R$ 300M',
      stage: 'Série E',
      description: 'Plataforma corporativa de bem-estar',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/gympass',
      website: 'https://gympass.com'
    },
    {
      name: 'Creditas',
      sector: 'FinTech',
      region: 'São Paulo',
      founded: 2012,
      employees: '1500+',
      funding: 'R$ 255M',
      stage: 'Série D',
      description: 'Plataforma de crédito garantido',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/creditas',
      website: 'https://creditas.com'
    },
    {
      name: 'QuintoAndar',
      sector: 'PropTech',
      region: 'São Paulo',
      founded: 2013,
      employees: '1200+',
      funding: 'R$ 300M',
      stage: 'Série E',
      description: 'Plataforma de aluguel residencial',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/quintoandar',
      website: 'https://quintoandar.com.br'
    },
    {
      name: 'Loft',
      sector: 'PropTech',
      region: 'São Paulo',
      founded: 2018,
      employees: '800+',
      funding: 'R$ 175M',
      stage: 'Série C',
      description: 'Marketplace de compra e venda de imóveis',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/loft-br',
      website: 'https://loft.com.br'
    },
    {
      name: 'Loggi',
      sector: 'LogTech',
      region: 'São Paulo',
      founded: 2013,
      employees: '1000+',
      funding: 'R$ 200M',
      stage: 'Série D',
      description: 'Plataforma de logística urbana',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/loggi',
      website: 'https://loggi.com'
    },
    {
      name: 'Movile',
      sector: 'MobileTech',
      region: 'São Paulo',
      founded: 2009,
      employees: '2500+',
      funding: 'R$ 400M',
      stage: 'Série F',
      description: 'Ecossistema de aplicativos móveis',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/movile',
      website: 'https://movile.com'
    },
    {
      name: 'Wildlife Studios',
      sector: 'GameTech',
      region: 'São Paulo',
      founded: 2011,
      employees: '600+',
      funding: 'R$ 180M',
      stage: 'Série C',
      description: 'Desenvolvedora de jogos mobile',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/wildlife-studios',
      website: 'https://wildlifestudios.com'
    }
  ];

  const sectors = ['all', 'FinTech', 'HealthTech', 'PropTech', 'FoodTech', 'LogTech', 'MobileTech', 'GameTech'];
  const regions = ['all', 'São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Santa Catarina'];

  const filteredStartups = startups.filter(startup => {
    const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         startup.sector.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         startup.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = selectedSector === 'all' || startup.sector === selectedSector;
    const matchesRegion = selectedRegion === 'all' || startup.region === selectedRegion;
    return matchesSearch && matchesSector && matchesRegion;
  });

  const getSectorColor = (sector: string) => {
    const colors: Record<string, string> = {
      'FinTech': 'bg-blue-100 text-blue-800',
      'HealthTech': 'bg-green-100 text-green-800',
      'PropTech': 'bg-purple-100 text-purple-800',
      'FoodTech': 'bg-orange-100 text-orange-800',
      'LogTech': 'bg-indigo-100 text-indigo-800',
      'MobileTech': 'bg-pink-100 text-pink-800',
      'GameTech': 'bg-yellow-100 text-yellow-800'
    };
    return colors[sector] || 'bg-gray-100 text-gray-800';
  };

  const getStageColor = (stage: string) => {
    if (stage === 'Unicórnio') return 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white';
    if (stage === 'IPO') return 'bg-gradient-to-r from-green-500 to-emerald-600 text-white';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6">
      {/* Header with stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Startups Brasileiras</h2>
            <p className="text-gray-600 mt-1">Principais empresas do ecossistema nacional de inovação</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{startups.length}</div>
              <div className="text-xs text-gray-500">Startups Mapeadas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-xs text-gray-500">Unicórnios</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">R$ 6.2B</div>
              <div className="text-xs text-gray-500">Capital Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">20K+</div>
              <div className="text-xs text-gray-500">Funcionários</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar startups, setores ou descrições..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex space-x-4">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[140px]"
              >
                <option value="all">Todos os setores</option>
                {sectors.slice(1).map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </select>
            </div>
            
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[140px]"
              >
                <option value="all">Todas as regiões</option>
                {regions.slice(1).map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Startups Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStartups.map((startup, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {startup.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{startup.description}</p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStageColor(startup.stage)}`}>
                {startup.stage}
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSectorColor(startup.sector)}`}>
                  {startup.sector}
                </span>
                <div className="flex items-center space-x-1 text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span className="text-xs">{startup.region}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Fundada em {startup.founded}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{startup.employees}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-green-500" />
                <span className="text-sm font-semibold text-green-600">{startup.funding}</span>
                <span className="text-xs text-gray-500">captados</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <a
                href={startup.crunchbaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                <span>Crunchbase</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={startup.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                <span>Website</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {filteredStartups.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma startup encontrada</h3>
          <p className="text-gray-500">Tente ajustar os filtros de busca para encontrar startups.</p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Estatísticas Rápidas</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">3</div>
            <div className="text-sm text-blue-700">Unicórnios Ativos</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">85%</div>
            <div className="text-sm text-green-700">Concentração SP</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">2012</div>
            <div className="text-sm text-purple-700">Ano Médio Fundação</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">R$ 620M</div>
            <div className="text-sm text-orange-700">Ticket Médio</div>
          </div>
        </div>
      </div>
    </div>
  );
}