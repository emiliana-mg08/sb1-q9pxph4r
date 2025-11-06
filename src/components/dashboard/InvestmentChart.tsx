import React from 'react';
import { DollarSign, TrendingUp, Target, Award, ExternalLink } from 'lucide-react';
import { ActiveView } from '../../App';

interface InvestmentChartProps {
  onNavigate: (view: ActiveView) => void;
}

export function InvestmentChart({ onNavigate }: InvestmentChartProps) {
  const investmentData = [
    { year: '2019', amount: 1.2, deals: 18, avgDeal: 66.7, color: 'from-emerald-400 to-emerald-500' },
    { year: '2020', amount: 1.8, deals: 28, avgDeal: 64.3, color: 'from-emerald-500 to-emerald-600' },
    { year: '2021', amount: 3.2, deals: 45, avgDeal: 71.1, color: 'from-green-400 to-green-500' },
    { year: '2022', amount: 4.8, deals: 67, avgDeal: 71.6, color: 'from-green-500 to-green-600' },
    { year: '2023', amount: 5.2, deals: 89, avgDeal: 58.4, color: 'from-teal-400 to-teal-500' },
    { year: '2024', amount: 3.1, deals: 52, avgDeal: 59.6, color: 'from-cyan-400 to-cyan-500' }
  ];

  const maxAmount = Math.max(...investmentData.map(d => d.amount));
  const totalInvestment = investmentData.reduce((acc, d) => acc + d.amount, 0);
  const totalDeals = investmentData.reduce((acc, d) => acc + d.deals, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Investimentos por Ano</h3>
            <p className="text-sm text-gray-500">Volume de capital e rodadas</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('national-investments')}
          className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
        >
          <span>Ver investidores</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
      
      <div className="relative">
        {/* Chart */}
        <div className="flex items-end justify-between space-x-1 lg:space-x-2 h-40 lg:h-48 relative z-10">
          {investmentData.map((data, index) => (
            <button
              key={data.year}
              onClick={() => onNavigate('national-investments')}
              className="flex-1 flex flex-col items-center group"
            >
              {/* Hover tooltip */}
              <div className="mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="bg-gray-900 text-white text-xs px-2 lg:px-3 py-1 lg:py-2 rounded-lg shadow-lg min-w-max">
                  <div className="font-semibold">R$ {data.amount}B</div>
                  <div className="text-gray-300">{data.deals} rodadas</div>
                  <div className="text-gray-300">Média: R$ {data.avgDeal.toFixed(1)}M</div>
                </div>
              </div>
              
              {/* Investment bar */}
              <div className="w-full flex flex-col items-center relative">
                <div
                  className={`w-full bg-gradient-to-t ${data.color} rounded-t-lg transition-all duration-1000 ease-out shadow-sm hover:shadow-md relative overflow-hidden group-hover:scale-105`}
                  style={{ 
                    height: `${(data.amount / maxAmount) * 120}px`,
                    animationDelay: `${index * 150}ms`
                  }}
                >
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-300 transform -skew-x-12"></div>
                  
                  {/* Amount label on bar */}
                  <div className="absolute -top-5 lg:-top-6 left-1/2 transform -translate-x-1/2 text-xs font-bold text-gray-700">
                    R$ {data.amount}B
                  </div>
                </div>
                
                {/* Deals indicator */}
                <div className="absolute -top-7 lg:-top-9 right-0 bg-blue-100 text-blue-700 px-1 lg:px-2 py-1 rounded-full text-xs font-medium">
                  {data.deals}
                </div>
              </div>
              
              {/* Year label */}
              <div className="text-xs lg:text-sm font-medium text-gray-600 mt-2">
                {data.year}
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Summary statistics */}
      <div className="mt-4 lg:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-4">
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-3 lg:p-4 rounded-lg border border-emerald-100">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-3 h-3 lg:w-4 lg:h-4 text-emerald-600" />
            <span className="text-xs lg:text-sm font-medium text-emerald-900">Total</span>
          </div>
          <p className="text-lg lg:text-xl font-bold text-emerald-900 mt-1">R$ {totalInvestment.toFixed(1)}B</p>
          <p className="text-xs text-emerald-700">investido</p>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 lg:p-4 rounded-lg border border-blue-100">
          <div className="flex items-center space-x-2">
            <Target className="w-3 h-3 lg:w-4 lg:h-4 text-blue-600" />
            <span className="text-xs lg:text-sm font-medium text-blue-900">Rodadas</span>
          </div>
          <p className="text-lg lg:text-xl font-bold text-blue-900 mt-1">{totalDeals}</p>
          <p className="text-xs text-blue-700">total</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 lg:p-4 rounded-lg border border-purple-100">
          <div className="flex items-center space-x-2">
            <Award className="w-3 h-3 lg:w-4 lg:h-4 text-purple-600" />
            <span className="text-xs lg:text-sm font-medium text-purple-900">Pico</span>
          </div>
          <p className="text-lg lg:text-xl font-bold text-purple-900 mt-1">2023</p>
          <p className="text-xs text-purple-700">R$ 5.2B</p>
        </div>
        
        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 lg:p-4 rounded-lg border border-orange-100">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-3 h-3 lg:w-4 lg:h-4 text-orange-600" />
            <span className="text-xs lg:text-sm font-medium text-orange-900">Média</span>
          </div>
          <p className="text-lg lg:text-xl font-bold text-orange-900 mt-1">R$ 65M</p>
          <p className="text-xs text-orange-700">por rodada</p>
        </div>
      </div>
    </div>
  );
}