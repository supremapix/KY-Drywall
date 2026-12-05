import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Clock,
  Leaf,
  Ruler,
  Weight,
  Zap,
  ArrowRight,
  CheckCircle2,
  Building2,
  Hammer,
  TrendingDown,
  Award,
  Phone,
} from 'lucide-react';
import EnhancedSEO from '../components/EnhancedSEO';
import { BASE_URL, SERVICES } from '../constants';

const STEEL_FRAME_IMAGES = {
  hero: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/projeto-stell-frame.png-bAiwJLHNjOpiURXX8I0tGfLyNCau5x.jpeg',
  render: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/steel-frame-yfbTyNsPB5CHvelFOwWPfb75qIZ8vl.png',
};

const BENEFITS = [
  {
    icon: Clock,
    title: 'Rapidez na Execucao',
    value: 'Etapas',
    label: 'Planejadas',
    description: 'O prazo depende da area, do escopo e da equipe. Planeje a sequencia de montagem com os responsaveis.',
  },
  {
    icon: Ruler,
    title: 'Precisao Milimetrica',
    value: 'Projeto',
    label: 'Compatibilizado',
    description: 'Cortes e ligacoes seguem o projeto. Confira medidas, tolerancias e compatibilidade entre componentes.',
  },
  {
    icon: Leaf,
    title: 'Sustentabilidade',
    value: 'Controle',
    label: 'De residuos',
    description: 'Planejamento de cortes, compras e destinacao de sobras ajuda a controlar o desperdicio.',
  },
  {
    icon: Weight,
    title: 'Estrutura Leve',
    value: 'Cargas',
    label: 'Calculadas',
    description: 'A fundacao deve considerar terreno, cargas e dimensionamento estrutural. Economia nao e automatica.',
  },
];

const SPECS = [
  { label: 'Perfis Estruturais', value: 'Conforme projeto estrutural' },
  { label: 'Espessura', value: 'Conforme dimensionamento' },
  { label: 'Fechamento Externo', value: 'Placa Cimenticia + OSB' },
  { label: 'Fechamento Interno', value: 'Drywall ST / RU / RF' },
  { label: 'Isolamento', value: 'La de Pet / La de Rocha' },
  { label: 'Cobertura', value: 'Steel Frame + Shingle / Ceramica' },
  { label: 'Dimensionamento', value: 'Projeto calculado por engenheiro' },
  { label: 'Norma Tecnica', value: 'Conferir normas aplicaveis ao projeto' },
];

const TIMELINE = [
  { step: 1, title: 'Projeto Executivo', duration: 'Conforme projeto', description: 'Desenvolvimento completo do projeto estrutural com calculo de cargas.' },
  { step: 2, title: 'Fabricacao dos Perfis', duration: 'Conforme projeto', description: 'Corte e preparacao dos perfis em fabrica com precisao milimetrica.' },
  { step: 3, title: 'Montagem Estrutural', duration: 'Conforme projeto', description: 'Montagem da estrutura completa: paredes, lajes e cobertura.' },
  { step: 4, title: 'Fechamento e Acabamento', duration: 'Conforme projeto', description: 'Instalacao de placas, isolamento, instalacoes e acabamento final.' },
];

function useCountUp(end: number, duration: number = 2000, shouldStart: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldStart) return;
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, shouldStart]);
  return count;
}

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const SteelFramePage: React.FC = () => {
  const benefitsSection = useInView(0.15);
  const timelineSection = useInView(0.15);
  const compareSection = useInView(0.15);

  const steelFrameSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Construção com Steel Frame - KY Drywall',
    description: 'Sistema construtivo industrializado com estrutura metálica galvanizada. Montagem orientada por projeto executivo e especificação dos materiais.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'KY Drywall & Steel Frame',
      telephone: '+554135284232',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rod. BR-277, 3641 - Cajuru',
        addressLocality: 'Curitiba',
        addressRegion: 'PR',
        postalCode: '81480-270',
        addressCountry: 'BR',
      },
    },
    areaServed: { '@type': 'City', name: 'Curitiba' },
    serviceType: 'Construção com Steel Frame',
  };

  const steelFrameFaqs: [string, string][] = [
    ['O Steel Frame atende que tipo de obra?', 'O sistema atende obras residenciais e comerciais, do projeto à montagem, com perfis de aço galvanizado e planejamento por etapas. A especificação segue o projeto executivo e a orientação do responsável técnico.'],
    ['Quais materiais a KY fornece para Steel Frame?', 'Perfis de aço galvanizado, placas, fixações e complementos para a estrutura e o fechamento. Envie a lista ou o projeto para consultar disponibilidade e condições com a equipe.'],
    ['A KY entrega Steel Frame em Curitiba e região?', 'A loja fica no Cajuru, em Curitiba. Informe o endereço da obra para consultar disponibilidade, frete, prazo e condições de entrega na Região Metropolitana.'],
  ];

  const steelFrameFaqSchema = {
    '@type': 'FAQPage',
    mainEntity: steelFrameFaqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <div className="ky-interior-page bg-white min-h-screen font-sans selection:bg-red-100 selection:text-[#D31219]">
      <EnhancedSEO
        title="Steel Frame em Curitiba — Construção Inteligente | KY Drywall & Steel Frame"
        description="Sistema construtivo Steel Frame: planejamento, materiais e etapas de montagem conforme projeto. Assessoria técnica especializada da KY Drywall em Curitiba e região."
        keywords="steel frame curitiba, construcao steel frame, construcao a seco, estrutura metalica, steel frame parana, casa steel frame, KY Drywall"
        canonical={`${BASE_URL}/steel-frame`}
        ogType="website"
        ogImage={STEEL_FRAME_IMAGES.hero}
        schema={[steelFrameSchema, steelFrameFaqSchema]}
      />

      {/* Hero Section - Light & Engineering Focused */}
      <section className="ky-interior-hero relative pt-14 pb-14 lg:pt-20 lg:pb-20 overflow-hidden bg-[#F8F9FA] border-b border-slate-200">
        {/* Engineering Grid Background */}

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded text-xs font-sans font-bold text-slate-500 uppercase tracking-wide mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#D31219]"></span>
                01 — SISTEMAS ESTRUTURAIS
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.05] mb-8">
                Construção em <span className="text-[#D31219]">Steel Frame</span><br />em Curitiba
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mb-10 mx-auto lg:mx-0">
                Sistemas industrializados com perfis de aço galvanizado Barbieri.
                Obra limpa, <span className="text-slate-900 font-bold">planejada por etapas</span> e com controle de materiais.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center lg:justify-start">
                <a
                  href="https://wa.me/5541996457421?text=Olá! Gostaria de um orçamento para obra em Steel Frame."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto bg-[#D31219] text-white font-bold px-10 py-5 rounded flex items-center justify-center gap-3 hover:bg-red-700 transition-all text-sm uppercase tracking-wider shadow-lg shadow-red-900/10 active:scale-[0.98]"
                >
                  <MessageCircle size={20} />
                  <span>Cotação via WhatsApp</span>
                </a>
                <a
                  href="tel:+554135284232"
                  className="w-full sm:w-auto bg-white text-slate-900 font-bold px-10 py-5 rounded flex items-center justify-center gap-3 border-2 border-slate-200 hover:border-slate-300 transition-all text-sm uppercase tracking-wider active:scale-[0.98]"
                >
                  <Phone size={20} />
                  <span>(41) 3528-4232</span>
                </a>
              </div>

              {/* Authority Stamps */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-6 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                    <ShieldCheck size={20} className="text-[#D31219]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Norma Técnica</div>
                    <div className="text-xs font-bold text-slate-800">ABNT NBR 15575</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                    <Award size={20} className="text-[#D31219]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Especialista</div>
                    <div className="text-xs font-bold text-slate-800">Desde 1998</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-sm overflow-hidden border-8 border-white shadow-none  transition-transform duration-500">
                <img
                  src={STEEL_FRAME_IMAGES.hero}
                  alt="Estrutura Steel Frame KY Drywall (Imagem Ilustrativa)"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-slate-900/80 backdrop-blur-sm text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide border border-white/10">
                    Imagem Ilustrativa
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur p-4 rounded-lg border border-white/20">
                    <p className="text-xs font-bold text-[#D31219] uppercase tracking-wide mb-1">Destaque Técnico</p>
                    <p className="text-sm font-bold text-slate-900">Perfis Barbieri Galvanizados</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-red-50 rounded-full blur-3xl -z-10 opacity-60"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-slate-100 rounded-full blur-3xl -z-10 opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: O que é Steel Frame - Engineering Style */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2 sticky top-32">
              <div className="text-xs font-sans font-bold text-[#D31219] uppercase tracking-wide mb-4">
                02 — CONCEITO E APLICAÇÃO
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-none mb-8">
                Engenharia de Precisão para <br className="hidden sm:block" />
                <span className="text-slate-400">Obras de Alto Padrão.</span>
              </h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  O <strong className="text-slate-900 font-bold">Light Steel Frame</strong> é um sistema construtivo industrializado estruturado com perfis de aço galvanizado.
                  Cada componente deve atender ao projeto. O desempenho estrutural, térmico e acústico depende da composição e da execução do sistema.
                </p>
                <p>
                  Na <strong className="text-slate-900 font-bold">KY Drywall</strong>, não entregamos apenas materiais. Oferecemos assessoria técnica completa para modulação,
                  quantitativo preciso e logística inteligente para Curitiba e Região Metropolitana.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Cálculo Estrutural Dedicado',
                  'Logística Própria (BR-277)',
                  'Estoque Consultar disponibilidade',
                  'Assessoria na Obra'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 py-3 border-b border-slate-100">
                    <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                    <span className="text-sm font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 space-y-8">
              <div className="bg-slate-50 rounded-sm p-8 border border-slate-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Building2 size={120} />
                </div>
                <div className="relative mb-8">
                  <img
                    src={STEEL_FRAME_IMAGES.render}
                    alt="Estrutura de montagem Steel Frame (Imagem Ilustrativa)"
                    className="w-full rounded-lg shadow-lg"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/80 backdrop-blur-sm text-slate-900 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide border border-slate-200">
                      Imagem Ilustrativa
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Por que escolher o sistema seco?</h3>
                <p className="text-slate-600 mb-6">
                  A montagem a seco permite organizar etapas e o uso de materiais.
                  Fundações, prazos e consumo de recursos dependem do projeto e da execução.
                </p>
                <div className="h-[1px] w-full bg-slate-200 my-6"></div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="bg-white px-3 py-1 rounded border border-slate-200 text-xs font-bold text-slate-500 uppercase">Aço Z180</div>
                  <div className="bg-white px-3 py-1 rounded border border-slate-200 text-xs font-bold text-slate-500 uppercase">OSB Estrutural</div>
                  <div className="bg-white px-3 py-1 rounded border border-slate-200 text-xs font-bold text-slate-500 uppercase">Placa Cimentícia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#FDFDFD]" ref={benefitsSection.ref}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs font-sans font-bold text-[#D31219] uppercase tracking-wide mb-4">
              03 — INDICADORES TÉCNICOS
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
              Vantagens <span className="text-slate-400 italic">Reais</span> no Canteiro.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {BENEFITS.map((benefit, idx) => {
              const numericValue = parseInt(benefit.value);
              const count = useCountUp(
                isNaN(numericValue) ? 0 : numericValue,
                2000,
                benefitsSection.inView
              );
              return (
                <div
                  key={benefit.title}
                  className="group bg-white p-8 border border-slate-200 hover:border-[#D31219] transition-all duration-300 relative"
                >
                  <div className="absolute top-0 right-0 p-4 text-4xl font-bold text-slate-50 opacity-0 group-hover:opacity-100 transition-opacity">
                    0{idx + 1}
                  </div>
                  <div className="w-12 h-12 bg-slate-50 rounded flex items-center justify-center mb-6 text-[#D31219] group-hover:bg-[#D31219] group-hover:text-white transition-colors">
                    <benefit.icon size={24} />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">
                    {!isNaN(numericValue) ? `${count}%` : benefit.value}
                  </div>
                  <div className="text-xs font-bold text-[#D31219] uppercase tracking-wide mb-4">
                    {benefit.label}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section: Comparativo Técnico - Blue-print Table style */}
      <section className="py-24 bg-white border-t border-slate-100" ref={compareSection.ref}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
            <div className="lg:w-1/2">
              <div className="text-xs font-sans font-bold text-[#D31219] uppercase tracking-wide mb-4">
                04 — ANÁLISE COMPARATIVA
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-none">
                Steel Frame vs. <br />
                <span className="text-slate-400">Alvenaria Tradicional</span>
              </h2>
            </div>
            <div className="lg:w-1/2">
              <p className="text-slate-600 leading-relaxed">
                A comparação técnica revela que, embora o custo direto de materiais possa ser similar, a economia global em tempo,
                mão de obra e desperdício torna o Steel Frame a opção mais rentável para obras planejadas.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[800px] border border-slate-200 rounded-sm overflow-hidden shadow-sm">
              <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200">
                <div className="p-6 text-xs font-bold text-slate-400 uppercase tracking-wide">Atributo</div>
                <div className="p-6 text-center text-xs font-bold text-[#D31219] uppercase tracking-wide border-x border-slate-200 bg-red-50/30">Steel Frame (KY)</div>
                <div className="p-6 text-center text-xs font-bold text-slate-400 uppercase tracking-wide">Alvenaria</div>
              </div>

              {[
                { criteria: 'Tempo de Obra', steel: 'Conforme cronograma', alvenaria: 'Conforme cronograma' },
                { criteria: 'Geração de Entulho', steel: 'Depende do planejamento', alvenaria: 'Depende do planejamento' },
                { criteria: 'Peso Estrutural', steel: 'Conforme dimensionamento', alvenaria: 'Conforme dimensionamento' },
                { criteria: 'Precisão', steel: 'Conforme projeto e execução', alvenaria: 'Conforme projeto e execução' },
                { criteria: 'Conforto Térmico', steel: 'Depende do sistema', alvenaria: 'Depende do sistema' },
                { criteria: 'Sustentabilidade', steel: 'Avaliar materiais e ciclo de vida', alvenaria: 'Avaliar materiais e ciclo de vida' },
              ].map((row, idx) => (
                <div
                  key={row.criteria}
                  className={`grid grid-cols-3 border-b border-slate-100 last:border-b-0 group hover:bg-slate-50/50 transition-colors ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#FDFDFD]'
                  }`}
                >
                  <div className="p-6 text-sm font-bold text-slate-700">{row.criteria}</div>
                  <div className="p-6 text-center text-sm font-bold text-slate-900 border-x border-slate-100 bg-red-50/10 flex items-center justify-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    {row.steel}
                  </div>
                  <div className="p-6 text-center text-sm text-slate-400 flex items-center justify-center">{row.alvenaria}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Timeline - Processo Step by Step */}
      <section className="py-24 bg-slate-50" ref={timelineSection.ref}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <div className="text-xs font-sans font-bold text-[#D31219] uppercase tracking-wide mb-4">
              05 — FLUXO EXECUTIVO
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-6">
              Do Projeto à Chave <br />
              <span className="text-slate-400">em tempo recorde.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TIMELINE.map((phase) => (
              <div
                key={phase.step}
                className="bg-white p-8 rounded-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="text-6xl font-bold text-slate-50 absolute -top-2 -left-2 z-0">
                  {phase.step}
                </div>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{phase.title}</h3>
                  <div className="inline-block px-2 py-0.5 bg-red-50 text-xs font-bold text-[#D31219] rounded mb-4">
                    {phase.duration}
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Especificações Técnicas - Card List */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7">
              <div className="text-xs font-sans font-bold text-[#D31219] uppercase tracking-wide mb-4">
                06 — ESPECIFICAÇÕES
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-none mb-12">
                Insumos Certificados e <br />
                <span className="text-slate-400">Rastreabilidade Total.</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SPECS.map((spec) => (
                  <div key={spec.label} className="p-6 bg-slate-50 border border-slate-200 rounded-lg group hover:bg-white hover:border-[#D31219] transition-all">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 group-hover:text-[#D31219]">{spec.label}</div>
                    <div className="text-sm font-bold text-slate-800">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 sticky top-32">
              <div className="bg-slate-900 rounded-sm p-10 text-white relative overflow-hidden shadow-none">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D31219] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                <h3 className="text-2xl font-bold text-white mb-8">KY Drywall Diferenciais</h3>

                <div className="space-y-6">
                  {[
                    { icon: Building2, text: '25 Anos de Mercado em Curitiba' },
                    { icon: Zap, text: 'Distribuidor Barbieri' },
                    { icon: ShieldCheck, text: 'Assessoria Técnica Dedicada' },
                    { icon: Hammer, text: 'Estoque Completo em Curitiba' },
                  ].map((item) => (
                    <div key={item.text} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded flex items-center justify-center shrink-0">
                        <item.icon size={20} className="text-[#D31219]" />
                      </div>
                      <p className="text-slate-300 font-bold text-sm leading-tight mt-2">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-10 border-t border-white/10">
                  <a
                    href="https://wa.me/5541996457421?text=Olá! Gostaria de um orçamento detalhado de materiais para Steel Frame."
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-[#D31219] text-white font-bold px-8 py-5 rounded-lg flex items-center justify-center gap-3 hover:bg-red-700 transition-all text-xs uppercase tracking-wide"
                  >
                    <MessageCircle size={20} />
                    Solicitar Orçamento Técnico
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final - Clean White */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-5">
          <div className="inline-block p-4 rounded-full bg-red-50 text-[#D31219] mb-8">
            <Building2 size={48} />
          </div>
          <h2 className="text-3xl sm:text-6xl font-bold text-slate-900 tracking-tight leading-[1.05] mb-8">
            Sua obra merece a precisão do <span className="text-[#D31219]">Aço.</span>
          </h2>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
            Traga seu projeto para a KY Drywall. Consulte os materiais e as condições de atendimento para sua obra.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5541996457421?text=Olá! Gostaria de falar com um engenheiro sobre Steel Frame."
              target="_blank"
              rel="noreferrer"
              className="bg-slate-900 text-white font-bold px-12 py-6 rounded-lg flex items-center justify-center gap-3 hover:bg-black transition-all text-sm uppercase tracking-wide shadow-none"
            >
              <MessageCircle size={20} />
              Falar com Especialista
            </a>
            <Link
              to="/contato"
              className="bg-white text-slate-900 font-bold px-12 py-6 rounded-lg flex items-center justify-center gap-3 border-2 border-slate-200 hover:border-slate-900 transition-all text-sm uppercase tracking-wide"
            >
              Visitar Nossa Loja
            </Link>
          </div>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-xs font-sans font-bold text-slate-400 uppercase tracking-wide mb-2">Dúvidas frequentes</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-10">Perguntas frequentes sobre Steel Frame</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {steelFrameFaqs.map(([q, a]) => (
                <div key={q} className="py-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{q}</h3>
                  <p className="text-slate-600 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outros Serviços - Bottom Carousel style */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="text-xs font-sans font-bold text-slate-400 uppercase tracking-wide mb-2">Explore Mais</div>
              <h3 className="text-2xl font-bold text-slate-900">Outras Soluções KY</h3>
            </div>
            <Link to="/servicos" className="text-xs font-bold text-[#D31219] uppercase tracking-wide hover:underline flex items-center gap-2">
              Ver Todos <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.filter((s) => s.id !== 'steel-frame')
              .slice(0, 4)
              .map((s) => (
                <Link
                  key={s.id}
                  to={`/servicos/${s.id}`}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all group"
                >
                  <div className="aspect-video rounded-lg bg-slate-100 mb-6 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2 group-hover:text-[#D31219] transition-colors">{s.title}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: s.description }} />
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SteelFramePage;
