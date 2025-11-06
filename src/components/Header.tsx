import React from 'react';
import { Menu, Bell, Search, User } from 'lucide-react';
import { ActiveView } from '../App';

interface HeaderProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  onMenuClick: () => void;
}

const viewTitles: Record<ActiveView, { title: string; subtitle: string }> = {
  'dashboard': { title: 'Dashboard Principal', subtitle: 'Panorama completo do ecossistema de startups' },
  'processor': { title: 'Processamento de Documentos', subtitle: 'Extraia dados automaticamente de PDFs e documentos' },
  'global-startups': { title: 'Startups Globais', subtitle: 'Principais startups de IA no mundo' },
  'national-startups': { title: 'Startups Nacionais', subtitle: 'Ecossistema brasileiro de startups de IA' },
  'sao-carlos-startups': { title: 'Startups São Carlos', subtitle: 'Hub de inovação do interior paulista' },
  'global-investments': { title: 'Investimentos Globais', subtitle: 'Fluxo mundial de capital em IA' },
  'national-investments': { title: 'Investimentos Nacionais', subtitle: 'Investimentos em startups brasileiras' },
  'ai-events': { title: 'Eventos de IA', subtitle: 'Conferências e eventos de inteligência artificial' },
  'references': { title: 'Referências', subtitle: 'Fontes e metodologia dos dados' }
};

export function Header({ activeView, onMenuClick }: HeaderProps) {
  const currentView = viewTitles[activeView];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
      <div className="px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left section */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">{currentView.title}</h1>
              <p className="text-sm text-gray-500">{currentView.subtitle}</p>
            </div>
          </div>
          
          {/* Right section */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="hidden md:flex relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            
            {/* Notifications */}
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            
            {/* Profile */}
            <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="hidden sm:block text-sm font-medium text-gray-700">Admin</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}