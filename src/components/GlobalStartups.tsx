import React, { useState } from 'react';
import { Globe, ExternalLink, MapPin, Calendar, DollarSign, Users, Search, Filter } from 'lucide-react';

export function GlobalStartups() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const globalStartups = [
    {
      name: 'OpenAI',
      country: 'Estados Unidos',
      city: 'San Francisco',
      founded: 2015,
      employees: '1000+',
      valuation: 'US$ 90B',
      stage: 'Série C',
      description: 'Criadora do ChatGPT e GPT-4',
      website: 'https://openai.com',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/openai'
    },
    {
      name: 'Anthropic',
      country: 'Estados Unidos',
      city: 'San Francisco',
      founded: 2021,
      employees: '500+',
      valuation: 'US$ 25B',
      stage: 'Série C',
      description: 'Desenvolvedora do Claude AI',
      website: 'https://anthropic.com',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/anthropic'
    },
    {
      name: 'Stability AI',
      country: 'Reino Unido',
      city: 'Londres',
      founded: 2019,
      employees: '200+',
      valuation: 'US$ 4B',
      stage: 'Série A',
      description: 'Criadora do Stable Diffusion',
      website: 'https://stability.ai',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/stability-ai'
    },
    {
      name: 'Midjourney',
      country: 'Estados Unidos',
      city: 'San Francisco',
      founded: 2021,
      employees: '50+',
      valuation: 'US$ 2.5B',
      stage: 'Bootstrap',
      description: 'Plataforma de geração de imagens por IA',
      website: 'https://midjourney.com',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/midjourney'
    },
    {
      name: 'Character.AI',
      country: 'Estados Unidos',
      city: 'Menlo Park',
      founded: 2021,
      employees: '150+',
      valuation: 'US$ 5B',
      stage: 'Série A',
      description: 'Chatbots de IA personalizados',
      website: 'https://character.ai',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/character-ai'
    },
    {
      name: 'Hugging Face',
      country: 'França',
      city: 'Paris',
      founded: 2016,
      employees: '300+',
      valuation: 'US$ 4.5B',
      stage: 'Série D',
      description: 'Plataforma colaborativa de ML',
      website: 'https://huggingface.co',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/hugging-face'
    },
    {
      name: 'Cohere',
      country: 'Canadá',
      city: 'Toronto',
      founded: 2019,
      employees: '250+',
      valuation: 'US$ 2.2B',
      stage: 'Série C',
      description: 'Modelos de linguagem para empresas',
      website: 'https://cohere.com',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/cohere'
    },
    {
      name: 'Runway',
      country: 'Estados Unidos',
      city: 'Nova York',
      founded: 2018,
      employees: '200+',
      valuation: 'US$ 1.5B',
      stage: 'Série D',
      description: 'Ferramentas criativas de IA',
      website: 'https://runwayml.com',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/runway'
    }
  ];

  const regions = ['all', 'Estados Unidos', 'Reino Unido', 'França', 'Canadá'];

  const filteredStartups = globalStartups.filter(startup => {
    const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         startup.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || startup.country === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const getRegionStats = () => {
    const stats = regions.slice(1).map(region => ({
      region,
      count: globalStartups.filter(s => s.country === region).length,
      totalValuation: globalStartups
        .filter(s => s.country === region)
        .reduce((acc, s) => acc + parseFloat(s.valuation.replace(/[^\d.]/g, '')), 0)
    }));
    return stats.sort((a, b) => b.count - a.count);
  };

  return (
    <div className="space-y-6">
      {/* Header with global stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Startups Globais de IA</h2>
            <p className="text-gray-600 mt-1">Principais empresas de inteligência artificial no mundo</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{globalStartups.length}</div>
              <div className="text-xs text-gray-500">Startups Mapeadas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">US$ 139B</div>
              <div className="text-xs text-gray-500">Valor Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">4</div>
              <div className="text-xs text-gray-500">Países</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">2.6K+</div>
              <div className="text-xs text-gray-500">Funcionários</div>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribuição por Região</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {getRegionStats().map((stat, index) => (
            <div key={stat.region} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">{stat.region}</span>
                <Globe className="w-4 h-4 text-gray-400" />
              </div>
              <div className="text-xl font-bold text-blue-600">{stat.count}</div>
              <div className="text-xs text-gray-500">startups</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar startups globais..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[160px]"
            >
              <option value="all">Todas as regiões</option>
              {regions.slice(1).map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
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
              <div className="px-2 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-medium rounded-full">
                {startup.stage}
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span className="text-xs">{startup.city}, {startup.country}</span>
                </div>
                <div className="text-sm font-semibold text-green-600">{startup.valuation}</div>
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
    </div>
  );
}