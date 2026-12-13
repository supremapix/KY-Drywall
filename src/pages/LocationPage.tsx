
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, CheckCircle2, ShieldCheck, Zap, HardHat, Recycle, Timer, ChevronRight, MessageCircle, ArrowLeft, Phone, Package, Clock, Truck, Star, Home, Building2, ExternalLink } from 'lucide-react';
import { BASE_URL, SERVICES, NEIGHBORHOODS, CITIES_RMC, EXPANSION_LOCATIONS, getRandomCTA, PRODUCTS, COMPANY_INFO, SITE_ASSETS, normalizeLocationName, REDIRECTIONS } from '../constants';
import EnhancedSEO from '../components/EnhancedSEO';
import NotFound from './NotFound';
import ProductCard from '../components/ProductCard';

import { LocalPlanning } from '../components/LocalPlanning';
import RegionalNotice from '../components/RegionalNotice';

interface LocationPageProps {
  type: 'drywall' | 'steel';
  overrideSlug?: string;
}

const LocationPage: React.FC<LocationPageProps> = ({ type, overrideSlug }) => {
  const params = useParams<{ location: string }>();
  const location = overrideSlug || params.location;
  const navigate = useNavigate();
  const [cta1, setCta1] = useState('');
  const [cta2, setCta2] = useState('');

  const expansion = EXPANSION_LOCATIONS.find(l => l.slug === location);
  const allLocations = [...NEIGHBORHOODS, ...CITIES_RMC];
  const placeLabel = expansion ? expansion.place : `em ${location ? (allLocations.find(loc => normalizeLocationName(loc) === location) || location) : ''}`;

  const formattedName = React.useMemo(() => {
    if (!location) return 'Localização';

    if (expansion) return expansion.name;
    const matchedLocation = allLocations.find(loc => normalizeLocationName(loc) === location);
    if (matchedLocation) return matchedLocation;

    return location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }, [location, expansion]);

  const serviceName = type === 'drywall' ? 'Drywall' : 'Steel Frame';

  useEffect(() => {
    if (!location) {
      navigate('/', { replace: true });
      return;
    }

    if (REDIRECTIONS[location]) {
      navigate(`/${type === 'drywall' ? 'drywall' : 'steel-frame'}-em/${REDIRECTIONS[location]}`, { replace: true });
      return;
    }

    setCta1(getRandomCTA());
    setCta2(getRandomCTA());
    (document.getElementById('ky-page-scroll') || window).scrollTo(0, 0);
  }, [location, navigate, type]);

  const featuredProducts = type === 'drywall'
    ? PRODUCTS.filter(p => ['pl1', 'pl2', 'pl3', 'pe1', 'm1', 'pa1'].includes(p.id))
    : PRODUCTS.filter(p => ['pe7', 'pe8', 'pl7', 'pa2'].includes(p.id));

  const locationFaqs: [string, string][] = [
    [`Como pedir uma cotação de ${serviceName} ${placeLabel}?`, `Envie a lista de materiais, as quantidades previstas e o endereço da obra ${placeLabel}. Preços, disponibilidade, frete e prazo são confirmados no atendimento pelo (41) 3528-4232.`],
    [`A KY entrega materiais de ${serviceName} ${placeLabel}?`, `A loja fica na Rod. BR-277, 3641, no Cajuru, em Curitiba. Informe o endereço da obra ${placeLabel} para consultar disponibilidade, frete, prazo e condições de entrega ou retirada.`],
    ['Posso retirar os materiais na loja?', 'Converse com a equipe para confirmar os itens disponíveis, a separação do pedido e as condições de retirada na loja do Cajuru, na Rod. BR-277, 3641.'],
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${BASE_URL}/${type === 'drywall' ? 'drywall' : 'steel-frame'}-em/${location}/#service`,
        "name": `${serviceName} em ${formattedName}`,
        "serviceType": "Construção a Seco",
        "description": `Consulta de materiais de ${serviceName} para ${formattedName}. Disponibilidade, retirada e entrega sujeitas à confirmação com a loja de Curitiba.`,
        "provider": { "@id": `${BASE_URL}/#organization` },
        "areaServed": { "@type": "Place", "name": formattedName },
        "availableChannel": {
          "@type": "ServiceChannel",
          "serviceUrl": `${BASE_URL}/${type === 'drywall' ? 'drywall' : 'steel-frame'}-em/${location}`,
          "servicePhone": "+554135284232"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": locationFaqs.map(([question, answer]) => ({
          "@type": "Question",
          "name": question,
          "acceptedAnswer": { "@type": "Answer", "text": answer }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Início",
            "item": BASE_URL
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": `${serviceName} em ${formattedName}`,
            "item": `${BASE_URL}/${type === 'drywall' ? 'drywall' : 'steel-frame'}-em/${location}`
          }
        ]
      }
    ]
  };

  const pageTitle = expansion ? `${serviceName} ${placeLabel} | KY Drywall` : `${serviceName} em ${formattedName} | KY Drywall`;
  const pageDescription = `${serviceName} ${placeLabel}: materiais e atendimento da KY Drywall & Steel Frame. Loja física na Rod. BR-277, 3641 - Cajuru, Curitiba. Solicite orçamento: (41) 3528-4232.`;
  const pageKeywords = `${serviceName.toLowerCase()} ${formattedName.toLowerCase()}, ${serviceName.toLowerCase()} curitiba, materiais ${serviceName.toLowerCase()}, instalação ${serviceName.toLowerCase()}, orçamento ${serviceName.toLowerCase()}, ${type} ${formattedName.toLowerCase()}, construção a seco ${formattedName.toLowerCase()}`;

  if (!location || (!expansion && !allLocations.some(loc => normalizeLocationName(loc) === location))) {
    return <NotFound />;
  }

  return (
    <div className="ky-interior-page bg-white min-h-screen">
      <EnhancedSEO
        title={pageTitle}
        description={pageDescription}
        keywords={pageKeywords}
        canonical={`${BASE_URL}/${type === 'drywall' ? 'drywall' : 'steel-frame'}-em/${location}`}
        schema={schema}
        noindex={false}
      />

      {/* Hero Section - Industrial Showroom */}
      <section className="ky-interior-hero bg-white py-14 md:py-20 text-slate-900 relative overflow-hidden border-b-2 border-slate-100">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-10 font-bold uppercase tracking-wide">
            <Link to="/" className="hover:text-[#D31219] flex items-center gap-1.5 transition-colors">
              <Home size={12} />
              INÍCIO
            </Link>
            <ChevronRight size={12} className="text-slate-300" />
            <span className="text-slate-950 font-bold">{formattedName.toUpperCase()}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide mb-10 shadow-none">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D31219]"></span>
                <span>01 — ATENDIMENTO EM {formattedName.toUpperCase()}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-10 text-slate-950">
                {expansion ? <>{serviceName} {placeLabel.split(',')[0]}<br/> <span className="text-[#D31219]">{placeLabel.includes(',') ? placeLabel.split(',').slice(1).join(',').trim() : formattedName}</span></> : <>{serviceName} em <br/> <span className="text-[#D31219]">{formattedName}</span></>}
              </h1>

              <p className="text-slate-600 text-lg sm:text-2xl leading-relaxed mb-12 max-w-2xl font-medium">
                Consulte chapas, perfis e isolamentos, além das condições de entrega e atendimento para obras {expansion ? placeLabel : <>em <strong className="text-slate-950 font-bold">{formattedName}</strong></>}.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                  className="bg-[#D31219] hover:bg-red-700 text-white font-bold px-10 py-5 rounded-sm text-xs uppercase tracking-wide transition-all flex items-center justify-center gap-3 shadow-none active:scale-[0.98]"
                >
                  <MessageCircle size={20} /> Orçamento WhatsApp
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`}
                  className="bg-white hover:bg-slate-50 text-slate-950 font-bold px-10 py-5 rounded-sm text-xs uppercase tracking-wide transition-all border-2 border-slate-100 flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  <Phone size={20} /> {COMPANY_INFO.phone}
                </a>
              </div>
            </div>

            {/* Right Storefront Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-sm overflow-hidden border border-slate-200 bg-slate-50 shadow-none group">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={SITE_ASSETS.storefront}
                    alt="Centro de Distribuição KY Drywall"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                  <div className="ky-location-photo-caption absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-white/80 mb-1">Unidade Curitiba</p>
                      <h3 className="text-lg font-bold text-white">Showroom BR-277</h3>
                    </div>
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Ver localização do Showroom KY no Google Maps"
                      className="bg-[#D31219] text-white p-3 rounded-sm transition-all shadow-lg hover:scale-110 active:scale-95"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RegionalNotice />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-2/3 space-y-20">
            <div>
              <div className="inline-flex items-center gap-2 text-[#D31219] text-xs font-sans font-bold uppercase tracking-wider mb-6">
                <span>02 — VANTAGENS LOGÍSTICAS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-10 text-center md:text-left">
                Eficiência para Obras em {formattedName}
              </h2>
              <div className="ky-catalog-grid grid grid-cols-2 gap-3 sm:gap-6">
                {[
                  {
                    title: `Entrega em ${formattedName}`,
                    icon: Truck,
                    text: `Consulte disponibilidade de transporte, frete, acesso e responsabilidade pela descarga para o endereço da obra.`
                  },
                  {
                    title: `Lista de materiais`,
                    icon: HardHat,
                    text: `Envie o quantitativo e as referências definidos pelo responsável pelo projeto para consultar disponibilidade.`
                  },
                  {
                    title: `Documentação dos materiais`,
                    icon: Package,
                    text: `Solicite fichas técnicas e documentação aplicável à referência especificada.`
                  },
                  {
                    title: `Rapidez de Montagem`,
                    icon: Zap,
                    text: `A montagem a seco permite planejar etapas; o prazo depende do projeto e da equipe.`
                  },
                  {
                    title: `Normas ABNT`,
                    icon: ShieldCheck,
                    text: `O projeto e a execução devem seguir as normas aplicáveis e as orientações dos fabricantes. Consulte o responsável técnico sobre os requisitos de cada sistema.`
                  },
                  {
                    title: `Obra Limpa`,
                    icon: Recycle,
                    text: `O planejamento de cortes e compras ajuda a controlar os resíduos no canteiro.`
                  }
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-sm border border-slate-200 bg-white hover:border-[#D31219]/20 transition-all shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-slate-50 text-[#D31219] flex items-center justify-center shrink-0 border border-slate-100">
                        <item.icon size={20} />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 leading-tight">{item.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Nova Seção: Planejamento & Critérios */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-10 border-y border-slate-100">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="text-[#D31219]" size={20} />
                  Planejamento da Obra
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Para obras em <strong>{formattedName}</strong>, recomendamos iniciar o planejamento pelo levantamento de vãos e alturas de pé-direito. No {serviceName}, espaçamentos, espessuras e fixações dependem do projeto e do sistema escolhido. Confirme os quantitativos com o responsável técnico; a consulta comercial não substitui a validação do cálculo.
                </p>
                <ul className="space-y-3 text-xs font-bold text-slate-700">
                  <li className="flex items-center gap-2">
                    <ChevronRight size={14} className="text-[#D31219]" />
                    Verifique o acesso para caminhões de grande porte.
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight size={14} className="text-[#D31219]" />
                    Providencie local seco e plano para estocagem das chapas.
                  </li>
                </ul>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="text-[#D31219]" size={20} />
                  Critérios de Compra
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ao escolher materiais para {serviceName}, não considere apenas o preço unitário. A espessura e o revestimento do aço, a composição das placas e o isolamento são fundamentais para a estabilidade estrutural e conforto acústico em <strong>{formattedName}</strong>. Confira as especificações e a documentação dos materiais com o responsável pelo projeto.
                </p>
                <div className="p-4 bg-slate-50 rounded-sm border border-slate-100">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Dica Especial KY</p>
                   <p className="text-xs text-slate-700 font-medium italic">"Verifique com o projetista e o fabricante onde o sistema exige banda acústica e como tratar seus encontros."</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-slate-100 pb-6">
                <div className="text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 text-[#D31219] text-xs font-sans font-bold uppercase tracking-wider mb-3">
                    <span>03 — MATERIAIS</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Destaques para {formattedName}
                  </h2>
                </div>
                <Link to="/produtos" className="text-sm font-bold text-[#D31219] hover:underline uppercase tracking-wide text-center">
                  Ver Catálogo Completo →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {featuredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>

            <section aria-label="Compare os sistemas para sua obra" className="border border-slate-200 rounded-sm p-6">
              <h2 className="text-xl font-bold mb-3">Compare materiais para {formattedName}</h2>
              <p className="mb-3">Drywall atende vedações e forros internos; Steel Frame envolve estrutura e fechamentos definidos em projeto. Consulte o guia do outro sistema antes de preparar sua lista.</p>
              <Link className="underline font-bold text-red-700 inline-block py-2" to={`/${type === 'drywall' ? 'steel-frame' : 'drywall'}-em/${location}`}>
                {type === 'drywall' ? 'Steel Frame' : 'Drywall'} para {formattedName}
              </Link>
            </section>
            <LocalPlanning name={formattedName} type={type} />
            {expansion && (
            <section aria-label={`${serviceName} ${placeLabel}: contexto local`} className="border border-slate-200 rounded-sm p-6">
              <h2 className="text-xl font-bold mb-3">{serviceName} {placeLabel}</h2>
              <p className="text-slate-600 leading-relaxed mb-3">{expansion.context}</p>
              <p className="text-slate-600 leading-relaxed">Para obras {placeLabel}, a KY Drywall cota materiais para {expansion.focus}. Envie medidas, lista do projeto e o endereço da obra para consultar disponibilidade, retirada na loja do Cajuru ou entrega: <a className="underline font-bold text-red-700" href="tel:+554135284232">(41) 3528-4232</a>.</p>
            </section>
            )}
            <section aria-label={`Perguntas frequentes sobre ${serviceName} em ${formattedName}`} className="border border-slate-200 rounded-sm p-6">
              <h2 className="text-xl font-bold mb-4">Perguntas frequentes sobre {serviceName} em {formattedName}</h2>
              <div className="space-y-5">
                {locationFaqs.map(([q, a]) => (
                  <div key={q}>
                    <h3 className="font-bold text-slate-900 mb-1">{q}</h3>
                    <p className="text-slate-600 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </section>
            {/* In-page CTA */}
            <div className="bg-slate-900 p-8 md:p-12 rounded-sm text-white relative overflow-hidden group">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div className="text-center md:text-left">
                  <span className="text-[#D31219] text-xs font-bold uppercase tracking-wide block mb-3">Solicite uma cotação</span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
                    Orçamento de {serviceName} para {formattedName}
                  </h3>
                  <p className="text-slate-400 text-base max-w-md leading-relaxed">
                    Envie seu projeto ou lista de medidas. Consulte referências, quantidades, disponibilidade e condições comerciais com a equipe.
                  </p>
                </div>
                <div className="flex flex-col gap-3 shrink-0">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Olá! Gostaria de um orçamento para ${serviceName} em ${formattedName}.`}
                    className="bg-[#D31219] hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wide px-8 py-4 rounded-sm transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98]"
                  >
                    <MessageCircle size={18} /> WhatsApp
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`}
                    className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold uppercase tracking-wide px-8 py-4 rounded-sm border border-slate-700 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                  >
                    <Phone size={18} /> Ligar Agora
                  </a>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:w-1/3">
            <div className="sticky top-24 space-y-8">
              {/* Contact Card */}
              <div className="bg-white p-8 rounded-sm border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-6 flex items-center gap-3">
                  <Phone size={18} className="text-[#D31219]" />
                  Central Curitiba
                </h4>
                <div className="space-y-6 mb-8">
                  <div>
                    <span className="text-xs uppercase font-bold text-slate-400 tracking-[0.15em] block mb-1">Telefone Principal</span>
                    <a href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`} className="text-xl font-bold text-slate-900 hover:text-[#D31219] transition-colors">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold text-slate-400 tracking-[0.15em] block mb-1">Centro de Distribuição</span>
                    <p className="text-sm text-slate-600 font-bold leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Olá! Gostaria de informações sobre ${serviceName} em ${formattedName}`}
                  className="w-full bg-slate-950 hover:bg-slate-900 text-white text-xs font-bold uppercase tracking-wide py-4 rounded-sm transition-all flex items-center justify-center gap-3 shadow-md"
                >
                  <MessageCircle size={18} /> Falar com Especialista
                </a>
              </div>

              {/* Bairros */}
              <div className="bg-slate-50 p-8 rounded-sm border border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-6 flex items-center gap-2">
                  <MapPin size={16} className="text-[#D31219]" />
                  Curitiba: Outras Regiões
                </h4>
                <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
                  {NEIGHBORHOODS.map(n => (
                    <Link
                      key={n}
                      to={`/${type === 'drywall' ? 'drywall' : 'steel-frame'}-em/${normalizeLocationName(n)}`}
                      className={`flex items-center justify-between py-2 px-3 rounded-lg transition-all text-xs font-bold ${normalizeLocationName(n) === location ? 'bg-white text-[#D31219] shadow-sm border border-[#D31219]/10' : 'text-slate-500 hover:bg-white hover:text-slate-900'}`}
                    >
                      <span className="truncate">{n}</span>
                      <ChevronRight size={14} className={normalizeLocationName(n) === location ? 'text-[#D31219]' : 'text-slate-300'} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default LocationPage;
