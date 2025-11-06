import React from 'react';
import { TrendingUp, Calendar, Building2 } from 'lucide-react';

export function GrowthChart() {
  const growthData = [
    { year: '2018', startups: 89, growth: 0, color: 'from-blue-400 to-blue-500' },
    { year: '2019', startups: 134, growth: 50.6, color: 'from-blue-500 to-blue-600' },
    { year: '2020', startups: 198, growth: 47.8, color: 'from-purple-400 to-purple-500' },
    { year: '2021', startups: 312, growth: 57.6, color: 'from-purple-500 to-purple-600' },
    { year: '2022', startups: 487, growth: 56.1, color: 'from-indigo-400 to-indigo-500' },
    { year: '2023', startups: 659, growth: 35.3, color: 'from-indigo-500 to-indigo-600' },
    { year: '2024', startups: 823, growth: 24.9, color: 'from-emerald-400 to-emerald-500' }
  ];

  const maxStartups = Math.max(...growthData.map(d => d.startups));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Crescimento Anual de Startups</h3>
            <p className="text-sm text-gray-500">Evolução do ecossistema brasileiro</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>2018-2024</span>
        </div>
      </div>
      
      <div className="relative">
        {/* Chart */}
        <div className="flex items-end justify-between space-x-1 lg:space-x-2 h-48 lg:h-64 relative z-10">
          {growthData.map((data, index) => (
            <div key={data.year} className="flex-1 flex flex-col items-center group">
              {/* Value label */}
              <div className="mb-1 lg:mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="bg-gray-900 text-white text-xs px-2 lg:px-3 py-1 lg:py-2 rounded-lg shadow-lg min-w-max">
                  {data.startups} startups
                  {data.growth > 0 && (
                    <div className="text-green-300">+{data.growth.toFixed(1)}%</div>
                  )}
                </div>
              </div>
              
              {/* Bar */}
              <div className="w-full flex flex-col items-center relative">
                <div
                  className={`w-full bg-gradient-to-t ${data.color} rounded-t-lg transition-all duration-1000 ease-out shadow-sm hover:shadow-md relative overflow-hidden`}
                  style={{ 
                    height: `${(data.startups / maxStartups) * 140}px`,
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 hover:opacity-20 transition-opacity duration-300 transform -skew-x-12"></div>
                  
                  {/* Growth indicator */}
                  {data.growth > 0 && (
                    <div className="absolute -top-5 lg:-top-6 left-1/2 transform -translate-x-1/2">
                      <div className="flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                        <TrendingUp className="w-3 h-3" />
                        <span>+{data.growth.toFixed(1)}%</span>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Value at top of bar */}
                <div className="absolute -top-6 lg:-top-8 left-1/2 transform -translate-x-1/2 text-xs lg:text-sm font-semibold text-gray-700">
                  {data.startups}
                </div>
              </div>
              
              {/* Year label */}
              <div className="text-xs lg:text-sm font-medium text-gray-600 mt-2 lg:mt-3">
                {data.year}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Summary cards */}
      <div className="mt-4 lg:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2 lg:gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 lg:p-4 rounded-lg border border-blue-100">
          <div className="flex items-center space-x-2">
            <Building2 className="w-3 h-3 lg:w-4 lg:h-4 text-blue-600" />
            <span className="text-xs lg:text-sm font-medium text-blue-900">Total Atual</span>
          </div>
          <p className="text-lg lg:text-xl font-bold text-blue-900 mt-1">823</p>
          <p className="text-xs text-blue-700">startups ativas</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 lg:p-4 rounded-lg border border-green-100">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-3 h-3 lg:w-4 lg:h-4 text-green-600" />
            <span className="text-xs lg:text-sm font-medium text-green-900">Crescimento</span>
          </div>
          <p className="text-lg lg:text-xl font-bold text-green-900 mt-1">825%</p>
          <p className="text-xs text-green-700">desde 2018</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-3 lg:p-4 rounded-lg border border-purple-100">
          <div className="flex items-center space-x-2">
            <Calendar className="w-3 h-3 lg:w-4 lg:h-4 text-purple-600" />
            <span className="text-xs lg:text-sm font-medium text-purple-900">Pico</span>
          </div>
          <p className="text-lg lg:text-xl font-bold text-purple-900 mt-1">2021</p>
          <p className="text-xs text-purple-700">maior crescimento</p>
        </div>
      </div>
    </div>
  );
}