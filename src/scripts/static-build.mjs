import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { getRoutes } from '../seo/routes.mjs';
// lastmod real: só rotas com conteúdo editado (05/12/2026 a 11/12/2026) e páginas dos templates alterados nesses dias.
const EXPANSION_SLUGS = ['ecoville','carmo','centenario','vila-oficinas','sao-miguel','caximba','afonso-pena-sao-jose-dos-pinhais','guatupe-sao-jose-dos-pinhais','sao-marcos-sao-jose-dos-pinhais','parque-da-fonte-sao-jose-dos-pinhais','guaraituba-colombo','maracana-colombo','alto-maracana-colombo','weissopolis-pinhais','vargem-grande-pinhais','guarituba-piraquara','nacoes-fazenda-rio-grande','eucaliptos-fazenda-rio-grande','lapa','mandirituba','contenda','balsa-nova','tijucas-do-sul','quitandinha'];
const EXPANSION_SLUGS_2 = ['costeira-araucaria','fazenda-velha-araucaria','capela-velha-araucaria','iguacu-araucaria','ferraria-campo-largo','rondinha-campo-largo','itaqui-campo-largo','cachoeira-almirante-tamandare','tranqueira-almirante-tamandare','lamenha-grande-almirante-tamandare','jardim-paulista-campina-grande-do-sul','maria-antonieta-pinhais','pineville-pinhais','alto-taruma-pinhais','emiliano-perneta-pinhais','gralha-azul-fazenda-rio-grande','iguacu-fazenda-rio-grande','sao-gabriel-colombo','roca-grande-colombo','pien','rio-negro','campo-do-tenente','agudos-do-sul','bocaiuva-do-sul'];
const EXPANSION_SLUGS_3 = ['cidade-jardim-sao-jose-dos-pinhais','cruzeiro-sao-jose-dos-pinhais','ipe-sao-jose-dos-pinhais','costeira-sao-jose-dos-pinhais','aristocrata-sao-jose-dos-pinhais','rio-pequeno-sao-jose-dos-pinhais','borda-do-campo-sao-jose-dos-pinhais','fatima-colombo','osasco-colombo','menino-deus-quatro-barras','borda-do-campo-quatro-barras','jardim-primavera-piraquara','planta-deodoro-piraquara','jardim-schaffer-curitiba','bairro-novo-curitiba','adrianopolis','cerro-azul','doutor-ulysses','tunas-do-parana','itaperucu-centro','rio-branco-do-sul-centro','campo-magro-centro','sao-joao-batista-campo-magro','timoneira-campina-grande-do-sul'];
const EXPANSION_SLUGS_4 = ['vila-sandra-curitiba','vila-formosa-curitiba','vila-torres-curitiba','vila-camargo-curitiba','santo-antonio-sao-jose-dos-pinhais','jardim-independencia-sao-jose-dos-pinhais','aguas-belas-sao-jose-dos-pinhais','paloma-colombo','vila-zumbi-dos-palmares-colombo','jardim-monza-colombo','jardim-claudia-pinhais','jardim-karla-pinhais','jardim-condor-araucaria','vila-angelica-araucaria','jardim-busmayer-campo-largo','vila-solene-campo-largo','jardim-santa-maria-almirante-tamandare','vila-brasilia-almirante-tamandare','jardim-veneza-fazenda-rio-grande','jardim-brasil-fazenda-rio-grande','jardim-bela-vista-piraquara','vila-vicente-macedo-piraquara','jardim-sao-pedro-quatro-barras','vila-florestal-quatro-barras'];
const EXPANSION_SLUGS_5 = ['vila-sao-paulo-curitiba', 'jardim-paranaense-curitiba', 'vila-rex-curitiba', 'vila-acropole-curitiba', 'colonia-rio-grande-sao-jose-dos-pinhais', 'sao-domingos-sao-jose-dos-pinhais', 'jardim-campo-alto-colombo', 'monte-castelo-colombo', 'jardim-amelia-pinhais', 'vila-amelia-pinhais', 'jardim-tupi-araucaria', 'campina-da-barra-araucaria', 'aguas-claras-campo-largo', 'jardim-florestal-campo-largo', 'jardim-paraiso-almirante-tamandare', 'tangua-almirante-tamandare', 'jardim-santarem-fazenda-rio-grande', 'jardim-palmeiras-fazenda-rio-grande', 'jardim-santa-monica-piraquara', 'planta-aracatuba-piraquara', 'jardim-pinheiros-quatro-barras', 'jardim-patricia-quatro-barras', 'jardim-santa-rosa-campina-grande-do-sul', 'jardim-florida-campina-grande-do-sul'];
const EXPANSION_SLUGS_6 = ['vila-nossa-senhora-da-luz-curitiba', 'vila-osternack-curitiba', 'vila-caiua-curitiba', 'moradias-rio-bonito-curitiba', 'quississana-sao-jose-dos-pinhais', 'pedro-moro-sao-jose-dos-pinhais', 'boneca-do-iguacu-sao-jose-dos-pinhais', 'atuba-colombo', 'canguiri-colombo', 'maua-colombo', 'estancia-pinhais', 'vila-taruma-pinhais', 'sabia-araucaria', 'thomaz-coelho-araucaria', 'rivabem-campo-largo', 'botiatuva-campo-largo', 'colonia-sao-venancio-almirante-tamandare', 'aracatuba-campina-grande-do-sul', 'estados-fazenda-rio-grande', 'pioneiros-fazenda-rio-grande', 'sao-cristovao-piraquara', 'vila-macedo-piraquara', 'jardim-graciosa-quatro-barras', 'jardim-itau-itaperucu'];
const EXPANSION_SLUGS_7 = ['jardim-boa-vista-campo-magro', 'passauna-campo-magro', 'vila-sao-pedro-rio-branco-do-sul', 'vila-velha-rio-branco-do-sul', 'nossa-senhora-de-fatima-rio-branco-do-sul', 'aviacao-sao-jose-dos-pinhais', 'bom-jesus-sao-jose-dos-pinhais', 'ina-sao-jose-dos-pinhais', 'ouro-fino-sao-jose-dos-pinhais', 'jardim-adriana-colombo', 'jardim-das-gracas-colombo', 'vila-liberdade-colombo', 'vila-leonice-curitiba', 'alianca-curitiba', 'centro-pinhais', 'vila-perneta-pinhais', 'porto-das-laranjeiras-araucaria', 'tindiquera-araucaria', 'vila-bancaria-campo-largo', 'ouro-verde-campo-largo', 'jardim-graziela-almirante-tamandare', 'santa-terezinha-fazenda-rio-grande', 'jardim-esmeralda-piraquara', 'jardim-eugenia-maria-campina-grande-do-sul'];

const EXPANSION_SLUGS_8 = ['vila-pompeia-curitiba','vila-sabara-curitiba','vila-verde-curitiba','conjunto-parigot-de-souza-curitiba','centro-sao-jose-dos-pinhais','sao-pedro-sao-jose-dos-pinhais','del-rey-sao-jose-dos-pinhais','rio-verde-colombo','campo-pequeno-colombo','embu-colombo','guarani-colombo','bonilauri-pinhais','jardim-atuba-pinhais','sao-vicente-araucaria','barigui-araucaria','estacao-araucaria','cercadinho-campo-largo','aparecida-campo-largo','botiatuba-almirante-tamandare','jardim-roma-almirante-tamandare','santa-maria-fazenda-rio-grande','jardim-das-laranjeiras-piraquara','santa-luzia-quatro-barras','jardim-daher-campina-grande-do-sul'];

const EXPANSION_SLUGS_9 = ['moradias-augusta-curitiba','barro-preto-sao-jose-dos-pinhais','italia-sao-jose-dos-pinhais','aruja-sao-jose-dos-pinhais','cristal-sao-jose-dos-pinhais','jurema-sao-jose-dos-pinhais','sao-cristovao-sao-jose-dos-pinhais','arruda-colombo','palmital-colombo','sao-dimas-colombo','rincao-colombo','boqueirao-araucaria','chapada-araucaria','vila-nova-araucaria','cachoeira-araucaria','guajuvira-araucaria','pacotuba-almirante-tamandare','parque-sao-jorge-almirante-tamandare','jardim-monte-santo-almirante-tamandare','roca-nova-piraquara','vila-franca-piraquara','jardim-dos-estados-quatro-barras','lageado-quatro-barras','vila-fatima-quatro-barras'];

const EXPANSION_SLUGS_10 = ['conjunto-atenas-curitiba','moradias-belem-curitiba','vila-esperanca-curitiba','jardim-gabineto-curitiba','colonia-murici-sao-jose-dos-pinhais','colonia-zacarias-sao-jose-dos-pinhais','campo-largo-da-roseira-sao-jose-dos-pinhais','alto-da-cruz-colombo','jardim-parana-colombo','vila-nova-colombo','centro-araucaria','centro-campo-largo','jardim-esmeralda-campo-largo','centro-fazenda-rio-grande','jardim-greenfield-fazenda-rio-grande','centro-almirante-tamandare','jardim-holandes-piraquara','centro-piraquara','centro-quatro-barras','jardim-cecilia-campina-grande-do-sul','centro-campina-grande-do-sul','centro-mandirituba','centro-lapa'];

const EXPANSION_SLUGS_15 = ['doce-grande-quitandinha','pangare-quitandinha','lagoa-verde-quitandinha','turvo-quitandinha','azaleia-campo-do-tenente','divino-campo-do-tenente','bela-vista-campo-do-tenente','vila-esperanca-campo-do-tenente','estacao-nova-rio-negro','passa-tres-rio-negro','campo-do-gado-rio-negro','bairro-alto-rio-negro','palmito-pien','boa-vista-pien','aterrado-alto-pien','campina-dos-crispins-pien','mato-preto-cerro-azul','morro-grande-cerro-azul','papanduva-bocaiuva-do-sul','palmital-bocaiuva-do-sul','porto-novo-adrianopolis','corrego-das-mocas-adrianopolis','sete-quedas-doutor-ulysses','caraguata-doutor-ulysses'];
const EXPANSION_SLUGS_17 = ['colonia-johannesdorf-lapa', 'passa-dois-lapa', 'colonia-municipal-lapa', 'jardim-meliane-campo-largo', 'jardim-guarani-campo-largo', 'salgadinho-campo-largo', 'tronco-mandirituba', 'colonia-retiro-mandirituba', 'avencal-mandirituba', 'capinzal-araucaria', 'oncas-araucaria', 'rio-abaixinho-araucaria', 'jardim-apucarana-almirante-tamandare', 'sao-joao-batista-almirante-tamandare', 'jardim-das-oliveiras-almirante-tamandare', 'jardim-taruma-piraquara', 'monte-libano-piraquara', 'jardim-olinda-piraquara', 'papanduva-rio-branco-do-sul', 'nodari-ii-rio-branco-do-sul', 'itaretama-rio-branco-do-sul', 'capinzal-itaperucu', 'jardim-pinheiro-itaperucu', 'candidos-itaperucu'];
const EXPANSION_SLUGS_16 = ['cerrado-doutor-ulysses', 'cordeiros-doutor-ulysses', 'tigre-doutor-ulysses', 'barra-do-teixeira-doutor-ulysses', 'marques-de-abrantes-tunas-do-parana', 'colonia-joao-xxiii-tunas-do-parana', 'vila-industrial-tunas-do-parana', 'tuneiras-tunas-do-parana', 'feixo-lapa', 'restinga-lapa', 'sao-bento-lapa', 'tamandua-balsa-nova', 'rodeio-grande-balsa-nova', 'santo-antonio-balsa-nova', 'vermelhinho-quitandinha', 'cerro-verde-quitandinha', 'campina-quitandinha', 'jardim-cecilia-campo-magro', 'retiro-campo-magro', 'jardim-bom-pastor-campo-magro', 'paiol-de-baixo-campina-grande-do-sul', 'terra-boa-campina-grande-do-sul', 'ribeirao-grande-campina-grande-do-sul', 'palmitalzinho-quatro-barras'];
const EXPANSION_SLUGS_14 = ['ponte-alta-pien', 'poco-frio-pien', 'quice-pien', 'campo-novo-pien', 'avencal-pien', 'fragosos-pien', 'fazendinha-rio-negro', 'volta-grande-rio-negro', 'postinho-tijucas-do-sul', 'ambrosios-tijucas-do-sul', 'lagoa-tijucas-do-sul', 'quatro-pinheiros-mandirituba', 'campestre-dos-paulas-mandirituba', 'bugre-balsa-nova', 'sao-caetano-balsa-nova', 'jardim-serrinha-balsa-nova', 'campestre-contenda', 'sao-pedro-contenda', 'jardim-planalto-contenda', 'bomba-cerro-azul', 'tigre-cerro-azul', 'barra-bonita-cerro-azul', 'colonia-dos-padres-agudos-do-sul', 'vila-nova-agudos-do-sul'];
const EXPANSION_SLUGS_13 = ['vila-pantanal-curitiba','vila-icarai-curitiba','vila-barigui-curitiba','moradias-arroio-curitiba','moradias-nilo-curitiba','vila-29-de-outubro-curitiba','contenda-sao-jose-dos-pinhais','mergulhao-sao-jose-dos-pinhais','jardim-apolo-sao-jose-dos-pinhais','jardim-carmem-sao-jose-dos-pinhais','gramados-pien','campo-alto-tijucas-do-sul','lajeado-campo-do-tenente','villa-motta-adrianopolis','sao-sebastiao-cerro-azul','acungui-rio-branco-do-sul','sao-silvestre-campo-largo','tres-corregos-campo-largo','capivari-colombo','serrinha-contenda','taca-campina-grande-do-sul','cerne-campina-grande-do-sul','jardim-evangelico-rio-branco-do-sul','lageado-doutor-ulysses'];
const EXPANSION_SLUGS_12 = ['jardim-roseli-sao-jose-dos-pinhais','jardim-guarani-sao-jose-dos-pinhais','jardim-santa-ana-sao-jose-dos-pinhais','jardim-martinopolis-sao-jose-dos-pinhais','jardim-dom-bosco-sao-jose-dos-pinhais','jardim-santa-catarina-sao-jose-dos-pinhais','libanopolis-sao-jose-dos-pinhais','planta-virginia-sao-jose-dos-pinhais','mariental-lapa','agua-azul-lapa','sao-luiz-do-puruna-balsa-nova','areia-branca-dos-assis-mandirituba','espigao-das-antas-mandirituba','catanduvas-do-sul-contenda','trigolandia-pien','campina-dos-maias-pien','lageado-dos-vieiras-rio-negro','bateias-campo-largo','capelinha-adrianopolis','sete-barras-adrianopolis','barra-do-capivari-bocaiuva-do-sul','espirito-santo-campo-do-tenente','lagoinha-tijucas-do-sul','tabatinga-tijucas-do-sul'];
const EXPANSION_SLUGS_11 = ['vila-autodromo-curitiba','conjunto-mercurio-curitiba','jardim-solitude-curitiba','vila-trindade-curitiba','vila-marumbi-curitiba','vila-sao-domingos-curitiba','roseira-de-sao-sebastiao-sao-jose-dos-pinhais','academia-sao-jose-dos-pinhais','cachoeira-sao-jose-dos-pinhais','campina-do-taquaral-sao-jose-dos-pinhais','dom-rodrigo-sao-jose-dos-pinhais','miringuava-sao-jose-dos-pinhais','centro-colombo','santa-terezinha-colombo','jardim-ana-rosa-colombo','vila-yara-colombo','jardim-dos-estados-piraquara','vila-juliana-piraquara','jardim-tropical-piraquara','guarituba-central-piraquara','sao-tiago-piraquara','vila-rosa-piraquara','parque-das-aguas-pinhais','borda-do-campo-piraquara'];

const LASTMOD = {
  '/': '2026-12-05',
  '/steel-frame': '2026-12-05',
  '/servicos': '2026-12-09',
  '/empresa': '2026-12-10',
  '/contato': '2026-12-10',
  '/faq': '2026-12-10',
  '/produtos': '2026-12-11',
  '/blog/b11': '2026-12-11',
  '/blog/b12': '2026-12-11',
  '/blog': '2027-01-01',
  '/blog/b43': '2027-01-01',
  '/blog/b44': '2027-01-01',
  '/blog/b41': '2026-12-31',
  '/blog/b42': '2026-12-31',
  '/blog/b39': '2026-12-30',
  '/blog/b40': '2026-12-30',
  '/blog/b37': '2026-12-29',
  '/blog/b38': '2026-12-29',
  '/blog/b35': '2026-12-28',
  '/blog/b36': '2026-12-28',
  '/blog/b33': '2026-12-27',
  '/blog/b34': '2026-12-27',
  '/blog/b31': '2026-12-26',
  '/blog/b32': '2026-12-26',
  '/blog/b29': '2026-12-21',
  '/blog/b30': '2026-12-21',
  '/blog/b27': '2026-12-19',
  '/blog/b28': '2026-12-19',
  '/blog/b25': '2026-12-18',
  '/blog/b26': '2026-12-18',
  '/blog/b23': '2026-12-17',
  '/blog/b24': '2026-12-17',
  '/blog/b21': '2026-12-16',
  '/blog/b22': '2026-12-16',
  '/blog/b19': '2026-12-15',
  '/blog/b20': '2026-12-15',
  '/blog/b17': '2026-12-14',
  '/blog/b18': '2026-12-14',
  '/blog/b15': '2026-12-13',
  '/blog/b16': '2026-12-13',
  '/blog/b13': '2026-12-12',
  '/blog/b14': '2026-12-12',
};
const lastmodFor = route => (route.startsWith('/drywall-em/') || route.startsWith('/regiao-metropolitana') || ['/servicos/drywall-preco-m2','/servicos/distribuidora-de-drywall','/servicos/comparar-lojas-de-drywall','/servicos/drywall','/servicos/forro-de-drywall','/servicos/drywall-gesso-e-fechamentos','/','/servicos'].includes(route) ? '2026-12-26' : undefined) || LASTMOD[route]
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_17.includes(route.split('/')[2])) ? '2027-01-01' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_16.includes(route.split('/')[2])) ? '2026-12-31' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_15.includes(route.split('/')[2])) ? '2026-12-30' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_14.includes(route.split('/')[2])) ? '2026-12-29' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_13.includes(route.split('/')[2])) ? '2026-12-28' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_12.includes(route.split('/')[2])) ? '2026-12-27' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_11.includes(route.split('/')[2])) ? '2026-12-26' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_10.includes(route.split('/')[2])) ? '2026-12-21' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_9.includes(route.split('/')[2])) ? '2026-12-19' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_8.includes(route.split('/')[2])) ? '2026-12-18' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_7.includes(route.split('/')[2])) ? '2026-12-17' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_6.includes(route.split('/')[2])) ? '2026-12-16' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_5.includes(route.split('/')[2])) ? '2026-12-15' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_4.includes(route.split('/')[2])) ? '2026-12-14' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_3.includes(route.split('/')[2])) ? '2026-12-13' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS_2.includes(route.split('/')[2])) ? '2026-12-12' : undefined)
  || (((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) && EXPANSION_SLUGS.includes(route.split('/')[2])) ? '2026-12-11' : undefined)
  || ((route === '/blog' || route.startsWith('/blog/')) ? '2026-12-09' : undefined)
  || ((['/servicos/steel-frame','/servicos/shingle','/servicos/pvc-modular'].includes(route)) ? '2026-12-09' : undefined)
  || ((route.startsWith('/servicos/')) ? '2026-12-08' : undefined)
  || (route.startsWith('/produto/') ? '2026-12-07' : undefined)
  || (route.startsWith('/regiao-metropolitana') ? '2026-12-06' : undefined)
  || ((route.startsWith('/drywall-em/') || route.startsWith('/steel-frame-em/')) ? '2026-12-13' : undefined);
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] }, ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['module-sync', 'module', 'import'] } } });
try {
  const app = await server.ssrLoadModule('/src/seo/render.tsx');
  const { BASE_URL, render } = app;
  const { routes, aliases } = getRoutes(app);
  const template = await readFile('dist/index.html', 'utf8');
  const escape = text => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const route of [...new Set(routes), '/404']) {
    const { html, metadata: m } = render(route);
    if (route !== '/404' && (m.noindex || m.url !== BASE_URL + route)) throw new Error(`Noncanonical/indexable route ${route}: ${m.url}`);
    const head = `<title>${escape(m.title)}</title>
<meta name="description" content="${escape(m.description)}">
<meta name="robots" content="${m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${escape(m.url)}">
<meta property="og:title" content="${escape(m.title)}">
<meta property="og:description" content="${escape(m.description)}">
<meta property="og:url" content="${escape(m.url)}">
<meta property="og:image" content="${escape(m.image)}">
<meta property="og:type" content="${escape(m.type)}">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="KY Drywall &amp; Steel Frame">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(m.title)}">
<meta name="twitter:description" content="${escape(m.description)}">
<meta name="twitter:image" content="${escape(m.image)}">
<script id="ky-schema" type="application/ld+json">${JSON.stringify(m.schema).replace(/</g, '\\u003c')}</script>`;
    const output = template.replace(/<title>[\s\S]*?<\/title>/g, '').replace(/<meta\s+(?:name="(?:description|keywords|robots|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/g, '').replace(/<link rel="canonical"[^>]*>/g, '').replace('</head>', head + '\n</head>').replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    const destination = route === '/' ? 'dist/index.html' : route === '/404' ? 'dist/404.html' : `dist${route}.html`;
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, output);
  }
  const indexable = routes;
  await writeFile('src/seo/indexable-routes.json', JSON.stringify(indexable, null, 2) + '\n');
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + [...new Set(indexable)].map(route => { const lm = lastmodFor(route); return `  <url><loc>${BASE_URL}${route}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ''}</url>`; }).join('\n') + '\n</urlset>\n';
  await writeFile('dist/sitemap.xml', sitemap);
  
  const redirects = Object.entries(aliases).map(([from, to]) => `${from} ${to} 301`).join('\n');
  await writeFile('dist/_redirects', `https://kydrywall.com.br/* https://www.kydrywall.com.br/:splat 301!\n${redirects}\n/* /404.html 404\n`);
  console.log(`Static HTML: ${routes.length} existing routes; sitemap: ${indexable.length} URLs; real 404 generated.`);
} finally { await server.close(); }
