import React, { useState } from 'react';
import { DollarSign, TrendingUp, Building2, ExternalLink, Users, MapPin, Calendar, Award, Target, BarChart3, Filter } from 'lucide-react';

export function NationalInvestments() {
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedStage, setSelectedStage] = useState('all');
  const [selectedSector, setSelectedSector] = useState('all');

  const majorInvestments = [
    {
      startup: 'Nubank',
      sector: 'FinTech',
      amount: 'US$ 750M',
      round: 'Série G',
      date: '2021-01-26',
      investors: ['Berkshire Hathaway', 'QED Investors', 'Sequoia Capital'],
      valuation: 'US$ 30B',
      description: 'Maior rodada de FinTech da América Latina',
      aiApplication: 'Credit scoring, fraud detection, customer service chatbots'
    },
    {
      startup: 'Stone',
      sector: 'FinTech',
      amount: 'US$ 266M',
      round: 'IPO',
      date: '2018-10-25',
      investors: ['Warrant Group', 'Gavea Investimentos'],
      valuation: 'US$ 3.2B',
      description: 'IPO na NASDAQ com foco em pagamentos',
      aiApplication: 'Payment fraud detection, risk assessment, business analytics'
    },
    {
      startup: 'iFood',
      sector: 'FoodTech',
      amount: 'US$ 500M',
      round: 'Série H',
      date: '2020-11-17',
      investors: ['Prosus', 'Just Eat Takeaway'],
      valuation: 'US$ 5.9B',
      description: 'Consolidação como líder em delivery',
      aiApplication: 'Demand forecasting, route optimization, recommendation engine'
    },
    {
      startup: 'Gympass',
      sector: 'HealthTech',
      amount: 'US$ 300M',
      round: 'Série E',
      date: '2021-06-23',
      investors: ['SoftBank', 'General Atlantic', 'Atomico'],
      valuation: 'US$ 2.2B',
      description: 'Expansão global de bem-estar corporativo',
      aiApplication: 'Personalized fitness recommendations, health analytics'
    },
    {
      startup: 'Creditas',
      sector: 'FinTech',
      amount: 'US$ 255M',
      round: 'Série D',
      date: '2021-01-14',
      investors: ['Fidelity', 'Wellington Management', 'Kaszek'],
      valuation: 'US$ 1.75B',
      description: 'Crédito garantido com IA para análise de risco',
      aiApplication: 'Credit risk modeling, automated underwriting, fraud prevention'
    },
    {
      startup: 'QuintoAndar',
      sector: 'PropTech',
      amount: 'US$ 300M',
      round: 'Série E',
      date: '2021-09-08',
      investors: ['SoftBank', 'General Atlantic', 'Ribbit Capital'],
      valuation: 'US$ 5.1B',
      description: 'Revolução no mercado imobiliário brasileiro',
      aiApplication: 'Property valuation, market analysis, tenant screening'
    },
    {
      startup: 'Loft',
      sector: 'PropTech',
      amount: 'US$ 175M',
      round: 'Série C',
      date: '2021-07-22',
      investors: ['D1 Capital Partners', 'Andreessen Horowitz'],
      valuation: 'US$ 2.9B',
      description: 'Marketplace de compra e venda de imóveis',
      aiApplication: 'Automated property valuation, market predictions'
    },
    {
      startup: 'Loggi',
      sector: 'LogTech',
      amount: 'US$ 200M',
      round: 'Série D',
      date: '2021-07-13',
      investors: ['SoftBank', 'Microsoft', 'Monashees'],
      valuation: 'US$ 2B',
      description: 'Logística urbana com otimização por IA',
      aiApplication: 'Route optimization, demand prediction, fleet management'
    },
    {
      startup: 'Wildlife Studios',
      sector: 'GameTech',
      amount: 'US$ 120M',
      round: 'Série C',
      date: '2021-01-11',
      investors: ['Benchmark', 'Bessemer Venture Partners'],
      valuation: 'US$ 3B',
      description: 'Desenvolvedora de jogos mobile com IA',
      aiApplication: 'Player behavior analysis, game balancing, personalization'
    },
    {
      startup: 'Movile',
      sector: 'MobileTech',
      amount: 'US$ 40M',
      round: 'Série F',
      date: '2020-03-12',
      investors: ['Prosus', 'Innova Capital'],
      valuation: 'US$ 1B',
      description: 'Ecossistema de aplicativos móveis',
      aiApplication: 'User engagement optimization, content recommendation'
    },
    {
      startup: 'Ebanx',
      sector: 'FinTech',
      amount: 'US$ 430M',
      round: 'Growth',
      date: '2021-09-07',
      investors: ['Advent International'],
      valuation: 'US$ 1.8B',
      description: 'Gateway de pagamentos para América Latina',
      aiApplication: 'Fraud detection, payment optimization, risk assessment'
    },
    {
      startup: 'Facily',
      sector: 'RetailTech',
      amount: 'US$ 20M',
      round: 'Série A',
      date: '2021-11-30',
      investors: ['Monashees', 'Maya Capital'],
      valuation: 'US$ 100M',
      description: 'Marketplace B2B com IA para varejo',
      aiApplication: 'Inventory optimization, demand forecasting, price intelligence'
    },
    {
      startup: 'Neoway',
      sector: 'Big Data',
      amount: 'R$ 120M',
      round: 'Série B',
      date: '2020-08-25',
      investors: ['Warburg Pincus', 'Riverwood Capital'],
      valuation: 'R$ 800M',
      description: 'Inteligência de dados para empresas',
      aiApplication: 'Predictive analytics, data mining, business intelligence'
    },
    {
      startup: 'Sensedia',
      sector: 'API Management',
      amount: 'R$ 80M',
      round: 'Série A',
      date: '2021-05-18',
      investors: ['Riverwood Capital'],
      valuation: 'R$ 400M',
      description: 'Plataforma de gestão de APIs com IA',
      aiApplication: 'API analytics, performance optimization, security monitoring'
    },
    {
      startup: 'Exact Sales',
      sector: 'SalesTech',
      amount: 'R$ 45M',
      round: 'Seed',
      date: '2021-03-15',
      investors: ['Monashees', 'Redpoint eventures'],
      valuation: 'R$ 200M',
      description: 'Automação de vendas com IA',
      aiApplication: 'Sales forecasting, lead scoring, conversation intelligence'
    }
  ];

  const investors = [
    {
      name: 'SoftBank Latin America Fund',
      type: 'Venture Capital',
      location: 'São Paulo, SP',
      aum: 'US$ 5B',
      portfolio: 28,
      notable: ['Gympass', 'Loggi', 'QuintoAndar', 'Creditas', 'Wildlife Studios'],
      website: 'https://www.softbank.com',
      description: 'Maior fundo de VC atuando na América Latina com foco em tecnologia',
      founded: 2019,
      totalDeals: 45,
      aiInvestments: 'US$ 1.2B'
    },
    {
      name: 'Kaszek Ventures',
      type: 'Venture Capital',
      location: 'São Paulo, SP',
      aum: 'US$ 1.2B',
      portfolio: 85,
      notable: ['Nubank', 'Creditas', 'Auth0', 'MercadoLibre', 'Rappi'],
      website: 'https://www.kaszek.com',
      description: 'VC pioneiro na América Latina, fundado por ex-executivos do MercadoLibre',
      founded: 2011,
      totalDeals: 120,
      aiInvestments: 'US$ 800M'
    },
    {
      name: 'Monashees',
      type: 'Venture Capital',
      location: 'São Paulo, SP',
      aum: 'R$ 2B',
      portfolio: 75,
      notable: ['iFood', 'Stone', 'Loft', 'Facily', 'Exact Sales'],
      website: 'https://monashees.com.br',
      description: 'VC brasileiro focado em early-stage e growth',
      founded: 2005,
      totalDeals: 95,
      aiInvestments: 'US$ 600M'
    },
    {
      name: 'Redpoint eventures',
      type: 'Venture Capital',
      location: 'São Paulo, SP',
      aum: 'US$ 800M',
      portfolio: 50,
      notable: ['Nubank', 'Stone', 'Wildlife Studios', 'Exact Sales'],
      website: 'https://www.redpoint.com',
      description: 'Braço brasileiro da Redpoint Ventures americana',
      founded: 2012,
      totalDeals: 68,
      aiInvestments: 'US$ 450M'
    },
    {
      name: 'Valor Capital Group',
      type: 'Growth Equity',
      location: 'São Paulo, SP',
      aum: 'US$ 500M',
      portfolio: 35,
      notable: ['Movile', 'Gympass', 'Loggi', 'Stone'],
      website: 'https://www.valorcapital.com',
      description: 'Growth equity conectando Brasil e Estados Unidos',
      founded: 2011,
      totalDeals: 42,
      aiInvestments: 'US$ 300M'
    },
    {
      name: 'General Atlantic',
      type: 'Growth Equity',
      location: 'São Paulo, SP',
      aum: 'US$ 84B',
      portfolio: 18,
      notable: ['Gympass', 'QuintoAndar', 'Nubank'],
      website: 'https://www.generalatlantic.com',
      description: 'Growth equity global com escritório no Brasil desde 2010',
      founded: 1980,
      totalDeals: 25,
      aiInvestments: 'US$ 900M'
    },
    {
      name: 'Tiger Global Management',
      type: 'Hedge Fund',
      location: 'Global (Investimentos no Brasil)',
      aum: 'US$ 65B',
      portfolio: 22,
      notable: ['Nubank', 'QuintoAndar', 'Loft', 'iFood'],
      website: 'https://www.tigerglobal.com',
      description: 'Hedge fund americano muito ativo em late-stage no Brasil',
      founded: 2001,
      totalDeals: 35,
      aiInvestments: 'US$ 1.5B'
    },
    {
      name: 'Andreessen Horowitz (a16z)',
      type: 'Venture Capital',
      location: 'Global (Investimentos no Brasil)',
      aum: 'US$ 35B',
      portfolio: 12,
      notable: ['Loft', 'Rappi'],
      website: 'https://a16z.com',
      description: 'VC americano líder em tecnologia com investimentos seletivos no Brasil',
      founded: 2009,
      totalDeals: 18,
      aiInvestments: 'US$ 400M'
    },
    {
      name: 'Riverwood Capital',
      type: 'Growth Equity',
      location: 'São Paulo, SP',
      aum: 'US$ 2.7B',
      portfolio: 25,
      notable: ['Neoway', 'Sensedia', 'Linx'],
      website: 'https://www.riverwoodcapital.com',
      description: 'Growth equity focado em tecnologia na América Latina',
      founded: 2008,
      totalDeals: 32,
      aiInvestments: 'US$ 250M'
    },
    {
      name: 'Warburg Pincus',
      type: 'Private Equity',
      location: 'Global (Investimentos no Brasil)',
      aum: 'US$ 58B',
      portfolio: 8,
      notable: ['Neoway', 'Totvs'],
      website: 'https://www.warburgpincus.com',
      description: 'Private equity global com foco em growth e buyouts',
      founded: 1966,
      totalDeals: 12,
      aiInvestments: 'US$ 180M'
    }
  ];

  const investmentsByYear = [
    { year: '2018', amount: 0.8, deals: 12, avgDeal: 66.7, unicorns: 1, exits: 2 },
    { year: '2019', amount: 1.2, deals: 18, avgDeal: 66.7, unicorns: 2, exits: 3 },
    { year: '2020', amount: 1.8, deals: 28, avgDeal: 64.3, unicorns: 3, exits: 4 },
    { year: '2021', amount: 9.4, deals: 89, avgDeal: 105.6, unicorns: 12, exits: 8 },
    { year: '2022', amount: 4.8, deals: 67, avgDeal: 71.6, unicorns: 15, exits: 12 },
    { year: '2023', amount: 3.2, deals: 45, avgDeal: 71.1, unicorns: 17, exits: 15 },
    { year: '2024', amount: 2.1, deals: 32, avgDeal: 65.6, unicorns: 18, exits: 18 }
  ];

  const sectorDistribution = [
    { sector: 'FinTech', percentage: 45.2, amount: 'US$ 4.2B', deals: 156, growth: '+23%' },
    { sector: 'E-commerce/RetailTech', percentage: 18.7, amount: 'US$ 1.7B', deals: 67, growth: '+15%' },
    { sector: 'PropTech', percentage: 12.3, amount: 'US$ 1.1B', deals: 34, growth: '+45%' },
    { sector: 'HealthTech', percentage: 8.9, amount: 'US$ 820M', deals: 28, growth: '+67%' },
    { sector: 'LogTech', percentage: 6.1, amount: 'US$ 560M', deals: 19, growth: '+34%' },
    { sector: 'EdTech', percentage: 4.2, amount: 'US$ 390M', deals: 15, growth: '+12%' },
    { sector: 'AgTech', percentage: 2.8, amount: 'US$ 260M', deals: 12, growth: '+89%' },
    { sector: 'Outros', percentage: 1.8, amount: 'US$ 170M', deals: 8, growth: '+25%' }
  ];

  const stages = ['all', 'Seed', 'Série A', 'Série B', 'Série C+', 'Growth', 'IPO'];
  const sectors = ['all', 'FinTech', 'E-commerce/RetailTech', 'PropTech', 'HealthTech', 'LogTech', 'EdTech', 'AgTech'];

  const selectedYearData = investmentsByYear.find(d => d.year === selectedYear);

  const filteredInvestments = majorInvestments.filter(investment => {
    const investmentYear = new Date(investment.date).getFullYear().toString();
    const matchesYear = selectedYear === 'all' || investmentYear === selectedYear;
    const matchesStage = selectedStage === 'all' || investment.round.includes(selectedStage);
    const matchesSector = selectedSector === 'all' || investment.sector === selectedSector;
    return matchesYear && matchesStage && matchesSector;
  });

  const filteredInvestors = investors.filter(investor => {
    return true; // Mostrar todos por enquanto
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Investimentos Nacionais em IA</h2>
            <p className="text-gray-600 mt-1">Mapeamento completo do capital investido em startups brasileiras de IA (2018-2024)</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {investmentsByYear.map(year => (
                <option key={year.year} value={year.year}>{year.year}</option>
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
              <p className="text-2xl font-bold">US$ {selectedYearData?.avgDeal.toFixed(0)}M</p>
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
              <p className="text-indigo-100 text-sm">Total Histórico</p>
              <p className="text-2xl font-bold">US$ 23.3B</p>
              <p className="text-indigo-200 text-xs mt-1">desde 2018</p>
            </div>
            <BarChart3 className="w-8 h-8 text-indigo-200" />
          </div>
        </div>
      </div>

      {/* Investment Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Evolução dos Investimentos em IA (2018-2024)</h3>
        <div className="relative">
          <div className="flex items-end justify-between space-x-1 h-64 overflow-x-auto">
            {investmentsByYear.map((data, index) => (
              <div key={data.year} className="flex-1 min-w-[60px] flex flex-col items-center group cursor-pointer">
                <div className="mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded shadow-lg min-w-max">
                    <div className="font-semibold">US$ {data.amount}B</div>
                    <div className="text-gray-300">{data.deals} deals</div>
                    <div className="text-gray-300">{data.unicorns} unicórnios</div>
                    <div className="text-gray-300">{data.exits} exits</div>
                  </div>
                </div>
                <div
                  className={`w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-1000 hover:from-blue-600 hover:to-blue-500 ${
                    data.year === selectedYear ? 'ring-2 ring-blue-300' : ''
                  }`}
                  style={{ height: `${(data.amount / 9.4) * 200}px` }}
                  onClick={() => setSelectedYear(data.year)}
                />
                <div className="text-sm font-medium text-gray-600 mt-2">
                  {data.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sector Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Distribuição por Setor</h3>
        <div className="space-y-4">
          {sectorDistribution.map((sector, index) => (
            <div key={sector.sector} className="flex items-center space-x-4">
              <div className="w-24 text-sm font-medium text-gray-900">{sector.sector}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">{sector.percentage}%</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-gray-900">{sector.amount}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      sector.growth.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {sector.growth}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                    style={{ width: `${sector.percentage}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">{sector.deals} deals</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[160px]"
            >
              <option value="all">Todos os estágios</option>
              {stages.slice(1).map(stage => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </div>
          
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[200px]"
            >
              <option value="all">Todos os setores</option>
              {sectors.slice(1).map(sector => (
                <option key={sector} value={sector}>{sector}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Major Investments */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Principais Investimentos em IA</h3>
          <p className="text-sm text-gray-500 mt-1">Maiores rodadas de startups brasileiras que aplicam inteligência artificial</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredInvestments.map((investment, index) => (
            <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{investment.startup}</h4>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      {investment.sector}
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      {investment.round}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{investment.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm mb-3">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Investimento: {investment.amount}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Award className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Valuation: {investment.valuation}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{new Date(investment.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Principais investidores:</p>
                    <div className="flex flex-wrap gap-1">
                      {investment.investors.map(investor => (
                        <span key={investor} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                          {investor}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-1">Aplicações de IA:</p>
                    <p className="text-xs text-blue-700 bg-blue-50 p-2 rounded">{investment.aiApplication}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Investors */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Principais Investidores em IA no Brasil</h3>
          <p className="text-sm text-gray-500 mt-1">VCs e fundos mais ativos em startups brasileiras de IA</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredInvestors.map((investor, index) => (
            <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{investor.name}</h4>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                      {investor.type}
                    </span>
                    <span className="text-xs text-gray-400">Fundado em {investor.founded}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{investor.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-sm mb-3">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{investor.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">AUM: {investor.aum}</span>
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
                  
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Investimentos em IA: {investor.aiInvestments}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-1">Portfolio de destaque:</p>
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
            <h4 className="text-lg font-semibold text-blue-900 mb-3">Insights do Mercado Brasileiro de IA</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <h5 className="font-semibold mb-2">Tendências 2021-2024:</h5>
                <ul className="space-y-1">
                  <li>• 2021 foi o ano recorde com US$ 9.4B investidos</li>
                  <li>• FinTech domina com 45% dos investimentos</li>
                  <li>• Crescimento de 89% em AgTech e 67% em HealthTech</li>
                  <li>• 18 unicórnios brasileiros atualmente</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2">Aplicações de IA Principais:</h5>
                <ul className="space-y-1">
                  <li>• Detecção de fraudes e análise de risco</li>
                  <li>• Sistemas de recomendação e personalização</li>
                  <li>• Otimização de rotas e logística</li>
                  <li>• Análise preditiva e business intelligence</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}