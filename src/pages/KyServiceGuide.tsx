import { COMPANY_INFO } from '../constants';
import React from 'react';
import { Link,useParams } from 'react-router-dom';
import { ArrowUpRight,MessageCircle } from 'lucide-react';
import EnhancedSEO from '../components/EnhancedSEO';
import NotFound from './NotFound';
import { BASE_URL } from '../constants';
import { kyGroups,kyRows,kyServicePath,kyClusterLabel,kyImageAlt,type KyGroup } from '../kyServices';
import './KyServiceGuide.css';
import { drywallBuyingHubs } from '../drywallBuyingHubs';

const groupKeys=Object.keys(kyGroups) as KyGroup[];
const img=(key:string)=>'/guias-ky/'+(key==='cobertura-comercial'?'estrutura':key)+'.webp';
const groupShort:Record<KyGroup,string>={coberturas:'Coberturas em Curitiba',drywall:'Drywall e gesso em Curitiba'};
const GroupsIntro:React.FC<{group:KyGroup}>=({group})=><aside className="kyg-panel"><h2>{group==='coberturas'?'Por onde começar a cotação':'Planeje a compra antes do fechamento'}</h2><p>{group==='coberturas'?'Separe estrutura, telhas, proteção, fixações e drenagem. Para imóveis existentes, descreva primeiro o que já está instalado; para obra nova, reúna cortes e desenhos da cobertura.':'Separe chapas, perfis, componentes de fixação, isolamento e materiais de acabamento. Informe a função de cada ambiente e o que precisa ficar acessível para instalação ou manutenção.'}</p><p>A loja KY fica no Cajuru, em Curitiba. Informe o bairro ou a cidade da Região Metropolitana para conferir disponibilidade, retirada e opções de entrega. O fornecimento de materiais e a execução devem ser tratados como escopos separados.</p></aside>;
const hubLinkLabel=(row:(typeof kyRows)[KyGroup][number])=>row[0]==='drywall'?'Planejamento de drywall: forros, paredes e materiais':row[1];
const Quote=({materialsOnly=false}:{materialsOnly?:boolean})=> <div className="flex flex-wrap gap-3"><a className="kyg-quote" href={'https://wa.me/' + COMPANY_INFO.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true"/> Cotar materiais com a KY</a>{!materialsOnly&&<><a className="kyg-quote" href="https://wa.me/5541999678730?text=Ol%C3%A1!%20Vi%20o%20an%C3%BAncio%20pela%20Suprema%20M%C3%ADdia%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento." target="_blank" rel="noopener noreferrer">Consultar obra com a Engeum</a><p data-engeum-duvidas className="basis-full mt-3 text-sm leading-relaxed">Dúvidas? <a href="https://engeumengenharia.com.br/" target="_blank" rel="noopener noreferrer" style={{textDecoration:"underline"}}>Site oficial da Engeum</a> · <a href="mailto:contato@engeumengenharia.com.br" style={{textDecoration:"underline",overflowWrap:"anywhere"}}>contato@engeumengenharia.com.br</a></p></>}</div>;
const Art=({id}:{id:string})=><figure className="kyg-art"><img src={img(id)} width="1200" height="675" alt={kyImageAlt[id]}/><figcaption>Ilustração por IA · não é obra da KY.</figcaption></figure>;

export function KyHubCards(){return <section className="kyg-entry" aria-label="Guias de sistemas"><div className="kyg-wrap kyg-groups">{groupKeys.map(g=><Link key={g} to={kyServicePath(kyGroups[g].slug)} className="kyg-card"><span>{kyRows[g].length} guias</span><strong>{kyGroups[g].title}</strong><p>{kyGroups[g].intro}</p><span>Ver todos os {kyRows[g].length} serviços <ArrowUpRight size={16}/></span></Link>)}</div></section>}
export default function KyServiceGuide(){
 const {serviceId:slug}=useParams<{serviceId:string}>();
 const key=groupKeys.find(g=>kyGroups[g].slug===slug||kyRows[g].some(r=>r[0]===slug));
 if(!key||!slug)return <NotFound/>;
 const g=kyGroups[key],rows=kyRows[key],row=rows.find(r=>r[0]===slug);
 const title=row?.[1]||g.title, intro=row?.[3]||g.intro, image=row?.[2]||g.clusters[0],url=BASE_URL+kyServicePath(slug);
 const crumbs=[{name:'Início',path:'/'},{name:'Serviços',path:'/servicos'},...(row?[{name:g.title,path:kyServicePath(g.slug)}]:[])];
 const nodes: Record<string, unknown>[]=[{'@type':'BreadcrumbList',itemListElement:[...crumbs,{name:title,path:kyServicePath(slug)}].map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:BASE_URL+c.path}))},
 row?{'@type':'Article',headline:title+' em Curitiba',description:drywallBuyingHubs[slug]?.description||intro,image:BASE_URL+img(image),mainEntityOfPage:url,publisher:{'@id':BASE_URL+'/#organization'}}:{'@type':'ItemList',name:title,itemListElement:rows.map((r,i)=>({'@type':'ListItem',position:i+1,name:hubLinkLabel(r),url:BASE_URL+kyServicePath(r[0])}))}];
 const related=row?rows.filter(r=>r[0]!==slug&&r[2]===row[2]).concat(rows.filter(r=>r[0]!==slug&&r[2]!==row[2])).slice(0,3):[];
 const h1=row?title+' em Curitiba':groupShort[key];
 const buying=drywallBuyingHubs[slug];
 const materialsOnly=!!buying && !['drywall','forro-de-drywall'].includes(slug);
 const faqs=row?[{q:row[5],a:row[6]},{q:materialsOnly?'Onde fica a KY Drywall em Curitiba?':'Onde comprar materiais para '+title.toLowerCase()+' em Curitiba?',a:'Na KY Drywall & Steel Frame, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Ligue (41) 3528-4232 ou chame no WhatsApp para cotar a lista do seu projeto.'},{q:'A KY atende bairros de Curitiba e cidades da Região Metropolitana?',a:'Sim. Informe o bairro ou a cidade da obra para a equipe confirmar disponibilidade, retirada na loja no Cajuru e opções de entrega. O fornecimento de materiais e a execução são escopos separados.'}]:[{q:'Onde fica a KY Drywall em Curitiba?',a:'Na Rod. BR-277, 3641, no Cajuru, em Curitiba. Telefone (41) 3528-4232. Envie as medidas e a lista do projeto pelo WhatsApp para cotar os materiais.'},{q:'A KY atende a Região Metropolitana de Curitiba?',a:'Sim. Informe o bairro ou a cidade da obra para confirmar disponibilidade, retirada e opções de entrega.'},{q:'A KY vende só materiais ou também executa a obra?',a:'A KY é loja de materiais para construção a seco. O fornecimento de materiais e a execução devem ser tratados como escopos separados; para consultar obra, use o botão da Engeum nesta página.'}];
 if(buying) faqs.push(...buying.faq.map(([q,a])=>({q,a})));
 nodes.push({'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))});
 return <article className="kyg">
   <EnhancedSEO title={row?title+' em Curitiba':groupShort[key]} description={buying?.description || intro+' KY Drywall no Cajuru, Curitiba — (41) 3528-4232.'} canonical={url} ogImage={img(image)} ogType={row?'article':'website'} schema={{'@graph':nodes}}/>
   <div className="kyg-wrap">
     <nav className="kyg-crumb" aria-label="Você está aqui">{crumbs.map(c=><Link key={c.path} to={c.path}>{c.name}</Link>)}<span aria-current="page">{title}</span></nav>
     <header className="kyg-hero"><div><span className="kyg-kicker">KY Drywall · Cajuru, Curitiba</span><h1>{h1}</h1><p>{intro}</p><Quote materialsOnly={materialsOnly}/></div><Art id={image}/></header>
     {buying&&<><section className="kyg-panel" aria-label="Guia de compra e planejamento">{buying.sections.map(([h,p])=><section className="space-y-3 mb-6" key={h}><h2>{h}</h2><p>{p}</p></section>)}</section><section className="kyg-panel"><h2>Guias e localidades relacionados</h2><ul className="kyg-links">{buying.links.map(([label,path])=><li key={path}><Link to={path}>{label} <ArrowUpRight size={16} aria-hidden="true"/></Link></li>)}</ul>{buying.sources&&<><h3>Referências técnicas</h3><ul>{buying.sources.map(([label,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="underline">{label}</a></li>)}</ul></>}</section></>}
     {row?<><section className="kyg-panel"><h2>O que enviar para orçamento</h2><p>{row[4]}.</p><p>Para cotar materiais com a KY, informe também o bairro ou município, as medidas e a lista do projeto, se já tiver. A equipe confirma disponibilidade, retirada e opções de entrega.</p></section>
     <section className="kyg-panel"><h2>Perguntas frequentes</h2>{faqs.map(f=><div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</section>
     <section className="kyg-panel"><h2>Veja também</h2><ul className="kyg-links">{related.map(r=><li key={r[0]}><Link to={kyServicePath(r[0])}>{r[1]} <ArrowUpRight size={16} aria-hidden="true"/></Link></li>)}</ul><Link to={kyServicePath(g.slug)}>Ver todos os {rows.length} serviços de {key==='drywall'?'drywall, gesso e fechamento':'coberturas e telhados'}</Link></section></>:
     <><GroupsIntro group={key}/><section className="kyg-panel"><h2>Todos os {rows.length} serviços</h2><div className="kyg-grid">{g.clusters.map(id=><section key={id} className="kyg-card"><h3>{kyClusterLabel[id]}</h3><ul className="kyg-links">{rows.filter(r=>r[2]===id).map(r=><li key={r[0]}><Link to={kyServicePath(r[0])}>{hubLinkLabel(r)} <ArrowUpRight size={16} aria-hidden="true"/></Link></li>)}</ul></section>)}</div></section><section className="kyg-panel"><h2>Perguntas frequentes</h2>{faqs.map(f=><div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</section></>}
     <section className="kyg-panel kyg-final"><div><h2>Quer conferir materiais e escopo?</h2><p>Envie as medidas e o local da obra pelo WhatsApp.</p></div><Quote materialsOnly={materialsOnly}/></section>
   </div>
 </article>
}
