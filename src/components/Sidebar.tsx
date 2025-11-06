import React from 'react';
import { 
  BarChart3, 
  FileText, 
  Globe, 
  Building2, 
  MapPin, 
  DollarSign, 
  Calendar,
  BookOpen,
  X,
  Zap
} from 'lucide-react';
import { ActiveView } from '../App';

interface SidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ activeView, onViewChange, isOpen, onToggle }: SidebarProps) {
  const menuItems = [
    {
      id: 'dashboard' as ActiveView,
      label: 'Dashboard',
      icon: BarChart3,
      category: 'Principal'
    },
    {
      id: 'processor' as ActiveView,
      label: 'Processar Documentos',
      icon: FileText,
      category: 'Principal'
    },
    {
      id: 'global-startups' as ActiveView,
      label: 'Startups Globais',
      icon: Globe,
      category: 'Startups'
    },
    {
      id: 'national-startups' as ActiveView,
      label: 'Startups Nacionais',
      icon: Building2,
      category: 'Startups'
    },
    {
      id: 'sao-carlos-startups' as ActiveView,
      label: 'Startups São Carlos',
      icon: MapPin,
      category: 'Startups'
    },
    {
      id: 'global-investments' as ActiveView,
      label: 'Investimentos Globais',
      icon: DollarSign,
      category: 'Investimentos'
    },
    {
      id: 'national-investments' as ActiveView,
      label: 'Investimentos Nacionais',
      icon: DollarSign,
      category: 'Investimentos'
    },
    {
      id: 'ai-events' as ActiveView,
      label: 'Eventos de IA',
      icon: Calendar,
      category: 'Eventos'
    },
    {
      id: 'references' as ActiveView,
      label: 'Referências',
      icon: BookOpen,
      category: 'Documentação'
    }
  ];

  const categories = ['Principal', 'Startups', 'Investimentos', 'Eventos', 'Documentação'];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-xl border-r border-gray-200 z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">StartupAnalytics</h1>
              <p className="text-xs text-gray-500">IA & Dados</p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          {categories.map(category => (
            <div key={category} className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
                {category}
              </h3>
              <div className="space-y-1">
                {menuItems
                  .filter(item => item.category === category)
                  .map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onViewChange(item.id);
                        if (window.innerWidth < 1024) onToggle();
                      }}
                      className={`
                        w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left
                        transition-all duration-200 group
                        ${activeView === item.id
                          ? 'bg-blue-100 text-blue-700 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                        }
                      `}
                    >
                      <item.icon className={`w-4 h-4 transition-colors ${
                        activeView === item.id ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
                      }`} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-3 rounded-lg border border-blue-100">
            <p className="text-xs text-blue-900 font-medium">Dados Atualizados</p>
            <p className="text-xs text-blue-700">Última sincronização: hoje</p>
          </div>
        </div>
      </div>
    </>
  );
}