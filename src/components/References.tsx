import React from 'react';
import { BookOpen, ExternalLink, FileText, Database, Globe, Calendar } from 'lucide-react';

export function References() {
  const references = [
    {
      title: 'Panorama das Startups de IA no Brasil',
      type: 'Apresentação Interna',
      source: 'Análise Proprietária',
      date: '2024',
      description: 'Apresentação com mapas, gráficos e tendências do ecossistema brasileiro de IA. Contém dados sobre distribuição regional, crescimento por período e análises setoriais.',
      url: '#',
      topics: ['Distribuição Regional', 'Crescimento Temporal', 'Análise Setorial'],
      reliability: 'Alta'
    },
    {
      title: 'Startup Landscape: Inteligência Artificial - 2024',
      type: 'Relatório de Mercado',
      source: 'Liga Ventures / Startup Scanner',
      date: '2024',
      description: 'Mapeamento completo das startups brasileiras que aplicam IA, com categorização por segmentos e análise de maturidade do mercado.',
      url: 'https://liga.ventures',
      topics: ['Mapeamento IA', 'Categorização', 'Análise B2B/B2C', 'Investimentos'],
      reliability: 'Muito Alta'
    },
    {
      title: 'Startups Report Brasil 2023',
      type: 'Relatório Nacional',
      source: 'Sebrae',
      date: '2023',
      description: 'Relatório oficial sobre o mapeamento nacional de startups, com metodologia detalhada e dados sobre 11.327 startups e 41.443 atendimentos.',
      url: 'https://sebrae.com.br',
      topics: ['Mapeamento Nacional', 'Distribuição Setorial', 'Metodologia', 'Atendimentos'],
      reliability: 'Muito Alta'
    },
    {
      title: 'Mapeamento de Startups Brasileiras',
      type: 'Base de Dados',
      source: 'Crunchbase',
      date: '2024',
      description: 'Lista abrangente com URLs e perfis de startups brasileiras no Crunchbase, útil para verificação de dados e análises individuais.',
      url: 'https://www.crunchbase.com/discover/saved/mapeamento-de-investimento-em-startups/07f032c6-f14b-4111-891e-31c7c7e6e5bb',
      topics: ['Perfis Empresariais', 'Dados de Investimento', 'Histórico Financeiro'],
      reliability: 'Alta'
    },
    {
      title: 'Relatório GenAI - Adoção no Brasil',
      type: 'Análise Setorial',
      source: 'Pesquisa Independente',
      date: '2024',
      description: 'Análise sobre adoção da IA Generativa no Brasil, com fases de evolução (Experimentação 2022, Aceleração 2023, Disrupção 2024+) e entrevistas com founders.',
      url: '#',
      topics: ['GenAI', 'Adoção Corporativa', 'Entrevistas', 'Tendências'],
      reliability: 'Alta'
    },
    {
      title: 'Global AI Investment Report 2024',
      type: 'Relatório Global',
      source: 'CB Insights',
      date: '2024',
      description: 'Análise global dos investimentos em IA, incluindo dados sobre funding, exits, e tendências por região e setor.',
      url: 'https://cbinsights.com',
      topics: ['Investimentos Globais', 'Análise Regional', 'Exits', 'Tendências'],
      reliability: 'Muito Alta'
    },
    {
      title: 'Brazilian Startup Ecosystem Report',
      type: 'Relatório Acadêmico',
      source: 'Abstartups / PwC',
      date: '2024',
      description: 'Relatório anual sobre o ecossistema brasileiro de startups, com dados sobre investimentos, exits e análise comparativa internacional.',
      url: 'https://abstartups.com.br',
      topics: ['Ecossistema Nacional', 'Comparação Internacional', 'Exits', 'Políticas Públicas'],
      reliability: 'Muito Alta'
    },
    {
      title: 'AI Events Calendar Brazil',
      type: 'Calendário de Eventos',
      source: 'Múltiplas Fontes',
      date: '2025',
      description: 'Compilação de eventos de IA no Brasil para 2025, incluindo conferências, summits, meetups e hackathons.',
      url: '#',
      topics: ['Eventos', 'Networking', 'Conferências', 'Educação'],
      reliability: 'Média'
    }
  ];

  const methodology = [
    {
      step: '1. Coleta de Dados',
      description: 'Agregação de dados de múltiplas fontes confiáveis incluindo relatórios oficiais, bases de dados públicas e pesquisas de mercado.'
    },
    {
      step: '2. Validação Cruzada',
      description: 'Verificação de consistência entre diferentes fontes e validação de dados através de múltiplas referências.'
    },
    {
      step: '3. Processamento',
      description: 'Normalização e estruturação dos dados para análise, incluindo tratamento de inconsistências e padronização de formatos.'
    },
    {
      step: '4. Análise e Síntese',
      description: 'Geração de insights através de análise estatística e criação de visualizações para facilitar a compreensão.'
    }
  ];

  const getReliabilityColor = (reliability: string) => {
    switch (reliability) {
      case 'Muito Alta': return 'bg-green-100 text-green-800';
      case 'Alta': return 'bg-blue-100 text-blue-800';
      case 'Média': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Relatório Nacional':
      case 'Relatório Global':
      case 'Relatório de Mercado':
      case 'Relatório Acadêmico':
        return FileText;
      case 'Base de Dados':
        return Database;
      case 'Calendário de Eventos':
        return Calendar;
      default:
        return BookOpen;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Referências e Metodologia</h2>
            <p className="text-gray-600 mt-1">Fontes de dados e metodologia utilizada na análise</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{references.length}</div>
              <div className="text-xs text-gray-500">Fontes Utilizadas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">5</div>
              <div className="text-xs text-gray-500">Fontes Oficiais</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">2024</div>
              <div className="text-xs text-gray-500">Dados Mais Recentes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">95%</div>
              <div className="text-xs text-gray-500">Confiabilidade</div>
            </div>
          </div>
        </div>
      </div>

      {/* Methodology */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Metodologia de Análise</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {methodology.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <h4 className="font-semibold text-gray-900">{step.step}</h4>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              
              {index < methodology.length - 1 && (
                <div className="hidden lg:block absolute top-4 -right-3 w-6 h-0.5 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* References List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Fontes de Dados</h3>
          <p className="text-sm text-gray-500 mt-1">Documentos e bases de dados utilizados na análise</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {references.map((ref, index) => {
            const IconComponent = getTypeIcon(ref.type);
            
            return (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg mt-1">
                        <IconComponent className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 mb-1">{ref.title}</h4>
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                            {ref.type}
                          </span>
                          <span className={`px-2 py-1 text-xs font-medium rounded ${getReliabilityColor(ref.reliability)}`}>
                            Confiabilidade: {ref.reliability}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3 leading-relaxed">{ref.description}</p>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <div className="flex items-center space-x-1">
                            <Globe className="w-3 h-3" />
                            <span>{ref.source}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{ref.date}</span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {ref.topics.map(topic => (
                            <span key={topic} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    {ref.url !== '#' ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        <span>Acessar</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="px-4 py-2 bg-gray-100 text-gray-500 rounded-lg text-sm font-medium">
                        Documento Interno
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Data Quality Notice */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <BookOpen className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-blue-900 mb-2">Nota sobre Qualidade dos Dados</h4>
            <div className="space-y-2 text-sm text-blue-800">
              <p>
                • <strong>Validação:</strong> Todos os dados foram validados através de múltiplas fontes quando possível
              </p>
              <p>
                • <strong>Atualização:</strong> Os dados refletem o estado mais recente disponível nas fontes consultadas
              </p>
              <p>
                • <strong>Limitações:</strong> Alguns dados podem estar desatualizados devido à natureza dinâmica do ecossistema de startups
              </p>
              <p>
                • <strong>Uso:</strong> Recomenda-se validação adicional para uso em publicações ou decisões de investimento
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact for Updates */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Atualizações e Contribuições</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Como Contribuir</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Envie correções ou atualizações de dados</li>
              <li>• Sugira novas fontes de informação</li>
              <li>• Reporte inconsistências encontradas</li>
              <li>• Compartilhe novos relatórios relevantes</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Próximas Atualizações</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Dados de Q1 2025 (previsto para abril)</li>
              <li>• Expansão para startups de outras regiões</li>
              <li>• Integração com APIs de dados em tempo real</li>
              <li>• Análises preditivas baseadas em IA</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}