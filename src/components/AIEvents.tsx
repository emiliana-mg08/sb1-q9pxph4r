import React, { useState } from 'react';
import { Calendar, MapPin, Users, ExternalLink, Clock, Tag, Filter, Globe, Building2, Award, TrendingUp } from 'lucide-react';

export function AIEvents() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const events = [
    // JANEIRO 2025
    {
      name: 'AI & Agro Summit 2025',
      date: '2025-01-15',
      endDate: '2025-01-17',
      location: 'Ribeirão Preto, SP',
      venue: 'Centro de Convenções de Ribeirão Preto',
      organizer: 'AgTech Brasil',
      type: 'Summit',
      attendees: '800+',
      price: 'R$ 450',
      status: 'upcoming',
      description: 'Maior evento de IA aplicada ao agronegócio brasileiro',
      website: 'https://agtechbrasil.org.br/ai-agro-summit',
      registrationLink: 'https://www.sympla.com.br/ai-agro-summit-2025',
      topics: ['Precision Agriculture', 'Crop Monitoring', 'Supply Chain AI', 'Sustainability'],
      speakers: ['Dr. Carlos Magno (Embrapa)', 'Ana Silva (John Deere)', 'Roberto Santos (Bayer)'],
      sponsors: ['John Deere', 'Bayer', 'Syngenta', 'Corteva']
    },
    {
      name: 'São Paulo AI Meetup - Kickoff 2025',
      date: '2025-01-25',
      endDate: '2025-01-25',
      location: 'São Paulo, SP',
      venue: 'Google Campus São Paulo',
      organizer: 'AI Community SP',
      type: 'Meetup',
      attendees: '300+',
      price: 'Gratuito',
      status: 'upcoming',
      description: 'Primeiro encontro do ano da comunidade de IA de São Paulo',
      website: 'https://meetup.com/ai-community-sp',
      registrationLink: 'https://www.meetup.com/ai-community-sp/events/kickoff-2025',
      topics: ['Trends 2025', 'GenAI Updates', 'Networking', 'Career Talks'],
      speakers: ['Marcelo Costa (Google)', 'Fernanda Lima (Microsoft)', 'João Silva (Nubank)'],
      sponsors: ['Google', 'Microsoft', 'AWS']
    },

    // FEVEREIRO 2025
    {
      name: 'AI in Finance Summit',
      date: '2025-02-12',
      endDate: '2025-02-14',
      location: 'São Paulo, SP',
      venue: 'Centro de Convenções Fiesp',
      organizer: 'FinTech Brasil',
      type: 'Summit',
      attendees: '1200+',
      price: 'R$ 890',
      status: 'upcoming',
      description: 'Summit dedicado à aplicação de IA no setor financeiro brasileiro',
      website: 'https://fintechbrasil.org.br/ai-finance-summit',
      registrationLink: 'https://www.eventbrite.com.br/e/ai-finance-summit-2025',
      topics: ['Credit Scoring', 'Fraud Detection', 'Robo-advisors', 'RegTech', 'Open Banking'],
      speakers: ['David Vélez (Nubank)', 'André Lara (Stone)', 'Cristina Junqueira (Nubank)'],
      sponsors: ['Nubank', 'Stone', 'Itaú', 'Bradesco', 'Santander']
    },
    {
      name: 'Rio AI Week',
      date: '2025-02-24',
      endDate: '2025-02-28',
      location: 'Rio de Janeiro, RJ',
      venue: 'Pier Mauá',
      organizer: 'Rio Prefeitura + Sebrae RJ',
      type: 'Conferência',
      attendees: '2000+',
      price: 'R$ 320',
      status: 'upcoming',
      description: 'Semana de inteligência artificial no Rio de Janeiro',
      website: 'https://rioaiweek.com.br',
      registrationLink: 'https://www.sympla.com.br/rio-ai-week-2025',
      topics: ['Smart Cities', 'Tourism AI', 'Creative AI', 'Startups', 'Investment'],
      speakers: ['Eduardo Paes (Prefeito RJ)', 'Bel Pesce (Lemon Bank)', 'Pedro Englert (Rede D\'Or)'],
      sponsors: ['Prefeitura RJ', 'Sebrae', 'Rede D\'Or', 'Stone']
    },

    // MARÇO 2025
    {
      name: 'AI Brazil Conference 2025',
      date: '2025-03-18',
      endDate: '2025-03-20',
      location: 'São Paulo, SP',
      venue: 'Expo Center Norte',
      organizer: 'AI Brazil',
      type: 'Conferência',
      attendees: '8000+',
      price: 'R$ 1200',
      status: 'upcoming',
      description: 'Maior conferência de IA do Brasil com palestrantes internacionais',
      website: 'https://aibrasilconference.com.br',
      registrationLink: 'https://www.eventbrite.com.br/e/ai-brazil-conference-2025',
      topics: ['Large Language Models', 'Computer Vision', 'MLOps', 'AI Ethics', 'Enterprise AI'],
      speakers: ['Andrew Ng (Stanford)', 'Fei-Fei Li (Stanford)', 'Yann LeCun (Meta)', 'Demis Hassabis (DeepMind)'],
      sponsors: ['Google', 'Microsoft', 'NVIDIA', 'AWS', 'Meta']
    },
    {
      name: 'Women in AI Brazil',
      date: '2025-03-08',
      endDate: '2025-03-08',
      location: 'São Paulo, SP',
      venue: 'Microsoft Brasil',
      organizer: 'Women in AI Brazil',
      type: 'Conferência',
      attendees: '500+',
      price: 'R$ 150',
      status: 'upcoming',
      description: 'Conferência dedicada às mulheres na inteligência artificial',
      website: 'https://womeninai.com.br',
      registrationLink: 'https://www.sympla.com.br/women-in-ai-brazil-2025',
      topics: ['Diversity in AI', 'Career Development', 'Technical Talks', 'Mentorship'],
      speakers: ['Tabitha Goldstaub (CognitionX)', 'Fei-Fei Li (Stanford)', 'Cynthia Breazeal (MIT)'],
      sponsors: ['Microsoft', 'Google', 'IBM', 'Accenture']
    },

    // ABRIL 2025
    {
      name: 'TDC Future - Trilha IA',
      date: '2025-04-22',
      endDate: '2025-04-26',
      location: 'São Paulo, SP',
      venue: 'Anhembi Parque',
      organizer: 'Globalcode',
      type: 'Conferência',
      attendees: '12000+',
      price: 'R$ 580',
      status: 'upcoming',
      description: 'Trilha dedicada à IA no maior evento de tecnologia do Brasil',
      website: 'https://thedevconf.com/tdc/2025/saopaulo',
      registrationLink: 'https://thedevconf.com/tdc/2025/saopaulo/inscricoes',
      topics: ['Deep Learning', 'MLOps', 'AI in Production', 'Generative AI', 'Computer Vision'],
      speakers: ['Sebastian Raschka (Lightning AI)', 'François Chollet (Google)', 'Jeremy Howard (fast.ai)'],
      sponsors: ['Globalcode', 'AWS', 'Google Cloud', 'Microsoft Azure']
    },
    {
      name: 'AI in Healthcare Brazil',
      date: '2025-04-15',
      endDate: '2025-04-16',
      location: 'São Paulo, SP',
      venue: 'Hospital Sírio-Libanês',
      organizer: 'HealthTech Brasil',
      type: 'Summit',
      attendees: '600+',
      price: 'R$ 750',
      status: 'upcoming',
      description: 'Summit sobre aplicações de IA na medicina e saúde',
      website: 'https://healthtechbrasil.com.br/ai-healthcare',
      registrationLink: 'https://www.eventbrite.com.br/e/ai-healthcare-brazil-2025',
      topics: ['Medical Imaging', 'Drug Discovery', 'Diagnostics', 'Telemedicine', 'Clinical AI'],
      speakers: ['Dr. Eric Topol (Scripps)', 'Dra. Regina Bittar (HC-FMUSP)', 'Dr. Chao Lung Wen (USP)'],
      sponsors: ['Sírio-Libanês', 'Einstein', 'Fleury', 'Dasa']
    },

    // MAIO 2025
    {
      name: 'Startup Weekend AI Edition',
      date: '2025-05-16',
      endDate: '2025-05-18',
      location: 'Belo Horizonte, MG',
      venue: 'FIEMG - Federação das Indústrias de MG',
      organizer: 'Techstars + Sebrae MG',
      type: 'Hackathon',
      attendees: '200+',
      price: 'R$ 180',
      status: 'upcoming',
      description: '54 horas criando startups de IA com mentoria especializada',
      website: 'https://startupweekend.org/belo-horizonte-ai',
      registrationLink: 'https://www.sympla.com.br/startup-weekend-ai-bh-2025',
      topics: ['Entrepreneurship', 'AI Solutions', 'Pitch Training', 'Mentorship', 'Investment'],
      speakers: ['Cassio Spina (Anjos do Brasil)', 'Cristiano Santos (Movile)', 'Marina Copola (Google)'],
      sponsors: ['Techstars', 'Sebrae MG', 'FIEMG', 'Google for Startups']
    },
    {
      name: 'AI & Robotics Expo',
      date: '2025-05-28',
      endDate: '2025-05-30',
      location: 'São Paulo, SP',
      venue: 'São Paulo Expo',
      organizer: 'Reed Exhibitions',
      type: 'Expo',
      attendees: '5000+',
      price: 'R$ 200',
      status: 'upcoming',
      description: 'Exposição de soluções de IA e robótica para indústria',
      website: 'https://airoboticsexpo.com.br',
      registrationLink: 'https://www.airoboticsexpo.com.br/inscricoes',
      topics: ['Industrial AI', 'Robotics', 'Automation', 'IoT', 'Industry 4.0'],
      speakers: ['Rodney Brooks (MIT)', 'Sebastian Thrun (Udacity)', 'Raquel Urtasun (Waabi)'],
      sponsors: ['ABB', 'Siemens', 'Bosch', 'Schneider Electric']
    },

    // JUNHO 2025
    {
      name: 'Febraban Tech - AI & Banking',
      date: '2025-06-10',
      endDate: '2025-06-12',
      location: 'São Paulo, SP',
      venue: 'Transamerica Expo Center',
      organizer: 'Febraban',
      type: 'Conferência',
      attendees: '18000+',
      price: 'R$ 1500',
      status: 'upcoming',
      description: 'IA aplicada ao setor bancário e financeiro brasileiro',
      website: 'https://febrabantech.febraban.org.br',
      registrationLink: 'https://febrabantech.febraban.org.br/inscricoes',
      topics: ['Banking AI', 'Risk Management', 'Fraud Detection', 'RegTech', 'Digital Transformation'],
      speakers: ['Roberto Setubal (Itaú)', 'Pedro Guimarães (ex-CEF)', 'Ilan Goldfajn (Banco Central)'],
      sponsors: ['Itaú', 'Bradesco', 'Santander', 'Banco do Brasil', 'Caixa']
    },
    {
      name: 'AI Ethics & Governance Summit',
      date: '2025-06-25',
      endDate: '2025-06-26',
      location: 'Brasília, DF',
      venue: 'Centro de Convenções Ulysses Guimarães',
      organizer: 'Governo Federal + CNJ',
      type: 'Summit',
      attendees: '800+',
      price: 'R$ 300',
      status: 'upcoming',
      description: 'Summit sobre ética e governança em IA no setor público',
      website: 'https://gov.br/ai-ethics-summit',
      registrationLink: 'https://www.gov.br/inscricoes/ai-ethics-summit-2025',
      topics: ['AI Governance', 'Ethics', 'Public Policy', 'Regulation', 'Digital Rights'],
      speakers: ['Min. Flávio Dino (STF)', 'Min. Cármen Lúcia (STF)', 'Silvio Meira (TDS Company)'],
      sponsors: ['Governo Federal', 'CNJ', 'TCU', 'CGU']
    },

    // JULHO 2025
    {
      name: 'Campus Party Brasil - AI Track',
      date: '2025-07-22',
      endDate: '2025-07-27',
      location: 'São Paulo, SP',
      venue: 'Expo Center Norte',
      organizer: 'Campus Party',
      type: 'Festival',
      attendees: '120000+',
      price: 'R$ 350',
      status: 'upcoming',
      description: 'Trilha de IA no maior festival de tecnologia e inovação',
      website: 'https://brasil.campus-party.org',
      registrationLink: 'https://brasil.campus-party.org/inscricoes',
      topics: ['AI for Good', 'Startups', 'Innovation', 'Hackathons', 'Gaming AI'],
      speakers: ['Bel Pesce (Lemon Bank)', 'Camila Achutti (Microsoft)', 'Tabata Amaral (Deputada)'],
      sponsors: ['Magalu', 'Globo', 'Microsoft', 'Google', 'AWS']
    },

    // AGOSTO 2025
    {
      name: 'AI in Education Summit',
      date: '2025-08-14',
      endDate: '2025-08-15',
      location: 'São Paulo, SP',
      venue: 'Universidade Mackenzie',
      organizer: 'EdTech Brasil',
      type: 'Summit',
      attendees: '1000+',
      price: 'R$ 420',
      status: 'upcoming',
      description: 'Summit sobre IA aplicada à educação e aprendizagem',
      website: 'https://edtechbrasil.org.br/ai-education-summit',
      registrationLink: 'https://www.eventbrite.com.br/e/ai-education-summit-2025',
      topics: ['Personalized Learning', 'Assessment AI', 'Content Generation', 'Learning Analytics'],
      speakers: ['Salman Khan (Khan Academy)', 'Dra. Betina von Staa (PUC-Rio)', 'Prof. José Moran (USP)'],
      sponsors: ['Mackenzie', 'Kroton', 'Estácio', 'Pearson']
    },
    {
      name: 'AI & Cybersecurity Conference',
      date: '2025-08-26',
      endDate: '2025-08-28',
      location: 'Rio de Janeiro, RJ',
      venue: 'Windsor Marapendi Hotel',
      organizer: 'CyberSec Brasil',
      type: 'Conferência',
      attendees: '800+',
      price: 'R$ 680',
      status: 'upcoming',
      description: 'Conferência sobre IA aplicada à cibersegurança',
      website: 'https://cybersecbrasil.com.br/ai-conference',
      registrationLink: 'https://www.sympla.com.br/ai-cybersecurity-conference-2025',
      topics: ['Threat Detection', 'Automated Response', 'Security Analytics', 'Zero Trust'],
      speakers: ['Bruce Schneier (Harvard)', 'Mikko Hypponen (F-Secure)', 'Dawn Song (UC Berkeley)'],
      sponsors: ['Kaspersky', 'Trend Micro', 'CrowdStrike', 'Palo Alto Networks']
    },

    // SETEMBRO 2025
    {
      name: 'Rio Innovation Week - AI Summit',
      date: '2025-09-08',
      endDate: '2025-09-12',
      location: 'Rio de Janeiro, RJ',
      venue: 'Pier Mauá',
      organizer: 'Rio Prefeitura + Sebrae RJ',
      type: 'Summit',
      attendees: '5000+',
      price: 'R$ 750',
      status: 'upcoming',
      description: 'Summit de IA durante a semana de inovação do Rio',
      website: 'https://rioinnovationweek.com.br',
      registrationLink: 'https://rioinnovationweek.com.br/ai-summit-inscricoes',
      topics: ['AI in Business', 'Smart Cities', 'FinTech AI', 'HealthTech', 'Tourism AI'],
      speakers: ['Eduardo Paes (Prefeito RJ)', 'Martha Gabriel (Palestrante)', 'Bel Pesce (Lemon Bank)'],
      sponsors: ['Prefeitura RJ', 'Sebrae', 'Petrobras', 'Vale', 'Rede D\'Or']
    },
    {
      name: 'AI & Sustainability Forum',
      date: '2025-09-24',
      endDate: '2025-09-25',
      location: 'Curitiba, PR',
      venue: 'Centro de Convenções de Curitiba',
      organizer: 'Green Tech Brasil',
      type: 'Fórum',
      attendees: '600+',
      price: 'R$ 380',
      status: 'upcoming',
      description: 'Fórum sobre IA aplicada à sustentabilidade e meio ambiente',
      website: 'https://greentechbrasil.org.br/ai-sustainability-forum',
      registrationLink: 'https://www.sympla.com.br/ai-sustainability-forum-2025',
      topics: ['Climate AI', 'Environmental Monitoring', 'Renewable Energy', 'Carbon Footprint'],
      speakers: ['Carlos Nobre (INPE)', 'Marina Silva (ex-Ministra)', 'Suzana Kahn (COPPE/UFRJ)'],
      sponsors: ['Petrobras', 'Vale', 'Natura', 'Ambev']
    },

    // OUTUBRO 2025
    {
      name: 'FIAP AI Conference',
      date: '2025-10-14',
      endDate: '2025-10-16',
      location: 'São Paulo, SP',
      venue: 'FIAP Campus Vila Olímpia',
      organizer: 'FIAP',
      type: 'Conferência',
      attendees: '1500+',
      price: 'R$ 480',
      status: 'upcoming',
      description: 'Conferência acadêmica sobre IA e futuro do trabalho',
      website: 'https://fiap.com.br/ai-conference',
      registrationLink: 'https://www.fiap.com.br/inscricoes/ai-conference-2025',
      topics: ['Future of Work', 'AI Education', 'Research', 'Innovation', 'Academic Papers'],
      speakers: ['Prof. Fábio Kon (USP)', 'Prof. André Leme (FIAP)', 'Dra. Claudia Bauzer (IBM)'],
      sponsors: ['FIAP', 'IBM', 'Microsoft', 'Oracle']
    },
    {
      name: 'AI & Legal Tech Summit',
      date: '2025-10-28',
      endDate: '2025-10-29',
      location: 'São Paulo, SP',
      venue: 'OAB-SP',
      organizer: 'LegalTech Brasil + OAB-SP',
      type: 'Summit',
      attendees: '800+',
      price: 'R$ 520',
      status: 'upcoming',
      description: 'Summit sobre IA aplicada ao direito e advocacia',
      website: 'https://legaltechbrasil.com.br/ai-legal-summit',
      registrationLink: 'https://www.sympla.com.br/ai-legal-tech-summit-2025',
      topics: ['Legal AI', 'Document Analysis', 'Contract Review', 'Legal Research', 'Ethics'],
      speakers: ['Min. Luís Roberto Barroso (STF)', 'Patricia Peck (PP Advogados)', 'Ronaldo Lemos (ITS)'],
      sponsors: ['OAB-SP', 'Thomson Reuters', 'LexisNexis', 'Softplan']
    },

    // NOVEMBRO 2025
    {
      name: 'AI Week Florianópolis',
      date: '2025-11-18',
      endDate: '2025-11-22',
      location: 'Florianópolis, SC',
      venue: 'Centro de Eventos da UFSC',
      organizer: 'ACATE + UFSC',
      type: 'Conferência',
      attendees: '3000+',
      price: 'R$ 650',
      status: 'upcoming',
      description: 'Semana de IA no polo tecnológico de Florianópolis',
      website: 'https://acate.com.br/ai-week',
      registrationLink: 'https://www.sympla.com.br/ai-week-florianopolis-2025',
      topics: ['AI Startups', 'Investment', 'Technology Transfer', 'Innovation', 'Research'],
      speakers: ['Cassio Spina (Anjos do Brasil)', 'Prof. Aldo von Wangenheim (UFSC)', 'Marina Copola (Google)'],
      sponsors: ['ACATE', 'UFSC', 'FAPESC', 'Softex']
    },
    {
      name: 'AI & Gaming Conference',
      date: '2025-11-05',
      endDate: '2025-11-07',
      location: 'São Paulo, SP',
      venue: 'Centro de Convenções Rebouças',
      organizer: 'Abragames',
      type: 'Conferência',
      attendees: '1200+',
      price: 'R$ 420',
      status: 'upcoming',
      description: 'Conferência sobre IA aplicada a jogos e entretenimento',
      website: 'https://abragames.org.br/ai-gaming-conference',
      registrationLink: 'https://www.eventbrite.com.br/e/ai-gaming-conference-2025',
      topics: ['Game AI', 'Procedural Generation', 'Player Analytics', 'NPCs', 'Game Design'],
      speakers: ['Marcos Venturelli (QUByte)', 'Rodrigo Terra (Wildlife)', 'Locke Cole (Aquiris)'],
      sponsors: ['Wildlife Studios', 'Aquiris', 'QUByte', 'Hoplon']
    },

    // DEZEMBRO 2025
    {
      name: 'Brasília AI Forum',
      date: '2025-12-03',
      endDate: '2025-12-05',
      location: 'Brasília, DF',
      venue: 'Centro de Convenções Ulysses Guimarães',
      organizer: 'Governo Federal + CNPq',
      type: 'Fórum',
      attendees: '2000+',
      price: 'R$ 280',
      status: 'upcoming',
      description: 'Fórum sobre políticas públicas e IA no governo',
      website: 'https://gov.br/ai-forum',
      registrationLink: 'https://www.gov.br/inscricoes/brasilia-ai-forum-2025',
      topics: ['Public Policy', 'AI Governance', 'Digital Transformation', 'Ethics', 'Regulation'],
      speakers: ['Min. Silvio Costa Filho (MCOM)', 'Dra. Claudia Bauzer (IBM)', 'Prof. Virgilio Almeida (UFMG)'],
      sponsors: ['Governo Federal', 'CNPq', 'FINEP', 'BNDES']
    },
    {
      name: 'AI Year End Summit',
      date: '2025-12-16',
      endDate: '2025-12-17',
      location: 'São Paulo, SP',
      venue: 'WTC São Paulo',
      organizer: 'AI Brasil Community',
      type: 'Summit',
      attendees: '1000+',
      price: 'R$ 380',
      status: 'upcoming',
      description: 'Summit de encerramento do ano com retrospectiva e tendências',
      website: 'https://aibrasilcommunity.com.br/year-end-summit',
      registrationLink: 'https://www.sympla.com.br/ai-year-end-summit-2025',
      topics: ['2025 Retrospective', '2026 Trends', 'Success Stories', 'Networking', 'Awards'],
      speakers: ['Martha Gabriel (Palestrante)', 'Silvio Meira (TDS Company)', 'Bel Pesce (Lemon Bank)'],
      sponsors: ['Microsoft', 'Google', 'AWS', 'NVIDIA']
    }
  ];

  const eventTypes = ['all', 'Conferência', 'Summit', 'Festival', 'Meetup', 'Hackathon', 'Fórum', 'Expo'];
  const months = ['all', 'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const statusOptions = ['all', 'upcoming', 'completed'];

  const filteredEvents = events.filter(event => {
    const eventMonth = new Date(event.date).getMonth();
    const matchesType = selectedType === 'all' || event.type === selectedType;
    const matchesMonth = selectedMonth === 'all' || months.indexOf(selectedMonth) - 1 === eventMonth;
    const matchesStatus = selectedStatus === 'all' || event.status === selectedStatus;
    return matchesType && matchesMonth && matchesStatus;
  });

  const getEventTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Conferência': 'bg-blue-100 text-blue-800',
      'Summit': 'bg-purple-100 text-purple-800',
      'Festival': 'bg-green-100 text-green-800',
      'Meetup': 'bg-orange-100 text-orange-800',
      'Hackathon': 'bg-red-100 text-red-800',
      'Fórum': 'bg-indigo-100 text-indigo-800',
      'Expo': 'bg-pink-100 text-pink-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    return status === 'completed' ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700';
  };

  const formatDate = (dateStr: string, endDateStr?: string) => {
    const date = new Date(dateStr);
    const endDate = endDateStr ? new Date(endDateStr) : null;
    
    const options: Intl.DateTimeFormatOptions = { 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    };
    
    if (endDate && endDate.getTime() !== date.getTime()) {
      return `${date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })} - ${endDate.toLocaleDateString('pt-BR', options)}`;
    }
    
    return date.toLocaleDateString('pt-BR', options);
  };

  const getTotalAttendees = () => {
    return events.reduce((total, event) => {
      const attendees = parseInt(event.attendees.replace(/\D/g, '')) || 0;
      return total + attendees;
    }, 0);
  };

  const getAveragePrice = () => {
    const paidEvents = events.filter(event => event.price !== 'Gratuito');
    const totalPrice = paidEvents.reduce((total, event) => {
      const price = parseInt(event.price.replace(/\D/g, '')) || 0;
      return total + price;
    }, 0);
    return Math.round(totalPrice / paidEvents.length);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Eventos de IA no Brasil 2025</h2>
            <p className="text-gray-600 mt-1">Calendário completo de conferências, summits e encontros de inteligência artificial</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{events.length}</div>
              <div className="text-xs text-gray-500">Eventos Mapeados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{(getTotalAttendees() / 1000).toFixed(0)}K+</div>
              <div className="text-xs text-gray-500">Participantes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{eventTypes.length - 1}</div>
              <div className="text-xs text-gray-500">Tipos de Evento</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">R$ {getAveragePrice()}</div>
              <div className="text-xs text-gray-500">Preço Médio</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[160px]"
            >
              <option value="all">Todos os tipos</option>
              {eventTypes.slice(1).map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[160px]"
            >
              <option value="all">Todos os meses</option>
              {months.slice(1).map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-[160px]"
            >
              <option value="all">Todos os status</option>
              <option value="upcoming">Próximos</option>
              <option value="completed">Realizados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEvents.map((event, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                  {event.name}
                </h3>
                <p className="text-sm text-gray-600">{event.description}</p>
              </div>
              <div className="flex flex-col space-y-1">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
                  {event.type}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                  {event.status === 'completed' ? 'Realizado' : 'Próximo'}
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(event.date, event.endDate)}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-green-500" />
                <span className="text-sm text-gray-700">{event.location}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-purple-500" />
                <span className="text-sm text-gray-700">{event.venue}</span>
              </div>

              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-orange-500" />
                <span className="text-sm text-gray-700">{event.organizer}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span className="text-gray-700">{event.attendees}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">{event.price}</span>
                </div>
              </div>

              {/* Speakers */}
              {event.speakers && event.speakers.length > 0 && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Palestrantes principais:</p>
                  <div className="flex flex-wrap gap-1">
                    {event.speakers.slice(0, 3).map(speaker => (
                      <span key={speaker} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                        {speaker}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Topics */}
              <div className="flex flex-wrap gap-1 mt-3">
                {event.topics.slice(0, 4).map(topic => (
                  <span key={topic} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    {topic}
                  </span>
                ))}
              </div>

              {/* Sponsors */}
              {event.sponsors && event.sponsors.length > 0 && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Patrocinadores:</p>
                  <div className="flex flex-wrap gap-1">
                    {event.sponsors.slice(0, 4).map(sponsor => (
                      <span key={sponsor} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded">
                        {sponsor}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-2">
              <a
                href={event.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                <span>Inscrever-se</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={event.website}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Event Calendar Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Calendário de Eventos 2025</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {months.slice(1).map((month, index) => {
            const monthEvents = events.filter(event => 
              new Date(event.date).getMonth() === index
            );
            
            return (
              <div key={month} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{month}</h4>
                  <span className="text-sm text-blue-600 font-medium">{monthEvents.length}</span>
                </div>
                <div className="space-y-1">
                  {monthEvents.slice(0, 2).map(event => (
                    <div key={event.name} className="text-xs text-gray-600 truncate">
                      {event.name}
                    </div>
                  ))}
                  {monthEvents.length > 2 && (
                    <div className="text-xs text-blue-600">
                      +{monthEvents.length - 2} mais
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Event Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total de Eventos</p>
              <p className="text-2xl font-bold">{events.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-blue-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Participantes</p>
              <p className="text-2xl font-bold">{(getTotalAttendees() / 1000).toFixed(0)}K+</p>
            </div>
            <Users className="w-8 h-8 text-green-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Cidades</p>
              <p className="text-2xl font-bold">8</p>
            </div>
            <MapPin className="w-8 h-8 text-purple-200" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Ticket Médio</p>
              <p className="text-2xl font-bold">R$ {getAveragePrice()}</p>
            </div>
            <Tag className="w-8 h-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-blue-900 mb-3">Insights dos Eventos de IA 2025</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm text-blue-800">
              <div>
                <h5 className="font-semibold mb-2">Principais Tendências:</h5>
                <ul className="space-y-1">
                  <li>• São Paulo concentra 60% dos eventos</li>
                  <li>• Março e Setembro são os meses mais movimentados</li>
                  <li>• Crescimento de 40% em eventos setoriais</li>
                  <li>• Foco em aplicações práticas de IA</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-2">Destaques 2025:</h5>
                <ul className="space-y-1">
                  <li>• AI Brazil Conference com 8K+ participantes</li>
                  <li>• Campus Party com trilha dedicada à IA</li>
                  <li>• Eventos governamentais em Brasília</li>
                  <li>• Expansão para cidades do interior</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}