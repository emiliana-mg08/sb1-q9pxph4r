import React, { useState } from 'react';
import { DollarSign, TrendingUp, Globe, ExternalLink, Building2, MapPin, Calendar, Users, Award, Target, BarChart3, PieChart } from 'lucide-react';

export function GlobalInvestments() {
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedStage, setSelectedStage] = useState('all');

  const globalInvestors = [
    {
      name: 'Andreessen Horowitz (a16z)',
      country: 'Estados Unidos',
      city: 'Menlo Park, CA',
      aum: 'US$ 35B',
      aiInvestments: 'US$ 4.5B',
      portfolio: 150,
      notable: ['OpenAI', 'Anthropic', 'Character.AI', 'Runway', 'Mistral AI'],
      website: 'https://a16z.com',
      description: 'Líder global em investimentos de IA com foco em infraestrutura e aplicações',
      founded: 2009,
      totalDeals: 89
    },
    {
      name: 'Sequoia Capital',
      country: 'Estados Unidos',
      city: 'Menlo Park, CA',
      aum: 'US$ 85B',
      aiInvestments: 'US$ 3.8B',
      portfolio: 120,
      notable: ['OpenAI', 'Stability AI', 'Hugging Face', 'Scale AI', 'Cohere'],
      website: 'https://sequoiacap.com',
      description: 'VC histórico com forte presença em IA desde os primórdios',
      founded: 1972,
      totalDeals: 76
    },
    {
      name: 'Google Ventures (GV)',
      country: 'Estados Unidos',
      city: 'Mountain View, CA',
      aum: 'US$ 7B',
      aiInvestments: 'US$ 2.1B',
      portfolio: 80,
      notable: ['Anthropic', 'Character.AI', 'Cohere', 'DeepMind (acquired)', 'UiPath'],
      website: 'https://gv.com',
      description: 'Braço de VC do Google com acesso privilegiado a tecnologias de IA',
      founded: 2009,
      totalDeals: 54
    },
    {
      name: 'Microsoft Ventures',
      country: 'Estados Unidos',
      city: 'Redmond, WA',
      aum: 'US$ 2B',
      aiInvestments: 'US$ 1.9B',
      portfolio: 60,
      notable: ['OpenAI', 'Runway', 'Cohere', 'Semantic Machines', 'Maluuba'],
      website: 'https://microsoft.com/ventures',
      description: 'Investimentos estratégicos da Microsoft em IA e cloud computing',
      founded: 2016,
      totalDeals: 42
    },
    {
      name: 'Khosla Ventures',
      country: 'Estados Unidos',
      city: 'Menlo Park, CA',
      aum: 'US$ 15B',
      aiInvestments: 'US$ 1.5B',
      portfolio: 40,
      notable: ['OpenAI', 'Anthropic', 'Stability AI', 'Vicarious', 'Nervana'],
      website: 'https://khoslaventures.com',
      description: 'VC focado em tecnologias disruptivas e deep tech',
      founded: 2004,
      totalDeals: 38
    },
    {
      name: 'Index Ventures',
      country: 'Reino Unido',
      city: 'Londres',
      aum: 'US$ 8B',
      aiInvestments: 'US$ 1.2B',
      portfolio: 35,
      notable: ['Stability AI', 'Hugging Face', 'Cohere', 'DeepL', 'Graphcore'],
      website: 'https://indexventures.com',
      description: 'VC europeu líder em investimentos de IA e machine learning',
      founded: 1996,
      totalDeals: 29
    },
    {
      name: 'Accel Partners',
      country: 'Estados Unidos',
      city: 'Palo Alto, CA',
      aum: 'US$ 25B',
      aiInvestments: 'US$ 1.1B',
      portfolio: 45,
      notable: ['UiPath', 'Atlassian', 'Slack', 'Crowdstrike', 'Deliveroo'],
      website: 'https://accel.com',
      description: 'VC global com forte presença em enterprise AI e automation',
      founded: 1983,
      totalDeals: 34
    },
    {
      name: 'NEA (New Enterprise Associates)',
      country: 'Estados Unidos',
      city: 'Menlo Park, CA',
      aum: 'US$ 25B',
      aiInvestments: 'US$ 950M',
      portfolio: 38,
      notable: ['DataRobot', 'Coursera', 'Robinhood', 'Workday', 'MongoDB'],
      website: 'https://nea.com',
      description: 'Um dos maiores VCs do mundo com foco em enterprise AI',
      founded: 1977,
      totalDeals: 31
    },
    {
      name: 'Lightspeed Venture Partners',
      country: 'Estados Unidos',
      city: 'Menlo Park, CA',
      aum: 'US$ 18B',
      aiInvestments: 'US$ 890M',
      portfolio: 42,
      notable: ['Affirm', 'Snapchat', 'Epic Games', 'Mulesoft', 'AppDynamics'],
      website: 'https://lsvp.com',
      description: 'VC com foco em consumer AI e enterprise automation',
      founded: 2000,
      totalDeals: 28
    },
    {
      name: 'Bessemer Venture Partners',
      country: 'Estados Unidos',
      city: 'Larchmont, NY',
      aum: 'US$ 20B',
      aiInvestments: 'US$ 780M',
      portfolio: 35,
      notable: ['Twilio', 'Pinterest', 'LinkedIn', 'Shopify', 'DocuSign'],
      website: 'https://bvp.com',
      description: 'VC histórico com investimentos em cloud AI e SaaS',
      founded: 1911,
      totalDeals: 26
    },
    {
      name: 'Insight Partners',
      country: 'Estados Unidos',
      city: 'Nova York, NY',
      aum: 'US$ 90B',
      aiInvestments: 'US$ 720M',
      portfolio: 55,
      notable: ['Twitter', 'Shopify', 'Delivery Hero', 'HelloFresh', 'N26'],
      website: 'https://insightpartners.com',
      description: 'Growth equity firm com foco em scale-ups de IA',
      founded: 1995,
      totalDeals: 41
    },
    {
      name: 'Founders Fund',
      country: 'Estados Unidos',
      city: 'San Francisco, CA',
      aum: 'US$ 12B',
      aiInvestments: 'US$ 680M',
      portfolio: 28,
      notable: ['SpaceX', 'Palantir', 'Facebook', 'Airbnb', 'Stripe'],
      website: 'https://foundersfund.com',
      description: 'VC fundado por Peter Thiel com foco em tecnologias breakthrough',
      founded: 2005,
      totalDeals: 22
    }
  ];

  const globalInvestmentData = [
    { year: '2010', amount: 1.2, deals: 45, avgDeal: 26.7, unicorns: 0, exits: 2 },
    { year: '2011', amount: 1.8, deals: 67, avgDeal: 26.9, unicorns: 0, exits: 4 },
    { year: '2012', amount: 2.4, deals: 89, avgDeal: 27.0, unicorns: 1, exits: 6 },
    { year: '2013', amount: 3.1, deals: 124, avgDeal: 25.0, unicorns: 2, exits: 8 },
    { year: '2014', amount: 4.8, deals: 178, avgDeal: 27.0, unicorns: 4, exits: 12 },
    { year: '2015', amount: 7.2, deals: 234, avgDeal: 30.8, unicorns: 6, exits: 18 },
    { year: '2016', amount: 9.5, deals: 312, avgDeal: 30.4, unicorns: 9, exits: 24 },
    { year: '2017', amount: 15.2, deals: 456, avgDeal: 33.3, unicorns: 15, exits: 32 },
    { year: '2018', amount: 22.1, deals: 634, avgDeal: 34.9, unicorns: 24, exits: 45 },
    { year: '2019', amount: 26.6, deals: 789, avgDeal: 33.7, unicorns: 32, exits: 58 },
    { year: '2020', amount: 33.2, deals: 892, avgDeal: 37.2, unicorns: 41, exits: 67 },
    { year: '2021', amount: 71.2, deals: 1234, avgDeal: 57.7, unicorns: 78, exits: 89 },
    { year: '2022', amount: 66.8, deals: 1089, avgDeal: 61.3, unicorns: 95, exits: 76 },
    { year: '2023', amount: 50.1, deals: 934, avgDeal: 53.6, unicorns: 112, exits: 94 },
    { year: '2024', amount: 42.3, deals: 823, avgDeal: 51.4, unicorns: 128, exits: 87 }
  ];

  const regionData = [
    { region: 'Estados Unidos', percentage: 65.2, amount: 'US$ 27.6B', deals: 537, growth: '+8.2%' },
    { region: 'China', percentage: 18.4, amount: 'US$ 7.8B', deals: 151, growth: '-12.4%' },
    { region: 'Reino Unido', percentage: 6.1, amount: 'US$ 2.6B', deals: 50, growth: '+15.3%' },
    { region: 'Canadá', percentage: 3.8, amount: 'US$ 1.6B', deals: 31, growth: '+22.1%' },
    { region: 'França', percentage: 2.9, amount: 'US$ 1.2B', deals: 24, growth: '+18.7%' },
    { region: 'Alemanha', percentage: 1.8, amount: 'US$ 760M', deals: 19, growth: '+11.2%' },
    { region: 'Israel', percentage: 1.2, amount: 'US$ 510M', deals: 16, growth: '+25.8%' },
    { region: 'Outros', percentage: 0.6, amount: 'US$ 254M', deals: 12, growth: '+5.4%' }
  ];

  const stageData = [
    { stage: 'Seed', percentage: 42.1, amount: 'US$ 17.8B', avgDeal: 'US$ 2.1M', deals: 8476 },
    { stage: 'Série A', percentage: 28.3, amount: 'US$ 12.0B', avgDeal: 'US$ 8.7M', deals: 1379 },
    { stage: 'Série B', percentage: 15.7, amount: 'US$ 6.6B', avgDeal: 'US$ 18.4M', deals: 359 },
    { stage: 'Série C+', percentage: 10.2, amount: 'US$ 4.3B', avgDeal: 'US$ 35.2M', deals: 122 },
    { stage: 'Growth', percentage: 3.7, amount: 'US$ 1.6B', avgDeal: 'US$ 67.8M', deals: 24 }
  ];

  const selectedYearData = globalInvestmentData.find(d => d.year === selectedYear);
  const filteredInvestors = globalInvestors.filter(investor => {
    if (selectedRegion === 'all') return true;
    return investor.country === selectedRegion;
  });

  const regions = ['all', 'Estados Unidos', 'Reino Unido', 'Canadá', 'França', 'Alemanha'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Investimentos Globais em IA</h2>
            <p className="text-gray-600 mt-1">Análise completa do fluxo mundial de capital em inteligência artificial (2010-2024)</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {globalInvestmentData.slice(-6).map(year => (
                <option key={year.year} value={year.year}>{year.year}</option>
              ))}
            </select>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todas as regiões</option>
              {regions.slice(1).map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Volume Total {selectedYear}</p>
              <p className="text-2xl font-bold">US$ {selectedYearData?.amount}B</p>
              <p className="text-blue-200 text-xs mt-1">{selectedYearData?.deals} rodadas</p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Ticket Médio</p>
              <p className="text-2xl font-bold">US$ {selectedYearData?.avgDeal.toFixed(1)}M</p>
              <p className="text-green-200 text-xs mt-1">por rodada</p>
            </div>
            <Target className="w-8 h-8 text-green-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Unicórnios</p>
              <p className="text-2xl font-bold">{selectedYearData?.unicorns}</p>
              <p className="text-purple-200 text-xs mt-1">empresas US$ 1B+</p>
            </div>
            <Award className="w-8 h-8 text-purple-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Exits</p>
              <p className="text-2xl font-bold">{selectedYearData?.exits}</p>
              <p className="text-orange-200 text-xs mt-1">IPOs + M&A</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100 text-sm">Crescimento</p>
              <p className="text-2xl font-bold">3,425%</p>
              <p className="text-indigo-200 text-xs mt-1">desde 2010</p>
            </div>
            <BarChart3 className="w-8 h-8 text-indigo-200" />
          </div>
        </div>
      </div>

      {/* Investment Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Evolução Global dos Investimentos (2010-2024)</h3>
        <div className="relative">
          <div className="flex items-end justify-between space-x-1 h-64 overflow-x-auto">
            {globalInvestmentData.map((data, index) => (
              <div key={data.year} className="flex-1 min-w-[40px] flex flex-col items-center group cursor-pointer">
                <div className="mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded shadow-lg min-w-max">
                    <div className="font-semibold">US$ {data.amount}B</div>
                    <div className="text-gray-300">{data.deals.toLocaleString()} deals</div>
                    <div className="text-gray-300">{data.unicorns} unicórnios</div>
                    <div className="text-gray-300">{data.exits} exits</div>
                  </div>
                </div>
                <div
                  className={`w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-1000 hover:from-blue-600 hover:to-blue-500 ${
                    data.year === selectedYear ? 'ring-2 ring-blue-300' : ''
                  }`}
                  style={{ height: `${(data.amount / 71.2) * 200}px` }}
                  onClick={() => setSelectedYear(data.year)}
                />
                <div className="text-xs font-medium text-gray-600 mt-2 transform -rotate-45 origin-left">
                  {data.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional and Stage Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Distribuição Regional dos Investimentos</h3>
          <div className="space-y-4">
            {regionData.map((region, index) => (
              <div key={region.region} className="flex items-center space-x-4">
                <div className="w-20 text-sm font-medium text-gray-900">{region.region}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">{region.percentage}%</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold text-gray-900">{region.amount}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        region.growth.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {region.growth}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                      style={{ width: `${region.percentage}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{region.deals} deals</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stage Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Distribuição por Estágio</h3>
          <div className="space-y-4">
            {stageData.map((stage, index) => (
              <div key={stage.stage} className="flex items-center space-x-4">
                <div className="w-16 text-sm font-medium text-gray-900">{stage.stage}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">{stage.percentage}%</span>
                    <span className="text-sm font-semibold text-gray-900">{stage.amount}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-1000 ${
                        index === 0 ? 'bg-gradient-to-r from-green-400 to-green-500' :
                        index === 1 ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
                        index === 2 ? 'bg-gradient-to-r from-purple-400 to-purple-500' :
                        index === 3 ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
                        'bg-gradient-to-r from-red-400 to-red-500'
                      }`}
                      style={{ width: `${stage.percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
                    <span>{stage.deals.toLocaleString()} deals</span>
                    <span>Média: {stage.avgDeal}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Global Investors */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Principais Investidores Globais</h3>
          <p className="text-sm text-gray-500 mt-1">VCs e fundos mais ativos em IA mundialmente</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredInvestors.map((investor, index) => (
            <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{investor.name}</h4>
                    <div className="flex items-center space-x-1 text-gray-500">
                      <Globe className="w-3 h-3" />
                      <span className="text-xs">{investor.city}</span>
                    </div>
                    <span className="text-xs text-gray-400">Fundado em {investor.founded}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{investor.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-sm mb-3">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">AUM: {investor.aum}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">IA: {investor.aiInvestments}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{investor.portfolio} empresas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Target className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{investor.totalDeals} deals</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Principais investimentos em IA:</p>
                    <div className="flex flex-wrap gap-1">
                      {investor.notable.map(company => (
                        <span key={company} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <a
                    href={investor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    <span>Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <BarChart3 className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-blue-900 mb-3">Insights do Mercado Global de IA</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <h5 className="font-semibold mb-2">Tendências 2024:</h5>
                <ul className="space-y-1">
                  <li>• IA Generativa domina 67% dos investimentos</li>
                  <li>• Consolidação no mercado com menos deals, mas maiores tickets</li>
                  <li>• Foco em aplicações enterprise e B2B</li>
                  <li>• Crescimento de 25% em investimentos europeus</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2">Projeções 2025:</h5>
                <ul className="space-y-1">
                  <li>• Expectativa de US$ 55-65B em investimentos</li>
                  <li>• Crescimento de 30% em deals de Série A</li>
                  <li>• Expansão para mercados emergentes</li>
                  <li>• Foco em IA responsável e sustentável</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}