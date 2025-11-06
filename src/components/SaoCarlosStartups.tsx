import React, { useState } from 'react';
import { MapPin, ExternalLink, Calendar, Users, Building2, GraduationCap } from 'lucide-react';

export function SaoCarlosStartups() {
  const startups = [
    {
      name: 'Olist',
      sector: 'E-commerce',
      founded: 2015,
      employees: '300+',
      funding: 'R$ 186M',
      stage: 'Série C',
      description: 'Plataforma que conecta pequenos lojistas a marketplaces',
      website: 'https://olist.com',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/olist',
      connection: 'UFSCar Alumni'
    },
    {
      name: 'Neoway',
      sector: 'Big Data',
      founded: 2002,
      employees: '400+',
      funding: 'R$ 120M',
      stage: 'Série B',
      description: 'Inteligência de dados para empresas',
      website: 'https://neoway.com.br',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/neoway',
      connection: 'Parque Tecnológico'
    },
    {
      name: 'Sensedia',
      sector: 'API Management',
      founded: 2008,
      employees: '200+',
      funding: 'R$ 80M',
      stage: 'Série A',
      description: 'Plataforma de gestão de APIs',
      website: 'https://sensedia.com',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/sensedia',
      connection: 'ParqTec'
    },
    {
      name: 'Exact Sales',
      sector: 'SalesTech',
      founded: 2012,
      employees: '150+',
      funding: 'R$ 45M',
      stage: 'Seed',
      description: 'Automação de vendas com IA',
      website: 'https://exactsales.com.br',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/exact-sales',
      connection: 'Incubadora UFSCar'
    },
    {
      name: 'Involves',
      sector: 'MarTech',
      founded: 2010,
      employees: '100+',
      funding: 'R$ 25M',
      stage: 'Série A',
      description: 'Plataforma de marketing digital',
      website: 'https://involves.com.br',
      crunchbaseUrl: 'https://www.crunchbase.com/organization/involves',
      connection: 'CIETEC'
    }
  ];

  const ecosystemData = {
    universities: ['UFSCar', 'USP São Carlos', 'UNESP Araraquara'],
    incubators: ['ParqTec', 'Incubadora UFSCar', 'CIETEC'],
    accelerators: ['Acelera Partners', 'Inovativa Brasil'],
    totalEmployees: startups.reduce((acc, s) => acc + parseInt(s.employees.replace(/\D/g, '')), 0),
    totalFunding: startups.reduce((acc, s) => acc + parseInt(s.funding.replace(/\D/g, '')), 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Startups de São Carlos</h2>
            <p className="text-gray-600 mt-1">Hub de inovação do interior paulista</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{startups.length}</div>
              <div className="text-xs text-gray-500">Startups Ativas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">R$ {(ecosystemData.totalFunding / 1000).toFixed(0)}M</div>
              <div className="text-xs text-gray-500">Capital Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{ecosystemData.totalEmployees}+</div>
              <div className="text-xs text-gray-500">Empregos Gerados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">3</div>
              <div className="text-xs text-gray-500">Universidades</div>
            </div>
          </div>
        </div>
      </div>

      {/* Ecosystem Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Universidades</h3>
          </div>
          <div className="space-y-2">
            {ecosystemData.universities.map(uni => (
              <div key={uni} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700">{uni}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Building2 className="w-5 h-5 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Incubadoras</h3>
          </div>
          <div className="space-y-2">
            {ecosystemData.incubators.map(inc => (
              <div key={inc} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">{inc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-900">Aceleradoras</h3>
          </div>
          <div className="space-y-2">
            {ecosystemData.accelerators.map(acc => (
              <div key={acc} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-700">{acc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Startups List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Startups Destacadas</h3>
          <p className="text-sm text-gray-500 mt-1">Empresas que colocaram São Carlos no mapa da inovação</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {startups.map((startup, index) => (
            <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{startup.name}</h4>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      {startup.sector}
                    </span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      {startup.connection}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{startup.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Fundada em {startup.founded}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{startup.employees}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{startup.funding}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <a
                    href={startup.crunchbaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    <span>Crunchbase</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={startup.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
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
    </div>
  );
}