import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  ArrowLeft,
  MessageCircle,
  Tag,
  CheckCircle2,
  Building2,
  Truck,
  ShieldCheck,
  DollarSign,
  Sparkles,
  Layers,
  Phone
} from 'lucide-react';
import { BLOG_POSTS, BASE_URL, COMPANY_INFO } from '../constants';
import NotFound from './NotFound';
import { PLANNING_UPDATE } from '../editorialPlanning';
import { COST_UPDATE } from '../editorialCost';
import { ROOF_UPDATE } from '../editorialRoof';
import { BUYING_UPDATE } from '../editorialBuying';
import { ACOUSTIC_UPDATE } from '../editorialAcoustics';
import { EDITORIAL_UPDATES } from '../editorialUpdates';
import EnhancedSEO from '../components/EnhancedSEO';

interface BlogSection {
  title: string;
  content: string;
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

interface BlogPostContent {
  highlights: string[];
  sections: BlogSection[];
  faq?: { question: string; answer: string }[];
}

const BLOG_CONTENT: Record<string, BlogPostContent> = {
  "b43": {
      "highlights": [
          "Chapa em perfil fino de drywall pede parafuso ponta agulha; perfil estrutural de steel frame pede ponta broca — trocar um pelo outro fura errado e perde a rosca.",
          "Bucha para drywall tem limite de carga por ponto: quadro leve, TV e armário aéreo pedem buchas e reforços diferentes.",
          "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
      ],
      "sections": [
          {
              "title": "Por que a fixação decide o acabamento do drywall",
              "content": "No drywall e no steel frame, quem segura tudo é o parafuso: é ele que prende a chapa ao perfil, o painel à fundação e o fechamento à estrutura. Parafuso curto demais não alcança a rosca, parafuso longo demais fura a chapa além do papel, e parafuso de ponta errada não perfura o perfil estrutural. Em Curitiba, montar a lista de fixações junto das chapas e perfis evita a obra parada por causa de uma caixa de parafuso."
          },
          {
              "title": "Ponta agulha, ponta broca e lentilha: onde vai cada parafuso",
              "content": "O parafuso ponta agulha (TA) é o das chapas nos perfis leves de drywall, de parede e forro. O ponta broca (TB) perfura os perfis mais espessos do steel frame estrutural e das placas cimentícias e OSB. O parafuso lentilha, de cabeça larga e baixa, une perfil com perfil sem marcar a chapa que vem por cima. Já os parafusos de cobertura e de telha têm arruela de vedação própria, porque trabalham expostos à chuva."
          },
          {
              "title": "Buchas para drywall: o que pode pendurar e onde reforçar",
              "content": "Pendurar na chapa pede bucha própria para drywall — basculante, de expansão ou metálica, conforme o peso — e a carga se distribui por ponto, nunca concentrada em um parafuso só na chapa. TV grande, armário aéreo de cozinha e bancada suspensa pedem reforço dentro da parede, com travessa de madeira ou perfil previsto na montagem. Quem planeja o reforço antes de fechar a parede não precisa abrir o drywall depois."
          },
          {
              "title": "Ancoragem do steel frame e parafusos da estrutura",
              "content": "Na base do steel frame, os painéis se fixam ao radier ou à viga com chumbadores e parafusos de ancoragem definidos no projeto estrutural. Nas ligações entre painéis, vigas de laje seca e tesouras de cobertura entram os parafusos estruturais ponta broca nos espaçamentos do projeto. É a etapa em que quantidade e tipo não se estimam de cabeça: a lista nasce da leitura dos painéis e das ligações do projeto."
          },
          {
              "title": "Lista de fixações e cotação na KY",
              "content": "A lista reúne parafusos de chapa, de estrutura e de cobertura, buchas por tipo de carga, chumbadores da base e fitas e acessórios que acompanham a fixação. Envie as medidas da obra ou o projeto pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba."
          }
      ],
      "faq": [
          {
              "question": "Posso usar o mesmo parafuso no drywall e no steel frame?",
              "answer": "Não é o ideal: o drywall em perfil leve usa parafuso ponta agulha, enquanto o perfil estrutural do steel frame pede ponta broca, que perfura o aço mais espesso. Usar ponta agulha no estrutural não fura o perfil, e o ponta broca no perfil fino pode espanar a rosca."
          },
          {
              "question": "Que bucha aguenta TV e armário na parede de drywall?",
              "answer": "Depende do peso e do número de pontos: buchas basculantes e metálicas próprias para drywall atendem cargas maiores, distribuídas em vários pontos. Para TV grande e armário aéreo, o recomendado é o reforço interno previsto na montagem da parede, com travessa ou perfil no ponto da fixação."
          },
          {
              "question": "Onde compro parafusos e fixações para drywall em Curitiba?",
              "answer": "Na KY Drywall & Steel Frame, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie as medidas da obra pelo WhatsApp ou ligue (41) 3528-4232 para conferir parafusos, buchas, chumbadores e acessórios."
          }
      ]
  },
  "b44": {
      "highlights": [
          "A garagem em steel frame apoia a cobertura em estrutura leve própria, sem sobrecarregar a parede da casa existente.",
          "O fechamento lateral pode repetir o padrão da casa — cimentícia, siding ou drywall externo do projeto — com a mesma lista lógica do steel frame.",
          "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
      ],
      "sections": [
          {
              "title": "Por que a garagem é a obra ideal para o steel frame",
              "content": "Garagem, cobertura lateral e área de serviço coberta são obras de vão livre e pouca parede: exatamente onde o steel frame rende. Os painéis e pilares de perfis galvanizados pesam pouco, montam em dias e não exigem a fundação pesada de uma estrutura de concreto para um anexo desse porte. Em Curitiba, é a forma mais limpa de ganhar vaga coberta e área de apoio sem transformar o quintal em canteiro por meses."
          },
          {
              "title": "Estrutura: pilares, vigas e o vão livre da cobertura",
              "content": "A estrutura combina pilares e vigas de perfis estruturais dimensionados pelo projeto, com contraventamento para o vento e o vão livre que o carro pede, sem pilar no meio da vaga. Quando a cobertura encosta na casa, a ligação com a parede existente e o caimento para a água da chuva entram no desenho desde o início, com rufos e calhas previstos na lista de materiais."
          },
          {
              "title": "Telhas e fechamento do telhado da garagem",
              "content": "Sobre a estrutura vão as telhas definidas no projeto — metálicas, termoacústicas (sanduíche) ou shingle sobre base de OSB, conforme o padrão da casa e o nível de conforto térmico e de ruído de chuva desejado. A telha sanduíche é a escolha frequente em Curitiba para garagem colada nos quartos, porque reduz o barulho da chuva e o calor sob a cobertura."
          },
          {
              "title": "Fechamentos laterais e portão: materiais de cada parte",
              "content": "As laterais podem ficar abertas ou receber fechamento em placa cimentícia, siding ou painel do projeto, com a membrana e os acabamentos do steel frame. O portão — basculante, deslizante ou de enrolar — pede vergas e reforços próprios na estrutura, por isso entra na lista junto dos perfis, e não como compra separada no fim da obra."
          },
          {
              "title": "Lista de materiais da garagem e cotação na KY",
              "content": "A lista reúne perfis estruturais de pilares, vigas e cobertura, telhas e fixações, placas e membranas dos fechamentos, rufos, calhas e os parafusos de cada ligação. Envie as medidas da garagem pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba."
          }
      ],
      "faq": [
          {
              "question": "Garagem em steel frame precisa de fundação de concreto?",
              "answer": "Precisa de base — radier ou sapatas definidas pelo projeto, conforme o solo e o porte da cobertura — mas bem mais leve que a de uma garagem de alvenaria e concreto armado, porque a estrutura de perfis galvanizados pesa pouco. Quem dimensiona é o projeto estrutural."
          },
          {
              "question": "Dá para fechar as laterais da garagem depois?",
              "answer": "Dá, desde que a estrutura já nasça prevendo o fechamento: os painéis laterais entram com perfis, membrana e placa do projeto. Se a previsão não existir, o fechamento posterior pede reforços — por isso vale decidir na lista inicial, mesmo executando em duas etapas."
          },
          {
              "question": "Onde compro materiais para garagem em steel frame em Curitiba?",
              "answer": "Na KY Drywall & Steel Frame, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie as medidas pelo WhatsApp ou ligue (41) 3528-4232 para conferir perfis, telhas, placas e fixações."
          }
      ]
  },
  "b41": {
      "highlights": [
          "A trinca de junta quase nunca é defeito da chapa: é fita errada, massa aplicada de uma vez ou lixamento que comeu o papel da chapa.",
          "Fita de papel microperfurada é o padrão das juntas retas; a fita telada (autoadesiva) agiliza reparos e encontros, mas pede massa adequada.",
          "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
      ],
      "sections": [
          {
              "title": "Por que a junta do drywall trinca",
              "content": "A junta é o encontro de duas chapas sobre o mesmo montante. Se esse encontro é só preenchido com massa, sem fita, o movimento natural da estrutura — vibração, dilatação e assentamento da obra — abre a fissura exatamente na linha da emenda. O tratamento correto transforma as duas chapas em uma superfície contínua: fita embutida na primeira camada de massa, cobertura nas demãos seguintes e lixamento fino antes da pintura."
          },
          {
              "title": "Fita de papel, fita telada e cantoneira: onde vai cada uma",
              "content": "A fita de papel microperfurada é a indicada para juntas retas e cantos internos, porque acompanha a massa e resiste à tração do encontro. A fita telada autoadesiva é prática em reparos e em trechos curtos, desde que coberta com massa de junta compatível. Nos cantos externos, quem protege é a cantoneira — de PVC, metálica ou com fita — porque canto vivo de drywall sem reforço quebra no primeiro impacto de móvel ou carrinho."
          },
          {
              "title": "Massa de junta: camadas, tempos e o erro de encher de uma vez",
              "content": "O tratamento é feito em camadas: a primeira demão embute a fita e preenche o chanfro da chapa; a segunda alarga e nivela; a terceira, mais fina, faz o acabamento. Encher a junta de uma vez só faz a massa retrair ao secar e marcar a emenda sob a pintura. Respeitar a secagem entre demãos, indicada pelo fabricante da massa, é o que separa o acabamento invisível da junta fantasma que aparece contra a luz."
          },
          {
              "title": "Lixamento e preparação para a pintura",
              "content": "Com a massa seca, o lixamento usa lixa fina e movimentos longos, sem forçar sobre a fita nem sobre o papel da chapa — papel lixado levanta fibra e marca na pintura. Depois vem a limpeza do pó e o fundo preparador ou selador indicado para gesso acartonado, que uniformiza a absorção entre chapa e junta. É essa etapa que faz parede de drywall receber tinta como parede de alvenaria bem emassada."
          },
          {
              "title": "Lista de materiais do tratamento de juntas e cotação na KY",
              "content": "A lista reúne fita de papel microperfurada e/ou telada, cantoneiras dos cantos externos, massa de junta em quantidade compatível com os metros de emenda, lixas e desempenadeiras. Envie as medidas das paredes e forros pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba."
          }
      ],
      "faq": [
          {
              "question": "Posso tratar a junta só com massa, sem fita?",
              "answer": "Não é o recomendado: sem a fita embutida, a massa sozinha não resiste ao movimento do encontro das chapas e a trinca aparece na linha da junta. A fita é o reforço que faz as duas chapas trabalharem como uma superfície só."
          },
          {
              "question": "Fita telada substitui a fita de papel em tudo?",
              "answer": "Ela agiliza reparos e trechos curtos, mas a fita de papel microperfurada segue como padrão das juntas retas e cantos internos pelo desempenho no sistema. A escolha acompanha o tipo de junta e a massa que será usada na cobertura."
          },
          {
              "question": "Onde compro fita, massa e cantoneira para drywall em Curitiba?",
              "answer": "Na KY Drywall, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie as medidas das paredes pelo WhatsApp ou ligue (41) 3528-4232 para conferir fitas, massas, cantoneiras e lixas."
          }
      ]
  },
  "b42": {
      "highlights": [
          "No sobrado de steel frame, a laje seca entre pavimentos é o item que mais muda a lista: painéis, placa cimentícia ou OSB estrutural e o contrapiso do projeto.",
          "A escada metálica nasce junto da estrutura, não depois: vão, reforços e fixações entram no projeto dos painéis do térreo.",
          "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
      ],
      "sections": [
          {
              "title": "O sobrado em steel frame: estrutura dos dois pavimentos",
              "content": "O sobrado em steel frame empilha painéis de perfis galvanizados: os painéis do térreo recebem as cargas do pavimento superior e da cobertura, por isso montantes, vergas e contraventamentos seguem o projeto estrutural de cada nível. Em Curitiba, o sistema é escolhido para construir rápido e com obra limpa em lotes urbanos, mas a lista de materiais só sai certa quando separada por pavimento e por função — estrutura, laje, fechamento e cobertura."
          },
          {
              "title": "Laje seca: o coração do sobrado",
              "content": "Entre um pavimento e outro entra a laje seca: vigas de perfis ou treliças do projeto, fechadas por placa cimentícia, OSB estrutural ou painel definido pelo engenheiro, com o contrapiso e o revestimento do piso superior. É a laje que define conforto ao pisar e parte do isolamento de som entre os andares, com lã no vão quando o projeto pede. Subestimar a laje é o erro clássico de quem orça o sobrado como se fossem duas casas térreas empilhadas."
          },
          {
              "title": "Escada metálica e aberturas entre pavimentos",
              "content": "A escada do sobrado em steel frame costuma ser metálica, fixada na estrutura durante a montagem dos painéis, e o vão dela interrompe a laje — o que pede reforços e vergas previstos no projeto. Guarda-corpos, patamares e o encontro da escada com o piso superior também entram na lista desde o início, porque adaptar depois significa abrir fechamento já pronto."
          },
          {
              "title": "Fechamentos por pavimento e ordem de compra",
              "content": "Térreo e pavimento superior podem ter fechamentos diferentes: áreas molhadas do térreo pedem chapa RU e cimentícia nos trechos certos, enquanto os quartos do andar de cima trabalham com chapa standard e lã para acústica entre dormitórios. Comprar por etapas — estrutura e laje primeiro, fechamentos e acabamentos depois — mantém o canteiro organizado e evita chapa estocada sob o clima úmido de Curitiba."
          },
          {
              "title": "Lista de materiais do sobrado e cotação na KY",
              "content": "A lista reúne perfis estruturais dos dois pavimentos, componentes da laje seca do projeto, perfis e estrutura da escada, chapas por ambiente, lãs, parafusos e fixações de cada fase. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba."
          }
      ],
      "faq": [
          {
              "question": "Sobrado em steel frame precisa de laje de concreto?",
              "answer": "Não necessariamente: a laje seca, com vigas metálicas e fechamento em placa cimentícia, OSB estrutural ou painel do projeto, é a solução típica do sistema. Quem define a composição é o projeto estrutural, conforme vãos e cargas do sobrado."
          },
          {
              "question": "A escada entra na lista de materiais do steel frame?",
              "answer": "Entra desde o projeto: a escada metálica se fixa na estrutura, o vão dela interrompe a laje e pede reforços previstos. Deixar a escada para depois obriga a abrir fechamentos prontos e refazer encontros."
          },
          {
              "question": "Onde compro materiais para sobrado em steel frame em Curitiba?",
              "answer": "Na KY Drywall & Steel Frame, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para conferir perfis, laje seca, chapas e fixações."
          }
      ]
  },
  "b39": {
    "highlights": [
      "A placa OSB contraventa o painel de steel frame e serve de base para o fechamento externo e interno.",
      "A membrana hidrófuga (barreira de vapor e água) vai entre o OSB e o revestimento externo, deixando a parede respirar sem deixar a água entrar.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "O papel da placa OSB no painel de steel frame", "content": "No steel frame, os painéis de perfis galvanizados ganham rigidez com a placa OSB parafusada nas duas faces ou na face definida pelo projeto. Além de travar a estrutura contra o vento, o OSB cria a superfície contínua que recebe a membrana e o revestimento externo de um lado, e a chapa de drywall ou cimentícia do outro. Espessura e sentido de instalação seguem o projeto estrutural da obra." },
      { "title": "Membrana hidrófuga: a vedação que deixa a parede respirar", "content": "Sobre o OSB externo entra a membrana hidrófuga, também chamada de barreira de água e vento: ela impede a passagem da água da chuva e do vento, mas permite a saída do vapor interno da parede. As faixas são aplicadas com sobreposição indicada pelo fabricante e fita própria nas emendas, cantos e passagens de tubulações — é esse cuidado que evita umidade presa dentro do fechamento." },
      { "title": "A ordem certa das camadas do fechamento", "content": "De fora para dentro, o fechamento típico combina revestimento externo (como placa cimentícia, siding ou sistema EIFS, conforme o projeto), membrana, OSB, estrutura de perfis com o isolamento no vão e, por dentro, a chapa de drywall do acabamento. Trocar a ordem ou pular a membrana muda o comportamento da parede com a umidade de Curitiba, por isso a lista de materiais nasce da leitura do projeto." },
      { "title": "Fixação: parafusos, espaçamento e juntas do OSB", "content": "O OSB é fixado com parafusos próprios para a estrutura metálica, nos espaçamentos do projeto, e as placas guardam a junta de dilatação indicada entre si e nos encontros com aberturas. Porta e janela recebem reforços e a vedação das esquadrias conversa com a membrana, para a água que entra pelo contorno não alcançar a estrutura nem o isolamento." },
      { "title": "Lista de materiais do fechamento e cotação na KY", "content": "A lista reúne placas OSB na espessura do projeto, rolos de membrana hidrófuga e fitas de emenda, parafusos de fixação, perfis dos painéis e o revestimento externo escolhido. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba." }
    ],
    "faq": [
      { "question": "Placa OSB pode ficar exposta à chuva no steel frame?", "answer": "Não é o acabamento final: o OSB é camada estrutural e de base, protegido pela membrana hidrófuga e pelo revestimento externo. Deixar o OSB exposto ao tempo reduz a vida útil do fechamento." },
      { "question": "A membrana substitui a placa cimentícia?", "answer": "Não. A membrana é a barreira contra água e vento aplicada sobre o OSB; o revestimento externo — cimentícia, siding ou outro sistema do projeto — é quem dá o acabamento e a proteção mecânica da fachada." },
      { "question": "Onde compro OSB e membrana para steel frame em Curitiba?", "answer": "Na KY Drywall & Steel Frame, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para conferir placas OSB, membranas, fitas e perfis." }
    ]
  },
  "b40": {
    "highlights": [
      "Consultório pede privacidade: parede com lã no vão, chapa dupla e vedação dos encontros segura a conversa entre salas.",
      "Superfícies lisas e laváveis do drywall facilitam a rotina de higiene de clínicas e consultórios.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que clínica e consultório usam tanto drywall", "content": "Clínicas, consultórios médicos e odontológicos e salas de atendimento em Curitiba mudam de layout com frequência: uma sala vira duas, a recepção cresce, entra um novo equipamento. O drywall permite criar e remover divisórias com obra limpa e rápida, sem o entulho da alvenaria, e com as instalações de elétrica, rede e gases passando pelo vão interno da parede." },
      { "title": "Acústica: a privacidade entre uma sala e outra", "content": "A conversa do consultório não pode vazar para a sala de espera. A parede acústica combina lã de vidro ou de rocha no vão, chapa dupla nas faces de maior exigência, banda acústica nos perfis e vedação dos encontros e das caixas de elétrica desencontradas. É o mesmo sistema das paredes residenciais reforçadas, dimensionado para o sigilo que o atendimento de saúde exige." },
      { "title": "Higiene: superfícies lisas, cantos e áreas molhadas", "content": "O acabamento liso e pintado do drywall facilita a limpeza diária das salas, e os trechos de pia, expurgo e banheiro pedem chapa resistente à umidade (RU) sob o revestimento, sem dispensar a impermeabilização onde ela é exigida. Rodapés e encontros bem vedados evitam acúmulo de sujeira nos cantos — detalhe que a vigilância sanitária observa na vistoria do espaço." },
      { "title": "Instalações e reforços previstos antes do fechamento", "content": "Macas, armários, suportes de monitor, quadros e equipamentos de parede precisam de reforço posicionado na estrutura antes do fechamento das chapas. Pontos de água, esgoto, elétrica e rede também são definidos nessa fase, com as passagens vedadas para não comprometer a acústica. Listar tudo o que cada sala recebe é o que faz a lista de materiais sair certa da loja." },
      { "title": "Lista de materiais da clínica e cotação na KY", "content": "A lista reúne guias e montantes, chapas standard e RU por ambiente, lã e banda acústica das salas de atendimento, parafusos, fita e massa de junta e os reforços dos equipamentos. Envie a planta ou as medidas pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba." }
    ],
    "faq": [
      { "question": "Parede de drywall de consultório isola a conversa?", "answer": "Com o sistema certo, sim: lã no vão interno, chapa dupla, banda acústica nos perfis e vedação dos encontros formam a parede pensada para a privacidade entre consultório e sala de espera." },
      { "question": "Drywall pode ser usado em área molhada de clínica?", "answer": "Pode, com a chapa resistente à umidade (RU) nos trechos de pia e banheiro e a impermeabilização onde ela é exigida. A definição acompanha o projeto e o uso de cada sala." },
      { "question": "Onde compro materiais para montar clínica em drywall em Curitiba?", "answer": "Na KY Drywall, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie a planta ou as medidas pelo WhatsApp ou ligue (41) 3528-4232 para conferir chapas, perfis, lãs e reforços." }
    ]
  },
  "b37": {
    "highlights": [
      "Forro mineral modular trabalha com placas removíveis sobre perfis T: manutenção de instalações sem quebrar o forro.",
      "Placa, perfil, tirante e cantoneira formam um kit só — a lista nasce da modulação do ambiente.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "O que é o forro mineral modular", "content": "O forro mineral modular é o teto de placas removíveis apoiadas sobre uma grelha de perfis T aparentes, muito usado em escritórios, lojas, clínicas, escolas e áreas administrativas em Curitiba. As placas, em geral nas modulações usuais de mercado, podem ser retiradas uma a uma para acessar tubulações, dutos e cabeamentos que passam acima do forro — e recolocadas sem obra." },
      { "title": "Placas minerais: absorção de som e acabamento", "content": "As placas de fibra mineral têm superfície perfurada ou texturizada que ajuda na absorção do som do ambiente, reduzindo o eco de salas de reunião, consultórios e salas de aula. A escolha do modelo acompanha o projeto: ambientes com mais umidade pedem placas adequadas ao uso, e áreas de circulação intensa pedem placas mais resistentes ao manuseio nas manutenções." },
      { "title": "Perfis T, tirantes e cantoneiras: a grelha do forro", "content": "A estrutura do forro modular é a grelha de perfis T principais e secundários, suspensa por tirantes reguláveis fixados na laje ou na estrutura do telhado, com cantoneira de acabamento em todo o perímetro. É o nivelamento dessa grelha que garante placas alinhadas e teto sem degraus — por isso tirantes, buchas e reguladores entram na mesma lista das placas." },
      { "title": "Manutenção e troca de placas sem parar o ambiente", "content": "A grande vantagem do sistema é a manutenção: uma placa manchada por vazamento antigo ou quebrada na mudança de uma luminária é trocada em minutos, sem desmontar o forro inteiro. Lojas e escritórios de Curitiba costumam manter algumas placas de reserva do mesmo lote para essas trocas, preservando a uniformidade da cor do teto." },
      { "title": "Lista de materiais do forro modular e cotação na KY", "content": "A lista reúne placas minerais na modulação do projeto, perfis T principais e secundários, cantoneiras de perímetro, tirantes com reguladores e os fixadores da suspensão. Envie as medidas do ambiente e o uso do espaço pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba." }
    ],
    "faq": [
      { "question": "Qual a diferença entre forro mineral modular e forro de drywall?", "answer": "O modular usa placas removíveis sobre perfis T aparentes, permitindo acessar as instalações acima do teto sem quebrar nada. O forro de drywall é uma superfície contínua de chapas, com acabamento liso e pintura, indicado quando se busca teto monolítico e sancas." },
      { "question": "Forro mineral ajuda no barulho do escritório?", "answer": "Ajuda na absorção do som dentro do ambiente, reduzindo eco e reverberação de salas de reunião, consultórios e salas de aula. O modelo da placa influencia o resultado, e a KY indica as opções conforme o uso do espaço." },
      { "question": "Onde compro placas e perfis de forro modular em Curitiba?", "answer": "Na KY Drywall, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie as medidas do ambiente pelo WhatsApp ou ligue (41) 3528-4232 para conferir placas, perfis T, tirantes e cantoneiras." }
    ]
  },
  "b38": {
    "highlights": [
      "A chapa RF é a chapa rosa de drywall com núcleo reforçado para resistência ao fogo, usada onde o projeto exige compartimentação.",
      "Rotas de fuga, shafts e paredes entre unidades são os usos mais comuns da chapa RF.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "O que é a chapa RF, a chapa rosa do drywall", "content": "A chapa RF é a chapa de gesso acartonado resistente ao fogo, reconhecida pela cor rosa do cartão. O núcleo dela recebe reforços que melhoram o comportamento da parede em situação de incêndio, segurando a integridade do fechamento por mais tempo. Ela tem as mesmas medidas e forma de instalação das demais chapas de drywall, mudando a função: proteger rotas e separar ambientes com exigência de fogo." },
      { "title": "Onde a chapa RF é usada: compartimentação e rotas de fuga", "content": "Os usos mais comuns são paredes de rotas de fuga e escadas enclausuradas, shafts de instalações, paredes entre unidades autônomas — como apartamentos vizinhos e salas comerciais — e fechamentos de áreas técnicas. Em Curitiba, galpões, clínicas, escolas e prédios comerciais são os que mais pedem a chapa rosa nas reformas e construções novas." },
      { "title": "Quem define a exigência: projeto e norma do ambiente", "content": "Quem determina onde vai chapa RF, em quantas camadas e com qual desempenho é o projeto aprovado do empreendimento, seguindo as normas de segurança contra incêndio aplicáveis ao uso do prédio. Por isso a compra começa pela leitura do projeto: trocar a chapa standard pela RF — ou o contrário — sem essa conferência muda o desempenho previsto para a parede." },
      { "title": "Chapa RF combina com lã e chapa dupla", "content": "Nas paredes com exigência de fogo, a chapa RF costuma trabalhar em sistema: uma ou duas chapas por face, lã mineral no vão interno e vedação correta dos encontros e passagens de instalações. É o conjunto — chapa, perfil, lã e tratamento das juntas — que entrega o desempenho do projeto, e não a chapa isolada." },
      { "title": "Lista de materiais com chapa RF e cotação na KY", "content": "A lista reúne chapas RF na quantidade de camadas do projeto, guias e montantes, lã mineral quando prevista, parafusos, fita e massa de junta e os itens de vedação dos encontros. Envie o projeto ou as medidas da parede pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba." }
    ],
    "faq": [
      { "question": "A chapa rosa de drywall é à prova de fogo?", "answer": "Ela é resistente ao fogo: o núcleo reforçado retarda a perda de integridade da parede em incêndio, dentro do desempenho previsto para o sistema no projeto. O resultado depende do conjunto — camadas de chapa, lã no vão e vedação dos encontros." },
      { "question": "Onde a chapa RF é obrigatória?", "answer": "Onde o projeto de segurança contra incêndio exige compartimentação: rotas de fuga, escadas enclausuradas, shafts e paredes entre unidades autônomas são os casos mais comuns. A definição é sempre do projeto aprovado do prédio." },
      { "question": "Onde compro chapa RF rosa em Curitiba?", "answer": "Na KY Drywall, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie o projeto ou as medidas pelo WhatsApp ou ligue (41) 3528-4232 para conferir chapas RF, perfis, lãs e acessórios." }
    ]
  },
  "b35": {
    "highlights": [
      "O isolamento acústico da parede de drywall nasce da combinação: lã no vão, chapa nas duas faces e vedação dos encontros.",
      "Chapa dupla e banda acústica nos perfis elevam o desempenho sem trocar o sistema.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que a parede de drywall pode isolar bem o som", "content": "A parede de drywall funciona como um sistema massa-mola-massa: as chapas dos dois lados são a massa, e o vão interno com lã funciona como mola que absorve a vibração. É esse conjunto — e não uma peça isolada — que segura a conversa do quarto ao lado, a TV da sala e o barulho do home office nas casas e apartamentos de Curitiba." },
      { "title": "Lã de vidro ou lã de rocha no vão da parede", "content": "A lã preenche o vão entre os montantes e absorve a energia sonora que atravessa a primeira chapa. A escolha entre lã de vidro e lã de rocha, e a espessura do rolo ou da placa, acompanha a largura do perfil e o nível de silêncio buscado. Vão vazio, sem lã, deixa a parede oca e o som passa com muito mais facilidade." },
      { "title": "Chapa dupla, banda acústica e vedação dos encontros", "content": "Duas chapas por face aumentam a massa do sistema e melhoram o resultado, principalmente nos sons graves. A banda acústica, fita aplicada nos perfis em contato com piso, teto e paredes, reduz a transmissão pela estrutura. E a vedação dos encontros — rodapé, batente e caixas de elétrica desencontradas entre as faces — fecha os caminhos por onde o som vazaria." },
      { "title": "Onde o isolamento acústico mais faz diferença", "content": "Quarto de bebê e de casal, home office em apartamento, sala de TV, consultório e estúdio de gravação caseiro são os ambientes que mais pedem a parede reforçada. Em Curitiba, reformas de apartamentos nos bairros centrais e divisórias novas em sobrados geminados são os casos mais comuns atendidos na loja do Cajuru." },
      { "title": "Lista de materiais da parede acústica e cotação na KY", "content": "A lista reúne guias e montantes, lã de vidro ou de rocha na espessura do perfil, chapas para as duas faces (simples ou duplas), banda acústica, parafusos, fita e massa de junta e selante para os encontros. Envie as medidas da parede e o ambiente pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na Rod. BR-277, 3641, no Cajuru, em Curitiba." }
    ],
    "faq": [
      { "question": "Qual lã usar para isolamento acústico em drywall?", "answer": "Lã de vidro ou lã de rocha, na espessura compatível com o perfil da parede. As duas absorvem o som no vão interno; a KY indica a opção conforme a largura dos montantes e o ambiente, na cotação pelo (41) 3528-4232." },
      { "question": "Chapa dupla melhora mesmo o isolamento?", "answer": "Melhora: mais massa nas faces reduz a passagem do som, sobretudo dos graves. Combinada com lã no vão e banda acústica nos perfis, a chapa dupla é o reforço mais usado em quartos e home offices." },
      { "question": "Onde compro os materiais para parede acústica em Curitiba?", "answer": "Na KY Drywall, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie as medidas e o ambiente pelo WhatsApp ou ligue (41) 3528-4232 para conferir lãs, chapas, perfis e bandas acústicas." }
    ]
  },
  "b36": {
    "highlights": [
      "A fundação do steel frame é definida pelo projeto estrutural e pelo solo: radier e sapatas são os caminhos mais comuns.",
      "Base nivelada, impermeabilizada e com ancoragem correta é o que garante o prumo de todos os painéis da casa.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "A base decide o prumo da casa inteira", "content": "No steel frame, os painéis chegam à obra com medidas precisas do projeto — e é a fundação que recebe esse kit. Um radier fora de nível ou uma guia mal ancorada aparecem depois como porta que não fecha e junta que trinca. Por isso a fase da base, em Curitiba e na Região Metropolitana, merece a mesma atenção da estrutura de aço que vem em seguida." },
      { "title": "Radier ou sapatas: quem define é o projeto e o solo", "content": "A leveza do sistema permite fundações mais simples que as da alvenaria: o radier, laje de concreto sobre o terreno preparado, é o caminho mais comum nas casas térreas; sapatas com vigas baldrame aparecem quando o solo ou o projeto pedem. A definição é sempre do engenheiro responsável, a partir do estudo do terreno — a KY fornece os materiais da estrutura a partir dessa base pronta." },
      { "title": "Impermeabilização e guia de arranque", "content": "Sobre a base curada entra a impermeabilização dos trechos em contato com os perfis, que protege o aço galvanizado da umidade do concreto e do solo. A guia de arranque — o perfil de base onde os painéis são fixados — é alinhada e nivelada sobre essa camada, marcando o perímetro exato da casa antes do primeiro painel subir." },
      { "title": "Ancoragem: química, mecânica e contraventamento inicial", "content": "Os painéis se ligam à fundação por ancoragens previstas no projeto: chumbadores químicos ou mecânicos, barras roscadas e conectores que travam a estrutura contra o vento. A quantidade e a posição de cada ancoragem vêm do cálculo estrutural, e conferir essa lista antes da concretagem evita furo improvisado depois que o radier está pronto." },
      { "title": "Materiais da fase de base e cotação na KY", "content": "Da base, a lista que passa pela KY reúne guias de arranque, chumbadores e conectores de ancoragem, perfis dos primeiros painéis e os itens de proteção contra umidade indicados no projeto. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para montar a lista da estrutura na KY Drywall, na Rod. BR-277, 3641, no Cajuru, em Curitiba, com retirada ou entrega programada conforme o cronograma da obra." }
    ],
    "faq": [
      { "question": "Steel frame precisa de fundação de concreto?", "answer": "Precisa de uma base definida pelo projeto estrutural — em geral radier ou sapatas com baldrame, mais leves que as da alvenaria porque a estrutura de aço com placas pesa menos. Quem define é o engenheiro, conforme o solo." },
      { "question": "O que é a guia de arranque no steel frame?", "answer": "É o perfil de base fixado sobre a fundação impermeabilizada, onde os painéis da estrutura são montados. Ela marca o perímetro e o nível da casa, por isso alinhamento e ancoragem dessa guia são conferidos antes da montagem." },
      { "question": "Onde compro os perfis e ancoragens do steel frame em Curitiba?", "answer": "Na KY Drywall & Steel Frame, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para cotar guias, perfis, chumbadores e conectores." }
    ]
  },
  "b33": {
    "highlights": [
      "Cozinha e área de serviço pedem chapa resistente à umidade (RU) nas áreas molhadas e chapa standard nas demais paredes.",
      "Armários aéreos, bancada e coifa precisam de reforço previsto na estrutura antes do fechamento das chapas.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Cozinha em drywall: onde o sistema funciona bem", "content": "A cozinha é um dos ambientes mais reformados de casas e apartamentos em Curitiba, e o drywall resolve bem a criação de paredes novas, o fechamento de vãos e a passagem de instalações sem a sujeira da alvenaria. O segredo está em escolher a chapa certa para cada trecho: perto da pia, do tanque e do box da área de serviço, a umidade pede chapa resistente à umidade; nas demais paredes, a chapa standard cumpre o papel." },
      { "title": "Chapa RU nas áreas molhadas e chapa standard no restante", "content": "A chapa RU, a verde, é indicada para ambientes sujeitos a umidade e respingos, como cozinha, banheiro e área de serviço. Ela não substitui a impermeabilização onde a norma pede, mas é a base correta para receber revestimento cerâmico nesses ambientes. Delimitar no projeto onde vai cada tipo de chapa evita comprar material errado e retrabalho na obra." },
      { "title": "Reforços para armários, bancada e coifa", "content": "Armário aéreo cheio de louça, suporte de micro-ondas, coifa e bancada apoiada na parede concentram carga em poucos pontos. Esses reforços — peças de madeira tratada ou perfis adicionais entre montantes — são posicionados durante a montagem da estrutura, antes do fechamento. Liste na cotação tudo o que será pendurado na parede para a KY indicar os reforços junto com chapas e perfis." },
      { "title": "Instalações de água, esgoto e gás dentro da parede", "content": "A parede de drywall acomoda tubulações de água e esgoto, eletrodutos e pontos de gás nos vãos entre montantes, com acesso facilitado para manutenção futura. O planejamento dos pontos — pia, máquina de lavar, lava-louças, cooktop — acontece antes da compra, porque define furos, reforços e a quantidade de material de cada trecho." },
      { "title": "Lista de materiais da cozinha em drywall", "content": "A lista básica reúne guias e montantes, chapas RU e standard conforme o ambiente, parafusos, fita e massa para juntas, cantoneiras, lã de isolamento quando houver busca por conforto, e os reforços dos pontos de carga. Envie as medidas e os pontos previstos pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa na loja do Cajuru, na Rod. BR-277, 3641, em Curitiba." }
    ],
    "faq": [
      { "question": "Qual chapa de drywall usar na cozinha?", "answer": "Nas áreas molhadas e de respingo, como parede da pia e área de serviço, usa-se a chapa resistente à umidade (RU). Nas demais paredes da cozinha, a chapa standard atende. A KY ajuda a delimitar cada trecho na cotação." },
      { "question": "Drywall aguenta armário de cozinha pendurado?", "answer": "Aguenta quando o reforço é previsto na estrutura durante a montagem, com peças entre os montantes nos pontos de fixação. Por isso os armários e a bancada entram no planejamento antes do fechamento das chapas." },
      { "question": "Onde compro os materiais para a cozinha em drywall em Curitiba?", "answer": "Na KY Drywall, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie medidas e pontos previstos pelo WhatsApp ou ligue (41) 3528-4232 para conferir chapas, perfis, reforços e acabamentos." }
    ]
  },
  "b34": {
    "highlights": [
      "A casa em steel frame segue uma ordem clara: fundação, estrutura, cobertura, fechamentos, instalações e acabamento.",
      "Cada fase tem sua lista de materiais — comprar na ordem da obra evita estoque parado e falta de material.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Steel frame em etapas: por que a ordem importa", "content": "Construir uma casa em steel frame em Curitiba ou na Região Metropolitana é montar um kit preciso de perfis de aço galvanizado, placas e isolamentos. Como quase tudo chega cortado e conferido pelo projeto, a obra anda em etapas bem definidas — e a compra dos materiais acompanha essa ordem, fase a fase, sem desperdício." },
      { "title": "Fase 1 — fundação leve e base nivelada", "content": "A leveza do steel frame permite fundações mais simples, como radier ou sapatas definidas pelo projeto estrutural e pelo estudo do solo. Sobre a base nivelada e impermeabilizada começa a montagem. É nesta fase que se confere o esquadro e o nível que vão guiar todos os painéis da casa." },
      { "title": "Fase 2 — estrutura de perfis e cobertura", "content": "Os painéis de perfis galvanizados sobem aparafusados, com contraventamentos e ancoragens previstos no projeto. Em seguida entra a estrutura da cobertura, dimensionada para a telha escolhida — shingle, metálica ou outra prevista — e para as chuvas de Curitiba. Com a casa coberta, a obra fica protegida para as fases internas." },
      { "title": "Fase 3 — fechamento externo e isolamento", "content": "Por fora, o fechamento usa placa cimentícia ou OSB com membrana de proteção, conforme o projeto. Nos vãos da estrutura entram a lã de vidro ou de rocha, responsáveis pelo conforto térmico e acústico da casa. Por dentro, as paredes recebem as chapas de drywall, com chapa RU nos ambientes molhados." },
      { "title": "Fase 4 — instalações, acabamento e compra por fase", "content": "Com os fechamentos abertos de um lado, elétrica e hidráulica passam pelos vãos sem quebra-quebra; depois vêm o tratamento das juntas, a pintura e os revestimentos. Na KY, a cotação pode ser organizada por fase: perfis e ancoragens primeiro, placas e lãs na sequência, chapas e acabamentos por último. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para montar a lista de cada etapa." }
    ],
    "faq": [
      { "question": "Quais são as etapas de uma casa em steel frame?", "answer": "Fundação leve, montagem da estrutura de perfis, cobertura, fechamento externo com isolamento, instalações internas, fechamento em drywall e acabamento. Cada etapa tem materiais próprios, cotados na ordem da obra." },
      { "question": "Preciso comprar todos os materiais de uma vez?", "answer": "Não necessariamente. A compra por fases acompanha o cronograma: estrutura primeiro, depois fechamentos e isolamentos, e por fim chapas internas e acabamentos. A KY organiza a lista por etapa a partir do projeto." },
      { "question": "Onde compro os materiais de steel frame em Curitiba?", "answer": "Na KY Drywall & Steel Frame, na Rod. BR-277, 3641, no Cajuru, em Curitiba. Envie o projeto pelo WhatsApp ou ligue (41) 3528-4232 para cotar perfis, placas, lãs e chapas de cada fase." }
    ]
  },
  "b31": {
    "highlights": [
      "Antes da primeira chapa, o condomínio precisa autorizar a reforma e liberar o elevador de serviço.",
      "Divisória, forro e parede de drywall em apartamento seguem as regras de horário e de descarte de cada prédio.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que apartamento combina com drywall", "content": "Reformar apartamento em Curitiba pede obra limpa, rápida e com pouco entulho — exatamente o perfil do drywall. Divisórias criam um quarto ou home office, forros rebaixados escondem a iluminação e paredes internas ganham isolamento com lã, tudo com chapas e perfis que sobem pelo elevador de serviço. É o sistema mais usado nas reformas dos prédios do Batel ao Cajuru, do Água Verde ao Bacacheri, porque dispensa a sujeira e o peso de uma parede de alvenaria dentro do apartamento." },
      { "title": "Regras do condomínio: o que confirmar antes da obra", "content": "Cada condomínio tem regimento próprio: em geral, a reforma precisa ser comunicada à administração, com responsável pela obra identificado, horários permitidos para barulho, uso do elevador de serviço para subir chapas e perfis e regra para retirada de entulho e sobras. Obras que alteram a estrutura do prédio têm exigências próprias, e a divisória interna de drywall, por ser leve e removível, costuma tramitar como reforma interna simples — mas a confirmação é sempre do condomínio, nunca presumida." },
      { "title": "Logística: elevador, entrega e proteção das áreas comuns", "content": "Chapa de drywall é grande e frágil nas bordas: antes de agendar a entrega, meça o elevador de serviço e o corredor do andar para confirmar que as chapas passam inteiras. Muitos prédios exigem proteção do elevador e do hall durante a subida do material e limitam os dias e horários de entrega. Com a lista fechada e a entrega programada junto ao condomínio, a obra anda sem multa e sem reclamação de vizinho." },
      { "title": "Materiais da reforma em apartamento", "content": "A lista básica reúne guias e montantes, chapas para as duas faces da divisória ou para o forro, lã de isolamento quando há busca por silêncio, parafusos, fita e massa de junta e cantoneiras. No banheiro e na cozinha, o instalador define a chapa adequada à umidade do ambiente; onde vão armários, televisão ou prateleiras, entram reforços internos previstos antes do fechamento. Porta, batente e rodapé completam a relação conforme o desenho do ambiente." },
      { "title": "Como cotar os materiais do apartamento na KY", "content": "Envie as medidas dos ambientes, o que será feito em cada um (divisória, forro ou parede), os pontos de elétrica previstos e o bairro do prédio para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere a lista completa, confirma a disponibilidade e combina retirada ou entrega programada respeitando as regras do seu condomínio." }
    ],
    "faq": [
      { "question": "Preciso de autorização do condomínio para fazer divisória de drywall no apartamento?", "answer": "Na prática, sim: a reforma deve ser comunicada à administração, que informa horários de obra, uso do elevador de serviço e regras de entulho do regimento. A divisória de drywall é leve e removível, mas a confirmação das regras é sempre do condomínio." },
      { "question": "A chapa de drywall cabe no elevador do prédio?", "answer": "Depende das medidas do elevador de serviço e dos corredores. Meça cabine, porta e hall antes de agendar a entrega para confirmar que as chapas sobem inteiras, e verifique se o prédio exige proteção do elevador." },
      { "question": "Quais materiais compro para reformar o apartamento com drywall?", "answer": "Guias, montantes, chapas, lã de isolamento, parafusos, fita, massa e cantoneiras, além de batente e reforços onde houver porta ou carga pendurada. Envie as medidas pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa." }
    ]
  },
  "b32": {
    "highlights": [
      "O steel frame pesa uma fração da alvenaria e pede fundação mais leve; a alvenaria usa os materiais que toda obra brasileira conhece.",
      "A montagem a seco é mais rápida e gera menos entulho; a alvenaria avança em etapas úmidas, com cura entre elas.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Dois sistemas, duas lógicas de obra", "content": "Quem vai construir ou ampliar em Curitiba e na Região Metropolitana compara os mesmos dois caminhos: a alvenaria tradicional, de blocos ou tijolos com argamassa, e o steel frame, estrutura de perfis de aço galvanizado fechada com placas. Os dois entregam casa pronta e acabamento igual por dentro; o que muda é o caminho — peso, velocidade, entulho e a lista de materiais de cada etapa." },
      { "title": "Fundação e peso: onde o steel frame alivia", "content": "A estrutura de aço com fechamentos leves pesa muito menos que paredes de alvenaria, e essa diferença aparece na fundação: projetos em steel frame costumam trabalhar com radier ou sapatas mais simples, definidos pelo engenheiro conforme o solo. Na alvenaria, o peso maior pede fundação proporcional. Em ampliações sobre laje ou sobre a casa existente, o peso reduzido do sistema leve costuma ser o fator decisivo da escolha." },
      { "title": "Prazos de obra e entulho, em termos práticos", "content": "O steel frame monta por painéis: estrutura, fechamento externo, isolamento e drywall interno avançam em sequência seca, sem tempo de cura de argamassa, e a obra gera pouco entulho. A alvenaria avança por fiadas, com chapisco, reboco e tempos de secagem entre etapas, e produz mais resíduo para caçamba. Em termos gerais, obras equivalentes tendem a ser concluídas mais rápido no sistema a seco — o cronograma exato depende do projeto, da equipe e do clima de Curitiba, e deve ser confirmado com o responsável pela obra." },
      { "title": "Materiais: o que entra em cada lista", "content": "No steel frame, a lista reúne perfis estruturais galvanizados, placas cimentícias ou OSB e membrana para fora, lã de isolamento, chapas de drywall para dentro, parafusos e fixações próprias do sistema. Na alvenaria, entram blocos ou tijolos, cimento, areia, argamassa, vergalhões e formas das vigas e pilares. Comparar só o material da parede engana: o comparativo justo soma fundação, estrutura, fechamento, isolamento e acabamento dos dois lados." },
      { "title": "Como decidir e cotar com a KY", "content": "Leve ao responsável pelo projeto o tipo de obra (casa nova, ampliação ou anexo), o terreno e o prazo desejado: a decisão entre steel frame e alvenaria é técnica e local. Para o sistema a seco, envie a planta ou as medidas para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232: a equipe confere perfis, placas, isolamento e chapas da sua lista e confirma retirada ou entrega programada junto com o atendimento." }
    ],
    "faq": [
      { "question": "Steel frame é mais rápido que alvenaria?", "answer": "Em termos gerais, sim: a montagem é seca, por painéis, sem tempos de cura da alvenaria, e gera menos entulho. O cronograma exato depende do projeto, da equipe e do clima, e deve ser confirmado com o responsável pela obra." },
      { "question": "A fundação do steel frame é mais simples?", "answer": "Costuma ser mais leve, porque a estrutura de aço com placas pesa menos que a alvenaria: radier ou sapatas definidos pelo engenheiro conforme o solo. Em ampliações sobre laje, o peso reduzido costuma decidir a escolha." },
      { "question": "Quais materiais diferenciam os dois sistemas?", "answer": "O steel frame usa perfis galvanizados, placas cimentícias ou OSB com membrana, lã e drywall interno; a alvenaria usa blocos, cimento, areia, argamassa e aço de vigas e pilares. A KY cota a lista completa do sistema a seco pelo (41) 3528-4232." }
    ]
  },
  "b29": {
    "highlights": [
      "A lã mineral entre os montantes é o que separa a call do home office do barulho da sala.",
      "Tomadas, ponto de rede e reforço para prateleiras e TV entram antes do fechamento das chapas.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que o home office pede uma divisória de verdade", "content": "Trabalhar da sala ou do quarto compartilhado cobra preço em concentração: reunião com barulho de televisão, criança atravessando a câmera, eco em ambiente aberto. Em apartamentos e casas de Curitiba e da Região Metropolitana, a divisória de drywall cria um ambiente fechado, com porta e isolamento, sem o peso e o entulho de uma parede de alvenaria — e pode ser removida no futuro se a planta mudar de novo." },
      { "title": "Isolamento acústico: lã, chapas e vedação", "content": "O silêncio do home office nasce do conjunto: montantes com lã mineral no vão interno, chapas dos dois lados e vedação dos encontros com piso, teto e paredes. Quem faz muitas chamadas pode avaliar com o instalador a composição com mais massa e a porta com vedação adequada, porque a porta costuma ser o ponto mais fraco do isolamento. Tomadas dos dois lados da mesma parede devem ser desencontradas para não criar ponte de som." },
      { "title": "Elétrica, rede e reforços: defina antes de fechar", "content": "Mesa de trabalho pede tomadas na altura certa, ponto de rede cabeada ou passagem para o roteador, iluminação do ambiente e, conforme o caso, reforço interno para prateleiras, monitor articulado ou televisão de apresentações. Tudo isso se posiciona na estrutura antes do fechamento da segunda face: abrir parede pronta para passar um cabo é o retrabalho mais comum nesse tipo de obra." },
      { "title": "Porta, luz natural e regras do condomínio", "content": "A porta do home office pode ser de giro ou de correr, com batente e reforços previstos no vão. Se o novo ambiente não tem janela, avalie com o instalador a ventilação e a iluminação artificial, porque ambiente de trabalho sem luz natural cansa rápido. Em apartamentos, confirme no condomínio os horários de obra e o elevador de serviço para subir chapas e perfis antes de agendar a entrega." },
      { "title": "Como cotar os materiais do home office na KY", "content": "Envie o comprimento e a altura da divisória, a posição da porta, os pontos elétricos e de rede previstos e o endereço da obra para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere guias, montantes, chapas, lã, parafusos, fita e massa e confirma retirada ou entrega programada junto com o atendimento." }
    ],
    "faq": [
      { "question": "Divisória de drywall isola o barulho para trabalhar de casa?", "answer": "Isola bem quando combina lã mineral entre os montantes, chapas dos dois lados e vedação dos encontros. A porta e as tomadas desencontradas completam o resultado acústico do home office." },
      { "question": "Dá para passar rede e tomadas dentro da divisória?", "answer": "Dá. Os conduítes, caixas e pontos são posicionados na estrutura antes do fechamento das chapas. Liste os pontos previstos para a composição ser indicada corretamente." },
      { "question": "Quais materiais compro para o home office de drywall?", "answer": "Guias, montantes, chapas para as duas faces, lã isolante, parafusos, fita e massa, além de batente e reforços do vão da porta. Envie as medidas pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa." }
    ]
  },
  "b30": {
    "highlights": [
      "A edícula em steel frame monta sobre fundação leve e dispensa a obra pesada de alvenaria no quintal.",
      "Fechamento externo pede placa cimentícia ou OSB com membrana; por dentro, drywall.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Edícula e área gourmet: o anexo que a família usa toda semana", "content": "Um quarto de hóspedes, o escritório no quintal, a área gourmet com churrasqueira ou o ateliê: a edícula resolve a falta de espaço sem mudar de casa. Em Curitiba e na Região Metropolitana, o steel frame virou a forma mais rápida de construir esse anexo, porque a estrutura de aço galvanizado é leve, chega cortada nas medidas do projeto e monta sem o entulho de uma obra convencional." },
      { "title": "Fundação leve e estrutura de aço galvanizado", "content": "Por ser leve, a construção em steel frame trabalha com fundação mais simples, como radier ou sapatas definidas pelo projeto e pelo solo do terreno. Sobre a base nivelada e impermeabilizada sobem os painéis de perfis galvanizados, com contraventamentos que dão rigidez ao conjunto. A cobertura acompanha o mesmo sistema, com estrutura dimensionada para a telha escolhida e para as chuvas de Curitiba." },
      { "title": "Fechamentos: fora cimentícia e OSB, dentro drywall", "content": "Na face externa, a sequência usual combina placa cimentícia ou OSB com membrana hidrófuga e o revestimento final; no meio, a lã garante o conforto térmico e acústico; por dentro, o drywall recebe o acabamento. No banheiro da edícula e na área da churrasqueira, o instalador define as chapas e proteções adequadas a umidade e calor antes da compra dos materiais." },
      { "title": "Licença, recuos e instalações do anexo", "content": "Construção nova no lote precisa respeitar recuos, taxa de ocupação e as regras de licenciamento da prefeitura do município — confirme antes de fechar o projeto. Água, esgoto e elétrica da edícula se ligam às redes da casa e devem ser previstos no desenho, junto com a posição de portas, janelas e da bancada gourmet, para a lista de materiais sair completa." },
      { "title": "Como cotar os materiais da edícula na KY", "content": "Envie as medidas do anexo, o desenho ou a planta quando tiver, o tipo de cobertura e o endereço da obra para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere perfis estruturais, placas cimentícias, OSB, membranas, lã, chapas internas e fixações e confirma retirada ou entrega programada junto com o atendimento." }
    ],
    "faq": [
      { "question": "Edícula em steel frame precisa de fundação?", "answer": "Precisa, mas leve: radier ou sapatas definidos pelo projeto e pelo solo, com a base nivelada e impermeabilizada antes da montagem dos painéis de aço galvanizado." },
      { "question": "Quais placas fecham a edícula por fora e por dentro?", "answer": "Por fora, placa cimentícia ou OSB com membrana hidrófuga e revestimento; por dentro, drywall sobre a lã de isolamento. Áreas molhadas e a churrasqueira pedem definição específica do instalador." },
      { "question": "Preciso de licença para construir uma edícula?", "answer": "Construções novas no lote seguem recuos, taxa de ocupação e licenciamento da prefeitura do município. Confirme as regras antes do projeto e envie as medidas pelo WhatsApp ou ligue (41) 3528-4232 para cotar os materiais." }
    ]
  },
  "b27": {
    "highlights": [
        "Drywall entrega teto liso, sanca e iluminação embutida; PVC modular entrega acesso fácil às instalações e manutenção por placas.",
        "A escolha muda por ambiente: umidade, acabamento desejado e necessidade de abrir o forro depois.",
        "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
        {
            "title": "Os dois forros resolvem problemas diferentes",
            "content": "Quem compara forro de drywall e forro de PVC em Curitiba costuma olhar só o preço da placa, mas os sistemas são diferentes: o drywall forma um teto contínuo de gesso acartonado, com acabamento liso, pintura e possibilidade de sanca e iluminação embutida; o PVC modular é montado em placas ou réguas encaixadas em estrutura própria, que podem ser removidas para acessar tubulações e fiação acima do forro. Entender essa diferença evita comprar o material certo para o ambiente errado."
        },
        {
            "title": "Onde o drywall costuma ser a melhor escolha",
            "content": "Salas, quartos e corredores de apartamentos e casas pedem o acabamento do forro de drywall: teto liso, pintura na cor da parede, rasgos de luz, cortineiro embutido e melhor sensação de isolamento com lã sobre o forro. A estrutura usa tabica perimetral, perfis F530, pendurais e tirantes, e os pontos de luz precisam ser definidos antes do fechamento das chapas."
        },
        {
            "title": "Onde o PVC modular costuma ser a melhor escolha",
            "content": "Áreas de serviço, banheiros, cozinhas de comércio, estoques e ambientes onde o acesso às instalações acontece com frequência combinam com o forro modular de PVC: as placas são leves, resistem bem à umidade do ambiente e podem ser retiradas e recolocadas para manutenção de tubulação, válvula ou fiação. Em lojas e escritórios, o forro modular também facilita trocar uma placa danificada sem refazer o teto inteiro."
        },
        {
            "title": "Umidade, fogo e regras do condomínio: confira antes",
            "content": "Em áreas molhadas, o instalador avalia a chapa e o sistema adequados ao vapor e à limpeza do ambiente; em prédios e comércios, exigências de reação ao fogo e regras do condomínio ou do condomínio comercial podem limitar materiais em rotas de fuga e áreas comuns. Confirme essas condições para o produto especificado antes de fechar a lista — é a etapa que mais evita retrabalho e troca de material no meio da obra."
        },
        {
            "title": "Como cotar o forro certo na KY",
            "content": "Envie a área de cada ambiente, o tipo de forro pensado para cada um, a altura do rebaixo e os pontos de luz previstos para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere chapas, perfis e tirantes do drywall ou placas e estrutura do PVC modular, ambiente por ambiente, e confirma retirada ou entrega junto com o atendimento."
        }
    ],
    "faq": [
        {
            "question": "Forro de PVC pode ir na sala e no quarto?",
            "answer": "Pode, mas o acabamento é diferente: o PVC mostra as emendas das placas ou réguas, enquanto o drywall entrega teto liso pintado, com sanca e iluminação embutida. A escolha depende do acabamento que você espera e da necessidade de acessar instalações."
        },
        {
            "question": "Qual forro é melhor para banheiro e área de serviço?",
            "answer": "O PVC modular costuma ser indicado nesses ambientes pela resistência à umidade e pela facilidade de remover placas para manutenção. No drywall, o instalador avalia a chapa adequada ao ambiente antes da compra."
        },
        {
            "question": "Quais materiais entram em cada forro?",
            "answer": "No drywall: chapas, tabica, perfis F530, pendurais, tirantes, parafusos, fita e massa. No PVC modular: placas ou réguas de PVC e a estrutura de sustentação do sistema. Envie as medidas pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista por ambiente."
        }
    ]
},
  "b28": {
    "highlights": [
        "A porta de correr embutida corre para dentro da parede: o kit metálico substitui parte da estrutura da divisória.",
        "Largura da folha, sentido de abertura e instalações no trecho da porta se definem antes do fechamento.",
        "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
        {
            "title": "Como funciona a porta que some dentro da parede",
            "content": "Na divisória de drywall com porta de correr embutida, a folha desliza sobre um trilho superior e se recolhe dentro de um kit metálico instalado no lugar dos montantes daquele trecho da parede. O resultado libera o espaço de giro da porta convencional — ganho real em banheiros, closets, lavabos e quartos pequenos de apartamentos em Curitiba e na Região Metropolitana. Como a porta ocupa o interior da parede, nada pode atravessar aquele trecho depois de pronto."
        },
        {
            "title": "O kit e a estrutura: o que muda na divisória",
            "content": "O kit de embutir tem caixilho metálico dimensionado para a largura e a altura da folha, trilho e roldanas. A divisória ao redor segue com guias e montantes, e os encontros entre o kit e a estrutura pedem reforços e nivelamento cuidadosos: kit fora de prumo é a causa clássica de porta raspando ou travando. A espessura final da parede precisa ser compatível com o kit escolhido, por isso o modelo se define antes da compra dos perfis."
        },
        {
            "title": "Nada de tomada ou cano no caminho da folha",
            "content": "Interruptores, tomadas, pontos de rede e tubulações não podem passar pelo trecho onde a folha se recolhe. No projeto da divisória, esses pontos são deslocados para os trechos fixos da parede, e os pontos de fixação de quadros, espelhos e suportes do lado da porta também precisam ser mapeados — um parafuso no lugar errado pode atingir a folha dentro da parede."
        },
        {
            "title": "Folha, batente e acabamento",
            "content": "A folha pode ser de madeira ou do material previsto no projeto, com puxador embutido ou de concha para recolher por completo. Batentes e guarnições fazem a transição entre a porta e a parede pintada, e a pintura do trecho segue o mesmo tratamento de juntas do restante da divisória. Em áreas úmidas, como banheiros, avalie a folha e os componentes adequados ao vapor do ambiente."
        },
        {
            "title": "Como cotar os materiais da porta embutida na KY",
            "content": "Envie o comprimento e a altura da divisória, a largura da folha desejada, o sentido de abertura e os pontos elétricos previstos para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere a compatibilidade do kit com a espessura da parede, guias, montantes, chapas e acessórios, e confirma retirada ou entrega programada junto com o atendimento."
        }
    ],
    "faq": [
        {
            "question": "Qual a largura mínima da parede para a porta embutida?",
            "answer": "O trecho precisa acomodar o vão da folha mais o espaço de recolhimento dela dentro da parede, com o kit compatível com a espessura da divisória. Envie as medidas do ambiente para a composição ser conferida antes da compra."
        },
        {
            "question": "Dá para colocar tomada na parede da porta de correr?",
            "answer": "Não no trecho onde a folha se recolhe. Tomadas, interruptores e tubulações devem ficar nos trechos fixos da divisória, o que se define no desenho antes do fechamento das chapas."
        },
        {
            "question": "A KY vende o kit e os materiais da divisória?",
            "answer": "A KY trabalha com materiais para drywall em Curitiba: perfis, chapas, acessórios e componentes do sistema. Envie as medidas e a largura da folha pelo WhatsApp ou ligue (41) 3528-4232 para conferir a lista e a disponibilidade do kit."
        }
    ]
},
  "b25": {
    "highlights": [
      "Sanca e forro rebaixado pedem estrutura própria: tabica, perfis F530 e tirantes dimensionados pelo instalador.",
      "O rasgo de luz e os pontos de LED se definem antes do fechamento, não depois da pintura.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Sanca aberta, fechada ou invertida: o que muda", "content": "A sanca é o detalhe do forro rebaixado de drywall que cria o rasgo de luz indireta: na sanca aberta, a abertura fica voltada para o centro do ambiente; na fechada, o rasgo fica junto da parede; na invertida, a luz rebate a partir de um afastamento do teto. Em salas e quartos de Curitiba e da Região Metropolitana, a escolha muda o efeito da iluminação e a altura útil do forro, por isso o desenho da sanca entra no projeto antes da compra dos perfis e das chapas." },
      { "title": "Estrutura do forro: tabica, F530 e tirantes", "content": "O forro rebaixado se apoia em tabicas no perímetro, perfis F530 (canal) espaçados conforme o vão, pendurais e tirantes ligados à laje ou à estrutura do telhado. A chapa de drywall do forro é a ST comum na maioria dos ambientes secos; em cozinhas e áreas de serviço, o instalador avalia a chapa adequada ao ambiente. Cortineiro embutido, rasgos para LED e vãos de luminária pedem reforços e recortes previstos na estrutura, não improvisados depois." },
      { "title": "Iluminação embutida: defina os pontos antes de fechar", "content": "Fita ou perfil de LED na sanca, spots no campo do forro, pendente sobre a mesa e cortineiro iluminado têm uma coisa em comum: a fiação e os drivers precisam estar posicionados antes do fechamento das chapas. Marque com o eletricista os pontos, os interruptores e os acessos para manutenção; abrir forro pronto para corrigir ponto esquecido é o retrabalho mais comum nesse tipo de obra." },
      { "title": "Acabamento: juntas, massa e pintura", "content": "Depois do fechamento, as juntas recebem fita e massa em camadas finas, com lixamento entre elas, e os cantos da sanca pedem cantoneira para não trincar no encontro com a parede. A pintura do forro usa fundo apropriado para gesso acartonado. Em apartamentos, confirme com o condomínio os horários de obra e o uso do elevador para subir chapas, que têm 1,20 m de largura e comprimento conforme o modelo." },
      { "title": "Como cotar o forro e a sanca na KY", "content": "Envie as medidas do ambiente, o desenho da sanca (aberta, fechada ou invertida), a altura do rebaixo e os pontos de luz previstos para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere chapas, tabicas, perfis F530, tirantes, parafusos, fita e massa e confirma retirada ou entrega junto com o atendimento." }
    ],
    "faq": [
      { "question": "Qual a diferença entre sanca aberta e fechada?", "answer": "Na sanca aberta, o rasgo de luz fica voltado para o centro do ambiente; na fechada, junto da parede, com a luz rebatendo no teto. O efeito muda, mas os materiais são os mesmos: chapas, tabicas, perfis e tirantes do forro." },
      { "question": "Forro rebaixado de drywall pode ter LED e spots?", "answer": "Pode. Os pontos de luz, a fiação e os drivers devem ser definidos e instalados antes do fechamento das chapas, com os recortes previstos na estrutura do forro." },
      { "question": "Quais materiais entram no forro com sanca?", "answer": "Chapas de drywall, tabica perimetral, perfis F530, pendurais e tirantes, parafusos, fita e massa para juntas e cantoneiras. Envie as medidas pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista." }
    ]
  },
  "b26": {
    "highlights": [
      "Divisória de drywall cria quarto, home office ou suíte sem carga de alvenaria sobre a laje.",
      "Lã entre os montantes, porta e instalações se planejam antes do fechamento das chapas.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Quando criar um quarto com divisória faz sentido", "content": "Sala ampla que vira quarto e sala, quarto grande que ganha um home office, suíte improvisada para um familiar: em apartamentos e casas de Curitiba e da Região Metropolitana, a divisória de drywall resolve essas mudanças sem o peso e o entulho de uma parede de alvenaria. A parede nova é leve, monta rápido e, se um dia a planta mudar de novo, pode ser removida com muito menos obra." },
      { "title": "Estrutura e chapas: a base do cômodo novo", "content": "A divisória nasce das guias fixadas no piso e no teto e dos montantes verticais que recebem as chapas dos dois lados. A largura do perfil define a espessura final da parede e o espaço para a lã e as instalações. Nos trechos onde vão porta, prateleiras, televisão ou armário embutido, o projeto prevê reforços internos antes do fechamento — pendurar carga pesada só na chapa é o erro que mais gera reparo nesse tipo de parede." },
      { "title": "Lã, porta e instalações: o que entra antes de fechar", "content": "A manta de lã mineral entre os montantes reduz a passagem de som entre o quarto novo e o ambiente vizinho e ajuda no conforto térmico nas noites frias de Curitiba. A porta pede batente e reforço do vão dimensionados na estrutura, e tomadas, interruptores e pontos de rede devem ser passados antes do fechamento da segunda face. Listar esses itens antes da compra evita abrir a parede pronta." },
      { "title": "Regras do condomínio e da planta do imóvel", "content": "Em apartamentos, confirme no condomínio os horários de obra, o elevador de serviço para subir chapas e perfis e eventuais exigências para alteração interna. Mudanças que mexem em área molhada, fachada ou estrutura não são divisória simples e pedem responsável técnico. Para a divisória interna seca, o cuidado é registrar medidas, posição da porta e pontos elétricos num desenho simples antes de cotar." },
      { "title": "Como cotar os materiais do quarto novo na KY", "content": "Envie o comprimento e a altura da divisória, a posição e a largura da porta, os pontos elétricos previstos e o endereço da obra para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere guias, montantes, chapas, lã, parafusos, fita e massa e confirma retirada ou entrega programada junto com o atendimento." }
    ],
    "faq": [
      { "question": "Divisória de drywall aguenta porta e armário?", "answer": "Aguenta quando o vão da porta e os pontos de carga recebem reforços internos previstos antes do fechamento das chapas. Descreva o que será pendurado ou embutido para a composição ser indicada." },
      { "question": "O quarto novo fica com isolamento de som?", "answer": "A lã mineral entre os montantes, somada às duas faces de chapa e à vedação dos encontros, reduz bem a passagem de som entre os ambientes. A porta e as frestas também influenciam o resultado." },
      { "question": "Quais materiais compro para criar um cômodo?", "answer": "Guias, montantes, chapas para as duas faces, lã isolante, parafusos, fita e massa, além de batente e reforços do vão da porta. Envie as medidas pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista completa." }
    ]
  },
  "b23": {
    "highlights": [
      "Área comercial de alto tráfego pede chapa e proteção pensadas para impacto, não só acabamento bonito.",
      "Cantos, rodapés e trechos de estoque e circulação são os pontos que mais sofrem.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que loja e área comercial desgastam mais a parede", "content": "Em lojas, mercados, farmácias e áreas comerciais de alto tráfego em Curitiba e na Região Metropolitana, a parede de drywall recebe impacto de carrinhos, caixas, paletes, limpeza frequente e fluxo constante de público. O sistema continua indicado para esse uso, mas a especificação muda em relação à divisória de escritório comum: é o conjunto de chapa, estrutura, reforços e proteções de canto e rodapé que define a durabilidade no dia a dia do comércio." },
      { "title": "Chapa, estrutura e reforços para área de impacto", "content": "Nos trechos de maior circulação e manuseio de mercadoria, o projeto pode prever chapas de maior resistência ao impacto, montantes com espaçamento menor e reforços internos onde vão prateleiras, balcões, televisores e equipamentos. Provadores, estoques e áreas de caixa também pedem planejamento de instalações elétricas e de rede antes do fechamento, para não abrir a parede pronta depois." },
      { "title": "Proteções que evitam manutenção toda hora", "content": "Cantoneiras de proteção nos cantos vivos, rodapés resistentes, faixas de proteção na altura de carrinhos e acabamentos laváveis reduzem o dano mais comum do alto tráfego: o canto amassado e a marca de impacto na altura da cintura. Esses itens custam pouco perto do reparo repetido e devem entrar na lista de materiais desde o início, não como improviso depois da inauguração." },
      { "title": "Reforma com a loja funcionando", "content": "A construção a seco é aliada de quem reforma sem fechar as portas: a montagem gera menos entulho e menos poeira de obra úmida, e pode ser programada por etapas ou fora do horário de pico, conforme o combinado com a loja. Em shoppings e galerias de Curitiba, confirme com a administração do condomínio comercial as regras de horário, acesso de materiais e proteção de áreas comuns antes de fechar a compra." },
      { "title": "Como cotar os materiais da área comercial na KY", "content": "Envie as medidas das paredes, a altura, o tipo de comércio e os trechos de maior impacto (estoque, caixa, circulação) e o endereço da obra para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere chapas, perfis, reforços, cantoneiras e acessórios do sistema e confirma retirada ou entrega junto com o atendimento." }
    ],
    "faq": [
      { "question": "Drywall aguenta loja com muito movimento?", "answer": "Aguenta quando especificado para o uso: chapa adequada ao impacto, estrutura e reforços nos pontos de carga e proteções de canto e rodapé nos trechos de circulação. Descreva o tipo de comércio para a composição ser indicada." },
      { "question": "Dá para reformar a loja sem fechar?", "answer": "Em muitos casos, sim: a obra a seco gera menos entulho e pode ser feita por etapas. O cronograma depende do espaço, das regras do condomínio comercial e do horário combinado com a loja." },
      { "question": "Quais materiais entram na lista de uma parede comercial?", "answer": "Chapas adequadas ao ambiente e ao impacto, guias, montantes, parafusos, fita e massa, reforços internos e proteções de canto e rodapé. Envie medidas e o tipo de comércio pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista." }
    ]
  },
  "b24": {
    "highlights": [
      "Ampliação lateral em steel frame cria cômodo novo sem ocupar a casa com obra úmida.",
      "Fundação do anexo e ligação com a casa existente são definidas em projeto.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Ampliar para o lado: quando o steel frame faz sentido", "content": "Quem precisa de um quarto a mais, um home office, uma suíte ou uma área gourmet em Curitiba e na Região Metropolitana e tem espaço lateral ou nos fundos do terreno avalia a ampliação em steel frame pela leveza dos perfis de aço galvanizado, pela montagem a seco e pelo menor entulho em volta de uma casa que continua habitada durante a obra. Diferente do segundo pavimento, a ampliação lateral constrói ao lado do que já existe — mas a ligação entre o novo e o antigo é o ponto mais delicado do projeto." },
      { "title": "Fundação do anexo e ligação com a casa existente", "content": "O anexo precisa de fundação própria dimensionada pelo responsável técnico, compatível com o solo e com as cargas da nova estrutura. Na junção com a casa existente, o projeto define como a estrutura nova se apoia e se veda contra a antiga, o tratamento da diferença de movimentação entre os dois sistemas e os arremates de cobertura e impermeabilização desse encontro — é ali que nasce a maioria das infiltrações de ampliações mal planejadas." },
      { "title": "Fechamentos, cobertura e conforto do cômodo novo", "content": "As paredes do anexo seguem o sistema do steel frame: estrutura de perfis, lã isolante nos vãos, chapa cimentícia por fora com o acabamento previsto e drywall por dentro. A cobertura pode ser estrutura metálica com o telhado definido em projeto. No clima de Curitiba, com noites frias, o conforto do cômodo novo depende das camadas de isolamento e vedação, não só do nome do sistema." },
      { "title": "Regularização e projeto vêm antes da compra", "content": "Ampliação aumenta a área construída do imóvel e, em geral, precisa de projeto e aprovação conforme as regras do município — Curitiba e cada cidade da Região Metropolitana têm seus procedimentos. Com o projeto aprovado e a lista do responsável técnico em mãos, a compra dos materiais fica objetiva: perfis, chapas, lã, parafusos e acessórios conferidos item a item, sem sobra de peça incompatível." },
      { "title": "Como cotar os materiais da ampliação na KY", "content": "Envie o projeto ou as medidas do anexo, a altura, a posição de portas e janelas e o endereço da obra para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere perfis, chapas cimentícias, chapas de drywall, lã e acessórios e confirma retirada ou entrega programada junto com o atendimento." }
    ],
    "faq": [
      { "question": "Ampliação em steel frame precisa de fundação?", "answer": "Sim. O anexo tem estrutura e cargas próprias e precisa de fundação dimensionada por responsável técnico, além do projeto da ligação com a casa existente." },
      { "question": "Preciso aprovar a ampliação na prefeitura?", "answer": "Em geral, sim: aumentar a área construída exige projeto e aprovação conforme as regras do município. Confirme o procedimento da sua cidade antes de iniciar a obra." },
      { "question": "A KY vende os materiais da ampliação inteira?", "answer": "A KY trabalha com materiais para steel frame e drywall em Curitiba: perfis, chapas, lã e acessórios. Envie a lista do projeto pelo WhatsApp ou ligue (41) 3528-4232 para conferir disponibilidade e entrega." }
    ]
  },
  "b21": {
    "highlights": [
      "Furos pequenos e trincas de junta costumam ser reparo localizado, sem trocar a parede.",
      "Mancha de umidade pede encontrar a origem do vazamento antes de qualquer massa.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "O que a manutenção resolve sem obra grande", "content": "Parede e forro de drywall aceitam reparo localizado: furos pequenos, cantos amassados, parafusos saltados e trincas finas nas juntas são corrigidos com massa, fita e lixamento, mantendo o restante do sistema. Por isso a manutenção do drywall costuma ser mais simples que a de alvenaria, desde que o dano não tenha atingido a estrutura de perfis nem encharcado a chapa." },
      { "title": "Furo pequeno, furo grande: remendo ou troca de chapa", "content": "Furos de maçaneta e impactos pontuais são fechados com um remendo de chapa apoiado por dentro, tela e massa de acabamento. Quando o dano é extenso, com chapa quebrada em vários pontos ou perfil amassado, o corte e a troca do trecho da chapa dão resultado melhor que camadas de massa. Guarde a medida do trecho e o tipo da chapa (ST, RU ou RF) antes de cotar o material do reparo." },
      { "title": "Trincas nas juntas: causas comuns", "content": "Trinca que volta sempre no mesmo lugar costuma indicar movimentação da estrutura, junta feita sem fita adequada ou massa aplicada em camada grossa demais. O reparo correto reabre a junta, reaplica a fita e a massa em camadas finas, respeitando a secagem entre elas. Se a trinca acompanha porta ou janela, vale conferir o reforço do vão com o instalador." },
      { "title": "Umidade e mofo: quando a manutenção vira troca", "content": "Chapa de gesso que ficou úmida por vazamento perde resistência e pode manchar mesmo depois da pintura. Primeiro elimine a origem da água, deixe o conjunto secar e avalie: mancha superficial em chapa firme pode receber fundo e pintura; chapa mole, esfarelando ou com mofo recorrente deve ser cortada e trocada, de preferência pelo tipo indicado para o ambiente." },
      { "title": "Como cotar os materiais do reparo na KY", "content": "Anote o tamanho do dano, o tipo de chapa da parede e o endereço da obra — em Curitiba ou na Região Metropolitana — e envie para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere chapa, massa, fita, tela e acessórios do reparo e confirma retirada ou entrega junto com o atendimento." }
    ],
    "faq": [
      { "question": "Todo furo em drywall precisa trocar a chapa inteira?", "answer": "Não. Furos pequenos e médios são fechados com remendo de chapa, tela e massa. A troca do trecho só é necessária quando o dano é extenso ou a chapa perdeu resistência." },
      { "question": "Trinca na junta do drywall volta depois do reparo?", "answer": "Se a causa for só o acabamento, o reparo com fita e massa em camadas resolve. Trinca que reaparece pode indicar movimentação da estrutura ou do vão, que precisa ser avaliada junto com o reparo." },
      { "question": "Quais materiais compro para um reparo simples?", "answer": "Em geral: pedaço de chapa do mesmo tipo, massa para juntas, fita ou tela, parafusos e lixa. Envie a medida do dano pelo WhatsApp ou ligue (41) 3528-4232 para a KY conferir a lista. Disponibilidade e preço são confirmados no atendimento." }
    ]
  },
  "b22": {
    "highlights": [
      "O quantitativo começa pela área real da parede ou do forro, descontando vãos combinados.",
      "Chapas se calculam por face: parede com duas faces dobra a área de chapa.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Comece pelas medidas: comprimento, altura e vãos", "content": "Meça o comprimento e a altura de cada parede ou a área do forro e anote portas, janelas e vãos que não recebem chapa. É esse levantamento que define quantas chapas, quantos perfis e quanta lã entram na obra — em Curitiba e na Região Metropolitana, a KY recebe listas assim todos os dias para conferir antes da compra." },
      { "title": "Chapas: calcule por face e pelo tamanho da peça", "content": "Divida a área de cada face pela área útil da chapa escolhida: parede divisória tem duas faces, parede encostada em alvenaria pode ter uma, e o forro tem a área do teto. O resultado raramente é um número fechado, porque cortes de altura e de vãos quebram a peça — por isso o cálculo por face, e não só pela área do ambiente, evita faltar chapa no meio da montagem." },
      { "title": "Perfis, parafusos, massa e fita: o que entra na conta", "content": "Guias acompanham o perímetro, montantes seguem o espaçamento do projeto, e parafusos, massa e fita acompanham a área de chapa. Lã isolante, quando prevista, cobre a mesma área interna da parede. Anotar esses itens separados por sistema (parede, forro, fechamento) facilita a conferência da lista e a comparação de orçamentos." },
      { "title": "Margem para cortes e perdas sem exagero", "content": "Toda obra tem cortes, ajustes de vão e alguma peça danificada no manuseio. Planejar uma margem sobre chapas e perfis — maior em ambientes com muitos recortes e menor em paredes retas e longas — evita a segunda viagem à loja sem transformar sobra em estoque parado. Quem compra na KY pode ajustar a margem com a equipe informando o formato dos ambientes." },
      { "title": "Como cotar o quantitativo na KY", "content": "Envie as medidas das paredes e forros, o tipo de chapa de cada ambiente e o endereço da obra para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A equipe confere o quantitativo de chapas, perfis, lã e acessórios, aponta o que costuma faltar nesse tipo de lista e confirma retirada ou entrega no atendimento." }
    ],
    "faq": [
      { "question": "Como calculo quantas chapas de drywall preciso?", "answer": "Some a área de cada face da parede ou do forro, desconte os vãos combinados e divida pela área da chapa escolhida, prevendo margem para cortes. Envie as medidas que a KY confere a conta com você." },
      { "question": "Parede de drywall usa chapa dos dois lados?", "answer": "Divisórias sim: a estrutura de perfis recebe chapa nas duas faces, e a lã isolante vai entre elas. Já o revestimento de uma parede existente usa uma face só." },
      { "question": "A KY confere minha lista antes da compra?", "answer": "Sim, envie medidas e o tipo de cada ambiente pelo WhatsApp ou ligue (41) 3528-4232. A equipe confere chapas, perfis e acessórios e confirma disponibilidade, preço, frete e prazo no atendimento." }
    ]
  },
  "b19": {
    "highlights": [
      "Lã de vidro e lã de rocha isolam som e temperatura dentro da parede e do forro.",
      "Espessura da manta precisa casar com a largura do montante e com o vão do forro.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Para que serve a lã na parede de drywall", "content": "A manta de lã mineral encaixada entre os montantes metálicos reduz a passagem de som entre ambientes e ajuda no conforto térmico, algo valorizado nas noites frias de Curitiba. Ela trabalha junto com as chapas, as vedações dos encontros e a porta: lã sozinha, com frestas abertas, entrega só parte do resultado esperado." },
      { "title": "Lã de vidro ou lã de rocha", "content": "A lã de vidro é leve e muito usada em paredes e forros residenciais e comerciais. A lã de rocha é mais densa e costuma ser especificada quando o projeto pede maior desempenho acústico ou exigências específicas de reação ao fogo do conjunto. A escolha deve seguir a especificação do responsável pelo projeto, e não apenas a disponibilidade do dia." },
      { "title": "Espessura, densidade e medidas da manta", "content": "Confira a espessura em relação à largura do montante ou ao vão acima do forro, a densidade indicada, o formato (manta, painel ou rolo) e as medidas de cada peça. Manta comprimida demais ou folgada nos vãos perde desempenho e dificulta o fechamento das chapas." },
      { "title": "Como cotar o isolamento na KY", "content": "Informe a área da parede ou do forro, a largura dos montantes, o uso do ambiente e o endereço da obra — no Centro, no Batel, no Portão ou na Região Metropolitana — para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, conferir a lista pelo (41) 3528-4232 e confirmar retirada ou entrega junto com chapas, perfis e acessórios." },
      { "title": "Cuidados de instalação e armazenagem", "content": "Mantenha as mantas secas e na embalagem até o uso, corte com ferramenta adequada usando luvas e máscara, e preencha os vãos sem deixar buracos em volta de caixas elétricas e tubulações. Depois do fechamento, evite abrir a parede sem localizar montantes e instalações." }
    ],
    "faq": [
      { "question": "Lã de vidro ou lã de rocha: qual isola mais?", "answer": "Depende da densidade, da espessura e do conjunto da parede ou do forro. Descreva o incômodo de som ou temperatura para o responsável pelo projeto especificar a manta adequada." },
      { "question": "A lã vai dentro da parede de drywall?", "answer": "Sim, a manta é encaixada entre os montantes metálicos antes do fechamento com as chapas, e também pode ser aplicada acima do forro suspenso." },
      { "question": "Como peço orçamento da lã isolante?", "answer": "Envie a área, a largura dos montantes e o endereço da obra pelo WhatsApp ou ligue (41) 3528-4232. Disponibilidade, preço, frete e prazo são confirmados no atendimento." }
    ]
  },
  "b20": {
    "highlights": [
      "A chapa cimentícia é o fechamento externo mais comum da fachada em steel frame.",
      "Espessura, fixação e tratamento de juntas precisam seguir o sistema especificado.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Onde a chapa cimentícia entra no steel frame", "content": "Na parede externa em steel frame, os perfis metálicos galvanizados formam a estrutura, a lã preenche os vãos e a chapa cimentícia fecha a face externa, recebendo depois o acabamento previsto em projeto. Por dentro, o fechamento costuma ser em chapa de gesso acartonado, como no drywall." },
      { "title": "O que conferir antes de comprar", "content": "Confira a espessura e as medidas das chapas, o tipo de borda, os parafusos e acessórios de fixação indicados para o sistema e os materiais de tratamento de juntas e impermeabilização previstos. Trocar a chapa especificada por outra parecida sem avaliação pode comprometer o desempenho da fachada." },
      { "title": "Juntas, fixação e proteção contra umidade", "content": "O espaçamento entre chapas, a distância dos parafusos das bordas e o tratamento das juntas seguem as orientações do fabricante e do projeto. Em Curitiba, com chuva frequente e variação de temperatura, os detalhes de vedação nos encontros com esquadrias e cobertura merecem atenção redobrada." },
      { "title": "Como cotar os materiais da fachada", "content": "Envie as medidas das paredes externas, a altura, a posição de portas e janelas e o endereço da obra — em Curitiba ou na Região Metropolitana — para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, conferir chapas, perfis, lã e acessórios pelo (41) 3528-4232 e confirmar retirada ou entrega." },
      { "title": "Armazenagem e manuseio", "content": "Guarde as chapas em local seco, plano e protegido de impacto nas bordas, e movimente as peças com apoio adequado para não trincar. Antes de furar a fachada pronta para fixações, localize os perfis da estrutura." }
    ],
    "faq": [
      { "question": "Chapa cimentícia pode ficar exposta na fachada?", "answer": "Ela é o fechamento externo do sistema e recebe o acabamento previsto em projeto, como pintura ou revestimento. Siga as orientações do fabricante da chapa escolhida." },
      { "question": "Qual a diferença entre chapa cimentícia e chapa de drywall?", "answer": "A cimentícia é indicada para o fechamento externo e áreas com maior exigência de umidade; a chapa de gesso acartonado fecha os ambientes internos. Cada uma entra em uma face da parede." },
      { "question": "Como peço orçamento das chapas e perfis?", "answer": "Envie medidas das paredes, altura e endereço da obra pelo WhatsApp ou ligue (41) 3528-4232. Disponibilidade, preço, frete e prazo são confirmados no atendimento." }
    ]
  },
  "b17": {
    "highlights": [
      "A espessura da parede nasce da largura do montante somada às chapas dos dois lados.",
      "Isolamento acústico e térmico depende do conjunto: lã, chapas, vedações e portas.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Como se forma a espessura da parede", "content": "Em uma parede de drywall, guias fixadas no piso e no teto recebem os montantes metálicos verticais, e as chapas de gesso acartonado são parafusadas dos dois lados dessa estrutura. A espessura final é a soma da largura do montante com as chapas aplicadas em cada face. Por isso, escolher montante mais largo ou chapa dupla muda não só a medida da parede, mas também o espaço interno para lã isolante, tubulações e reforços." },
      { "title": "O que definir antes de comprar", "content": "Meça o comprimento e a altura da parede, marque portas, janelas e pontos de tomada e interruptor e liste o que vai pendurar nela: prateleiras, televisão, armários e bancadas pedem reforços internos planejados antes do fechamento. Em Curitiba, paredes entre quartos e salas também costumam considerar o frio das noites e o ruído entre ambientes, o que influencia a escolha da lã e das vedações." },
      { "title": "Isolamento é conjunto, não um produto só", "content": "A lã isolante entre os montantes ajuda no desempenho acústico e térmico, mas frestas nos encontros, caixas elétricas frente a frente e porta sem vedação vazam som e ar. Banda acústica nas guias, tratamento das juntas com fita e massa e cuidado nos arremates completam o sistema. Descreva o incômodo que você quer resolver para o responsável pelo projeto indicar a composição adequada." },
      { "title": "Lista de materiais da parede", "content": "A cotação típica inclui guias, montantes, chapas ST para áreas secas ou RU para ambientes sujeitos à umidade, parafusos, banda acústica, lã isolante quando especificada, fita e massa para juntas. Envie medidas, altura, posição de portas e o endereço da obra — no Centro, no Batel, no Portão ou na Região Metropolitana — para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, conferir a lista pelo (41) 3528-4232 e confirmar retirada ou entrega." },
      { "title": "Cuidados de obra e manutenção", "content": "Proteja as chapas da umidade no transporte e na armazenagem, em local seco e plano. Depois de pronta, a parede aceita pintura, papel de parede e revestimentos leves; antes de furar para novas fixações, localize os montantes e os reforços para não enfraquecer a estrutura nem atingir instalações internas." }
    ],
    "faq": [
      { "question": "Qual a espessura de uma parede de drywall?", "answer": "Depende da largura do montante e das chapas aplicadas em cada face. Informe o uso da parede e o que vai pendurar nela para a composição ser indicada antes da compra." },
      { "question": "Parede de drywall isola o som entre quartos?", "answer": "O isolamento depende do conjunto de lã, chapas, vedações, caixas elétricas e porta. Descreva o nível de privacidade esperado para o responsável pelo projeto especificar a parede." },
      { "question": "Como peço orçamento dos materiais da parede?", "answer": "Envie medidas, altura, posição de portas e endereço da obra pelo WhatsApp ou ligue (41) 3528-4232. Disponibilidade, preço, frete e prazo são confirmados no atendimento." }
    ]
  },
  "b18": {
    "highlights": [
      "Guia e montante formam a estrutura da parede; tabica e F530 pertencem ao forro suspenso.",
      "Largura, comprimento e espessura do perfil precisam casar com o sistema especificado.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Guia e montante: a estrutura da parede", "content": "Na parede de drywall, a guia é o perfil horizontal fixado no piso e no teto, que marca o alinhamento da parede, e o montante é o perfil vertical encaixado entre as guias, que recebe as chapas parafusadas. Guia e montante trabalham em conjunto e precisam ter larguras compatíveis: misturar medidas diferentes compromete o encaixe, o prumo e a fixação das chapas." },
      { "title": "Tabica e F530: os perfis do forro", "content": "No forro suspenso, o perfil F530 forma a estrutura que sustenta as chapas, ligado à laje ou à cobertura por tirantes e reguladores. A tabica é o perfil de acabamento do encontro do forro com as paredes, que também ajuda a absorver pequenas movimentações. Comprar tabica ou F530 para uma parede, ou guia e montante para um forro, é sinal de lista montada sem separar os sistemas." },
      { "title": "O que conferir em cada perfil", "content": "Antes de fechar a compra, confira a função do perfil no sistema, a largura, o comprimento das peças, a espessura do aço galvanizado e a compatibilidade com chapas, parafusos e acessórios da mesma lista. Em obras em Curitiba e na Região Metropolitana, o comprimento das peças também influencia transporte, acesso ao imóvel e armazenamento no canteiro." },
      { "title": "Como cotar perfis na KY", "content": "Envie a lista do projeto ou as medidas do ambiente — parede, forro ou divisória — para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A loja confere códigos, dimensões e quantidades dos perfis e dos demais materiais do sistema e confirma retirada na loja ou entrega programada para Curitiba e cidades da Região Metropolitana, como São José dos Pinhais, Colombo, Pinhais e Araucária." },
      { "title": "Transporte e armazenagem dos perfis", "content": "Perfis metálicos longos entortam com apoio inadequado: transporte e guarde as peças apoiadas ao longo do comprimento, em local seco, longe de umidade que ataque o revestimento galvanizado. Peça amassada ou torcida dificulta o alinhamento da estrutura e aparece depois no acabamento da parede ou do forro." }
    ],
    "faq": [
      { "question": "Qual a diferença entre guia e montante?", "answer": "A guia é o perfil horizontal do piso e do teto que alinha a parede; o montante é o perfil vertical entre as guias que recebe as chapas. Os dois precisam ter larguras compatíveis." },
      { "question": "Tabica e F530 servem para parede?", "answer": "Não: tabica e F530 são perfis do forro suspenso. Parede usa guia e montante. Separar os sistemas evita comprar itens que não se encaixam." },
      { "question": "Como peço orçamento dos perfis?", "answer": "Envie a lista do projeto ou as medidas do ambiente e o endereço da obra pelo WhatsApp ou ligue (41) 3528-4232. Disponibilidade, preço, frete e prazo são confirmados no atendimento." }
    ]
  },
  "b15": {
    "highlights": [
      "A chapa RU (verde) é indicada para áreas sujeitas à umidade, mas não substitui impermeabilização.",
      "Ventilação, rejuntes, ralos e caimentos decidem o desempenho do banheiro.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Onde o drywall entra no banheiro", "content": "Em reformas e construções em Curitiba, o drywall aparece no banheiro como parede divisória, fechamento de shaft, forro e criação de novos ambientes sem obra úmida. Para áreas sujeitas à umidade, a especificação usual é a chapa RU, a chapa verde, sobre guias e montantes metálicos. Ela resiste melhor à umidade do ambiente do que a chapa ST comum, mas continua sendo um fechamento: não é impermeabilização e não corrige infiltração ativa." },
      { "title": "O que definir antes de comprar", "content": "Desenhe a posição da parede ou do forro, a altura, os pontos de água e esgoto que passam pela estrutura, onde vão box, vaso, pia, espelho e armários. Peças suspensas e acessórios pesados precisam de reforços internos planejados antes do fechamento das chapas. Confirme também a ventilação do ambiente: banheiro sem exaustão adequada acumula umidade em qualquer sistema de parede." },
      { "title": "Impermeabilização e revestimento", "content": "Áreas de box e pontos de contato direto com água exigem sistema de impermeabilização e revestimento definidos pelo responsável pela obra, com atenção a ralos, caimentos, rodapés e encontros entre piso e parede. A chapa RU recebe o acabamento especificado no projeto; trocar a chapa sem tratar a origem da umidade só esconde o problema atrás de um fechamento novo." },
      { "title": "Lista de materiais para cotar", "content": "A cotação típica inclui chapas RU, guias, montantes, parafusos, banda acústica, fita e massa para juntas e, quando especificado, lã isolante. Envie medidas, altura, fotos do ambiente e o endereço da obra — no Centro, no Batel, no Portão ou na Região Metropolitana — para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, conferir a lista pelo (41) 3528-4232 e confirmar retirada ou entrega." },
      { "title": "Cuidados de obra e manutenção", "content": "Proteja as chapas da umidade no transporte e na armazenagem, em local seco e plano. Depois de pronto, observe rejuntes, silicone de encontros e sinais de vazamento em válvulas e sifões: manutenção preventiva nesses pontos protege a parede de drywall e o restante do banheiro." }
    ],
    "faq": [
      { "question": "Chapa verde RU pode molhar no box?", "answer": "A chapa RU é para áreas sujeitas à umidade, mas contato direto e contínuo com água exige impermeabilização e revestimento especificados no projeto. Ela não substitui esse sistema." },
      { "question": "Drywall aguenta pia e armário de banheiro?", "answer": "Aguenta quando os reforços internos são planejados antes do fechamento e as fixações usam os pontos reforçados. Informe as cargas previstas ao montar a lista de materiais." },
      { "question": "Como peço orçamento dos materiais do banheiro?", "answer": "Envie medidas, altura, posição dos pontos hidráulicos e endereço da obra pelo WhatsApp ou ligue (41) 3528-4232. Disponibilidade, preço, frete e prazo são confirmados no atendimento." }
    ]
  },
  "b16": {
    "highlights": [
      "Telhado shingle é um sistema: estrutura, base, subcobertura, ventilação e fixação trabalham juntos.",
      "Inclinação, cargas e arremates são definidos em projeto, não na prateleira.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que shingle sobre estrutura em steel frame", "content": "Casas em steel frame em Curitiba e na Região Metropolitana frequentemente combinam a estrutura leve de perfis de aço galvanizado com cobertura shingle, pelo visual das telhas asfálticas e pela montagem a seco. O bom desempenho, porém, não vem só da telha: vem do conjunto formado por estrutura dimensionada, base adequada, subcobertura, ventilação e arremates bem executados." },
      { "title": "O que o projeto precisa definir", "content": "Antes da compra, o responsável técnico define inclinação do telhado, cargas, espaçamento e seção dos perfis, tipo de base sobre a estrutura, subcobertura, ventilação do entreforro, calhas, rufos e encontros com paredes e chaminés. Inclinação abaixo do recomendado para o sistema ou base incompatível são causas comuns de infiltração que nenhuma telha de qualidade corrige depois." },
      { "title": "Conforto no clima de Curitiba", "content": "No clima curitibano, com noites frias e umidade frequente, o conforto da casa depende das camadas da cobertura e do forro: isolamento, ventilação e vedação dos encontros. Descreva o uso dos ambientes sob o telhado para o projeto especificar o conjunto, em vez de escolher só pela cor da telha." },
      { "title": "Como cotar os materiais na KY", "content": "Com o projeto e a lista do responsável técnico em mãos, envie códigos, quantidades e o endereço da obra para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A loja confere disponibilidade dos materiais de steel frame, drywall e cobertura e confirma retirada ou entrega programada para Curitiba e cidades da Região Metropolitana, como São José dos Pinhais, Colombo, Pinhais e Araucária." },
      { "title": "Cuidados durante e depois da obra", "content": "Armazene os pacotes de telhas conforme a orientação do fabricante, proteja a base da chuva durante a montagem e registre as etapas de subcobertura e fixação. Depois de pronto, mantenha calhas limpas e inspecione arremates após temporais, para tratar qualquer ponto de entrada de água no início." }
    ],
    "faq": [
      { "question": "Telhado shingle funciona em qualquer inclinação?", "answer": "Não. Cada sistema tem inclinação mínima e exigências de base e subcobertura definidas pelo fabricante e pelo projeto. Confirme esses dados antes de comprar as telhas." },
      { "question": "Preciso de projeto para a estrutura do telhado?", "answer": "Sim: perfis, cargas, ligações e base são dimensionados por responsável técnico. Com a lista do projeto, a KY cota os materiais e confirma disponibilidade e entrega." },
      { "question": "A KY atende obras fora de Curitiba?", "answer": "A loja fica no Cajuru, em Curitiba, e atende a capital e a Região Metropolitana. Informe o endereço da obra pelo (41) 3528-4232 para consultar frete, prazo e condições." }
    ]
  },
  "b13": {
    "highlights": [
      "Divisória de drywall separa ambientes sem obra úmida e com montagem rápida em lojas e escritórios.",
      "Isolamento acústico depende do conjunto: chapas, lã, vedações e portas.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que divisória de drywall em ambiente comercial", "content": "Escritórios, lojas, clínicas e salas comerciais em Curitiba usam divisórias de drywall para criar salas de reunião, estoques, provadores e áreas administrativas sem a sujeira e o tempo de cura da alvenaria. A estrutura de guias e montantes metálicos recebe as chapas de gesso acartonado dos dois lados, com espaço interno para lã isolante e passagem de instalações elétricas e de rede." },
      { "title": "O que definir no layout antes de comprar", "content": "Meça o pé-direito, desenhe a posição das paredes, portas e vãos de vidro e liste pontos de tomada, interruptores e ar-condicionado que vão passar pela divisória. Paredes que recebem prateleiras, televisores ou armários precisam de reforços internos planejados antes do fechamento das chapas. Em imóveis alugados, confirme com a administradora o que pode ser fixado no piso e no forro." },
      { "title": "Isolamento acústico e privacidade", "content": "Para salas de reunião e consultórios, o desempenho acústico vem do conjunto: lã isolante entre os montantes, chapas adequadas, banda acústica nas guias, vedação dos encontros e porta com bom fechamento. Adicionar só a lã sem cuidar das frestas e da porta costuma decepcionar; descreva o nível de privacidade esperado para o responsável pelo projeto indicar a composição." },
      { "title": "Lista de materiais da divisória", "content": "A cotação típica inclui guias, montantes, chapas ST ou RU conforme o ambiente, parafusos, banda acústica, lã isolante quando especificada, fita e massa para juntas. Envie as medidas das paredes, a altura e o endereço da obra — no Centro, no Batel, no Portão ou na Região Metropolitana — para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, conferir a lista pelo (41) 3528-4232 e confirmar retirada ou entrega." },
      { "title": "Cuidados de obra e manutenção", "content": "Proteja as chapas da umidade no transporte e na armazenagem e programe a entrega por etapas se o espaço comercial for pequeno. Depois de pronta, a divisória aceita pintura, papel de parede e revestimentos leves; furos para novas instalações devem localizar os montantes antes de cortar, para não enfraquecer a estrutura." }
    ],
    "faq": [
      { "question": "Divisória de drywall aguenta prateleiras e TV?", "answer": "Aguenta quando os reforços internos são planejados antes do fechamento e as fixações são feitas nos pontos reforçados ou nos montantes. Informe as cargas previstas ao montar a lista de materiais." },
      { "question": "A divisória isola o som entre salas?", "answer": "O isolamento depende do conjunto de chapas, lã, vedações e porta. Descreva o uso das salas para o responsável pelo projeto especificar a composição adequada." },
      { "question": "Como peço orçamento dos materiais da divisória?", "answer": "Envie medidas, altura, posição de portas e endereço da obra pelo WhatsApp ou ligue (41) 3528-4232. Disponibilidade, preço, frete e prazo são confirmados no atendimento." }
    ]
  },
  "b14": {
    "highlights": [
      "O steel frame é leve, mas o segundo pavimento só avança com avaliação da construção existente.",
      "Projeto estrutural, fundação e ligações definem a lista de materiais.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Por que ampliar para cima com steel frame", "content": "Em Curitiba e na Região Metropolitana, quem precisa de mais um quarto, um home office ou uma suíte sem ocupar o quintal avalia o segundo pavimento em steel frame pela leveza da estrutura de perfis de aço galvanizado e pela montagem a seco, com menos entulho e menos interferência na rotina da casa. A leveza ajuda, mas não dispensa a avaliação do que já existe." },
      { "title": "Avaliação da construção existente vem primeiro", "content": "Antes de qualquer compra, um responsável técnico precisa verificar fundação, pilares, vigas, laje e a capacidade de receber as novas cargas, além das condições de impermeabilização e dos pontos de apoio da estrutura metálica. Casas antigas ou com reformas anteriores podem exigir reforços. Sem essa avaliação, nenhuma lista de materiais é confiável." },
      { "title": "Projeto, fechamentos e cobertura", "content": "O projeto define perfis, contraventamentos, ancoragens, fechamento externo, isolamento, fechamento interno em drywall e a cobertura — que pode usar estrutura metálica e telhas como shingle, conforme o sistema escolhido. Conforto térmico e acústico no clima curitibano dependem das camadas da parede e do telhado, não só do nome steel frame." },
      { "title": "Como cotar os materiais na KY", "content": "Com o projeto e a lista do responsável técnico em mãos, envie códigos, comprimentos e quantidades para a KY Drywall, na Rod. BR-277, 3641, no Cajuru, pelo (41) 3528-4232. A loja confere disponibilidade e confirma retirada ou entrega programada por etapas para Curitiba e cidades da Região Metropolitana, como São José dos Pinhais, Colombo, Pinhais e Araucária." },
      { "title": "Cuidados durante a obra", "content": "Combine como os materiais serão içados e armazenados em local seco, proteja a casa existente da chuva durante a abertura da cobertura e registre as etapas de ancoragem e fechamento. Alterações de vão, janela ou carga durante a obra devem voltar ao responsável técnico antes da compra de peças adicionais." }
    ],
    "faq": [
      { "question": "Toda casa aguenta um segundo pavimento em steel frame?", "answer": "Não. Fundação, estrutura e laje existentes precisam ser avaliados por responsável técnico, que pode indicar reforços ou outra solução. A leveza do sistema não substitui essa análise." },
      { "question": "Preciso de projeto para comprar os materiais?", "answer": "Para a estrutura, sim: perfis, ligações e fechamentos são dimensionados em projeto. Com a lista do responsável técnico, a KY cota os materiais e confirma disponibilidade e entrega." },
      { "question": "A KY atende obras fora de Curitiba?", "answer": "A loja fica no Cajuru, em Curitiba, e atende a capital e a Região Metropolitana. Informe o endereço da obra pelo (41) 3528-4232 para consultar frete, prazo e condições." }
    ]
  },
  "b11": {
    "highlights": [
      "A lista completa vai além da chapa: perfis, fixadores, massas, fitas e isolamento fazem parte do sistema.",
      "Informe aplicação, medidas e endereço da obra para a cotação sair comparável.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "O que entra em uma parede de drywall", "content": "Uma parede de drywall combina chapas de gesso acartonado (ST para áreas secas, RU para ambientes sujeitos à umidade e RF quando o projeto exige maior resistência ao fogo), guias e montantes metálicos, parafusos, banda acústica, lã isolante quando especificada, fita e massa para tratamento das juntas. Comprar só a chapa e esquecer os complementos é o erro mais comum de quem monta a lista pela primeira vez em Curitiba." },
      { "title": "Forro, steel frame e cobertura pedem listas diferentes", "content": "O forro suspenso usa tirantes, perfis F530, tabicas e chapas; o steel frame estrutural trabalha com perfis de aço galvanizado dimensionados em projeto, fechamentos e contraventamentos; a cobertura shingle soma base, subcobertura e arremates. Cada sistema tem componentes próprios: por isso a KY pede a lista do projeto ou as medidas do ambiente antes de cotar, para não misturar itens de sistemas diferentes." },
      { "title": "Como montar a lista para cotar sem retrabalho", "content": "Anote o tipo de ambiente (quarto, banheiro, loja, escritório), as medidas das paredes ou do forro, a altura do pé-direito, aberturas de portas e janelas e se há exigência de isolamento acústico ou térmico. Se houver projeto ou lista do responsável técnico, envie o documento: a loja confere códigos, dimensões e quantidades e confirma o que está disponível, sem substituir as decisões de especificação." },
      { "title": "Onde comprar materiais de drywall em Curitiba", "content": "A KY Drywall & Steel Frame fica na Rod. BR-277, 3641, no Cajuru, em Curitiba, com atendimento para a capital e a Região Metropolitana. Você pode consultar o catálogo no site, pedir a cotação pelo telefone (41) 3528-4232 ou pelo WhatsApp e confirmar retirada na loja ou condições de entrega para o endereço da obra, seja no Centro, no Batel, no Portão, em São José dos Pinhais, Colombo ou Pinhais." },
      { "title": "Antes de fechar o pedido", "content": "Confira se a proposta identifica cada item com modelo, dimensões e quantidade, e se frete, descarga e prazo estão claros. Guarde as chapas em local seco e plano e programe a entrega por etapas se o canteiro for pequeno. Se o projeto mudar, atualize a lista antes de completar a compra para evitar peças incompatíveis." }
    ],
    "faq": [
      { "question": "Quais materiais preciso para uma parede de drywall?", "answer": "Chapas adequadas ao ambiente, guias, montantes, parafusos, banda acústica, fita e massa para juntas e, quando especificado, lã isolante. Envie medidas e aplicação para a KY montar a cotação." },
      { "question": "A KY vende materiais para steel frame também?", "answer": "Sim, a KY trabalha com materiais para drywall e steel frame em Curitiba. Perfis estruturais devem seguir o dimensionamento do responsável técnico do projeto." },
      { "question": "Como peço um orçamento de materiais?", "answer": "Envie a lista ou as medidas do ambiente e o endereço da obra pelo WhatsApp ou ligue (41) 3528-4232. Disponibilidade, preço, frete e prazo são confirmados no atendimento." }
    ]
  },
  "b12": {
    "highlights": [
      "O forro de drywall é um sistema suspenso: tirantes, perfis, tabicas e chapas trabalham juntos.",
      "Pé-direito, pontos de luz e ar-condicionado precisam entrar no planejamento.",
      "Disponibilidade, preços, frete e prazo são confirmados no atendimento."
    ],
    "sections": [
      { "title": "Como funciona o forro suspenso de drywall", "content": "No forro de drywall, uma estrutura metálica é suspensa da laje ou da cobertura por tirantes e reguladores, recebe os perfis de sustentação (como o F530) e as chapas de gesso são parafusadas nessa estrutura. As tabicas fazem o acabamento do encontro com as paredes e as juntas entre chapas recebem fita e massa. O resultado é um teto plano, pronto para pintura, muito usado em casas, lojas e escritórios em Curitiba." },
      { "title": "O que definir antes de comprar", "content": "Meça a área do ambiente, a altura final desejada do forro e o espaço livre acima dele para instalações. Liste pontos de iluminação, saídas de ar-condicionado, vigas e qualquer interferência. Em banheiros e áreas úmidas, a especificação da chapa e os cuidados com ventilação mudam; em ambientes comerciais, luminárias e difusores precisam de reforço e recortes planejados." },
      { "title": "Isolamento térmico e acústico no forro", "content": "A lã isolante sobre o forro pode ajudar no conforto térmico e acústico, mas o desempenho depende do conjunto: chapas, estrutura, vedações e o que existe acima do forro. Descreva o incômodo (calor, ruído do pavimento superior, chuva na cobertura) para o responsável pelo projeto indicar a composição adequada antes da compra dos materiais." },
      { "title": "Lista de materiais do forro", "content": "A cotação típica inclui chapas, perfis F530, tirantes e reguladores, tabicas, parafusos, fita, massa e, quando especificado, lã isolante. As quantidades dependem da área, da modulação da estrutura e dos recortes: envie as medidas do ambiente e fotos do local para a KY conferir a lista e confirmar disponibilidade, retirada na loja do Cajuru ou entrega em Curitiba e região pelo (41) 3528-4232." },
      { "title": "Cuidados de obra e manutenção", "content": "Proteja as chapas da umidade no transporte e na armazenagem, mantenha o local seco e plano e evite sobrecarregar o forro com peso não previsto. Manchas ou trincas futuras merecem diagnóstico da causa (infiltração, movimentação da estrutura) antes da troca de material, para não esconder o problema atrás de um fechamento novo." }
    ],
    "faq": [
      { "question": "Forro de drywall pode ser usado em banheiro?", "answer": "Pode, com a chapa e os cuidados especificados para ambientes sujeitos à umidade e ventilação adequada. A chapa RU não substitui impermeabilização nem corrige infiltração ativa." },
      { "question": "O que preciso informar para cotar os materiais do forro?", "answer": "Área do ambiente, altura desejada, pontos de luz e ar-condicionado, tipo de uso e endereço da obra. Com isso a KY confere a lista e confirma disponibilidade e entrega." },
      { "question": "A KY entrega materiais de forro em Curitiba e região?", "answer": "A loja fica na Rod. BR-277, 3641, no Cajuru. Informe o endereço da obra para consultar frete, prazo e condições de entrega ou retirada." }
    ]
  },
  "b1": {
    "highlights": [
      "Entenda os componentes do sistema, a importância do projeto e os cuidados para comparar propostas.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "O que compõe o sistema",
        "content": "Light Steel Framing utiliza perfis leves de aço na estrutura e diferentes camadas de fechamento. Perfis, ligações, contraventamento, fundação e cobertura devem formar um conjunto dimensionado pelo responsável técnico."
      },
      {
        "title": "Antes de contratar",
        "content": "Defina área, uso, localização, padrão de acabamento e requisitos de desempenho. Solicite projeto executivo, memorial de materiais e uma proposta com escopo claro. Compare prazo e custo com base no mesmo projeto."
      },
      {
        "title": "Umidade e conforto",
        "content": "O desempenho depende da composição das paredes e da cobertura, do isolamento, das aberturas e da execução. Barreiras, impermeabilização, ventilação e manutenção precisam ser previstas para as condições do local."
      },
      {
        "title": "Como transformar a ideia em um pedido de materiais",
        "content": "Comece separando arquitetura, estrutura e instalações. Uma planta com medidas ajuda a conversar sobre a obra, mas não define sozinha espessuras de aço, ancoragens ou contraventamentos. Peça ao responsável técnico uma lista com códigos, comprimentos, quantidades e especificações. Com esse levantamento, a loja pode cotar os componentes sem assumir decisões de engenharia que dependem do projeto."
      },
      {
        "title": "Planejamento de entrega em Curitiba e região",
        "content": "Dividir a entrega por etapas pode ajudar a organizar o canteiro, mas deve ser combinado antes da compra. Informe o CEP, restrições de acesso, espaço de descarga e um local seco para guardar os materiais. Em reforma de imóvel ocupado, combine também como as áreas de trabalho serão isoladas. Não considere frete ou içamento incluídos sem confirmação na proposta."
      }
    ]
  },
  "b2": {
    "highlights": [
      "Veja quais partes do sistema influenciam o desempenho de paredes e forros.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "Sistema completo",
        "content": "O resultado acústico depende das chapas, estrutura, preenchimento, juntas, portas e passagens de instalações. A presença de lã isolante, por si só, não define um índice de isolamento."
      },
      {
        "title": "Escolha das chapas",
        "content": "Chapas ST são usadas em ambientes internos secos. Chapas RU resistem melhor à umidade, mas não substituem impermeabilização. Para exigências de resistência ao fogo, consulte a composição do sistema ensaiado."
      },
      {
        "title": "Detalhes de execução",
        "content": "Planeje reforços para cargas suspensas, pontos elétricos e hidráulicos e encontros com outros elementos. Siga os manuais do sistema e confirme o desempenho exigido com o profissional responsável."
      },
      {
        "title": "Ruído da conversa, impacto e vibração são problemas diferentes",
        "content": "Antes de escolher a parede, descreva o incômodo: conversa do cômodo ao lado, equipamentos, passos ou vibração. O som pode passar pela divisória, por portas e por encontros com piso, teto e outras paredes. Por isso, adicionar lã não resolve necessariamente todos os caminhos de transmissão. O projeto deve avaliar o conjunto e a execução precisa preservar as vedações previstas."
      },
      {
        "title": "O que pedir ao comparar duas propostas de drywall",
        "content": "Compare tipo e quantidade de chapas por face, largura e modulação dos perfis, preenchimento e tratamento das interfaces. Verifique se portas, caixas elétricas e passagens estão contempladas. Resultados de ensaios se aplicam à composição ensaiada, não a qualquer parede com o mesmo nome. Para objetivos específicos de conforto, peça ao profissional a justificativa técnica da solução."
      }
    ]
  },
  "b3": {
    "highlights": [
      "Conheça os itens que precisam ser definidos além da telha.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "Cobertura em camadas",
        "content": "Telhas Shingle integram um sistema com base, subcobertura, fixadores e arremates. Inclinação, ventilação e detalhes de encontro devem seguir o projeto e o manual do fabricante."
      },
      {
        "title": "Antes da compra",
        "content": "Informe a área e inclinação da cobertura, águas, beirais, cumeeiras e interferências. Confirme o modelo, a composição da base, acessórios e condições de transporte."
      },
      {
        "title": "Manutenção e garantia",
        "content": "Solicite as instruções de inspeção e manutenção, o documento de garantia do modelo e as condições do serviço. Não presuma uma vida útil ou resistência ao vento igual para todos os sistemas."
      },
      {
        "title": "Encontros que merecem atenção no orçamento",
        "content": "Chaminés, platibandas, rufos, calhas e transições entre águas alteram o detalhamento da cobertura. Uma proposta baseada apenas na área pode deixar esses itens de fora. Entregue desenhos e fotos ao responsável pela especificação e peça uma lista de base, subcobertura, telhas, fixadores e arremates. Confirme quais componentes pertencem ao sistema escolhido."
      },
      {
        "title": "Como organizar a inspeção sem improvisos",
        "content": "Observe do solo sinais como deslocamentos, manchas no interior e problemas aparentes nas calhas. Subir em telhados exige avaliação de acesso e medidas de proteção; não transforme uma inspeção em uma tarefa de risco. Acione profissional preparado para examinar a cobertura e documente o problema antes de comprar peças de reposição."
      }
    ]
  },
  "b4": {
    "highlights": [
      "Organize materiais, serviços e acabamento para solicitar um orçamento comparável.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "O valor depende do escopo",
        "content": "Área, terreno, fundação, estrutura, fechamentos, instalações e acabamento influenciam o orçamento. Um preço por metro quadrado sem memorial pode excluir etapas importantes."
      },
      {
        "title": "Compare propostas equivalentes",
        "content": "Separe projeto, materiais, mão de obra, transporte, equipamentos e acabamentos. Confira o que está incluído, prazo de validade, condições de pagamento e responsabilidades de cada contratado."
      },
      {
        "title": "Solicite uma proposta",
        "content": "Envie plantas, medidas e endereço da obra. A KY pode confirmar itens e condições comerciais para sua lista. Valores e prazos devem constar na proposta, sem pressupor economia em relação a outro sistema."
      },
      {
        "title": "Preço por metro quadrado: por que a comparação pode enganar",
        "content": "Duas propostas com a mesma área podem contemplar coisas diferentes. Uma pode incluir apenas a estrutura; outra, fundação, fechamento, instalações e pintura. Monte uma tabela com essas etapas e marque o que está incluído, excluído ou ainda depende de projeto. Compare também especificações, responsabilidade técnica, transporte e condições de pagamento, não apenas o total anunciado."
      },
      {
        "title": "Como lidar com alterações durante a obra",
        "content": "Uma mudança de janela, revestimento ou carga pode alterar componentes e mão de obra. Registre o pedido, solicite avaliação técnica quando necessária e aprove um orçamento revisado antes de executar. Separar o escopo inicial dos adicionais facilita acompanhar os custos e evita confundir aumento de quantidade com variação do preço unitário."
      }
    ]
  },
  "b5": {
    "highlights": [
      "Confira pontos sobre cargas, corrosão, conforto e manutenção antes de construir.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "Estrutura e proteção",
        "content": "Cargas, vãos, ligações e proteção contra corrosão dependem do dimensionamento e da exposição. Revestimento e espessura do aço são características distintas e precisam estar definidos no projeto."
      },
      {
        "title": "Desempenho e documentação",
        "content": "Peça os documentos dos componentes e do sistema adotado. Vida útil, resistência ao fogo e desempenho térmico ou acústico não podem ser deduzidos apenas do nome Steel Frame."
      },
      {
        "title": "Manutenção prevista",
        "content": "Solicite um plano de inspeção e manutenção que contemple cobertura, arremates, juntas, revestimentos e pontos de entrada de água. Alterações posteriores devem ser avaliadas por profissional habilitado."
      },
      {
        "title": "Perguntas úteis antes de aprovar o sistema",
        "content": "Quem dimensiona a estrutura e quem responde pela execução? Como ficam ancoragens, encontros com a fundação e proteção contra água? Quais documentos comprovam as características dos componentes? Como serão tratados vãos, cargas suspensas e instalações? Leve essas perguntas à equipe e solicite respostas ligadas ao seu projeto, em vez de aceitar garantias genéricas sobre o método construtivo."
      },
      {
        "title": "Reforma futura também entra no planejamento",
        "content": "Defina onde poderão ficar armários, bancadas e equipamentos antes de fechar as paredes. Guarde registros de reforços e instalações para futuras intervenções. Cortar ou remover um perfil sem identificar sua função pode comprometer a solução. Alterações de vãos e cargas devem voltar ao responsável técnico para avaliação."
      }
    ]
  },
  "b6": {
    "highlights": [
      "Do projeto aos acabamentos, entenda a sequência a combinar com a equipe.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "Projeto e preparação",
        "content": "Defina o projeto executivo, compatibilize instalações e estrutura e avalie o terreno e a fundação. A solução de fundação deve resultar da análise técnica, não de um modelo único."
      },
      {
        "title": "Montagem e proteção",
        "content": "A montagem segue a sequência de perfis, ligações e contraventamentos do projeto. Fechamentos, barreiras e cobertura devem proteger o conjunto conforme os detalhes especificados."
      },
      {
        "title": "Instalações e entrega",
        "content": "Antes de fechar as paredes, confira instalações, reforços e isolamento. Registre inspeções e organize documentos, orientações de uso e manutenção. O cronograma depende do porte da obra e dos contratos."
      },
      {
        "title": "Pontos de conferência antes de esconder componentes",
        "content": "Planeje verificações antes do fechamento: posição dos perfis, ligações, reforços, passagens e isolamento. Instalações devem ser conferidas por seus responsáveis antes de ficarem inacessíveis. Fotos identificadas por ambiente ajudam a documentar o executado, mas não substituem inspeção técnica. Evite antecipar o fechamento apenas para ganhar aparência de avanço."
      },
      {
        "title": "Compras por etapa sem interromper o cronograma",
        "content": "Relacione a sequência de montagem com a entrega dos materiais. Componentes complementares, como fitas e fixadores, podem ser necessários antes do que parece. Confirme disponibilidade e prazo com antecedência e mantenha a lista revisada com a equipe da obra. Toda troca de especificação deve ser validada antes da compra."
      }
    ]
  },
  "b7": {
    "highlights": [
      "Prepare sua lista e confirme disponibilidade, retirada e entrega com a equipe.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "Uma lista que facilita a cotação",
        "content": "Informe código ou nome do item, medidas, quantidade e aplicação. Inclua placas, perfis, fixadores, fitas, massas e acessórios previstos no projeto para reduzir compras incompletas."
      },
      {
        "title": "Confirmação comercial",
        "content": "Disponibilidade, preço, frete, retirada e prazo são confirmados no orçamento. A exibição no catálogo não representa reserva de estoque ou promessa de entrega imediata."
      },
      {
        "title": "Recebimento e armazenamento",
        "content": "Planeje acesso e descarga e reserve um local adequado de armazenamento. Confira itens e embalagens no recebimento e siga as orientações do fabricante para movimentar e proteger os materiais."
      },
      {
        "title": "Exemplo de pedido que reduz dúvidas",
        "content": "Em vez de pedir apenas material para uma parede, descreva comprimento, altura, ambiente, portas e objetivo do sistema. Anexe a lista do projetista com tipo de chapa, dimensões, perfis, fixadores e acabamento. Para reposição, envie foto legível da embalagem ou código do item. Não confie apenas na aparência para identificar um componente equivalente."
      },
      {
        "title": "Retirada, transporte e conferência",
        "content": "Antes de sair para a loja do Cajuru, confirme o pedido, as medidas e a forma de carregamento. No recebimento, compare os itens com o documento de entrega e registre divergências ou avarias identificadas. Combine previamente quem movimenta o material até o ambiente de uso; entrega no endereço e transporte interno não são necessariamente o mesmo serviço."
      }
    ]
  },
  "b8": {
    "highlights": [
      "Saiba quais informações reunir para cotar paredes, forros e estruturas.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "Meça cada serviço",
        "content": "Registre área, altura, vãos, recortes e interferências. Paredes, forros e estruturas têm composições diferentes e não devem ser comparados por um único valor genérico por metro quadrado."
      },
      {
        "title": "Descreva a composição",
        "content": "Informe tipos de placas, quantidade de camadas, perfis, isolamento e acabamento. Acrescente transporte, instalação e descarte quando fizerem parte da contratação."
      },
      {
        "title": "Valide a proposta",
        "content": "Confirme as quantidades com o responsável pelo projeto e solicite preço, disponibilidade e condições por escrito. Este guia não publica uma tabela de preços ou substitui orçamento da obra."
      },
      {
        "title": "Área de parede não é quantidade final de chapas",
        "content": "Uma parede de 4 m por 2,70 m tem 10,8 m² de uma face geométrica. Isso não é uma lista de compra: o sistema pode ter duas faces, mais de uma camada, portas, recortes e perdas de paginação. Use o exemplo apenas para entender a medida. Quantidades e aproveitamento precisam ser levantados conforme o projeto e as dimensões comerciais dos componentes."
      },
      {
        "title": "Transforme o orçamento em uma lista conferível",
        "content": "Peça descrição, unidade, quantidade e preço de cada item, além do escopo dos serviços. Indique se pintura, preparação da base, remoção de material anterior e descarte estão incluídos. Para comparar lojas ou equipes, envie a mesma lista revisada a todas. Diferenças de composição explicam parte das diferenças de preço e precisam ficar visíveis."
      }
    ]
  },
  "b9": {
    "highlights": [
      "Isolamento, umidade e ventilação precisam ser avaliados em conjunto.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "Conforto não depende só da estrutura",
        "content": "Isolamento, fechamentos, cobertura, janelas, orientação solar e ventilação influenciam as condições internas. O sistema deve ser escolhido conforme o projeto e os requisitos de desempenho."
      },
      {
        "title": "Controle de umidade",
        "content": "O detalhamento precisa considerar chuva, condensação, interfaces e áreas molhadas. Barreiras e impermeabilização devem seguir o sistema especificado, sem presumir que uma placa evita mofo sozinha."
      },
      {
        "title": "Compare soluções",
        "content": "Peça ao projetista a avaliação das alternativas para a mesma edificação. Não é possível prometer economia de aquecimento ou superioridade universal de um método sem analisar a composição e as condições de uso."
      },
      {
        "title": "Umidade precisa de diagnóstico, não de promessa",
        "content": "Manchas podem estar relacionadas a infiltração, vazamento ou condensação, que exigem abordagens diferentes. Antes de acrescentar revestimento ou trocar uma placa, investigue a origem com profissional. Fechar uma superfície ainda úmida pode esconder o problema. A solução deve considerar interfaces, ventilação, uso do ambiente e características da construção."
      },
      {
        "title": "O que levar à conversa sobre conforto",
        "content": "Informe orientação da fachada, tamanho de janelas, uso dos cômodos e os períodos em que o desconforto aparece. Cobertura, esquadrias e vedação influenciam o resultado tanto quanto o fechamento da parede. Para o mesmo imóvel em Curitiba, compare soluções completas com o responsável técnico e solicite as especificações antes de cotar os materiais."
      }
    ]
  },
  "b10": {
    "highlights": [
      "Entenda a finalidade de cada chapa e o que conferir na especificação.",
      "Confirme especificações no projeto e nos documentos do fabricante.",
      "Disponibilidade, preços e prazos são informados em orçamento."
    ],
    "sections": [
      {
        "title": "ST: ambientes internos secos",
        "content": "A chapa standard é utilizada em vedações e forros internos secos conforme o sistema. Espessura, camadas e espaçamento dos apoios devem seguir a especificação."
      },
      {
        "title": "RU: resistência à umidade",
        "content": "Chapas RU não são impermeáveis e não substituem a impermeabilização de áreas molhadas. Confirme revestimento, selagem de passagens e limites de exposição com o fabricante."
      },
      {
        "title": "RF: desempenho do conjunto",
        "content": "Chapas RF integram sistemas com requisitos de resistência ao fogo. O tempo de resistência é determinado pela composição ensaiada, incluindo fixações, juntas e instalações, não apenas pela chapa isolada."
      },
      {
        "title": "A escolha não termina na cor da placa",
        "content": "ST, RU e RF identificam características distintas, mas espessura, quantidade de camadas, perfis e juntas continuam importantes. Um banheiro pode exigir cuidados com água e acabamento além da placa RU; uma composição com exigência ao fogo precisa ser documentada. Não substitua uma especificação por outra com base apenas na cor ou no preço."
      },
      {
        "title": "Como pedir a placa correta",
        "content": "Informe o nome do modelo, dimensões, espessura, quantidade e aplicação. Se houver exigência de desempenho, encaminhe a composição definida no projeto. Confira acessórios compatíveis, transporte e armazenamento para que a chapa chegue protegida à obra. A KY pode confirmar os itens comercializados; requisitos de projeto devem ser avaliados pelo profissional responsável."
      }
    ]
  }
};

const BlogPostPage: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();

  const post = useMemo(() =>
    BLOG_POSTS.find(p => p.id === postId),
    [postId]
  );

  const editorial = postId === 'b1' ? PLANNING_UPDATE : postId === 'b4' ? COST_UPDATE : postId === 'b3' ? ROOF_UPDATE : postId === 'b7' ? BUYING_UPDATE : postId === 'b2' ? ACOUSTIC_UPDATE : EDITORIAL_UPDATES[postId as keyof typeof EDITORIAL_UPDATES];
  const baseContent = postId ? BLOG_CONTENT[postId] : null;
  const content = editorial && baseContent ? { ...baseContent, sections: editorial.sections, faq: editorial.faq } : baseContent;

  if (!post) return <NotFound />;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Li a matéria "' + post.title + '" no blog da KY Drywall e gostaria de solicitar um orçamento técnico.')}`;

  const blogPostSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    ...(editorial ? { dateModified: (postId === 'b2' || postId === 'b7' || postId === 'b3' || postId === 'b4' || postId === 'b1') ? '2026-11-15' : '2026-11-14' } : {}),
    description: post.excerpt,
    image: new URL(post.img, BASE_URL).href,
    author: {
      '@type': 'Organization',
      name: 'KY Drywall & Steel Frame',
      url: BASE_URL
    },
    publisher: {
      '@type': 'Organization',
      name: 'KY Drywall & Steel Frame',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logotipo-ky-drywall.png`
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/blog/${post.id}`
    },
    keywords: `${post.tag}, steel frame curitiba, drywall curitiba, construcao a seco, custos steel frame, distribuicao drywall paraná`
  };

  const otherPosts = BLOG_POSTS.filter(p => p.id !== postId).slice(0, 3);

  return (
    <div className="ky-interior-page bg-white min-h-screen">
      <EnhancedSEO
        title={`${post.title} | KY Drywall & Steel Frame`}
        description={`${post.excerpt} KY Drywall no Cajuru, Curitiba — (41) 3528-4232.`}
        keywords={`${post.tag}, drywall curitiba, steel frame curitiba, construcao a seco, custos m2 steel frame, fornecedor drywall`}
        canonical={`${BASE_URL}/blog/${post.id}`}
        ogType="article"
        ogImage={post.img}
        schema={content?.faq && content.faq.length > 0 ? [blogPostSchema, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: content.faq.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }] : blogPostSchema}
      />

      {/* Hero Header - Industrial Showroom */}
      <header className="ky-interior-hero bg-white py-14 md:py-20 text-slate-900 relative overflow-hidden border-b-2 border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-10 font-bold uppercase tracking-wide">
              <Link to="/" className="hover:text-[#D31219] transition-colors">INÍCIO</Link>
              <ChevronRight size={10} className="text-slate-300" />
              <Link to="/blog" className="hover:text-[#D31219] transition-colors">BLOG</Link>
            </div>

            <div className="mb-8">
              <span className="text-[#D31219] text-xs font-bold uppercase tracking-wide bg-red-50 border border-red-100 px-4 py-1.5 rounded-full shadow-sm">{post.tag}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-slate-950 mb-10">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-slate-400 text-xs font-bold uppercase tracking-wide pt-10 border-t border-slate-50">
              <div className="flex items-center gap-2.5">
                <Clock size={16} className="text-[#D31219]" />
                <span>{editorial ? ((postId === 'b2' || postId === 'b7' || postId === 'b3' || postId === 'b4' || postId === 'b1') ? 'Atualizado em 15/11/2026' : 'Atualizado em 14/11/2026') : post.date}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Building2 size={16} className="text-slate-400" />
                <span>CURITIBA - BR-277</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={16} className="text-emerald-600" />
                <span>{editorial ? 'GUIA INFORMATIVO' : 'NORMAS ABNT'}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <figure className="rounded-sm overflow-hidden mb-12 border border-slate-200 bg-white">
              <img src={post.img} alt={post.imageAlt || post.title} className="w-full aspect-video object-cover" loading="eager" />
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t-4 border-red-600"><img src="/logotipo-ky-drywall.png" alt="KY Drywall & Steel Frame" className="w-28 sm:w-40 h-auto" /><span className="text-xs sm:text-sm font-bold text-slate-700">Rod. BR-277, 3641 - Cajuru, Curitiba - PR</span><a href="tel:+554135284232" className="font-bold text-slate-950 text-base sm:text-xl">(41) 3528-4232</a></div>
              <figcaption className="text-xs text-slate-600 px-4 py-2">{post.imageCaption}</figcaption>
            </figure>

            <div className="space-y-12">
              {/* Excerpt Lead */}
              <p className="text-xl sm:text-2xl text-slate-900 font-bold leading-relaxed pb-8 border-b border-slate-100">
                {editorial?.lead || post.excerpt}
              </p>

              {/* Quick Highlights Box */}
              {content?.highlights && content.highlights.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-sm p-8 md:p-10 my-10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#D31219]"></div>
                  <div className="flex items-center gap-3 mb-6 text-[#D31219] font-bold text-sm uppercase tracking-wide">
                    <Sparkles size={18} />
                    <span>Destaques Técnicos</span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-base sm:text-lg text-slate-700 font-medium">
                    {content.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-1" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Content Sections */}
              {content?.sections.map((section, i) => (
                <div key={i} className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {section.title}
                  </h2>
                  <p className="text-slate-600 text-lg sm:text-xl leading-relaxed whitespace-pre-line">
                    {section.content}
                  </p>

                  {/* Optional Table */}
                  {section.table && (
                    <div className="overflow-x-auto my-10 rounded-sm border border-slate-200 shadow-lg">
                      <table className="w-full text-sm sm:text-base text-left border-collapse">
                        <thead className="bg-slate-950 text-white">
                          <tr>
                            {section.table.headers.map((head, hIdx) => (
                              <th key={hIdx} className="py-5 px-6 font-bold uppercase tracking-wide text-xs border-b border-slate-800">
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={`py-5 px-6 ${cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-600'}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ))}

              {/* FAQ Section if available */}
              {content?.faq && content.faq.length > 0 && (
                <div className="pt-16 border-t border-slate-100 space-y-8">
                  <div className="inline-flex items-center gap-3 text-[#D31219] font-bold text-sm uppercase tracking-wide">
                    <ShieldCheck size={20} />
                    <span>Dúvidas Frequentes</span>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {content.faq.map((item, qIdx) => (
                      <div key={qIdx} className="p-6 rounded-sm bg-white border border-slate-200 shadow-sm">
                        <h4 className="text-lg font-bold text-slate-900 mb-3">{item.question}</h4>
                        <p className="text-slate-600 text-base leading-relaxed">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {editorial && <aside className="border-t border-slate-200 pt-8 space-y-3"><h2 className="text-xl font-bold">Fontes e atualização editorial</h2><p>Atualizado em {(postId === 'b2' || postId === 'b7' || postId === 'b3' || postId === 'b4' || postId === 'b1') ? '15' : '14'} de novembro de 2026. Conteúdo informativo, sem substituir a especificação do responsável técnico.</p><ul>{editorial.sources.map(source => <li key={source.url}><a className="underline text-red-700" href={source.url} target="_blank" rel="noreferrer">{source.title}</a></li>)}</ul><p>Continue: <Link className="underline" to={postId === 'b10' ? '/blog/b8' : '/blog/b10'}>{postId === 'b10' ? 'Como organizar o orçamento' : 'Como escolher as chapas'}</Link> · <Link className="underline" to="/produtos">Catálogo de materiais</Link></p></aside>}
              {/* Action Card CTA */}
              <div className="bg-slate-900 rounded-sm p-8 md:p-12 text-white mt-16 border border-slate-800 relative overflow-hidden group shadow-none">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
                  <div className="text-center md:text-left">
                    <span className="text-[#D31219] text-xs font-bold uppercase tracking-wide block mb-4">Atendimento de materiais</span>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
                      Cotação de materiais
                    </h3>
                    <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
                      Envie sua planta ou lista de medidas. Consulte disponibilidade, especificações e condições comerciais com a equipe.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4 shrink-0">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#D31219] hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wide px-10 py-5 rounded-sm transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98]"
                    >
                      <MessageCircle size={20} />
                      Falar no WhatsApp
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`}
                      className="bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold uppercase tracking-wide px-10 py-5 rounded-sm border-2 border-slate-800 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                    >
                      <Phone size={18} />
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-12 border-b border-slate-200 pb-6">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Leia Também</h3>
                <Link to="/blog" className="text-sm font-bold text-[#D31219] hover:underline uppercase tracking-wide">
                  Ver Todo o Blog →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {otherPosts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/blog/${p.id}`}
                    className="group bg-white rounded-sm border border-slate-200 overflow-hidden hover:border-[#D31219]/30 hover:shadow-lg transition-all flex flex-col"
                  >
                    <div className="aspect-video overflow-hidden border-b border-slate-100 bg-slate-900">
                      <img src={p.img} alt={p.imageAlt || p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /><small className="ky-image-caption">{p.imageCaption}</small>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#D31219] mb-3 block">{p.tag}</span>
                      <h4 className="text-base font-bold text-slate-900 leading-tight group-hover:text-[#D31219] transition-colors line-clamp-2">{p.title}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Back to Blog Footer Link */}
      <div className="py-12 text-center bg-white border-t border-slate-100">
        <Link
          to="/blog"
          className="inline-flex items-center gap-3 text-sm font-bold text-slate-500 hover:text-[#D31219] transition-all uppercase tracking-wide"
        >
          <ArrowLeft size={18} /> Voltar ao Índice
        </Link>
      </div>
    </div>
  );
};

export default BlogPostPage;
