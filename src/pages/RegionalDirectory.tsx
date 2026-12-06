import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EnhancedSEO from '../components/EnhancedSEO';
import NotFound from './NotFound';
import { BASE_URL, COMPANY_INFO } from '../constants';
import { municipalities, checkedDate } from '../regionalDirectory';
import './RegionalDirectory.css';

const root = '/regiao-metropolitana';
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function QuoteWorksheet({ location }: { location: string; key?: string }) {
  const [system, setSystem] = useState('Drywall: paredes ou forros');
  const [size, setSize] = useState('');
  const [access, setAccess] = useState('Vou informar acesso e descarga');
  const [delivery, setDelivery] = useState('Consultar entrega');
  const message = 'Olá, equipe KY! Quero consultar materiais para ' + location + '. Sistema: ' + system + '. Medidas/escopo: ' + (size.trim() || 'a confirmar com o projeto') + '. Logística: ' + delivery + '. ' + access + '. Vou enviar endereço completo, lista e especificações para confirmar disponibilidade, frete e prazo.';
  return <section className="ky-rmc-worksheet" aria-labelledby="regional-quote">
    <span className="ky-rmc-eyebrow">PREPARE SUA CONSULTA</span><h2 id="regional-quote">Uma lista clara para {location}.</h2>
    <p>Este roteiro não calcula quantidades nem substitui o projeto. Nada é enviado ao preencher: revise a mensagem no WhatsApp antes de confirmar o envio.</p>
    <div className="ky-rmc-fields">
      <label>Sistema<select value={system} onChange={e=>setSystem(e.target.value)}><option>Drywall: paredes ou forros</option><option>Steel Frame: estrutura e fechamentos</option><option>Isolamento ou complementos</option><option>Preciso esclarecer o sistema</option></select></label>
      <label>Medidas ou escopo<textarea value={size} onChange={e=>setSize(e.target.value)} maxLength={600} rows={3} placeholder="Ex.: parede de 4 m de comprimento, altura a conferir; duas portas." /></label>
      <label>Retirada ou entrega<select value={delivery} onChange={e=>setDelivery(e.target.value)}><option>Consultar entrega</option><option>Consultar retirada no Cajuru</option><option>Ainda vou definir</option></select></label>
      <label>Acesso ao imóvel<select value={access} onChange={e=>setAccess(e.target.value)}><option>Vou informar acesso e descarga</option><option>Preciso conferir portaria, elevador e horário de descarga</option><option>Preciso conferir estrada, portão e espaço de manobra</option><option>Preciso conferir acesso por escada e local de armazenamento</option></select></label>
    </div>
    <a className="ky-rmc-cta" href={'https://wa.me/'+COMPANY_INFO.whatsapp+'?text='+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">Revisar consulta no WhatsApp ↗</a>
  </section>;
}
export default function RegionalDirectory() {
  const { city, place } = useParams<{ city: string; place: string }>();
  const [search, setSearch] = useState('');
  const municipality = municipalities.find(item=>item.slug===city);
  const locality = municipality?.places.find(item=>item.slug===place);
  if ((city && !municipality) || (place && !locality)) return <NotFound />;
  const path = root + (municipality ? '/'+municipality.slug : '') + (locality ? '/'+locality.slug : '');
  const locationName = locality && municipality ? locality.name+', '+municipality.name : municipality?.name || 'Curitiba e Região Metropolitana';
  const title = locality ? 'Drywall e Steel Frame para '+locationName : municipality ? 'Drywall e Steel Frame em '+municipality.name+' — bairros e localidades' : 'Drywall e Steel Frame na Região Metropolitana de Curitiba — bairros e localidades';
  const description = locality ? 'Materiais para '+locationName+': referência territorial, fonte, roteiro de cotação e consulta de entrega com a KY Drywall. Loja física no Cajuru, Curitiba.' : municipality ? 'Materiais de drywall e steel frame para '+municipality.name+': consulte bairros, vilas e localidades documentadas, com fontes e limites do levantamento. Planeje sua compra na KY Drywall.' : 'Materiais de drywall e steel frame na Região Metropolitana de Curitiba: consulte bairros, vilas e localidades documentadas dos 29 municípios da RMC, com fontes e limites do levantamento. Planeje sua compra na KY Drywall.';
  // FAQ por contexto: a mesma lista alimenta o FAQ visível e o schema FAQPage.
  const faqs: [string, string][] = locality && municipality ? [
    [`A KY possui loja em ${locality.name}?`, `A loja física informada neste site fica na ${COMPANY_INFO.address}. Esta é uma página de orientação para quem está em ${locality.name}, não um anúncio de filial.`],
    [`Como confirmar entrega em ${municipality.name}?`, `Envie endereço completo, itens, quantidades e condições de acesso. A equipe confirma possibilidade de atendimento, frete, prazo e descarga antes do pedido. A presença no diretório não garante entrega.`],
    ['O nome daqui é o mesmo do cadastro municipal?', 'A classificação exibida vem da fonte indicada. Para limites, CEP e identificação cadastral do imóvel, consulte a Prefeitura e seus documentos; denominações populares podem coexistir com o bairro oficial.'],
  ] : municipality ? [
    [`Como pedir uma cotação de drywall e steel frame em ${municipality.name}?`, `Envie a lista de materiais, as quantidades previstas e o endereço da obra em ${municipality.name}. Preços, disponibilidade, frete e prazo são confirmados no atendimento.`],
    [`A KY entrega drywall e steel frame em ${municipality.name}?`, `A loja fica no Cajuru, em Curitiba. Informe o endereço da obra em ${municipality.name} para consultar disponibilidade, frete, prazo e condições de entrega.`],
    [`A KY possui loja em ${municipality.name}?`, `A loja física informada neste site fica na ${COMPANY_INFO.address}. Esta é uma página de orientação para quem está em ${municipality.name}, não um anúncio de filial.`],
  ] : [
    ['Como pedir uma cotação de drywall e steel frame na Região Metropolitana de Curitiba?', 'Envie a lista de materiais, as quantidades previstas e o município e endereço da obra. Preços, disponibilidade, frete e prazo são confirmados no atendimento.'],
    ['A KY entrega drywall e steel frame nos municípios da RMC?', 'A loja fica no Cajuru, em Curitiba. Informe o município e o endereço da obra para consultar disponibilidade, frete, prazo e condições de entrega.'],
    ['A KY possui loja em cada município da Região Metropolitana?', `Não. A loja física informada neste site fica na ${COMPANY_INFO.address}, no Cajuru, em Curitiba. As páginas deste diretório orientam quem está nos 29 municípios da RMC e não anunciam filiais.`],
  ];
  const crumbs = [{name:'Início',url:BASE_URL},{name:'Região Metropolitana',url:BASE_URL+root},...(municipality ? [{name:municipality.name,url:BASE_URL+root+'/'+municipality.slug}] : []),...(locality ? [{name:locality.name,url:BASE_URL+path}] : [])];
  const query = fold(search.trim());
  const shown = municipalities.filter(item=>(!municipality || item.slug===municipality.slug) && (!query || fold(item.name).includes(query) || item.places.some(p=>fold(p.name).includes(query))));
  const total = municipalities.reduce((sum,item)=>sum+item.places.length,0);
  return <div className="ky-interior-page ky-rmc">
    <EnhancedSEO title={title+' | KY Drywall'} description={description} canonical={BASE_URL+path} schema={{'@context':'https://schema.org','@graph':[{'@type':'WebPage','@id':BASE_URL+path+'#page',url:BASE_URL+path,name:title,description,dateModified:checkedDate},{'@type':'FAQPage',mainEntity:faqs.map(([question, answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))},{'@type':'BreadcrumbList',itemListElement:crumbs.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,item:item.url}))}]}} />
    <section className="ky-interior-hero"><div className="ky-rmc-wrap">
      <nav aria-label="Caminho da página" className="ky-rmc-breadcrumb"><Link to="/">Início</Link><span>/</span>{municipality ? <Link to={root}>Região Metropolitana</Link> : <span>Região Metropolitana</span>}{municipality && <><span>/</span>{locality ? <Link to={root+'/'+municipality.slug}>{municipality.name}</Link> : <span>{municipality.name}</span>}</>}{locality && <><span>/</span><span>{locality.name}</span></>}</nav>
      <span className="ky-rmc-eyebrow">TERRITÓRIO DOCUMENTADO · COMPRA BEM PLANEJADA</span>
      <h1>{title}</h1>
      <p>{locality ? 'Identifique a localidade e organize uma consulta de materiais para seu endereço. A KY tem uma loja física no Cajuru, em Curitiba; esta página não representa uma filial.' : 'Encontre o nome usado no seu endereço, confira a classificação e prepare sua lista de materiais. Os municípios da região estão reunidos aqui, com cobertura de bairros e nomes locais documentada por fonte.'}</p>
      <div className="ky-rmc-actions"><Link to="/produtos" className="ky-rmc-cta">Consultar materiais →</Link><Link to="/contato">Falar com a loja</Link></div>
    </div></section>
    <div className="ky-rmc-wrap">
      {locality && municipality ? <>
        <section className="ky-rmc-proof" aria-labelledby="locality-reference"><div><span className="ky-rmc-eyebrow">REFERÊNCIA DE ENDEREÇO</span><h2 id="locality-reference">{locality.name} em {municipality.name}</h2><dl><dt>Município</dt><dd>{municipality.name}, Paraná</dd><dt>Classificação da fonte</dt><dd>{locality.kind}</dd><dt>Consulta das referências</dt><dd>{checkedDate.split('-').reverse().join('/')}</dd></dl></div><div><h3>De onde vem este nome?</h3><p>A referência aparece em <a href={locality.sourceUrl} target="_blank" rel="noopener noreferrer">{locality.sourceTitle} ↗</a>.</p>{locality.note && <p>{locality.note}</p>}<p>{municipality.coverage}</p><p>Nomes de vilas, loteamentos e serviços públicos não equivalem automaticamente a bairros legalmente delimitados. A fonte identifica a denominação, não a situação cadastral de um imóvel.</p></div></section>
        <section className="ky-rmc-section"><h2>Antes de cotar para {locality.name}</h2><div className="ky-rmc-two"><article><h3>Identifique o endereço sem confusão</h3><p>Informe sempre <strong>{locality.name}, {municipality.name}</strong>, junto da rua, número e CEP. Se o cadastro do imóvel usa outro bairro ou se há uma vila dentro dele, envie os dois nomes e um ponto de referência. Isso ajuda a equipe a consultar o endereço correto, especialmente quando municípios diferentes usam a mesma denominação.</p><p>Não estimamos frete ou prazo apenas pelo nome do bairro. Consulte disponibilidade, endereço de entrega, condições de descarga e eventual retirada na loja.</p></article><article><h3>Planeje a chegada dos materiais</h3><ul><li>Confira passagem por portões, corredores, escadas e elevadores antes de definir dimensões das chapas.</li><li>Informe restrições de horário, portaria, estacionamento e manobra no seu imóvel, se existirem.</li><li>Combine quem recebe e descarrega; confirme o que está incluído na proposta.</li><li>Prepare local de armazenamento protegido, conforme as orientações do fabricante.</li></ul><p>Esses são itens de verificação da sua obra, não características presumidas de {locality.name}.</p></article></div></section>
        <section className="ky-rmc-section"><h2>Escolha o sistema pelo projeto</h2><div className="ky-rmc-two"><article><h3>Drywall: paredes, forros e revestimentos</h3><p>Leve comprimento, altura, vãos e uso do ambiente. Tipo e quantidade de chapas, perfis, isolamento, fixações e tratamento de juntas dependem da composição especificada. Para umidade, fogo ou acústica, confirme o sistema completo com o responsável técnico.</p><Link to="/servicos/drywall">Entender aplicações de drywall →</Link></article><article><h3>Steel Frame: estrutura e fechamentos</h3><p>Envie projeto e lista de materiais com seções, espessuras, comprimentos e proteção dos perfis. Ancoragens, contraventamento, fechamentos e interfaces precisam seguir a especificação. Uma área em metros quadrados, sozinha, não define um quantitativo estrutural.</p><Link to="/steel-frame">Planejar materiais de Steel Frame →</Link></article></div></section>
        <QuoteWorksheet key={path} location={locationName}/>
        <section className="ky-rmc-section"><h2>Perguntas para esta consulta</h2>{faqs.map(([q, a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
        <section className="ky-rmc-section"><h2>Outras referências em {municipality.name}</h2><div className="ky-rmc-links">{municipality.places.filter(p=>p.slug!==locality.slug).map(p=><Link key={p.slug} to={root+'/'+municipality.slug+'/'+p.slug}>{p.name}</Link>)}</div><Link className="ky-rmc-back" to={root+'/'+municipality.slug}>Ver inventário, fontes e cobertura de {municipality.name} →</Link></section>
      </> : <>
        <section className="ky-rmc-proof"><div><h2>{municipality ? 'O que foi documentado em '+municipality.name : '29 municípios. Classificações claras.'}</h2><p>{municipality?.summary || 'Este diretório reúne '+total+' referências com fonte. A relação de municípios segue a AMEP. Uma entrada pode ser bairro oficial, bairro em documento histórico, distrito, comunidade, loteamento ou denominação usada em serviços públicos.'}</p><p>{municipality?.coverage || 'A lista dos municípios está completa na referência consultada. Não afirmamos ter todas as vilas e denominações populares: cada cidade informa seu alcance e suas lacunas.'}</p></div><div><h3>Use o nome e confira a fonte</h3><p>A listagem não comprova filial, atendimento garantido, limites atuais, regularidade de loteamento ou obra executada pela KY. Para a compra, informe município e endereço completo; a logística é confirmada com a equipe.</p><p>Referências consultadas em {checkedDate.split('-').reverse().join('/')}.</p><a href="https://www.amep.pr.gov.br/Pagina/Sobre-RM-de-Curitiba" target="_blank" rel="noopener noreferrer">AMEP: composição da Região Metropolitana ↗</a></div></section>
        <section className="ky-rmc-section"><label className="ky-rmc-search">Buscar {municipality ? 'bairro ou localidade' : 'município, bairro ou localidade'}<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Digite um nome, com ou sem acento" /></label><p role="status">{shown.length ? (municipality ? municipality.places.filter(p=>!query||fold(municipality.name).includes(query)||fold(p.name).includes(query)).length+' referências encontradas' : shown.length+' municípios encontrados') : 'Nenhum resultado. Confira a grafia ou procure pelo município.'}</p>
        {shown.map(item=><section key={item.slug} className="ky-rmc-city"><div className="ky-rmc-city-heading"><h2>{municipality ? item.name : <Link to={root+'/'+item.slug}>{item.name} ↗</Link>}</h2><span>{item.places.length} referências</span></div><p>{item.coverage}</p>{item.places.length ? <div className="ky-rmc-cards">{item.places.filter(p=>!query||fold(item.name).includes(query)||fold(p.name).includes(query)).map(p=><Link key={p.slug} to={root+'/'+item.slug+'/'+p.slug}><strong>{p.name} →</strong><span>{p.kind}</span></Link>)}</div> : <p>O inventário nominal ainda depende de fontes suficientes. Não criamos nomes para preencher esta seção.</p>}{!municipality && <Link className="ky-rmc-back" to={root+'/'+item.slug}>Fontes e planejamento para {item.name} →</Link>}</section>)}</section>
        {municipality && <><section className="ky-rmc-section"><h2>Fontes de {municipality.name}</h2><ul className="ky-rmc-sources">{municipality.sources.map((s,i)=><li key={s.url+i}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title} ↗</a></li>)}</ul><p>Documentos históricos mantêm sua data e classificação. Uma nova denominação ou mudança de limite depende da fonte municipal correspondente, não desta página.</p></section><QuoteWorksheet key={path} location={municipality.name}/></>}
        <section className="ky-rmc-section"><h2>Perguntas frequentes</h2>{faqs.map(([q, a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
        <section className="ky-rmc-section"><h2>Materiais com a KY, informações com a fonte certa.</h2><p>Para paredes e forros, reúna medidas, vãos e requisitos do ambiente. Para Steel Frame, compartilhe o projeto e as especificações dos componentes. A equipe da loja consulta materiais e condições comerciais; decisões estruturais e compatibilização pertencem ao responsável técnico.</p><div className="ky-rmc-actions"><Link to="/produtos">Catálogo de materiais →</Link><Link to="/blog">Guias de planejamento →</Link><Link to="/sitemap">Páginas existentes de bairros e cidades →</Link></div></section>
      </>}
    </div>
  </div>;
}


