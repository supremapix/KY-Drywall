
import { Product, Category, Service, NavItem, BlogPost } from './types';

export const BASE_URL = 'https://www.kydrywall.com.br';

export const COMPANY_INFO = {
  name: 'KY Drywall & Steel Frame',
  phone: '(41) 3528-4232',
  whatsapp: '5541996457421',
  email: 'carlos@kydrywall.com.br',
  emailLucilene: 'lucilene@kydrywall.com.br',
  phoneLucilene: '(41) 99906-7259',
  address: 'Rod. BR-277, 3641 - Cajuru, Curitiba - PR, CEP 81480-270',
  instagram: 'https://instagram.com/kydrywall',
  mapsUrl: 'https://maps.app.goo.gl/RcpAnuqvVRpjQBQD6',
  phoneCarlos: '(41) 99645-7421',
  whatsappLucilene: '5541999067259',
  hours: {
    weekdays: 'Segunda a Sexta: 7:30 - 17:30',
    saturday: 'Sábado: 7:30 - 12:00'
  }
};

export const SITE_ASSETS = {
  logo: '/logotipo-ky-drywall.png',
  placeholder: 'https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg?auto=compress&cs=tinysrgb&w=800',
  storefront: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ky-loja-cajuru-drywall-stell-fame.png-CAi9KHi0wcqQLptb0qLFGSWQZaXr98.jpeg',
  categories: {
    fitas: 'https://images.pexels.com/photos/5691551/pexels-photo-5691551.jpeg?auto=compress&cs=tinysrgb&w=600',
    massas: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=600',
    parafusos: '/parafuso-la.jpg',
    perfis: '/perfil-montante-70-barbieri.jpg',
    placas: 'https://images.pexels.com/photos/5691593/pexels-photo-5691593.jpeg?auto=compress&cs=tinysrgb&w=600',
  }
};

export const CATEGORIES: Category[] = [
  'Diversos', 'Drywall', 'Ferragens', 'Fitas', 'Lã (Isolamento)', 'Massas', 'Parafusos', 'Perfis', 'Placas'
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', path: '/' },
  { label: 'A Empresa', path: '/empresa' },
  {
    label: 'Serviços',
    path: '/servicos',
    children: [
      { label: 'Construção com Steel Frame', path: '/steel-frame' },
      { label: 'Estrutura Steel Frame para Telhado', path: '/servicos/telhado-steel' },
      { label: 'Forro e Parede com Drywall', path: '/servicos/drywall' },
      { label: 'Cobertura com Telhado Shingle', path: '/servicos/shingle' },
      { label: 'Placa Modular de PVC', path: '/servicos/pvc-modular' },
    ]
  },
  { label: 'Nossos Produtos', path: '/produtos' },
  { label: 'Contato', path: '/contato' },
];

export const PRODUCTS: Product[] = [
  {
    "id": "m1",
    "category": "Massas",
    "name": "Massa para Drywall Holdflex",
    "description": "Massa para tratamento de juntas de drywall.",
    "image": "/massa_para_drywall_holdflex.png",
    "rating": 0,
    "specs": [
      "Embalagem: 28kg",
      "Uso: Juntas Drywall",
      "Marca: Holdflex"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Massa para Drywall Holdflex é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Massa para Drywall Holdflex?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "m2",
    "category": "Massas",
    "name": "Massa para Placa Cimentícia Holdflex",
    "description": "Massa específica para placas cimentícias e fechamentos externos.",
    "image": "/massa_para_placa_cimenticia_holdflex.jpg",
    "rating": 0,
    "specs": [
      "Marca: Holdflex",
      "Uso: Placas Cimentícias"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Massa para Placa Cimentícia Holdflex é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Massa para Placa Cimentícia Holdflex?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "m3",
    "category": "Massas",
    "name": "Massa em pó 20Kg Gypsum",
    "description": "Massa em pó para tratamento de juntas de drywall.",
    "image": "/massa_em_po_20kg,_gypsum.jpg",
    "rating": 0,
    "specs": [
      "Embalagem: 20kg",
      "Marca: Gypsum",
      "Preparo: Água"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Massa em pó 20Kg Gypsum é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Massa em pó 20Kg Gypsum?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "m4",
    "category": "Massas",
    "name": "Massa corrida PVA Induscril 15Kg",
    "description": "Massa corrida PVA para acabamento fino em superfícies internas.",
    "image": "/massa_corrida_pva_branco_15kg,_induscril.jpg",
    "rating": 0,
    "specs": [
      "Embalagem: 15kg",
      "Cor: Extra Branco",
      "Base: PVA"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Massa corrida PVA Induscril 15Kg é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Massa corrida PVA Induscril 15Kg?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "m5",
    "category": "Massas",
    "name": "Massa Base Plus 33",
    "description": "Massa base para revestimentos e acabamentos técnicos.",
    "image": "/massa_base_plus_33.webp",
    "rating": 0,
    "specs": [
      "Tipo: Base Plus",
      "Uso: Profissional"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Massa Base Plus 33 é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Massa Base Plus 33?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "m6",
    "category": "Massas",
    "name": "Massa Base Coat Profort",
    "description": "Massa base coat para sistemas de fechamento externo.",
    "image": "/massa_base_coat.webp",
    "rating": 0,
    "specs": [
      "Marca: Profort",
      "Uso: Fachadas LSF",
      "Cimento Polimérico"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Massa Base Coat Profort é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Massa Base Coat Profort?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "m7",
    "category": "Massas",
    "name": "Gesso Cola 20kg",
    "description": "Gesso cola para fixação de molduras e placas decorativas.",
    "image": "/gesso_cola_saco.jpg",
    "rating": 0,
    "specs": [
      "Embalagem: 20kg",
      "Tipo: Adesivo"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Gesso Cola 20kg é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Gesso Cola 20kg?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "m8",
    "category": "Massas",
    "name": "Gesso em pó Marília 40kg",
    "description": "Gesso em pó massa fina para acabamentos manuais.",
    "image": "/gesso_em_po_marilia.jpg",
    "rating": 0,
    "specs": [
      "Embalagem: 40kg",
      "Marca: Marília",
      "Tipo: Massa Fina"
    ],
    "applications": [
      "Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem."
    ],
    "whatIsIt": "Gesso em pó Marília 40kg é um item do catálogo KY na categoria Massas. Preparação e acabamento de superfícies conforme a finalidade indicada na embalagem.",
    "selectionCriteria": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica.",
    "compatibility": "Use massa, fita e placa compatíveis com o sistema especificado. Não substitua massa de junta por massa corrida ou gesso comum.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Gesso em pó Marília 40kg?",
        "answer": "Confira o substrato, uso interno ou externo, preparo, consumo e intervalo entre demãos na ficha técnica. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "f1",
    "category": "Drywall",
    "name": "Fita para Cimentícia 102mm x 46m",
    "description": "Fita de malha de vidro para tratamento de juntas em áreas externas.",
    "image": "/fita_para_cimenticia_102mm_x_46m.png",
    "rating": 0,
    "specs": [
      "Largura: 102mm",
      "Material: Fibra de Vidro"
    ],
    "applications": [
      "Componente para sistemas de construção a seco, conforme sua finalidade."
    ],
    "whatIsIt": "Fita para Cimentícia 102mm x 46m é um item do catálogo KY na categoria Drywall. Componente para sistemas de construção a seco, conforme sua finalidade.",
    "selectionCriteria": "Confira se o produto atende ao substrato e à exposição previstos no projeto.",
    "compatibility": "A compatibilidade deve ser confirmada com os demais componentes e com o manual do sistema.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Fita para Cimentícia 102mm x 46m?",
        "answer": "Confira se o produto atende ao substrato e à exposição previstos no projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "f2",
    "category": "Fitas",
    "name": "Fita Telada Azul Ancora",
    "description": "Fita telada em fibra de vidro para reforço de juntas e reparos rápidos.",
    "image": "/fita_telada_azul_-_ancora.jpg",
    "rating": 0,
    "specs": [
      "Material: Fibra de Vidro",
      "Cor: Azul Especial",
      "Autoadesiva"
    ],
    "applications": [
      "Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita."
    ],
    "whatIsIt": "Fita Telada Azul Ancora é um item do catálogo KY na categoria Fitas. Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita.",
    "selectionCriteria": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes.",
    "compatibility": "Confirme a combinação com a massa, placa ou perfil do projeto e siga a sequência de aplicação do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Fita Telada Azul Ancora?",
        "answer": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "f3",
    "category": "Fitas",
    "name": "Fita de Papel Gypsum microperfurada",
    "description": "Fita de papel kraft especial para tratamento de juntas internas normatizado.",
    "image": "/fita_papel.jpg",
    "rating": 0,
    "specs": [
      "Material: Papel Kraft",
      "Característica: Microperfurada",
      "Marca: Gypsum"
    ],
    "applications": [
      "Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita."
    ],
    "whatIsIt": "Fita de Papel Gypsum microperfurada é um item do catálogo KY na categoria Fitas. Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita.",
    "selectionCriteria": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes.",
    "compatibility": "Confirme a combinação com a massa, placa ou perfil do projeto e siga a sequência de aplicação do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Fita de Papel Gypsum microperfurada?",
        "answer": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "f4",
    "category": "Fitas",
    "name": "Fita Metálica para Canto Ancora",
    "description": "Fita para tratamento e acabamento de cantos.",
    "image": "/fita_metalica_para_canto,_ancora.webp",
    "rating": 0,
    "specs": [
      "Material: Papel + Aço",
      "Uso: Cantos Externos",
      "Marca: Ancora"
    ],
    "applications": [
      "Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita."
    ],
    "whatIsIt": "Fita Metálica para Canto Ancora é um item do catálogo KY na categoria Fitas. Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita.",
    "selectionCriteria": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes.",
    "compatibility": "Confirme a combinação com a massa, placa ou perfil do projeto e siga a sequência de aplicação do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Fita Metálica para Canto Ancora?",
        "answer": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "f5",
    "category": "Fitas",
    "name": "Fita Banda Acústica Placo 70mm",
    "description": "Fita de espuma para vedação acústica e estanqueidade de sistemas.",
    "image": "/fita_banda_acustica.webp",
    "rating": 0,
    "specs": [
      "Largura: 70mm",
      "Material: Espuma de Polietileno",
      "Marca: Placo"
    ],
    "applications": [
      "Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita."
    ],
    "whatIsIt": "Fita Banda Acústica Placo 70mm é um item do catálogo KY na categoria Fitas. Tratamento de juntas, encontros ou interfaces, conforme o tipo de fita.",
    "selectionCriteria": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes.",
    "compatibility": "Confirme a combinação com a massa, placa ou perfil do projeto e siga a sequência de aplicação do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Fita Banda Acústica Placo 70mm?",
        "answer": "Compare material, largura e aplicação indicada. Fita de papel, tela e banda acústica têm funções diferentes. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pa1",
    "category": "Parafusos",
    "name": "Parafuso 3,5x35 (GN35) Drywall",
    "description": "Parafuso fosfatizado para fixação de chapas de gesso em perfis metálicos.",
    "image": "/parafuso_3,5x35_(gn35)_drywall.jpg",
    "rating": 0,
    "specs": [
      "Bitola: 3,5mm",
      "Comprimento: 35mm",
      "Tipo: GN35"
    ],
    "applications": [
      "Fixação de componentes em sistemas de construção a seco."
    ],
    "whatIsIt": "Parafuso 3,5x35 (GN35) Drywall é um item do catálogo KY na categoria Parafusos. Fixação de componentes em sistemas de construção a seco.",
    "selectionCriteria": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão.",
    "compatibility": "A fixação depende do material base e da composição do sistema. Não selecione um parafuso apenas pelo comprimento.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Parafuso 3,5x35 (GN35) Drywall?",
        "answer": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pa2",
    "category": "Parafusos",
    "name": "Parafuso Steel Frame Cabeça Chata Placa OSB",
    "description": "Parafuso especial com acabamento Dacromet para fixação de placas OSB em estruturas steel frame.",
    "image": "/parafuso_stell_frame_cabeca_chata_placa_osb.jpg",
    "rating": 0,
    "specs": [
      "Tipo: Cabeça Chata",
      "Acabamento: Dacromet",
      "Uso: Placa OSB"
    ],
    "applications": [
      "Fixação de componentes em sistemas de construção a seco."
    ],
    "whatIsIt": "Parafuso Steel Frame Cabeça Chata Placa OSB é um item do catálogo KY na categoria Parafusos. Fixação de componentes em sistemas de construção a seco.",
    "selectionCriteria": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão.",
    "compatibility": "A fixação depende do material base e da composição do sistema. Não selecione um parafuso apenas pelo comprimento.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Parafuso Steel Frame Cabeça Chata Placa OSB?",
        "answer": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pa3",
    "category": "Parafusos",
    "name": "Parafuso L.B 13x42mm",
    "description": "Parafuso para fixação de perfis metálicos.",
    "image": "/parafuso_l.b.jpg",
    "rating": 0,
    "specs": [
      "Bitola: 13mm",
      "Comprimento: 42mm",
      "Tipo: L.B"
    ],
    "applications": [
      "Fixação de componentes em sistemas de construção a seco."
    ],
    "whatIsIt": "Parafuso L.B 13x42mm é um item do catálogo KY na categoria Parafusos. Fixação de componentes em sistemas de construção a seco.",
    "selectionCriteria": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão.",
    "compatibility": "A fixação depende do material base e da composição do sistema. Não selecione um parafuso apenas pelo comprimento.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Parafuso L.B 13x42mm?",
        "answer": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pa4",
    "category": "Parafusos",
    "name": "Parafuso GN 3,5x25 Ponta Agulha Patta",
    "description": "Parafuso de fixação rápida com ponta agulha.",
    "image": "/parafuso_gn3,5x25_ponta_agulha.jpg",
    "rating": 0,
    "specs": [
      "Bitola: 3,5mm",
      "Comprimento: 25mm",
      "Marca: Patta"
    ],
    "applications": [
      "Fixação de componentes em sistemas de construção a seco."
    ],
    "whatIsIt": "Parafuso GN 3,5x25 Ponta Agulha Patta é um item do catálogo KY na categoria Parafusos. Fixação de componentes em sistemas de construção a seco.",
    "selectionCriteria": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão.",
    "compatibility": "A fixação depende do material base e da composição do sistema. Não selecione um parafuso apenas pelo comprimento.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Parafuso GN 3,5x25 Ponta Agulha Patta?",
        "answer": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pa5",
    "category": "Parafusos",
    "name": "Parafuso L.A",
    "description": "Parafuso para estruturas metálicas leves.",
    "image": "/parafuso-la.jpg",
    "rating": 0,
    "specs": [
      "Tipo: L.A",
      "Uso: Estruturas Leves"
    ],
    "applications": [
      "Fixação de componentes em sistemas de construção a seco."
    ],
    "whatIsIt": "Parafuso L.A é um item do catálogo KY na categoria Parafusos. Fixação de componentes em sistemas de construção a seco.",
    "selectionCriteria": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão.",
    "compatibility": "A fixação depende do material base e da composição do sistema. Não selecione um parafuso apenas pelo comprimento.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Parafuso L.A?",
        "answer": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pl1",
    "category": "Placas",
    "name": "Chapa RF Rosa",
    "description": "Chapa resistente ao fogo (RF) na cor rosa.",
    "image": "/chapa_rf_rosa.jpg",
    "rating": 0,
    "specs": [
      "Dimensão: 1,20 x 1,80m",
      "Cor: Rosa"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Chapa RF Rosa é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "A resistência ao fogo deve ser verificada para o sistema completo ensaiado, incluindo chapas, estrutura, juntas e passagens. A cor da chapa não define um tempo de resistência.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Chapa RF Rosa?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pl2",
    "category": "Placas",
    "name": "Chapa RU Verde",
    "description": "Chapa resistente à umidade (RU) na cor verde.",
    "image": "/chapa_ru_verde.jpg",
    "rating": 0,
    "specs": [
      "Dimensão: 1,20 x 1,80m",
      "Cor: Verde"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Chapa RU Verde é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "A chapa RU é resistente à umidade, não impermeável. Áreas molhadas exigem impermeabilização e revestimentos compatíveis; não presuma uso externo ou contato contínuo com água.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Chapa RU Verde?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pl3",
    "category": "Placas",
    "name": "Chapa Drywall ST Branca",
    "description": "Chapa standard para uso geral em forros e paredes divisórias.",
    "image": "/chapa_drywall_st_branca.jpg",
    "rating": 0,
    "specs": [
      "Dimensão: 1,20 x 1,80m",
      "Espessura: 12.5mm",
      "Tipo: ST Branca"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Chapa Drywall ST Branca é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "Chapas ST são destinadas a aplicações internas secas. Confira espessura, estrutura, paginação e tratamento de juntas do sistema especificado.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Chapa Drywall ST Branca?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pl4",
    "category": "Placas",
    "name": "Chapa Drywall ST Branca Fortissima",
    "description": "Chapa da marca Fortissima.",
    "image": "/chapa_drywall_st_branca_fortissima.webp",
    "rating": 0,
    "specs": [
      "Dimensão: 1,20 x 1,80m",
      "Espessura: 12.5mm",
      "Marca: Fortissima"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Chapa Drywall ST Branca Fortissima é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "Chapas ST são destinadas a aplicações internas secas. Confira espessura, estrutura, paginação e tratamento de juntas do sistema especificado.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Chapa Drywall ST Branca Fortissima?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pl5",
    "category": "Placas",
    "name": "Chapa Glasroc X",
    "description": "Placa de gesso técnica para fachadas e áreas externas.",
    "image": "/chapa_glasroc.jpg",
    "rating": 0,
    "specs": [
      "Tipo: Gesso com Véu de Vidro",
      "Marca: Placo"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Chapa Glasroc X é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "Perfis, fixadores, juntas e revestimentos precisam compor um sistema compatível. Consulte o manual do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Chapa Glasroc X?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pl6",
    "category": "Placas",
    "name": "Placa Cimentícia Eternit 6/8/10mm",
    "description": "Placa cimentícia Eternit para uso interno e externo.",
    "image": "/placa_cimenticia_eternit_6-8-10mm.jpg",
    "rating": 0,
    "specs": [
      "Marca: Eternit",
      "Espessuras: 6, 8 ou 10mm",
      "Uso Interno/Externo"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Placa Cimentícia Eternit 6/8/10mm é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "Perfis, fixadores, juntas e revestimentos precisam compor um sistema compatível. Consulte o manual do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Placa Cimentícia Eternit 6/8/10mm?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pl7",
    "category": "Placas",
    "name": "Painel LP OSB Home Plus",
    "description": "Painel estrutural OSB.",
    "image": "/painel_lp_osb_home_plus.jpg",
    "rating": 0,
    "specs": [
      "Marca: LP",
      "Tipo: OSB",
      "Uso Estrutural"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Painel LP OSB Home Plus é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "Perfis, fixadores, juntas e revestimentos precisam compor um sistema compatível. Consulte o manual do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Painel LP OSB Home Plus?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe1",
    "category": "Perfis",
    "name": "Perfil Drywall Guia 48 Barbieri",
    "description": "Perfil guia horizontal de 48mm para drywall.",
    "image": "/perfil_drywall_guia_48_barbieri.webp",
    "rating": 0,
    "specs": [
      "Largura: 48mm",
      "Comprimento: 3000mm"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Perfil Drywall Guia 48 Barbieri é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Perfil Drywall Guia 48 Barbieri?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe2",
    "category": "Perfis",
    "name": "Perfil Montante 70 Barbieri",
    "description": "Perfil montante de 70mm para estrutura de drywall.",
    "image": "/perfil-montante-70-barbieri.jpg",
    "rating": 0,
    "specs": [
      "Largura: 70mm",
      "Comprimento: 3000mm"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Perfil Montante 70 Barbieri é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Perfil Montante 70 Barbieri?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe3",
    "category": "Perfis",
    "name": "Perfil Guia de 70 Barbieri",
    "description": "Perfil guia de 70mm para estruturas robustas.",
    "image": "/perfil_guia_de_70_barbieri.jpg",
    "rating": 0,
    "specs": [
      "Largura: 70mm",
      "Comprimento: 3000mm",
      "Marca: Barbieri"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Perfil Guia de 70 Barbieri é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Perfil Guia de 70 Barbieri?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe4",
    "category": "Perfis",
    "name": "Perfil Guia de 90",
    "description": "Perfil guia de 90mm para estruturas de grande porte e paredes com alto isolamento.",
    "image": "/perfil_guia_de_90.jpg",
    "rating": 0,
    "specs": [
      "Largura: 90mm",
      "Comprimento: 3000mm",
      "Uso: Sistemas de Alto Desempenho"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Perfil Guia de 90 é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Perfil Guia de 90?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe5",
    "category": "Perfis",
    "name": "Montante de 48 Barbieri",
    "description": "Perfil montante de 48mm para divisórias leves e forros estruturados.",
    "image": "/montante_de_48_barbieri.jpg",
    "rating": 0,
    "specs": [
      "Largura: 48mm",
      "Comprimento: 3000mm",
      "Marca: Barbieri"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Montante de 48 Barbieri é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Montante de 48 Barbieri?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe6",
    "category": "Perfis",
    "name": "Montante de 90",
    "description": "Montante de 90mm para paredes robustas.",
    "image": "/montante_de_90.png",
    "rating": 0,
    "specs": [
      "Largura: 90mm",
      "Comprimento: 3000mm",
      "Alta Rigidez"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Montante de 90 é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Montante de 90?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe7",
    "category": "Perfis",
    "name": "Montante Steel Frame 90",
    "description": "Perfil estrutural para steel frame de 90mm.",
    "image": "/montante_de_steel_frame_90.webp",
    "rating": 0,
    "specs": [
      "Largura: 90mm",
      "Espessura: 0.80mm a 1.25mm"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Montante Steel Frame 90 é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Montante Steel Frame 90?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "pe8",
    "category": "Perfis",
    "name": "Montante Steel Frame 140",
    "description": "Perfil estrutural para steel frame de 140mm.",
    "image": "/montante_de_steel_frame_140.jpg",
    "rating": 0,
    "specs": [
      "Largura: 140mm",
      "Espessura: 0.95mm a 1.55mm"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Montante Steel Frame 140 é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Montante Steel Frame 140?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "la1",
    "category": "Lã (Isolamento)",
    "name": "Lã de Pet",
    "description": "Isolamento termo-acústico ecológico feito de material reciclado.",
    "image": "/la_de_pet.webp",
    "rating": 0,
    "specs": [
      "Material: Pet Reciclado",
      "Espessura: 50mm",
      "Hipoalergênica"
    ],
    "applications": [
      "Preenchimento isolante em sistemas de paredes, forros ou coberturas compatíveis."
    ],
    "whatIsIt": "Lã de Pet é um item do catálogo KY na categoria Lã (Isolamento). Preenchimento isolante em sistemas de paredes, forros ou coberturas compatíveis.",
    "selectionCriteria": "Compare espessura, formato, densidade e dados de desempenho do produto e do sistema completo.",
    "compatibility": "O resultado térmico e acústico depende também das placas, estrutura, juntas, aberturas e execução. Não há um desempenho único para a lã isoladamente.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Lã de Pet?",
        "answer": "Compare espessura, formato, densidade e dados de desempenho do produto e do sistema completo. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "la2",
    "category": "Lã (Isolamento)",
    "name": "Lã de Rocha",
    "description": "Manta de lã de rocha para isolamento conforme o sistema especificado.",
    "image": "/la_de_rocha.webp",
    "rating": 0,
    "specs": [
      "Material: Rocha Basáltica",
      "Densidade: 64kg/m³"
    ],
    "applications": [
      "Preenchimento isolante em sistemas de paredes, forros ou coberturas compatíveis."
    ],
    "whatIsIt": "Lã de Rocha é um item do catálogo KY na categoria Lã (Isolamento). Preenchimento isolante em sistemas de paredes, forros ou coberturas compatíveis.",
    "selectionCriteria": "Compare espessura, formato, densidade e dados de desempenho do produto e do sistema completo.",
    "compatibility": "O resultado térmico e acústico depende também das placas, estrutura, juntas, aberturas e execução. Não há um desempenho único para a lã isoladamente.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Lã de Rocha?",
        "answer": "Compare espessura, formato, densidade e dados de desempenho do produto e do sistema completo. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "la3",
    "category": "Lã (Isolamento)",
    "name": "Lã de Vidro Isover",
    "description": "Lã de vidro Isover.",
    "image": "/la_de_vidro_isover.webp",
    "rating": 0,
    "specs": [
      "Marca: Isover",
      "Material: Vidro Reciclado",
      "Alta Compressibilidade"
    ],
    "applications": [
      "Preenchimento isolante em sistemas de paredes, forros ou coberturas compatíveis."
    ],
    "whatIsIt": "Lã de Vidro Isover é um item do catálogo KY na categoria Lã (Isolamento). Preenchimento isolante em sistemas de paredes, forros ou coberturas compatíveis.",
    "selectionCriteria": "Compare espessura, formato, densidade e dados de desempenho do produto e do sistema completo.",
    "compatibility": "O resultado térmico e acústico depende também das placas, estrutura, juntas, aberturas e execução. Não há um desempenho único para a lã isoladamente.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Lã de Vidro Isover?",
        "answer": "Compare espessura, formato, densidade e dados de desempenho do produto e do sistema completo. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "d1",
    "category": "Ferragens",
    "name": "Adaptador Angular Para Parafusadeira",
    "description": "Adaptador angular para facilitar a aplicação de parafusos em locais de difícil acesso.",
    "image": "/adaptador_angular_para_parafusadeira.webp",
    "rating": 0,
    "specs": [
      "Tipo: Angular",
      "Uso: Parafusadeira",
      "Ângulo: 90°"
    ],
    "applications": [
      "Acessório de montagem, acabamento ou ferramenta conforme o modelo."
    ],
    "whatIsIt": "Adaptador Angular Para Parafusadeira é um item do catálogo KY na categoria Ferragens. Acessório de montagem, acabamento ou ferramenta conforme o modelo.",
    "selectionCriteria": "Confirme medidas, material, encaixe e finalidade antes da compra.",
    "compatibility": "Verifique a compatibilidade com o suporte ou equipamento e respeite as instruções de uso e segurança do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Adaptador Angular Para Parafusadeira?",
        "answer": "Confirme medidas, material, encaixe e finalidade antes da compra. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "d2",
    "category": "Ferragens",
    "name": "Adaptador de Tomada 2P+T",
    "description": "Adaptador de tomada reforçado para ferramentas elétricas de canteiro.",
    "image": "/adaptador_de_tomada.webp",
    "rating": 0,
    "specs": [
      "Tipo: 2P+T",
      "Corrente: 10A/20A",
      "Padrão: Brasileiro"
    ],
    "applications": [
      "Acessório de montagem, acabamento ou ferramenta conforme o modelo."
    ],
    "whatIsIt": "Adaptador de Tomada 2P+T é um item do catálogo KY na categoria Ferragens. Acessório de montagem, acabamento ou ferramenta conforme o modelo.",
    "selectionCriteria": "Confirme medidas, material, encaixe e finalidade antes da compra.",
    "compatibility": "Confira tensão, corrente nominal, padrão dos plugues e aterramento. Não use o adaptador para eliminar o aterramento ou exceder a capacidade da tomada; procure um eletricista em caso de dúvida.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Adaptador de Tomada 2P+T?",
        "answer": "Confirme medidas, material, encaixe e finalidade antes da compra. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "d3",
    "category": "Placas",
    "name": "Compensado Fenólico Naval",
    "description": "Compensado fenólico para fôrmas e estruturas auxiliares.",
    "image": "/compensado_fenolico.png",
    "rating": 0,
    "specs": [
      "Tipo: Fenólico (WBP)",
      "Uso: Estrutural"
    ],
    "applications": [
      "Fechamento ou revestimento conforme o tipo de chapa ou painel."
    ],
    "whatIsIt": "Compensado Fenólico Naval é um item do catálogo KY na categoria Placas. Fechamento ou revestimento conforme o tipo de chapa ou painel.",
    "selectionCriteria": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto.",
    "compatibility": "Perfis, fixadores, juntas e revestimentos precisam compor um sistema compatível. Consulte o manual do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Compensado Fenólico Naval?",
        "answer": "Avalie exposição à umidade, cargas, espessura, borda e requisitos térmicos e acústicos do projeto. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "d4",
    "category": "Diversos",
    "name": "Adesivo de Silicone Tytan Professional",
    "description": "Adesivo de silicone para vedação técnica e acabamentos de juntas.",
    "image": "/adesivo_de_silicone_tytan_standard.webp",
    "rating": 0,
    "specs": [
      "Marca: Tytan",
      "Tipo: Acético",
      "Cor: Branco/Incolor"
    ],
    "applications": [
      "Material ou acessório complementar conforme a aplicação indicada para o modelo."
    ],
    "whatIsIt": "Adesivo de Silicone Tytan Professional é um item do catálogo KY na categoria Diversos. Material ou acessório complementar conforme a aplicação indicada para o modelo.",
    "selectionCriteria": "Informe o uso pretendido e confira dimensões, condições de exposição e instruções do fabricante.",
    "compatibility": "A compatibilidade varia conforme o modelo e a aplicação. Confirme a especificação antes da instalação.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Adesivo de Silicone Tytan Professional?",
        "answer": "Informe o uso pretendido e confira dimensões, condições de exposição e instruções do fabricante. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe1",
    "category": "Diversos",
    "name": "Arame Galvanizado BWG20",
    "description": "Arame galvanizado flexível para amarrações em estruturas de drywall.",
    "image": "/arame_galvanizado_bwg20.webp",
    "rating": 0,
    "specs": [
      "Bitola: BWG20 (0,89mm)",
      "Material: Aço Zincado",
      "Flexibilidade: Alta"
    ],
    "applications": [
      "Material ou acessório complementar conforme a aplicação indicada para o modelo."
    ],
    "whatIsIt": "Arame Galvanizado BWG20 é um item do catálogo KY na categoria Diversos. Material ou acessório complementar conforme a aplicação indicada para o modelo.",
    "selectionCriteria": "Informe o uso pretendido e confira dimensões, condições de exposição e instruções do fabricante.",
    "compatibility": "A compatibilidade varia conforme o modelo e a aplicação. Confirme a especificação antes da instalação.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Arame Galvanizado BWG20?",
        "answer": "Informe o uso pretendido e confira dimensões, condições de exposição e instruções do fabricante. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe2",
    "category": "Diversos",
    "name": "Arame Galvanizado BWG10",
    "description": "Arame galvanizado robusto para suspensões e cargas maiores.",
    "image": "/arame_galvanizado_bwg10.webp",
    "rating": 0,
    "specs": [
      "Bitola: BWG10 (3,40mm)",
      "Embalagem: Rolo 5kg"
    ],
    "applications": [
      "Material ou acessório complementar conforme a aplicação indicada para o modelo."
    ],
    "whatIsIt": "Arame Galvanizado BWG10 é um item do catálogo KY na categoria Diversos. Material ou acessório complementar conforme a aplicação indicada para o modelo.",
    "selectionCriteria": "Informe o uso pretendido e confira dimensões, condições de exposição e instruções do fabricante.",
    "compatibility": "A compatibilidade varia conforme o modelo e a aplicação. Confirme a especificação antes da instalação.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Arame Galvanizado BWG10?",
        "answer": "Informe o uso pretendido e confira dimensões, condições de exposição e instruções do fabricante. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe3",
    "category": "Parafusos",
    "name": "Bucha de Nylon S6/S8",
    "description": "Bucha de expansão para fixação em alvenaria e concreto.",
    "image": "/bucha_nylon.webp",
    "rating": 0,
    "specs": [
      "Material: Nylon Virgem",
      "Quantidade: 100/200 unidades",
      "Uso: Parede Maciça"
    ],
    "applications": [
      "Fixação de componentes em sistemas de construção a seco."
    ],
    "whatIsIt": "Bucha de Nylon S6/S8 é um item do catálogo KY na categoria Parafusos. Fixação de componentes em sistemas de construção a seco.",
    "selectionCriteria": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão.",
    "compatibility": "A fixação depende do material base e da composição do sistema. Não selecione um parafuso apenas pelo comprimento.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Bucha de Nylon S6/S8?",
        "answer": "Verifique tipo de ponta, cabeça, comprimento, espessura do suporte e proteção contra corrosão. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe4",
    "category": "Perfis",
    "name": "Cantoneira L 25x30",
    "description": "Cantoneira metálica lisa para proteção de cantos internos e arremates.",
    "image": "/cantoneira.jpg",
    "rating": 0,
    "specs": [
      "Material: Aço Galvanizado",
      "Uso: Arremates",
      "Comprimento: 3000mm"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Cantoneira L 25x30 é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Cantoneira L 25x30?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe5",
    "category": "Perfis",
    "name": "Cantoneira Perfurada de Alumínio/Aço",
    "description": "Reforço de canto com perfurações para ancoragem química da massa.",
    "image": "/cantoneira_perfurada.webp",
    "rating": 0,
    "specs": [
      "Tipo: Perfurada",
      "Uso: Proteção de Quinas",
      "Acabamento: Invisível"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Cantoneira Perfurada de Alumínio/Aço é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Cantoneira Perfurada de Alumínio/Aço?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe6",
    "category": "Perfis",
    "name": "Cantoneira PVC com Tela de Fibra",
    "description": "Cantoneira técnica para sistemas de fachada e reboco fino.",
    "image": "/cantoneira_pvc_com_tela.webp",
    "rating": 0,
    "specs": [
      "Material: PVC + Fibra de Vidro",
      "Uso: Externo/EIFS"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Cantoneira PVC com Tela de Fibra é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Cantoneira PVC com Tela de Fibra?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe7",
    "category": "Perfis",
    "name": "Cantoneira Branca para Forro Modular",
    "description": "Cantoneira com pintura eletrostática para acabamento de forros aparentes.",
    "image": "/cantoneira_branca.jpeg",
    "rating": 0,
    "specs": [
      "Cor: Branco Neve",
      "Acabamento: Pintura Epóxi",
      "Uso: Perimetral"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Cantoneira Branca para Forro Modular é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Cantoneira Branca para Forro Modular?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe8",
    "category": "Perfis",
    "name": "Tabica Lisa Zincada",
    "description": "Perfil para forro dilatado (\"flutuante\") com efeito estético moderno.",
    "image": "/tabica_lisa_galvanizada.webp",
    "rating": 0,
    "specs": [
      "Material: Aço Zincado",
      "Tipo: Lisa",
      "Funcionalidade: Dilatação"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Tabica Lisa Zincada é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Tabica Lisa Zincada?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe9",
    "category": "Perfis",
    "name": "Tabica Branca Pronta",
    "description": "Tabica com pintura branca de fábrica para agilidade total na obra.",
    "image": "/tabica_branca.jpg",
    "rating": 0,
    "specs": [
      "Cor: Branco",
      "Acabamento: Pré-pintado",
      "Uso: Decorativo"
    ],
    "applications": [
      "Composição de estruturas ou apoios conforme o perfil especificado."
    ],
    "whatIsIt": "Tabica Branca Pronta é um item do catálogo KY na categoria Perfis. Composição de estruturas ou apoios conforme o perfil especificado.",
    "selectionCriteria": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga.",
    "compatibility": "Perfis de drywall não substituem perfis estruturais de Steel Frame. O dimensionamento deve ser definido pelo responsável técnico.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Tabica Branca Pronta?",
        "answer": "Confira seção, espessura, revestimento, comprimento e função no projeto. A largura sozinha não define a capacidade de carga. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe10",
    "category": "Ferragens",
    "name": "Emenda para Perfil F530",
    "description": "Acessório de união para continuidade estrutural de perfis canaleta.",
    "image": "/emenda_para_f530.jpg",
    "rating": 0,
    "specs": [
      "Material: Aço Galvanizado",
      "Uso: Perfil F530",
      "Instalação: Encaixe"
    ],
    "applications": [
      "Acessório de montagem, acabamento ou ferramenta conforme o modelo."
    ],
    "whatIsIt": "Emenda para Perfil F530 é um item do catálogo KY na categoria Ferragens. Acessório de montagem, acabamento ou ferramenta conforme o modelo.",
    "selectionCriteria": "Confirme medidas, material, encaixe e finalidade antes da compra.",
    "compatibility": "Verifique a compatibilidade com o suporte ou equipamento e respeite as instruções de uso e segurança do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Emenda para Perfil F530?",
        "answer": "Confirme medidas, material, encaixe e finalidade antes da compra. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe11",
    "category": "Ferragens",
    "name": "Plaina Manual para Drywall Plaster",
    "description": "Ferramenta para ajuste de bordas e chanfros em chapas de gesso.",
    "image": "/plaina_para_drywall_plaster.webp",
    "rating": 0,
    "specs": [
      "Marca: Plaster",
      "Tipo: Surform",
      "Corpo: Metálico/Plástico"
    ],
    "applications": [
      "Acessório de montagem, acabamento ou ferramenta conforme o modelo."
    ],
    "whatIsIt": "Plaina Manual para Drywall Plaster é um item do catálogo KY na categoria Ferragens. Acessório de montagem, acabamento ou ferramenta conforme o modelo.",
    "selectionCriteria": "Confirme medidas, material, encaixe e finalidade antes da compra.",
    "compatibility": "Verifique a compatibilidade com o suporte ou equipamento e respeite as instruções de uso e segurança do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Plaina Manual para Drywall Plaster?",
        "answer": "Confirme medidas, material, encaixe e finalidade antes da compra. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe12",
    "category": "Ferragens",
    "name": "Lâmina de Reposição para Plaina",
    "description": "Lâmina de aço temperado para substituição em plainas Plaster.",
    "image": "/lamina_para_plaina_plaster.webp",
    "rating": 0,
    "specs": [
      "Material: Aço Carbono"
    ],
    "applications": [
      "Acessório de montagem, acabamento ou ferramenta conforme o modelo."
    ],
    "whatIsIt": "Lâmina de Reposição para Plaina é um item do catálogo KY na categoria Ferragens. Acessório de montagem, acabamento ou ferramenta conforme o modelo.",
    "selectionCriteria": "Confirme medidas, material, encaixe e finalidade antes da compra.",
    "compatibility": "Verifique a compatibilidade com o suporte ou equipamento e respeite as instruções de uso e segurança do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Lâmina de Reposição para Plaina?",
        "answer": "Confirme medidas, material, encaixe e finalidade antes da compra. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  },
  {
    "id": "fe13",
    "category": "Ferragens",
    "name": "Bits Phillips PH2 Ciser 25mm",
    "description": "Ponteira magnética para parafusadeiras.",
    "image": "/bits_ponta_phillips_25mm.webp",
    "rating": 0,
    "specs": [
      "Tipo: Phillips PH2"
    ],
    "applications": [
      "Acessório de montagem, acabamento ou ferramenta conforme o modelo."
    ],
    "whatIsIt": "Bits Phillips PH2 Ciser 25mm é um item do catálogo KY na categoria Ferragens. Acessório de montagem, acabamento ou ferramenta conforme o modelo.",
    "selectionCriteria": "Confirme medidas, material, encaixe e finalidade antes da compra.",
    "compatibility": "Verifique a compatibilidade com o suporte ou equipamento e respeite as instruções de uso e segurança do fabricante.",
    "faq": [
      {
        "question": "O que conferir antes de comprar Bits Phillips PH2 Ciser 25mm?",
        "answer": "Confirme medidas, material, encaixe e finalidade antes da compra. Envie a referência e a quantidade à equipe KY para confirmar a versão disponível."
      },
      {
        "question": "Onde consultar medidas, consumo e instalação?",
        "answer": "Solicite a ficha técnica atual do fabricante para a referência escolhida. Embalagem, rendimento e condições de uso podem variar entre versões."
      }
    ]
  }
];

export const CIC_LOCATIONS = {
  main: 'Cidade Industrial de Curitiba',
  divisions: ['CIC Norte', 'CIC Central', 'CIC Sul'],
  vilas: [
    'Vila Nossa Senhora da Luz',
    'Vila Verde',
    'Vila Barigui',
    'Vila Reno',
    'Vila Audi',
    'Vila Caiuá',
    'Conjunto Caiuá',
    'Conjunto Parigot de Souza',
    'Vila Sabará',
    'Vila Tecnológica',
    'Vila São José',
    'Vila São Pedro',
    'Vila Osternack',
    'Vila Gabineto',
    'Vila Pompéia',
    'Vila União'
  ],
  areas: [
    'Área Industrial CIC',
    'Polo Industrial CIC',
    'Distrito Industrial CIC',
    'Parque Industrial CIC'
  ]
};

export const NEIGHBORHOODS = [
  "Abranches", "Água Verde", "Ahú", "Alto Boqueirão", "Alto da Glória", "Alto da XV", "Atuba", "Augusta",
  "Bacacheri", "Bairro Alto", "Barreirinha", "Batel", "Bigorrilho", "Boa Vista", "Bom Retiro", "Boqueirão",
  "Butiatuvinha", "Cabral", "Cachoeira", "Cajuru", "Campina do Siqueira", "Campo Comprido", "Campo de Santana",
  "Capão da Imbuia", "Capão Raso", "Cascatinha", "Centro", "Centro Cívico", "Champagnat", "CIC",
  "Conjunto Caiuá", "Conjunto Parigot de Souza",
  "Cristo Rei", "Fanny", "Fazendinha", "Ganchinho", "Guabirotuba", "Guaíra", "Hauer", "Hugo Lange",
  "Jardim Botânico", "Jardim das Américas", "Jardim Social", "Juvevê", "Lamenha Pequena", "Lindoia",
  "Mercês", "Mossunguê", "Novo Mundo", "Orleans", "Parolin", "Pascoa", "Pilarzinho", "Pinheirinho",
  "Portão", "Prado Velho", "Rebouças", "Riviera", "Santa Cândida", "Santa Felicidade", "Santa Quitéria",
  "Santo Inácio", "São Braz", "São Francisco", "São João", "São Lourenco", "Seminário", "Sítio Cercado",
  "Taboão", "Tarumã", "Tatuquara", "Tingui", "Uberaba", "Umbará",
  "Vila Audi", "Vila Barigui", "Vila Caiuá", "Vila Gabineto", "Vila Izabel", "Vila Nossa Senhora da Luz",
  "Vila Osternack", "Vila Pompéia", "Vila Reno", "Vila Sabará", "Vila São José", "Vila São Pedro",
  "Vila Tecnológica", "Vila União", "Vila Verde", "Vista Alegre", "Xaxim"
];

export const ALL_CIC_LOCATIONS = [
  CIC_LOCATIONS.main
];


// Expansão de área (Omar, 11/12/2026) — leva 1: bairros populares/conhecidos e de nome de terminal
// em Curitiba, bairros mais conhecidos das cidades da RMC e cidades da RMC que ainda faltavam.
// Cada localidade tem contexto próprio (sem página duplicada só trocando o nome).
export interface ExpansionLocation { slug: string; name: string; place: string; context: string; focus: string; }
export const EXPANSION_LOCATIONS: ExpansionLocation[] = [
  { slug: 'ecoville', name: 'Ecoville', place: 'no Ecoville (Mossunguê), em Curitiba', context: 'O Ecoville é o nome popular da região do Mossunguê, na zona oeste de Curitiba, conhecida pelos condomínios e edifícios residenciais e comerciais. Reformas de apartamentos, salas comerciais e divisórias internas são demandas frequentes de quem procura materiais de construção a seco na região.', focus: 'divisórias, forros e reformas internas em edifícios residenciais e comerciais' },
  { slug: 'carmo', name: 'Carmo', place: 'no Carmo, em Curitiba', context: 'O Carmo é conhecido pelo terminal de ônibus que leva o seu nome, referência de mobilidade para moradores da zona leste/sudeste de Curitiba. Quem reforma ou amplia imóveis na região costuma buscar chapas, perfis e isolamentos com entrega programada para não travar o cronograma da obra.', focus: 'paredes de drywall, forros e ampliações residenciais e comerciais' },
  { slug: 'centenario', name: 'Centenário', place: 'no Centenário, em Curitiba', context: 'O Centenário é uma região popular da zona leste de Curitiba, também conhecida pelo terminal de ônibus homônimo. Casas em ampliação, comércios de bairro e reformas internas geram procura constante por materiais de drywall e estruturas leves.', focus: 'ampliações, divisórias de comércio e forros residenciais' },
  { slug: 'vila-oficinas', name: 'Vila Oficinas', place: 'na Vila Oficinas, em Curitiba', context: 'A Vila Oficinas, na região do Cajuru, é conhecida pelo terminal Vila Oficinas e pela proximidade com a loja da KY na BR-277. Para obras na vila e arredores, a retirada na loja ou a entrega de curta distância costumam ser consultadas junto com a lista de materiais.', focus: 'reformas residenciais, forros e paredes internas perto da loja do Cajuru' },
  { slug: 'sao-miguel', name: 'São Miguel', place: 'no São Miguel, em Curitiba', context: 'O São Miguel é um dos bairros oficiais da regional da Cidade Industrial de Curitiba (CIC), área de moradias e atividades industriais. Galpões, escritórios e residências da região demandam fechamentos, forros e divisórias em construção a seco.', focus: 'fechamentos de galpões, escritórios e moradias na região da CIC' },
  { slug: 'caximba', name: 'Caximba', place: 'na Caximba, em Curitiba', context: 'A Caximba é um bairro oficial da regional do Tatuquara, no extremo sul de Curitiba, com perfil residencial em crescimento. Construções novas, ampliações e reformas de casas são o contexto mais comum de quem cota materiais de drywall e steel frame na região.', focus: 'casas novas, ampliações e reformas residenciais no sul de Curitiba' },
  { slug: 'afonso-pena-sao-jose-dos-pinhais', name: 'Afonso Pena', place: 'no Afonso Pena, em São José dos Pinhais', context: 'O Afonso Pena é um dos bairros mais conhecidos de São José dos Pinhais, com terminal de ônibus integrado e forte presença residencial e comercial. A região concentra reformas, lojas e serviços que utilizam divisórias e forros de drywall.', focus: 'divisórias comerciais, forros e reformas residenciais em São José dos Pinhais' },
  { slug: 'guatupe-sao-jose-dos-pinhais', name: 'Guatupê', place: 'no Guatupê, em São José dos Pinhais', context: 'O Guatupê é um bairro tradicional de São José dos Pinhais, com moradias e comércios locais. Ampliações de casas, criação de novos cômodos e forros são pedidos típicos de quem busca materiais de construção a seco na região.', focus: 'novos cômodos, forros e ampliações de casas' },
  { slug: 'sao-marcos-sao-jose-dos-pinhais', name: 'São Marcos', place: 'no São Marcos, em São José dos Pinhais', context: 'O São Marcos é uma região residencial conhecida de São José dos Pinhais. Reformas internas, paredes divisórias e isolamento entre ambientes aparecem com frequência nas cotações de materiais para obras no bairro.', focus: 'paredes divisórias, isolamento e reformas internas' },
  { slug: 'parque-da-fonte-sao-jose-dos-pinhais', name: 'Parque da Fonte', place: 'no Parque da Fonte, em São José dos Pinhais', context: 'O Parque da Fonte está entre os bairros mais populosos e conhecidos de São José dos Pinhais. A demanda local mistura moradias, comércios e serviços, com uso recorrente de forros, divisórias e fechamentos em drywall.', focus: 'forros, divisórias e fechamentos para moradias e comércios' },
  { slug: 'guaraituba-colombo', name: 'Guaraituba', place: 'no Guaraituba, em Colombo', context: 'O Guaraituba é um dos bairros mais conhecidos de Colombo, com terminal de ônibus integrado que atende grande parte da população local. Casas, comércios e reformas na região movimentam a procura por chapas, perfis e massas para drywall.', focus: 'reformas de casas e comércios e forros de drywall em Colombo' },
  { slug: 'maracana-colombo', name: 'Maracanã', place: 'no Maracanã, em Colombo', context: 'O Maracanã, em Colombo, é conhecido pelo terminal de ônibus de mesmo nome, um dos mais movimentados da Região Metropolitana. O entorno reúne moradias e comércio intenso, contexto típico de obras rápidas em construção a seco.', focus: 'lojas, divisórias comerciais e reformas residenciais' },
  { slug: 'alto-maracana-colombo', name: 'Alto Maracanã', place: 'no Alto Maracanã, em Colombo', context: 'O Alto Maracanã é uma região residencial conhecida de Colombo, vizinha ao Maracanã. Ampliações, novos cômodos e troca de forros são demandas comuns de quem cota materiais de drywall na região.', focus: 'ampliações, novos cômodos e forros residenciais' },
  { slug: 'weissopolis-pinhais', name: 'Weissópolis', place: 'no Weissópolis, em Pinhais', context: 'O Weissópolis é um bairro tradicional e conhecido de Pinhais, com perfil residencial e comercial. Reformas de casas e lojas, divisórias e forros de drywall estão entre os usos mais procurados na região.', focus: 'reformas residenciais e comerciais e divisórias internas' },
  { slug: 'vargem-grande-pinhais', name: 'Vargem Grande', place: 'na Vargem Grande, em Pinhais', context: 'A Vargem Grande é uma região conhecida de Pinhais, com moradias e áreas em desenvolvimento. Construções e ampliações na região frequentemente avaliam steel frame e drywall pela rapidez de montagem e obra mais limpa.', focus: 'construções novas, ampliações e fechamentos leves' },
  { slug: 'guarituba-piraquara', name: 'Guarituba', place: 'no Guarituba, em Piraquara', context: 'O Guarituba é um dos bairros mais conhecidos e populosos de Piraquara. Moradias em reforma ou ampliação e pequenos comércios formam o contexto mais comum das cotações de materiais de construção a seco na região.', focus: 'reformas e ampliações de moradias e pequenos comércios' },
  { slug: 'nacoes-fazenda-rio-grande', name: 'Nações', place: 'no Nações, em Fazenda Rio Grande', context: 'O Nações é um bairro conhecido de Fazenda Rio Grande, cidade que cresceu com novos loteamentos e moradias. Casas novas e ampliações na região demandam forros, paredes internas e, em alguns projetos, estrutura em steel frame.', focus: 'casas novas, forros e paredes internas' },
  { slug: 'eucaliptos-fazenda-rio-grande', name: 'Eucaliptos', place: 'no Eucaliptos, em Fazenda Rio Grande', context: 'O Eucaliptos é uma região residencial conhecida de Fazenda Rio Grande. Reformas, criação de cômodos e forros de drywall são pedidos frequentes de quem constrói ou amplia na região.', focus: 'novos cômodos, forros e reformas residenciais' },
  { slug: 'lapa', name: 'Lapa', place: 'na Lapa', context: 'A Lapa é uma cidade histórica da Região Metropolitana de Curitiba, com centro preservado, moradias, comércios e atividades rurais no entorno. Reformas que pedem obra limpa e rápida, além de construções novas, são o contexto de uso de drywall e steel frame na cidade.', focus: 'reformas, comércios e construções novas na Lapa e região' },
  { slug: 'mandirituba', name: 'Mandirituba', place: 'em Mandirituba', context: 'Mandirituba, ao sul de Curitiba, reúne moradias, comércios e propriedades rurais. Ampliações de casas, galpões e fechamentos leves aparecem entre as demandas de materiais de construção a seco na cidade.', focus: 'ampliações, galpões e fechamentos leves' },
  { slug: 'contenda', name: 'Contenda', place: 'em Contenda', context: 'Contenda é uma cidade da Região Metropolitana com perfil residencial, comercial e rural. Quem constrói ou reforma na cidade costuma comparar materiais de drywall e steel frame considerando transporte e prazo de entrega a partir de Curitiba.', focus: 'casas, comércios e ampliações com entrega programada' },
  { slug: 'balsa-nova', name: 'Balsa Nova', place: 'em Balsa Nova', context: 'Balsa Nova, a oeste de Curitiba, tem moradias, comércios e áreas rurais. Reformas internas, forros e estruturas leves para ampliações são usos típicos dos materiais de construção a seco na cidade.', focus: 'reformas internas, forros e ampliações' },
  { slug: 'tijucas-do-sul', name: 'Tijucas do Sul', place: 'em Tijucas do Sul', context: 'Tijucas do Sul, ao sul da Região Metropolitana, combina área urbana e propriedades rurais e de lazer. Casas, chácaras e comércios da cidade demandam forros, divisórias e fechamentos com planejamento de entrega.', focus: 'casas, chácaras e comércios com entrega programada' },
  { slug: 'quitandinha', name: 'Quitandinha', place: 'em Quitandinha', context: 'Quitandinha é uma cidade do sul da Região Metropolitana de Curitiba, com moradias, comércios e atividades rurais. Construções e reformas na cidade avaliam drywall e steel frame pela montagem rápida e pelo menor entulho.', focus: 'construções e reformas residenciais e comerciais' },
  // Leva 2 (12/12/2026): bairros de Araucária, Campo Largo, Almirante Tamandaré, Campina Grande do Sul, Pinhais, Fazenda Rio Grande e Colombo + cidades Piên, Rio Negro, Campo do Tenente, Agudos do Sul e Bocaiúva do Sul.
  { slug: 'costeira-araucaria', name: 'Costeira', place: 'no Costeira, em Araucária', context: 'O Costeira é um dos bairros mais conhecidos de Araucária, com moradias, comércios e serviços ao longo das vias que ligam o bairro ao centro da cidade. Reformas de casas e lojas, divisórias e forros de drywall aparecem com frequência nas cotações de quem constrói na região.', focus: 'divisórias comerciais, forros e reformas residenciais em Araucária' },
  { slug: 'fazenda-velha-araucaria', name: 'Fazenda Velha', place: 'no Fazenda Velha, em Araucária', context: 'O Fazenda Velha é uma região tradicional e populosa de Araucária, com perfil residencial e comércio de bairro. Ampliações, novos cômodos e troca de forros são demandas comuns de quem cota materiais de construção a seco no bairro.', focus: 'ampliações, novos cômodos e forros residenciais' },
  { slug: 'capela-velha-araucaria', name: 'Capela Velha', place: 'no Capela Velha, em Araucária', context: 'O Capela Velha, em Araucária, reúne moradias e atividades ligadas ao entorno industrial da cidade. Fechamentos, escritórios e reformas internas em drywall e estruturas leves são usos típicos dos materiais na região.', focus: 'fechamentos, escritórios e reformas internas' },
  { slug: 'iguacu-araucaria', name: 'Iguaçu', place: 'no Iguaçu, em Araucária', context: 'O Iguaçu é um bairro conhecido de Araucária, próximo a áreas residenciais e industriais. Casas em reforma ou ampliação e pequenos comércios formam o contexto mais comum das cotações de chapas, perfis e massas para drywall.', focus: 'reformas de casas, pequenos comércios e forros' },
  { slug: 'ferraria-campo-largo', name: 'Ferraria', place: 'no Ferraria, em Campo Largo', context: 'O Ferraria é uma das regiões mais conhecidas de Campo Largo, com moradias, comércios e acesso pelas rodovias que cortam a cidade. Construções novas, ampliações e reformas internas movimentam a procura por drywall e steel frame na região.', focus: 'casas novas, ampliações e reformas internas em Campo Largo' },
  { slug: 'rondinha-campo-largo', name: 'Rondinha', place: 'no Rondinha, em Campo Largo', context: 'O Rondinha é um bairro tradicional de Campo Largo, com perfil residencial e comércio local. Forros, paredes divisórias e isolamento entre ambientes estão entre os pedidos frequentes de quem reforma no bairro.', focus: 'forros, divisórias e isolamento entre ambientes' },
  { slug: 'itaqui-campo-largo', name: 'Itaqui', place: 'no Itaqui, em Campo Largo', context: 'O Itaqui, em Campo Largo, combina moradias, comércios e áreas em desenvolvimento. Obras que buscam rapidez e menos entulho avaliam drywall e steel frame para ampliações e fechamentos leves.', focus: 'ampliações e fechamentos leves com obra rápida' },
  { slug: 'cachoeira-almirante-tamandare', name: 'Cachoeira', place: 'no Cachoeira, em Almirante Tamandaré', context: 'O Cachoeira é um dos bairros mais conhecidos de Almirante Tamandaré, com forte presença residencial e comércio de bairro. Reformas, novos cômodos e forros de drywall são demandas recorrentes de quem constrói na região.', focus: 'reformas, novos cômodos e forros em Almirante Tamandaré' },
  { slug: 'tranqueira-almirante-tamandare', name: 'Tranqueira', place: 'no Tranqueira, em Almirante Tamandaré', context: 'O Tranqueira é uma região conhecida de Almirante Tamandaré, com moradias e serviços locais. Ampliações de casas e divisórias internas em construção a seco aparecem com frequência nas cotações da região.', focus: 'ampliações de casas e divisórias internas' },
  { slug: 'lamenha-grande-almirante-tamandare', name: 'Lamenha Grande', place: 'no Lamenha Grande, em Almirante Tamandaré', context: 'O Lamenha Grande, em Almirante Tamandaré, tem perfil residencial e áreas mais espaçadas. Construções, ampliações e forros com planejamento de entrega a partir de Curitiba são o contexto típico de uso dos materiais.', focus: 'construções, ampliações e forros com entrega programada' },
  { slug: 'jardim-paulista-campina-grande-do-sul', name: 'Jardim Paulista', place: 'no Jardim Paulista, em Campina Grande do Sul', context: 'O Jardim Paulista é um dos bairros mais conhecidos de Campina Grande do Sul, com moradias e comércio local. Reformas internas, divisórias e forros de drywall estão entre os usos mais procurados na região.', focus: 'reformas internas, divisórias e forros' },
  { slug: 'maria-antonieta-pinhais', name: 'Maria Antonieta', place: 'no Maria Antonieta, em Pinhais', context: 'O Maria Antonieta é um bairro tradicional de Pinhais, com moradias e comércios de bairro. Ampliações, criação de cômodos e forros são pedidos típicos de quem busca materiais de drywall na região.', focus: 'novos cômodos, forros e ampliações' },
  { slug: 'pineville-pinhais', name: 'Pineville', place: 'no Pineville, em Pinhais', context: 'O Pineville é uma região residencial conhecida de Pinhais. Reformas de casas, paredes divisórias e isolamento acústico entre ambientes aparecem com frequência nas cotações de materiais para obras no bairro.', focus: 'paredes divisórias, isolamento e reformas de casas' },
  { slug: 'alto-taruma-pinhais', name: 'Alto Tarumã', place: 'no Alto Tarumã, em Pinhais', context: 'O Alto Tarumã, em Pinhais, reúne moradias e serviços em área de crescimento da cidade. Construções e ampliações na região frequentemente avaliam steel frame e drywall pela rapidez de montagem.', focus: 'construções novas, ampliações e fechamentos leves' },
  { slug: 'emiliano-perneta-pinhais', name: 'Emiliano Perneta', place: 'no Emiliano Perneta, em Pinhais', context: 'O Emiliano Perneta é um bairro conhecido de Pinhais, com perfil residencial e comercial. Divisórias de lojas, forros e reformas internas em drywall são demandas comuns de quem cota materiais na região.', focus: 'divisórias comerciais, forros e reformas internas' },
  { slug: 'gralha-azul-fazenda-rio-grande', name: 'Gralha Azul', place: 'no Gralha Azul, em Fazenda Rio Grande', context: 'O Gralha Azul é um bairro conhecido de Fazenda Rio Grande, cidade que cresceu com novos loteamentos e moradias. Casas novas, ampliações e forros de drywall movimentam a procura por materiais de construção a seco.', focus: 'casas novas, ampliações e forros' },
  { slug: 'iguacu-fazenda-rio-grande', name: 'Iguaçu', place: 'no Iguaçu, em Fazenda Rio Grande', context: 'O Iguaçu, em Fazenda Rio Grande, é uma região residencial em desenvolvimento. Reformas, novos cômodos e estruturas leves para ampliações são usos típicos de drywall e steel frame no bairro.', focus: 'reformas, novos cômodos e ampliações leves' },
  { slug: 'sao-gabriel-colombo', name: 'São Gabriel', place: 'no São Gabriel, em Colombo', context: 'O São Gabriel é um bairro conhecido de Colombo, com moradias e comércio local. Forros, divisórias e reformas residenciais e comerciais em drywall aparecem com frequência nas cotações da região.', focus: 'forros, divisórias e reformas em Colombo' },
  { slug: 'roca-grande-colombo', name: 'Roça Grande', place: 'no Roça Grande, em Colombo', context: 'O Roça Grande é uma região tradicional de Colombo, com perfil residencial e áreas mais espaçadas. Ampliações, construções novas e forros com entrega programada são demandas comuns de quem constrói no bairro.', focus: 'ampliações, construções novas e forros' },
  { slug: 'pien', name: 'Piên', place: 'em Piên', context: 'Piên é uma cidade do sul da Região Metropolitana de Curitiba, com moradias, comércios e atividades rurais e industriais no entorno. Construções e reformas na cidade avaliam drywall e steel frame pela montagem rápida e pelo menor entulho, com transporte planejado a partir de Curitiba.', focus: 'construções e reformas com entrega programada' },
  { slug: 'rio-negro', name: 'Rio Negro', place: 'em Rio Negro', context: 'Rio Negro, no limite sul da Região Metropolitana, reúne moradias, comércios e serviços. Reformas internas, forros, divisórias comerciais e ampliações em estrutura leve são o contexto de uso dos materiais de construção a seco na cidade.', focus: 'reformas, forros e divisórias comerciais' },
  { slug: 'campo-do-tenente', name: 'Campo do Tenente', place: 'em Campo do Tenente', context: 'Campo do Tenente é uma cidade da Região Metropolitana com perfil residencial, comercial e rural. Quem constrói ou reforma na cidade costuma comparar materiais de drywall e steel frame considerando transporte e prazo de entrega.', focus: 'casas, comércios e ampliações com entrega programada' },
  { slug: 'agudos-do-sul', name: 'Agudos do Sul', place: 'em Agudos do Sul', context: 'Agudos do Sul, ao sul de Curitiba, combina área urbana, moradias e propriedades rurais. Ampliações de casas, galpões e fechamentos leves aparecem entre as demandas de materiais de construção a seco na cidade.', focus: 'ampliações, galpões e fechamentos leves' },
  { slug: 'bocaiuva-do-sul', name: 'Bocaiúva do Sul', place: 'em Bocaiúva do Sul', context: 'Bocaiúva do Sul é uma cidade do norte da Região Metropolitana, com moradias, comércios e atividades rurais. Reformas, forros e construções novas com planejamento de entrega são usos típicos de drywall e steel frame na cidade.', focus: 'reformas, forros e construções novas' },
  // Leva 3 (13/12/2026): bairros restantes de SJP/Colombo/Piraquara/Quatro Barras/Campo Magro/Campina Grande do Sul/Itaperuçu/Rio Branco do Sul, vilas populares de Curitiba e cidades RMC restantes.
  { slug: 'cidade-jardim-sao-jose-dos-pinhais', name: 'Cidade Jardim', place: 'no Cidade Jardim, em São José dos Pinhais', context: 'O Cidade Jardim é um bairro conhecido de São José dos Pinhais, com moradias, comércios e serviços próximos às vias de ligação com Curitiba. Reformas internas, divisórias e forros de drywall aparecem com frequência nas cotações de quem constrói na região.', focus: 'divisórias, forros e reformas residenciais e comerciais' },
  { slug: 'cruzeiro-sao-jose-dos-pinhais', name: 'Cruzeiro', place: 'no Cruzeiro, em São José dos Pinhais', context: 'O Cruzeiro, em São José dos Pinhais, reúne moradias e comércio de bairro em área consolidada da cidade. Ampliações, novos cômodos e troca de forros são demandas comuns de quem cota materiais de construção a seco.', focus: 'ampliações, novos cômodos e forros' },
  { slug: 'ipe-sao-jose-dos-pinhais', name: 'Ipê', place: 'no Ipê, em São José dos Pinhais', context: 'O Ipê é uma região residencial conhecida de São José dos Pinhais. Paredes divisórias, isolamento entre ambientes e reformas internas em drywall estão entre os usos mais procurados no bairro.', focus: 'paredes divisórias, isolamento e reformas internas' },
  { slug: 'costeira-sao-jose-dos-pinhais', name: 'Costeira', place: 'no Costeira, em São José dos Pinhais', context: 'O Costeira, em São José dos Pinhais, combina moradias, comércios e serviços. Forros, divisórias comerciais e fechamentos leves movimentam a procura por chapas, perfis e massas para drywall.', focus: 'forros, divisórias comerciais e fechamentos' },
  { slug: 'aristocrata-sao-jose-dos-pinhais', name: 'Aristocrata', place: 'no Aristocrata, em São José dos Pinhais', context: 'O Aristocrata é um bairro conhecido de São José dos Pinhais, com perfil residencial e comércio local. Reformas de casas, criação de cômodos e forros são pedidos típicos de quem busca materiais de drywall na região.', focus: 'reformas de casas, novos cômodos e forros' },
  { slug: 'rio-pequeno-sao-jose-dos-pinhais', name: 'Rio Pequeno', place: 'no Rio Pequeno, em São José dos Pinhais', context: 'O Rio Pequeno, em São José dos Pinhais, tem moradias e áreas em desenvolvimento. Construções novas e ampliações frequentemente avaliam steel frame e drywall pela rapidez de montagem e obra mais limpa.', focus: 'construções novas, ampliações e fechamentos leves' },
  { slug: 'borda-do-campo-sao-jose-dos-pinhais', name: 'Borda do Campo', place: 'no Borda do Campo, em São José dos Pinhais', context: 'O Borda do Campo é uma região conhecida de São José dos Pinhais, com moradias e serviços locais. Ampliações, forros e divisórias internas em construção a seco aparecem com frequência nas cotações do bairro.', focus: 'ampliações, forros e divisórias internas' },
  { slug: 'fatima-colombo', name: 'Fátima', place: 'no Fátima, em Colombo', context: 'O Fátima é um bairro conhecido de Colombo, com moradias e comércio de bairro. Reformas residenciais, forros e divisórias de drywall são demandas recorrentes de quem constrói na região.', focus: 'reformas, forros e divisórias em Colombo' },
  { slug: 'osasco-colombo', name: 'Osasco', place: 'no Osasco, em Colombo', context: 'O Osasco, em Colombo, reúne moradias e serviços em área de crescimento da cidade. Casas em reforma ou ampliação e pequenos comércios formam o contexto mais comum das cotações de materiais de drywall.', focus: 'reformas de casas, pequenos comércios e forros' },
  { slug: 'menino-deus-quatro-barras', name: 'Menino Deus', place: 'no Menino Deus, em Quatro Barras', context: 'O Menino Deus é um bairro conhecido de Quatro Barras, cidade da Região Metropolitana cercada por áreas verdes. Construções, ampliações e forros com planejamento de entrega a partir de Curitiba são o contexto típico de uso dos materiais.', focus: 'construções, ampliações e forros com entrega programada' },
  { slug: 'borda-do-campo-quatro-barras', name: 'Borda do Campo', place: 'no Borda do Campo, em Quatro Barras', context: 'O Borda do Campo, em Quatro Barras, tem perfil residencial e áreas mais espaçadas. Reformas internas, divisórias e estruturas leves para ampliações são usos típicos de drywall e steel frame no bairro.', focus: 'reformas internas, divisórias e ampliações leves' },
  { slug: 'jardim-primavera-piraquara', name: 'Jardim Primavera', place: 'no Jardim Primavera, em Piraquara', context: 'O Jardim Primavera é uma região conhecida de Piraquara, com moradias e comércio local. Ampliações, novos cômodos e forros de drywall estão entre os pedidos frequentes de quem reforma no bairro.', focus: 'ampliações, novos cômodos e forros' },
  { slug: 'planta-deodoro-piraquara', name: 'Planta Deodoro', place: 'na Planta Deodoro, em Piraquara', context: 'A Planta Deodoro, em Piraquara, reúne moradias em área residencial da cidade. Reformas, divisórias internas e forros em construção a seco aparecem com frequência nas cotações da região.', focus: 'reformas, divisórias internas e forros' },
  { slug: 'jardim-schaffer-curitiba', name: 'Jardim Schaffer', place: 'no Jardim Schaffer, em Curitiba', context: 'O Jardim Schaffer é uma região popular conhecida de Curitiba, nome usado pelos moradores no dia a dia e nas linhas de ônibus da área. Reformas de casas, ampliações e forros de drywall são demandas comuns de quem cota materiais na região.', focus: 'reformas de casas, ampliações e forros em Curitiba' },
  { slug: 'bairro-novo-curitiba', name: 'Bairro Novo', place: 'no Bairro Novo, em Curitiba', context: 'O Bairro Novo, na região do Sítio Cercado, é um dos nomes populares mais conhecidos da zona sul de Curitiba, referência de moradia e comércio para grande parte da população local. Moradias em reforma ou ampliação e comércios de bairro movimentam a procura por chapas, perfis e massas para drywall.', focus: 'reformas e ampliações de moradias e comércios de bairro' },
  { slug: 'adrianopolis', name: 'Adrianópolis', place: 'em Adrianópolis', context: 'Adrianópolis é uma cidade do norte da Região Metropolitana de Curitiba, com moradias, comércios e atividades rurais. Construções e reformas na cidade avaliam drywall e steel frame com transporte planejado a partir de Curitiba.', focus: 'construções e reformas com entrega programada' },
  { slug: 'cerro-azul', name: 'Cerro Azul', place: 'em Cerro Azul', context: 'Cerro Azul, no norte da Região Metropolitana, combina área urbana e propriedades rurais. Ampliações de casas, galpões e fechamentos leves aparecem entre as demandas de materiais de construção a seco na cidade.', focus: 'ampliações, galpões e fechamentos leves' },
  { slug: 'doutor-ulysses', name: 'Doutor Ulysses', place: 'em Doutor Ulysses', context: 'Doutor Ulysses é uma cidade da Região Metropolitana com perfil residencial, comercial e rural. Quem constrói ou reforma na cidade costuma comparar materiais de drywall e steel frame considerando transporte e prazo de entrega.', focus: 'casas, comércios e ampliações com entrega programada' },
  { slug: 'tunas-do-parana', name: 'Tunas do Paraná', place: 'em Tunas do Paraná', context: 'Tunas do Paraná, ao norte de Curitiba, reúne moradias, comércios e áreas rurais. Reformas internas, forros e construções novas com planejamento de entrega são usos típicos de drywall e steel frame na cidade.', focus: 'reformas, forros e construções novas' },
  { slug: 'itaperucu-centro', name: 'Centro de Itaperuçu', place: 'no Centro, em Itaperuçu', context: 'O Centro de Itaperuçu concentra comércios e serviços da cidade, na Região Metropolitana de Curitiba. Divisórias comerciais, forros e reformas residenciais em drywall aparecem com frequência nas cotações da região.', focus: 'divisórias comerciais, forros e reformas' },
  { slug: 'rio-branco-do-sul-centro', name: 'Centro de Rio Branco do Sul', place: 'no Centro, em Rio Branco do Sul', context: 'O Centro de Rio Branco do Sul reúne comércio e serviços da cidade metropolitana. Forros, divisórias e reformas internas em construção a seco são demandas comuns de quem cota materiais na região.', focus: 'forros, divisórias e reformas internas' },
  { slug: 'campo-magro-centro', name: 'Centro de Campo Magro', place: 'no Centro, em Campo Magro', context: 'O Centro de Campo Magro, a oeste de Curitiba, concentra moradias, comércios e serviços. Construções novas, ampliações e forros de drywall movimentam a procura por materiais de construção a seco.', focus: 'casas novas, ampliações e forros' },
  { slug: 'sao-joao-batista-campo-magro', name: 'São João Batista', place: 'no São João Batista, em Campo Magro', context: 'O São João Batista é uma região conhecida de Campo Magro, com moradias e áreas em desenvolvimento. Reformas, novos cômodos e estruturas leves para ampliações são usos típicos de drywall e steel frame.', focus: 'reformas, novos cômodos e ampliações leves' },
  { slug: 'timoneira-campina-grande-do-sul', name: 'Timoneira', place: 'no Timoneira, em Campina Grande do Sul', context: 'O Timoneira, em Campina Grande do Sul, reúne moradias e serviços em área de crescimento. Ampliações, forros e divisórias internas aparecem com frequência nas cotações de materiais para obras no bairro.', focus: 'ampliações, forros e divisórias internas' },
  { slug: 'vila-sandra-curitiba', name: 'Vila Sandra', place: 'na Vila Sandra, em Curitiba', context: 'A Vila Sandra é uma região popular conhecida da zona sul de Curitiba, nome usado pelos moradores e nas linhas de ônibus da área. Casas em reforma ou ampliação e comércios de bairro movimentam a procura por chapas, perfis e massas para drywall.', focus: 'reformas e ampliações de casas e comércios de bairro' },
  { slug: 'vila-formosa-curitiba', name: 'Vila Formosa', place: 'na Vila Formosa, em Curitiba', context: 'A Vila Formosa, na região do Novo Mundo, é um nome popular conhecido dos moradores da zona sul de Curitiba. Novos cômodos, forros e divisórias internas em construção a seco aparecem com frequência nas cotações da região.', focus: 'novos cômodos, forros e divisórias internas' },
  { slug: 'vila-torres-curitiba', name: 'Vila Torres', place: 'na Vila Torres, em Curitiba', context: 'A Vila Torres é uma região popular conhecida próxima ao Centro de Curitiba, com moradias e serviços. Reformas internas rápidas, paredes divisórias e forros de drywall são demandas comuns de quem cota materiais na área.', focus: 'reformas internas, divisórias e forros' },
  { slug: 'vila-camargo-curitiba', name: 'Vila Camargo', place: 'na Vila Camargo, em Curitiba', context: 'A Vila Camargo, na região do Cajuru, é um nome popular conhecido dos moradores e fica perto da loja da KY na BR-277. Para obras na vila e arredores, retirada na loja ou entrega de curta distância costumam ser consultadas junto com a lista de materiais.', focus: 'reformas residenciais e forros perto da loja do Cajuru' },
  { slug: 'santo-antonio-sao-jose-dos-pinhais', name: 'Santo Antônio', place: 'no Santo Antônio, em São José dos Pinhais', context: 'O Santo Antônio é um bairro conhecido de São José dos Pinhais, com moradias e comércio local. Ampliações, divisórias e forros de drywall estão entre os usos mais procurados por quem constrói ou reforma na região.', focus: 'ampliações, divisórias e forros' },
  { slug: 'jardim-independencia-sao-jose-dos-pinhais', name: 'Jardim Independência', place: 'no Jardim Independência, em São José dos Pinhais', context: 'O Jardim Independência, em São José dos Pinhais, reúne moradias e serviços em área consolidada da cidade. Reformas internas, novos cômodos e isolamento entre ambientes em drywall aparecem com frequência nas cotações.', focus: 'reformas internas, novos cômodos e isolamento' },
  { slug: 'aguas-belas-sao-jose-dos-pinhais', name: 'Águas Belas', place: 'no Águas Belas, em São José dos Pinhais', context: 'O Águas Belas é uma região conhecida de São José dos Pinhais, com perfil residencial e comércio de bairro. Casas em reforma ou ampliação e pequenos comércios formam o contexto mais comum das cotações de materiais de drywall.', focus: 'reformas de casas, pequenos comércios e forros' },
  { slug: 'paloma-colombo', name: 'Paloma', place: 'no Paloma, em Colombo', context: 'O Paloma é um bairro conhecido de Colombo, com moradias e comércio local. Forros, divisórias e reformas residenciais em drywall são demandas recorrentes de quem constrói na região.', focus: 'forros, divisórias e reformas em Colombo' },
  { slug: 'vila-zumbi-dos-palmares-colombo', name: 'Vila Zumbi dos Palmares', place: 'na Vila Zumbi dos Palmares, em Colombo', context: 'A Vila Zumbi dos Palmares, em Colombo, é uma região popular conhecida, com moradias em reforma e ampliação. Novos cômodos, forros e fechamentos leves em construção a seco movimentam a procura por materiais.', focus: 'novos cômodos, forros e ampliações leves' },
  { slug: 'jardim-monza-colombo', name: 'Jardim Monza', place: 'no Jardim Monza, em Colombo', context: 'O Jardim Monza é uma região residencial conhecida de Colombo. Ampliações de casas, paredes divisórias e troca de forros são pedidos típicos de quem busca materiais de drywall na região.', focus: 'ampliações, divisórias e forros residenciais' },
  { slug: 'jardim-claudia-pinhais', name: 'Jardim Cláudia', place: 'no Jardim Cláudia, em Pinhais', context: 'O Jardim Cláudia é um bairro conhecido de Pinhais, com moradias e comércios de bairro. Reformas internas, divisórias e forros de drywall estão entre os usos mais procurados na região.', focus: 'reformas internas, divisórias e forros' },
  { slug: 'jardim-karla-pinhais', name: 'Jardim Karla', place: 'no Jardim Karla, em Pinhais', context: 'O Jardim Karla, em Pinhais, reúne moradias e serviços locais. Construções e ampliações na região frequentemente avaliam drywall e steel frame pela rapidez de montagem e obra mais limpa.', focus: 'construções novas, ampliações e fechamentos leves' },
  { slug: 'jardim-condor-araucaria', name: 'Jardim Condor', place: 'no Jardim Condor, em Araucária', context: 'O Jardim Condor é uma região conhecida de Araucária, com moradias e comércio local. Divisórias, forros e reformas residenciais em drywall aparecem com frequência nas cotações de quem constrói no bairro.', focus: 'divisórias, forros e reformas em Araucária' },
  { slug: 'vila-angelica-araucaria', name: 'Vila Angélica', place: 'na Vila Angélica, em Araucária', context: 'A Vila Angélica, em Araucária, tem perfil residencial e serviços de bairro. Ampliações, novos cômodos e isolamento entre ambientes são demandas comuns de quem cota materiais de construção a seco.', focus: 'ampliações, novos cômodos e isolamento' },
  { slug: 'jardim-busmayer-campo-largo', name: 'Jardim Busmayer', place: 'no Jardim Busmayer, em Campo Largo', context: 'O Jardim Busmayer é um bairro conhecido de Campo Largo, com moradias e comércio local. Reformas internas, forros e divisórias de drywall movimentam a procura por chapas, perfis e massas.', focus: 'reformas internas, forros e divisórias' },
  { slug: 'vila-solene-campo-largo', name: 'Vila Solene', place: 'na Vila Solene, em Campo Largo', context: 'A Vila Solene, em Campo Largo, reúne moradias em área residencial da cidade. Casas em ampliação e reformas com obra rápida avaliam drywall e steel frame para novos cômodos e fechamentos.', focus: 'ampliações, novos cômodos e fechamentos leves' },
  { slug: 'jardim-santa-maria-almirante-tamandare', name: 'Jardim Santa Maria', place: 'no Jardim Santa Maria, em Almirante Tamandaré', context: 'O Jardim Santa Maria é uma região conhecida de Almirante Tamandaré, com moradias e comércio de bairro. Reformas, forros e divisórias internas em drywall são demandas recorrentes na região.', focus: 'reformas, forros e divisórias em Almirante Tamandaré' },
  { slug: 'vila-brasilia-almirante-tamandare', name: 'Vila Brasília', place: 'na Vila Brasília, em Almirante Tamandaré', context: 'A Vila Brasília, em Almirante Tamandaré, tem perfil residencial e serviços locais. Ampliações de casas e novos cômodos em construção a seco aparecem com frequência nas cotações do bairro.', focus: 'ampliações de casas e novos cômodos' },
  { slug: 'jardim-veneza-fazenda-rio-grande', name: 'Jardim Veneza', place: 'no Jardim Veneza, em Fazenda Rio Grande', context: 'O Jardim Veneza é um bairro conhecido de Fazenda Rio Grande, cidade que cresceu com novos loteamentos e moradias. Casas novas, forros e paredes internas em drywall movimentam a procura por materiais.', focus: 'casas novas, forros e paredes internas' },
  { slug: 'jardim-brasil-fazenda-rio-grande', name: 'Jardim Brasil', place: 'no Jardim Brasil, em Fazenda Rio Grande', context: 'O Jardim Brasil, em Fazenda Rio Grande, reúne moradias em área de crescimento da cidade. Reformas, ampliações e estruturas leves são usos típicos de drywall e steel frame na região.', focus: 'reformas, ampliações e estruturas leves' },
  { slug: 'jardim-bela-vista-piraquara', name: 'Jardim Bela Vista', place: 'no Jardim Bela Vista, em Piraquara', context: 'O Jardim Bela Vista é uma região conhecida de Piraquara, com moradias e comércio local. Ampliações, forros e divisórias de drywall estão entre os pedidos frequentes de quem reforma no bairro.', focus: 'ampliações, forros e divisórias' },
  { slug: 'vila-vicente-macedo-piraquara', name: 'Vila Vicente Macedo', place: 'na Vila Vicente Macedo, em Piraquara', context: 'A Vila Vicente Macedo, em Piraquara, é um nome popular conhecido dos moradores. Reformas de casas, novos cômodos e forros em construção a seco aparecem com frequência nas cotações da região.', focus: 'reformas de casas, novos cômodos e forros' },
  { slug: 'jardim-sao-pedro-quatro-barras', name: 'Jardim São Pedro', place: 'no Jardim São Pedro, em Quatro Barras', context: 'O Jardim São Pedro é uma região conhecida de Quatro Barras, cidade metropolitana cercada por áreas verdes. Construções, ampliações e forros com planejamento de entrega a partir de Curitiba são o contexto típico de uso dos materiais.', focus: 'construções, ampliações e forros com entrega programada' },
  { slug: 'vila-florestal-quatro-barras', name: 'Vila Florestal', place: 'na Vila Florestal, em Quatro Barras', context: 'A Vila Florestal, em Quatro Barras, tem perfil residencial e áreas mais espaçadas. Reformas internas, divisórias e estruturas leves para ampliações são usos típicos de drywall e steel frame.', focus: 'reformas internas, divisórias e ampliações leves' },
  { slug: 'vila-sao-paulo-curitiba', name: 'Vila São Paulo', place: 'na Vila São Paulo, em Curitiba', context: 'A Vila São Paulo é uma vila conhecida da região do Uberaba, na zona leste de Curitiba, com moradias e comércio de bairro. Reformas internas, divisórias e forros são demandas frequentes de quem compra materiais de construção a seco na região.', focus: 'reformas internas, divisórias e forros residenciais e comerciais' },
  { slug: 'jardim-paranaense-curitiba', name: 'Jardim Paranaense', place: 'no Jardim Paranaense, em Curitiba', context: 'O Jardim Paranaense é uma região popular conhecida da zona sul de Curitiba, com casas em ampliação e pequenos comércios. Paredes de drywall, forros e estruturas leves aparecem em reformas e ampliações do bairro.', focus: 'ampliações, paredes de drywall e forros' },
  { slug: 'vila-rex-curitiba', name: 'Vila Rex', place: 'na Vila Rex, em Curitiba', context: 'A Vila Rex é uma vila conhecida da região do Tarumã, na zona leste de Curitiba, próxima a vias de grande circulação. Escritórios, comércios e residências da região demandam divisórias, forros e fechamentos em construção a seco.', focus: 'divisórias comerciais, forros e fechamentos internos' },
  { slug: 'vila-acropole-curitiba', name: 'Vila Acrópole', place: 'na Vila Acrópole, em Curitiba', context: 'A Vila Acrópole fica na região do Cajuru, perto da loja da KY na BR-277, o que facilita retirada e entrega de curta distância. Reformas residenciais e comerciais da vila usam chapas, perfis e isolamentos de drywall e steel frame.', focus: 'reformas perto da loja do Cajuru, forros e paredes internas' },
  { slug: 'colonia-rio-grande-sao-jose-dos-pinhais', name: 'Colônia Rio Grande', place: 'na Colônia Rio Grande, em São José dos Pinhais', context: 'A Colônia Rio Grande é um bairro conhecido de São José dos Pinhais, com perfil residencial e áreas mais espaçadas. Ampliações, divisórias e estruturas leves são usos típicos de drywall e steel frame na região.', focus: 'ampliações residenciais, divisórias e estruturas leves' },
  { slug: 'sao-domingos-sao-jose-dos-pinhais', name: 'São Domingos', place: 'no São Domingos, em São José dos Pinhais', context: 'O São Domingos é um bairro residencial conhecido de São José dos Pinhais. Reformas internas, forros e paredes de drywall são procurados por moradores e comércios de bairro da região.', focus: 'reformas internas, forros e paredes de drywall' },
  { slug: 'jardim-campo-alto-colombo', name: 'Jardim Campo Alto', place: 'no Jardim Campo Alto, em Colombo', context: 'O Jardim Campo Alto é um bairro conhecido de Colombo, com moradias e comércio local. Divisórias, forros e ampliações em construção a seco são demandas comuns de quem reforma na região.', focus: 'divisórias, forros e ampliações residenciais' },
  { slug: 'monte-castelo-colombo', name: 'Monte Castelo', place: 'no Monte Castelo, em Colombo', context: 'O Monte Castelo é uma região residencial conhecida de Colombo. Casas em reforma e ampliação geram procura por chapas, perfis, lã isolante e estruturas leves de drywall e steel frame.', focus: 'reformas, ampliações e isolamento de paredes e forros' },
  { slug: 'jardim-amelia-pinhais', name: 'Jardim Amélia', place: 'no Jardim Amélia, em Pinhais', context: 'O Jardim Amélia é um bairro residencial conhecido de Pinhais, perto de Curitiba. Reformas internas, divisórias e forros em drywall são usos frequentes em casas e comércios da região.', focus: 'reformas internas, divisórias e forros' },
  { slug: 'vila-amelia-pinhais', name: 'Vila Amélia', place: 'na Vila Amélia, em Pinhais', context: 'A Vila Amélia é uma vila conhecida de Pinhais, com perfil residencial e comércio de bairro. Paredes de drywall, forros e ampliações leves aparecem nas reformas da região.', focus: 'paredes de drywall, forros e ampliações leves' },
  { slug: 'jardim-tupi-araucaria', name: 'Jardim Tupi', place: 'no Jardim Tupi, em Araucária', context: 'O Jardim Tupi é um bairro residencial conhecido de Araucária. Reformas, divisórias e estruturas leves para ampliações são demandas típicas de drywall e steel frame na região.', focus: 'reformas residenciais, divisórias e ampliações' },
  { slug: 'campina-da-barra-araucaria', name: 'Campina da Barra', place: 'na Campina da Barra, em Araucária', context: 'A Campina da Barra é uma região conhecida de Araucária, com moradias, comércios e atividades ligadas à indústria do município. Fechamentos, forros e divisórias em construção a seco são procurados na região.', focus: 'fechamentos, forros e divisórias comerciais e residenciais' },
  { slug: 'aguas-claras-campo-largo', name: 'Águas Claras', place: 'no Águas Claras, em Campo Largo', context: 'O Águas Claras é um bairro conhecido de Campo Largo, com perfil residencial. Reformas internas, forros e paredes de drywall são usos comuns em casas e comércios de bairro da região.', focus: 'reformas internas, forros e paredes de drywall' },
  { slug: 'jardim-florestal-campo-largo', name: 'Jardim Florestal', place: 'no Jardim Florestal, em Campo Largo', context: 'O Jardim Florestal é uma região residencial conhecida de Campo Largo. Ampliações, divisórias e estruturas leves em steel frame aparecem nas obras e reformas do bairro.', focus: 'ampliações, divisórias e estruturas leves' },
  { slug: 'jardim-paraiso-almirante-tamandare', name: 'Jardim Paraíso', place: 'no Jardim Paraíso, em Almirante Tamandaré', context: 'O Jardim Paraíso é um bairro residencial conhecido de Almirante Tamandaré. Reformas internas, forros e paredes de drywall são procurados por moradores da região.', focus: 'reformas internas, forros e paredes de drywall' },
  { slug: 'tangua-almirante-tamandare', name: 'Tanguá', place: 'no Tanguá, em Almirante Tamandaré', context: 'O Tanguá é uma região conhecida de Almirante Tamandaré, com moradias e áreas mais espaçadas. Ampliações, divisórias e estruturas leves são usos típicos de construção a seco na região.', focus: 'ampliações, divisórias e estruturas leves' },
  { slug: 'jardim-santarem-fazenda-rio-grande', name: 'Jardim Santarém', place: 'no Jardim Santarém, em Fazenda Rio Grande', context: 'O Jardim Santarém é um bairro residencial conhecido de Fazenda Rio Grande, cidade em crescimento da Região Metropolitana. Reformas, divisórias e forros em drywall são demandas frequentes da região.', focus: 'reformas, divisórias e forros residenciais' },
  { slug: 'jardim-palmeiras-fazenda-rio-grande', name: 'Jardim Palmeiras', place: 'no Jardim Palmeiras, em Fazenda Rio Grande', context: 'O Jardim Palmeiras é uma região residencial conhecida de Fazenda Rio Grande. Casas em ampliação e comércios de bairro usam chapas, perfis e isolamentos de drywall e steel frame.', focus: 'ampliações, divisórias comerciais e isolamento' },
  { slug: 'jardim-santa-monica-piraquara', name: 'Jardim Santa Mônica', place: 'no Jardim Santa Mônica, em Piraquara', context: 'O Jardim Santa Mônica é um bairro residencial conhecido de Piraquara. Reformas internas, forros e paredes de drywall aparecem nas obras de casas e comércios da região.', focus: 'reformas internas, forros e paredes de drywall' },
  { slug: 'planta-aracatuba-piraquara', name: 'Planta Araçatuba', place: 'na Planta Araçatuba, em Piraquara', context: 'A Planta Araçatuba é uma região conhecida de Piraquara, com perfil residencial. Ampliações, divisórias e estruturas leves são usos típicos de drywall e steel frame na região.', focus: 'ampliações, divisórias e estruturas leves' },
  { slug: 'jardim-pinheiros-quatro-barras', name: 'Jardim Pinheiros', place: 'no Jardim Pinheiros, em Quatro Barras', context: 'O Jardim Pinheiros é um bairro residencial conhecido de Quatro Barras. Reformas internas, forros e divisórias em construção a seco são procurados por moradores da região.', focus: 'reformas internas, forros e divisórias' },
  { slug: 'jardim-patricia-quatro-barras', name: 'Jardim Patrícia', place: 'no Jardim Patrícia, em Quatro Barras', context: 'O Jardim Patrícia é uma região residencial conhecida de Quatro Barras, com áreas mais espaçadas. Ampliações e estruturas leves em steel frame aparecem nas obras do bairro.', focus: 'ampliações e estruturas leves em steel frame' },
  { slug: 'jardim-santa-rosa-campina-grande-do-sul', name: 'Jardim Santa Rosa', place: 'no Jardim Santa Rosa, em Campina Grande do Sul', context: 'O Jardim Santa Rosa é um bairro residencial conhecido de Campina Grande do Sul. Reformas, forros e paredes de drywall são demandas comuns de casas e comércios da região.', focus: 'reformas, forros e paredes de drywall' },
  { slug: 'jardim-florida-campina-grande-do-sul', name: 'Jardim Flórida', place: 'no Jardim Flórida, em Campina Grande do Sul', context: 'O Jardim Flórida é uma região residencial conhecida de Campina Grande do Sul. Divisórias, ampliações e estruturas leves em construção a seco são usos típicos na região.', focus: 'divisórias, ampliações e estruturas leves' },
  { slug: 'vila-nossa-senhora-da-luz-curitiba', name: 'Vila Nossa Senhora da Luz', place: 'na Vila Nossa Senhora da Luz, em Curitiba', context: 'A Vila Nossa Senhora da Luz, na Cidade Industrial, é o conjunto habitacional mais antigo de Curitiba, entregue pela Cohab em 1966, e hoje recebe a Rua da Cidadania da CIC, o Teatro da Vila e a Escola Municipal Albert Schweitzer. Casas do conjunto passam por reformas e ampliações constantes, e a KY Drywall abastece essas obras com chapas, perfis e massas, movimentando o comércio de materiais e o trabalho de instaladores da própria região.', focus: 'reformas e ampliações de casas do conjunto, divisórias e forros' },
  { slug: 'vila-osternack-curitiba', name: 'Vila Osternack', place: 'na Vila Osternack, em Curitiba', context: 'A Vila Osternack, no Sítio Cercado, é uma vila popular conhecida da zona sul de Curitiba, atendida pela Unidade de Saúde Osternack, na Rua Miguel Rossetim, pelo Armazém da Família Osternack e pela linha de ônibus que leva o nome da vila. Reformas de casas e comércios de bairro movimentam a procura por materiais de construção a seco, e a KY fornece esses materiais para obras que geram renda para pedreiros e instaladores locais.', focus: 'reformas residenciais, forros e divisórias de comércios de bairro' },
  { slug: 'vila-caiua-curitiba', name: 'Vila Caiuá', place: 'na Vila Caiuá, em Curitiba', context: 'A Vila Caiuá, na Cidade Industrial de Curitiba, é uma das vilas conhecidas da CIC, atendida pela Unidade de Saúde Caiuá, na Rua Arnaud Ferreira Vellozo. Moradias em reforma e ampliação e pequenos comércios formam o perfil das obras da região, abastecidas pela KY com materiais de drywall e steel frame que mantêm o dinheiro da obra circulando no comércio da zona oeste.', focus: 'reformas, ampliações e divisórias residenciais e comerciais' },
  { slug: 'moradias-rio-bonito-curitiba', name: 'Moradias Rio Bonito', place: 'no Moradias Rio Bonito, em Curitiba', context: 'O Moradias Rio Bonito, no Campo de Santana, é um conjunto habitacional conhecido da zona sul de Curitiba, atendido pela Unidade de Saúde Rio Bonito, na Rua Fanny Bertoldi. Casas do conjunto em reforma, novos cômodos e forros são demandas frequentes, e a KY Drywall cota e fornece os materiais dessas obras, apoiando instaladores e o comércio de materiais da região do Tatuquara e do Campo de Santana.', focus: 'novos cômodos, reformas e forros em casas do conjunto' },
  { slug: 'quississana-sao-jose-dos-pinhais', name: 'Quississana', place: 'no Quississana, em São José dos Pinhais', context: 'O Quississana é um dos bairros mais populosos de São José dos Pinhais, com moradias, escolas e comércio local consolidado. Reformas internas, ampliações e divisórias de drywall aparecem com frequência nas cotações do bairro, e a KY abastece essas obras a partir da loja do Cajuru, fortalecendo a cadeia local de instaladores e lojas parceiras.', focus: 'reformas internas, ampliações e divisórias' },
  { slug: 'pedro-moro-sao-jose-dos-pinhais', name: 'Pedro Moro', place: 'no Pedro Moro, em São José dos Pinhais', context: 'O Pedro Moro é um bairro residencial conhecido de São José dos Pinhais, de ocupação consolidada e comércio de bairro ativo. Casas em reforma e ampliação e salas comerciais usam chapas, perfis e isolamentos de construção a seco, materiais que a KY fornece para obras que valorizam os imóveis e movimentam a mão de obra local.', focus: 'reformas de casas, ampliações e salas comerciais' },
  { slug: 'boneca-do-iguacu-sao-jose-dos-pinhais', name: 'Boneca do Iguaçu', place: 'no Boneca do Iguaçu, em São José dos Pinhais', context: 'O Boneca do Iguaçu é um bairro conhecido de São José dos Pinhais, próximo ao rio Iguaçu, com perfil residencial e comércio local. Divisórias, forros e fechamentos leves em drywall e steel frame são usos típicos nas reformas do bairro, abastecidas pela KY com materiais que apoiam o desenvolvimento e a valorização da região.', focus: 'divisórias, forros e fechamentos leves' },
  { slug: 'atuba-colombo', name: 'Atuba', place: 'no Atuba, em Colombo', context: 'O Atuba, em Colombo, fica na divisa com Curitiba e Pinhais, com acesso pela Estrada da Ribeira (BR-476) e comércio local em ruas como a Rua Machado de Assis. Moradias e comércios do bairro usam drywall e steel frame em reformas e ampliações, e a KY fornece os materiais dessas obras, ajudando o comércio de materiais da divisa entre os municípios.', focus: 'reformas, ampliações e divisórias residenciais e comerciais' },
  { slug: 'canguiri-colombo', name: 'Canguiri', place: 'no Canguiri, em Colombo', context: 'O Canguiri é um bairro oficial de Colombo que reúne loteamentos conhecidos, como o Jardim Paraná e o Jardim Palmares, e vem recebendo pavimentação e melhorias de infraestrutura. Casas novas e reformas movimentam a procura por chapas, perfis e estruturas leves, e a KY abastece essas obras, contribuindo para o crescimento ordenado do bairro.', focus: 'casas novas, reformas e estruturas leves' },
  { slug: 'maua-colombo', name: 'Mauá', place: 'no Mauá, em Colombo', context: 'O Mauá, em Colombo, é conhecido pelo Centro Industrial Mauá, que concentra empresas e galpões, além de moradias no entorno. Divisórias de escritórios, fechamentos de galpões e forros comerciais em drywall são demandas típicas da região, e a KY fornece os materiais que apoiam a atividade das empresas e dos instaladores locais.', focus: 'divisórias comerciais, fechamentos de galpões e forros' },
  { slug: 'estancia-pinhais', name: 'Estância Pinhais', place: 'no Estância Pinhais, em Pinhais', context: 'A Estância Pinhais é um bairro oficial de Pinhais, onde ficam a Escola Municipal Clementina Cruz e o Centro de Convivência do Idoso, vizinho ao Parque das Águas. Prédios residenciais e casas do bairro usam drywall em reformas, divisórias e forros, e a KY fornece esses materiais para obras que valorizam o bairro e geram trabalho para instaladores da cidade.', focus: 'reformas em prédios e casas, divisórias e forros' },
  { slug: 'vila-taruma-pinhais', name: 'Vila Tarumã', place: 'na Vila Tarumã, em Pinhais', context: 'A Vila Tarumã é uma das vilas que formam o Centro de Pinhais, entre as avenidas Camilo di Lellis e Jacob Macanhan, eixo comercial da cidade. Comércios e moradias da vila usam divisórias, forros e reformas em drywall, materiais que a KY cota e fornece, fortalecendo o comércio central de Pinhais e a mão de obra local.', focus: 'divisórias comerciais, forros e reformas no centro de Pinhais' },
  { slug: 'sabia-araucaria', name: 'Sabiá', place: 'no Sabiá, em Araucária', context: 'O Sabiá é um dos bairros urbanos oficiais de Araucária, com perfil residencial e comércio de bairro. Reformas internas, forros e paredes de drywall aparecem nas obras do bairro, e a KY fornece chapas, perfis e massas para essas reformas, apoiando instaladores e o comércio de materiais de Araucária.', focus: 'reformas internas, forros e paredes de drywall' },
  { slug: 'thomaz-coelho-araucaria', name: 'Thomaz Coelho', place: 'no Thomaz Coelho, em Araucária', context: 'O Thomaz Coelho, em Araucária, nasceu da Colônia Thomaz Coelho, formada por imigrantes poloneses no século XIX, fica na divisa com Curitiba e perto da Represa do Passaúna. Moradias, chácaras e comércios da região usam drywall e steel frame em reformas e ampliações, e a KY abastece essas obras com materiais que movimentam o comércio local.', focus: 'reformas, ampliações e fechamentos leves' },
  { slug: 'rivabem-campo-largo', name: 'Rivabem', place: 'no Rivabem, em Campo Largo', context: 'O Rivabem é um bairro oficial de Campo Largo que reúne a Vila Rivabem I e II, o Jardim Rivabem e o CRAS Rivabem, com moradias e comércio local. Casas em reforma e ampliação usam paredes, forros e divisórias de drywall, e a KY fornece os materiais dessas obras, apoiando o desenvolvimento do bairro e o trabalho de instaladores campo-larguenses.', focus: 'reformas, ampliações, forros e divisórias' },
  { slug: 'botiatuva-campo-largo', name: 'Botiatuva', place: 'no Botiatuva, em Campo Largo', context: 'O Botiatuva é um bairro oficial de Campo Largo, residencial e tranquilo, próximo a acessos importantes da cidade. Reformas de casas, novos cômodos e estruturas leves em steel frame aparecem nas obras da região, abastecidas pela KY com chapas, perfis e isolamentos que valorizam os imóveis do bairro.', focus: 'reformas de casas, novos cômodos e estruturas leves' },
  { slug: 'colonia-sao-venancio-almirante-tamandare', name: 'Colônia São Venâncio', place: 'na Colônia São Venâncio, em Almirante Tamandaré', context: 'A Colônia São Venâncio, em Almirante Tamandaré, fica junto à Rodovia Ademar Bertolli, o Contorno Norte (PR-418), com áreas residenciais e zona industrial. Galpões, comércios e moradias da colônia usam divisórias, forros e fechamentos em construção a seco, e a KY fornece os materiais que apoiam as empresas e os moradores da região.', focus: 'fechamentos de galpões, divisórias comerciais e reformas' },
  { slug: 'aracatuba-campina-grande-do-sul', name: 'Araçatuba', place: 'no Araçatuba, em Campina Grande do Sul', context: 'O Araçatuba, em Campina Grande do Sul, é o bairro do Hospital Angelina Caron, na Rodovia do Caqui (PR-506), referência regional de saúde, em frente ao Terminal Rodoviário Darvil José Caron. Moradias, clínicas e comércios do entorno usam drywall em divisórias e reformas, e a KY fornece os materiais dessas obras, contribuindo para a estrutura de serviços que cresce em volta do hospital.', focus: 'divisórias de clínicas e comércios, reformas e forros' },
  { slug: 'estados-fazenda-rio-grande', name: 'Estados', place: 'no Estados, em Fazenda Rio Grande', context: 'O Estados é um dos bairros mais conhecidos de Fazenda Rio Grande, onde fica o Parque Verde, o Centro Esportivo Ayrton Senna da Silva, maior parque da cidade, com acesso pela BR-116 e pela Avenida Carlos Eduardo Nichele. Casas e comércios do bairro usam drywall e steel frame em reformas e ampliações, e a KY abastece essas obras, movimentando o comércio de materiais da cidade.', focus: 'reformas, ampliações e divisórias residenciais e comerciais' },
  { slug: 'pioneiros-fazenda-rio-grande', name: 'Pioneiros', place: 'no Pioneiros, em Fazenda Rio Grande', context: 'O Pioneiros é um bairro tradicional de Fazenda Rio Grande, onde fica a Igreja Matriz São Gabriel, e vem recebendo pavimentação e revitalização de ruas. Moradias em reforma e comércios de bairro usam chapas, perfis e forros de drywall, materiais que a KY fornece para obras que valorizam o bairro e geram trabalho local.', focus: 'reformas residenciais, forros e divisórias comerciais' },
  { slug: 'sao-cristovao-piraquara', name: 'São Cristóvão', place: 'no São Cristóvão, em Piraquara', context: 'O São Cristóvão, em Piraquara, é um bairro conhecido atendido pela linha de ônibus São Cristóvão, ligada ao Terminal São Roque, no centro da cidade. Casas em reforma e ampliação usam paredes e forros de drywall, e a KY cota e fornece os materiais dessas obras, apoiando instaladores e o comércio de materiais de Piraquara.', focus: 'reformas, ampliações, paredes e forros de drywall' },
  { slug: 'vila-macedo-piraquara', name: 'Vila Macedo', place: 'na Vila Macedo, em Piraquara', context: 'A Vila Macedo, em Piraquara, é uma vila conhecida onde fica o Colégio Estadual Vila Macedo, atendida pela linha Vila Macedo/Vila Militar. Moradias da vila em reforma usam divisórias, forros e novos cômodos em construção a seco, e a KY fornece chapas, perfis e massas para essas obras, fortalecendo a mão de obra local.', focus: 'divisórias, forros e novos cômodos em reformas' },
  { slug: 'jardim-graciosa-quatro-barras', name: 'Jardim Graciosa', place: 'no Jardim Graciosa, em Quatro Barras', context: 'O Jardim Graciosa, em Quatro Barras, fica no eixo da Estrada da Graciosa (PR-410), a estrada histórica que liga a cidade ao litoral, perto do Portal da Graciosa e da BR-116. Casas, chácaras e comércios do bairro usam drywall e steel frame em reformas e construções, e a KY fornece os materiais dessas obras, apoiando o comércio ligado ao turismo e aos moradores da região.', focus: 'construções, reformas e ampliações com entrega programada' },
  { slug: 'jardim-itau-itaperucu', name: 'Jardim Itaú', place: 'no Jardim Itaú, em Itaperuçu', context: 'O Jardim Itaú é o bairro mais conhecido de Itaperuçu, onde fica a unidade de cimento da Avenida Industrial, o Supermercado Caetano e a Praça dos Estudantes. Moradias e comércios do bairro usam drywall em reformas, divisórias e forros, e a KY fornece os materiais dessas obras para uma cidade cuja economia gira em torno da indústria e do comércio local.', focus: 'reformas, divisórias e forros residenciais e comerciais' },
  // Leva 7 (17/12/2026): Campo Magro (Boa Vista, Passaúna), Rio Branco do Sul, bairros oficiais restantes de SJP, Colombo, vilas de linha de ônibus de Curitiba, Pinhais, Araucária, Campo Largo, Almirante Tamandaré, Fazenda Rio Grande, Piraquara e Campina Grande do Sul — pontos de referência confirmados em fontes públicas municipais/URBS.
  { slug: 'jardim-boa-vista-campo-magro', name: 'Jardim Boa Vista', place: 'no Jardim Boa Vista, em Campo Magro', context: 'O Jardim Boa Vista é o bairro mais populoso e desenvolvido de Campo Magro, na divisa com Curitiba, a poucos minutos de Santa Felicidade, com escola municipal e estadual, biblioteca pública e posto de saúde. As linhas P14 e P16 ligam o bairro ao Terminal Santa Felicidade. Casas e comércios do bairro usam drywall e steel frame em reformas e ampliações, e a KY fornece os materiais dessas obras, movimentando instaladores e o comércio de materiais da região.', focus: 'reformas, ampliações e forros residenciais e comerciais' },
  { slug: 'passauna-campo-magro', name: 'Passaúna', place: 'no Passaúna, em Campo Magro', context: 'O Passaúna, em Campo Magro, é conhecido pelo ponto da Rua Amazonas e pelas linhas 911 Passaúna e 928 Passaúna/Jardim Ipê, integradas ao Terminal Santa Felicidade, em Curitiba. Moradias do bairro em reforma ou ampliação usam chapas, perfis e forros de construção a seco, e a KY fornece esses materiais para obras que empregam mão de obra local.', focus: 'reformas de casas, novos cômodos e forros' },
  { slug: 'vila-sao-pedro-rio-branco-do-sul', name: 'Vila São Pedro', place: 'na Vila São Pedro, em Rio Branco do Sul', context: 'A Vila São Pedro, em Rio Branco do Sul, é um dos bairros mais populosos da cidade, onde fica a Unidade de Saúde Vila São Pedro Cícero Tissot e a Escola CAIC Maria da Luz Christo Lima, na Avenida Manoel Muller de Siqueira. Reformas de casas e comércios do bairro usam drywall em divisórias e forros, e a KY fornece os materiais dessas obras para a Capital do Cimento, apoiando pedreiros e instaladores locais.', focus: 'reformas residenciais, divisórias e forros' },
  { slug: 'vila-velha-rio-branco-do-sul', name: 'Vila Velha', place: 'na Vila Velha, em Rio Branco do Sul', context: 'A Vila Velha é um bairro tradicional de Rio Branco do Sul, na Rua Borges de Medeiros, onde ficam a Unidade Básica de Saúde Vila Velha, o CMEI Leony Pioli e a Escola Municipal Vovó Brasília. Moradias do bairro passam por reformas e ampliações constantes, e a KY fornece chapas, perfis e massas de drywall e steel frame para essas obras, fortalecendo o comércio e os serviços locais.', focus: 'reformas e ampliações de moradias e forros' },
  { slug: 'nossa-senhora-de-fatima-rio-branco-do-sul', name: 'Nossa Senhora de Fátima', place: 'no Nossa Senhora de Fátima, em Rio Branco do Sul', context: 'O bairro Nossa Senhora de Fátima, em Rio Branco do Sul, é um dos mais populosos da cidade e abriga a Escola Municipal Victor de Oliveira Franco, na Rua Manoel Bandeira. Casas e pequenos comércios do bairro usam divisórias, forros e fechamentos em drywall, e a KY fornece os materiais dessas obras, gerando trabalho para a mão de obra da própria cidade.', focus: 'divisórias, forros e reformas de casas e comércios' },
  { slug: 'aviacao-sao-jose-dos-pinhais', name: 'Aviação', place: 'no Aviação, em São José dos Pinhais', context: 'O Aviação é um bairro oficial de São José dos Pinhais, na região do Aeroporto Internacional Afonso Pena, com moradias, hotéis, galpões e serviços ligados ao terminal aéreo. Escritórios, comércios e residências do bairro usam drywall em divisórias, forros e reformas rápidas, e a KY fornece os materiais dessas obras, acompanhando o desenvolvimento do entorno do aeroporto.', focus: 'divisórias comerciais, forros e reformas no entorno do aeroporto' },
  { slug: 'bom-jesus-sao-jose-dos-pinhais', name: 'Bom Jesus', place: 'no Bom Jesus, em São José dos Pinhais', context: 'O Bom Jesus é um bairro oficial e residencial de São José dos Pinhais, com comércio de bairro e moradias consolidadas. Reformas internas, criação de cômodos e troca de forros em drywall são demandas frequentes no bairro, e a KY fornece chapas, perfis e isolamentos para essas obras, movimentando instaladores da cidade.', focus: 'reformas internas, novos cômodos e forros' },
  { slug: 'ina-sao-jose-dos-pinhais', name: 'Iná', place: 'no Iná, em São José dos Pinhais', context: 'O Iná é um dos bairros oficiais mais populosos de São José dos Pinhais, com forte comércio local e moradias em constante reforma e ampliação. Lojas e casas do bairro usam divisórias e forros de drywall pela rapidez da obra a seco, e a KY fornece os materiais dessas obras, fortalecendo o comércio e os serviços do bairro.', focus: 'divisórias de lojas, forros e ampliações residenciais' },
  { slug: 'ouro-fino-sao-jose-dos-pinhais', name: 'Ouro Fino', place: 'no Ouro Fino, em São José dos Pinhais', context: 'O Ouro Fino é um bairro oficial de São José dos Pinhais, com perfil residencial e áreas de chácaras no entorno. Casas novas, ampliações e galpões leves avaliam steel frame e drywall pela montagem rápida e obra mais limpa, e a KY fornece os materiais dessas obras com entrega programada, apoiando o crescimento da região.', focus: 'casas novas, ampliações e fechamentos leves' },
  { slug: 'jardim-adriana-colombo', name: 'Jardim Adriana', place: 'no Jardim Adriana, em Colombo', context: 'O Jardim Adriana, em Colombo, abriga a Escola Municipal Heitor Villa Lobos e o Centro de Convivência Jardim Adriana, na Rua Joaquim Rocha. Moradias e comércios do bairro usam drywall em reformas, divisórias e forros, e a KY fornece os materiais dessas obras, movimentando a mão de obra e o comércio local de Colombo.', focus: 'reformas, divisórias e forros residenciais e comerciais' },
  { slug: 'jardim-das-gracas-colombo', name: 'Jardim das Graças', place: 'no Jardim das Graças, em Colombo', context: 'O Jardim das Graças, em Colombo, tem unidade de saúde na Rua Angelo Falavinha Dalprá e serviços de assistência na Rua da Gabirobeira, e foi um dos bairros atendidos pelo programa Moradia Legal de regularização de imóveis. Com a regularização, moradores reformam e ampliam suas casas, e a KY fornece chapas, perfis e massas de drywall para essas obras, valorizando o bairro.', focus: 'reformas e ampliações de casas regularizadas e forros' },
  { slug: 'vila-liberdade-colombo', name: 'Vila Liberdade', place: 'na Vila Liberdade, em Colombo', context: 'A Vila Liberdade, em Colombo, é conhecida pela Escola Municipal Ernesto Ferreira Santiago, que recebeu quadra coberta nova, e pelas ações do programa Moradia Legal no bairro. Casas em reforma e pequenos comércios usam divisórias e forros de drywall, e a KY fornece os materiais dessas obras, apoiando moradores e instaladores locais.', focus: 'reformas residenciais, divisórias e forros' },
  { slug: 'vila-leonice-curitiba', name: 'Vila Leonice', place: 'na Vila Leonice, em Curitiba', context: 'A Vila Leonice, na zona norte de Curitiba, é conhecida pela linha de ônibus 242 Vila Leonice, que percorre o eixo da Avenida Anita Garibaldi ligando os bairros do norte da cidade. Moradias e comércios da vila usam drywall em reformas internas, divisórias e forros, e a KY fornece os materiais dessas obras, movimentando instaladores da região norte.', focus: 'reformas internas, divisórias e forros na zona norte' },
  { slug: 'alianca-curitiba', name: 'Aliança', place: 'no Aliança, em Curitiba', context: 'O Aliança, na região de Santa Cândida, em Curitiba, é conhecido pela linha alimentadora 232 Aliança, do Terminal Santa Cândida, que atende ruas como a Thereza Lopes Skroski, perto do Colégio Estadual Santa Cândida. Casas do bairro em reforma ou ampliação usam chapas, perfis e forros de construção a seco, e a KY fornece esses materiais para obras da zona norte da capital.', focus: 'reformas e ampliações de casas e forros' },
  { slug: 'centro-pinhais', name: 'Centro', place: 'no Centro, em Pinhais', context: 'O Centro é um bairro oficial de Pinhais, formado por vilas como Pedro Demeterco, Progresso e Varginha, cortado pelas avenidas Camilo di Lellis e Jacob Macanhan e pela Rodovia Deputado João Leopoldo Jacomel. Lojas, escritórios e moradias do centro usam drywall em divisórias, forros e reformas rápidas, e a KY fornece os materiais dessas obras, acompanhando o comércio central da cidade.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'vila-perneta-pinhais', name: 'Vila Perneta', place: 'na Vila Perneta, em Pinhais', context: 'A Vila Perneta, em Pinhais, é a vila onde fica a Unidade de Saúde da Família Perneta, na Rua Maximiliano Rohrsetzer. Moradias da vila em reforma usam paredes de drywall, forros e novos cômodos em construção a seco, e a KY fornece chapas, perfis e massas para essas obras, fortalecendo a mão de obra do bairro.', focus: 'paredes de drywall, forros e novos cômodos' },
  { slug: 'porto-das-laranjeiras-araucaria', name: 'Porto das Laranjeiras', place: 'no Porto das Laranjeiras, em Araucária', context: 'O Porto das Laranjeiras é um bairro urbano oficial de Araucária, entre a Avenida Independência e a Rodovia do Xisto (BR-476), onde fica o CMEI Dalla Torre, na Rua Sandro Fialla. Casas e comércios do bairro usam drywall e steel frame em reformas e ampliações, e a KY fornece os materiais dessas obras, apoiando o desenvolvimento de um dos bairros mais antigos da cidade.', focus: 'reformas, ampliações e fechamentos leves' },
  { slug: 'tindiquera-araucaria', name: 'Tindiquera', place: 'no Tindiquera, em Araucária', context: 'O Tindiquera é um bairro urbano oficial de Araucária, região histórica onde surgiu o antigo porto de canoas Passo das Laranjeiras. Moradias, galpões e comércios do bairro usam divisórias, forros e fechamentos em construção a seco, e a KY fornece os materiais dessas obras para uma região que mistura tradição e atividade produtiva.', focus: 'divisórias, forros e fechamentos residenciais e produtivos' },
  { slug: 'vila-bancaria-campo-largo', name: 'Vila Bancária', place: 'na Vila Bancária, em Campo Largo', context: 'A Vila Bancária é um bairro tradicional de Campo Largo, na Avenida Padre Natal Pigatto, onde ficam serviços municipais como o Almoxarifado da Saúde e o Centro POP, na Rua Subestação de Enologia. Casas e comércios do bairro usam drywall em reformas internas, divisórias e forros, e a KY fornece os materiais dessas obras, movimentando instaladores e o comércio local.', focus: 'reformas internas, divisórias e forros' },
  { slug: 'ouro-verde-campo-largo', name: 'Ouro Verde', place: 'no Ouro Verde, em Campo Largo', context: 'O Ouro Verde é um bairro oficial de Campo Largo, onde fica o CMEI Renato Hoft, no Loteamento Ouro Verde I, na Rua Visconde do Rio Branco. Moradias do bairro em construção e ampliação avaliam drywall e steel frame pela rapidez da obra a seco, e a KY fornece chapas, perfis e isolamentos para essas obras, acompanhando o crescimento do bairro.', focus: 'casas novas, ampliações e forros' },
  { slug: 'jardim-graziela-almirante-tamandare', name: 'Jardim Graziela', place: 'no Jardim Graziela, em Almirante Tamandaré', context: 'O Jardim Graziela, em Almirante Tamandaré, abriga a Escola Municipal Jardim Graziela, na Rua Áustria, e o CRAS do bairro, na Rua José Milek Filho. Moradias e comércios do bairro usam divisórias, forros e reformas em drywall, e a KY fornece os materiais dessas obras, gerando trabalho para instaladores da cidade.', focus: 'divisórias, forros e reformas residenciais e comerciais' },
  { slug: 'santa-terezinha-fazenda-rio-grande', name: 'Santa Terezinha', place: 'no Santa Terezinha, em Fazenda Rio Grande', context: 'O Santa Terezinha é um bairro oficial de Fazenda Rio Grande, delimitado pela Lei municipal 1813/2024, entre as avenidas Nossa Senhora Aparecida e Santa Mônica, com comércio em crescimento, como o da Avenida Mato Grosso. Casas novas e lojas do bairro usam drywall e steel frame, e a KY fornece os materiais dessas obras, acompanhando uma das cidades que mais crescem na Região Metropolitana.', focus: 'casas novas, divisórias de lojas e forros' },
  { slug: 'jardim-esmeralda-piraquara', name: 'Jardim Esmeralda', place: 'no Jardim Esmeralda, em Piraquara', context: 'O Jardim Esmeralda, em Piraquara, é conhecido pelo Terminal de Ônibus Ipenor Victório Piccoli, na Avenida São Roque com a Avenida Brasília, e pelo Cemitério São Roque. O bairro passou por revitalização completa de ruas pela prefeitura. Moradias do bairro usam drywall em reformas, divisórias e forros, e a KY fornece os materiais dessas obras, valorizando o bairro revitalizado.', focus: 'reformas, divisórias e forros residenciais' },
  { slug: 'jardim-eugenia-maria-campina-grande-do-sul', name: 'Jardim Eugênia Maria', place: 'no Jardim Eugênia Maria, em Campina Grande do Sul', context: 'O Jardim Eugênia Maria, em Campina Grande do Sul, é um bairro residencial vizinho ao Jardim Paulista e à sede do município, onde a prefeitura executou obras de calçadas nas ruas Lucídio Florêncio Ribeiro e Luiz Collere. Casas do bairro em reforma e ampliação usam chapas, perfis e forros de drywall, e a KY fornece esses materiais para obras que empregam mão de obra local.', focus: 'reformas, ampliações e forros residenciais' },
  // Leva 8 (18/12/2026): vilas populares/de linha de ônibus de Curitiba (Pompéia, Sabará, Vila Verde, Parigot de Souza), Centro/São Pedro/Del Rey (SJP), bairros oficiais restantes de Colombo (Rio Verde, Campo Pequeno, Embú, Guarani), Pinhais (Bonilauri, Jardim Atuba), Araucária (São Vicente, Barigui, Estação), Campo Largo (Cercadinho, Aparecida), Almirante Tamandaré (Botiatuba, Jardim Roma), Fazenda Rio Grande (Santa Maria), Piraquara (Jardim das Laranjeiras), Quatro Barras (Santa Luzia) e Campina Grande do Sul (Jardim Daher) — pontos de referência confirmados em fontes públicas (Prefeitura de Colombo, Prefeitura de Curitiba/URBS, Moovit/TRIAR).
  { slug: 'vila-pompeia-curitiba', name: 'Vila Pompéia', place: 'na Vila Pompéia, em Curitiba', context: 'A Vila Pompéia, no Tatuquara, em Curitiba, é conhecida pelo Viaduto Pompéia sobre a BR-116, pela linha de ônibus 646 Pompéia/Janaína e pelo Colégio Estadual Cívico-Militar Beatriz Faria Ansay. Moradias da vila em reforma ou ampliação usam chapas, perfis e forros de construção a seco, e a KY fornece esses materiais para obras que empregam instaladores da zona sul da capital.', focus: 'reformas, ampliações e forros residenciais na zona sul' },
  { slug: 'vila-sabara-curitiba', name: 'Vila Sabará', place: 'na Vila Sabará, em Curitiba', context: 'A Vila Sabará, na região da CIC, em Curitiba, é atendida pela linha X41 Reforço Sabará, que liga a Rua Cassilda dos Santos Canfield ao Terminal Capão Raso. Casas e comércios da vila usam drywall em divisórias, forros e novos cômodos, e a KY fornece os materiais dessas obras, movimentando a mão de obra da Cidade Industrial.', focus: 'divisórias, forros e novos cômodos na região da CIC' },
  { slug: 'vila-verde-curitiba', name: 'Vila Verde', place: 'na Vila Verde, em Curitiba', context: 'A Vila Verde, na CIC, em Curitiba, é conhecida pela linha 627 Bosch, que parte da vila rumo ao Terminal Capão Raso, e pelo perfil de moradias e trabalhadores da região industrial. Reformas internas, paredes divisórias e forros de drywall são demandas frequentes na vila, e a KY fornece chapas, perfis e massas para essas obras.', focus: 'paredes divisórias, forros e reformas internas' },
  { slug: 'conjunto-parigot-de-souza-curitiba', name: 'Conjunto Parigot de Souza', place: 'no Conjunto Parigot de Souza, em Curitiba', context: 'O Conjunto Parigot de Souza é um dos conjuntos habitacionais mais conhecidos da CIC, em Curitiba, com blocos de apartamentos e moradias atendidos pelas linhas do Terminal CIC. Reformas de apartamentos, divisórias para criar cômodos e troca de forros em drywall aparecem com frequência nas cotações da região, e a KY fornece os materiais dessas obras.', focus: 'reformas de apartamentos, divisórias e forros' },
  { slug: 'centro-sao-jose-dos-pinhais', name: 'Centro de São José dos Pinhais', place: 'no Centro, em São José dos Pinhais', context: 'O Centro de São José dos Pinhais concentra a Rua XV de Novembro, a prefeitura, o comércio e os serviços da cidade, ao lado do Terminal Central. Lojas, escritórios, clínicas e moradias do centro usam drywall em divisórias, forros e reformas rápidas, e a KY fornece os materiais dessas obras, acompanhando o comércio central do município.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'sao-pedro-sao-jose-dos-pinhais', name: 'São Pedro', place: 'no São Pedro, em São José dos Pinhais', context: 'O São Pedro é um bairro oficial de São José dos Pinhais, com perfil residencial e comércio de bairro. Casas em reforma ou ampliação e pequenos comércios usam paredes de drywall, forros e fechamentos leves, e a KY fornece chapas, perfis e isolamentos para essas obras, apoiando instaladores da cidade.', focus: 'reformas de casas, forros e fechamentos leves' },
  { slug: 'del-rey-sao-jose-dos-pinhais', name: 'Del Rey', place: 'no Del Rey, em São José dos Pinhais', context: 'O Del Rey é um bairro oficial de São José dos Pinhais, de perfil residencial, com moradias consolidadas e comércio local. Ampliações, criação de cômodos e isolamento entre ambientes em drywall estão entre os pedidos de quem reforma no bairro, e a KY fornece os materiais dessas obras com entrega programada.', focus: 'ampliações, novos cômodos e isolamento' },
  { slug: 'rio-verde-colombo', name: 'Rio Verde', place: 'no Rio Verde, em Colombo', context: 'O Rio Verde é um bairro oficial de Colombo, atendido pelo CRAS Rio Verde e conhecido pelo comércio da Rua da Pedreira e pelo Supermercado Rio Verde, com acesso pela Estrada da Ribeira (BR-476). Moradias e lojas do bairro usam drywall em reformas, divisórias e forros, e a KY fornece os materiais dessas obras, fortalecendo o comércio e os serviços locais.', focus: 'reformas, divisórias e forros residenciais e comerciais' },
  { slug: 'campo-pequeno-colombo', name: 'Campo Pequeno', place: 'no Campo Pequeno, em Colombo', context: 'O Campo Pequeno é um bairro oficial de Colombo, na divisa com o Santa Cândida, em Curitiba, próximo ao Parque Atuba e com comércio, supermercados e farmácias no entorno. Casas em reforma ou ampliação e pequenos comércios formam o contexto mais comum das cotações de materiais de drywall no bairro, e a KY fornece chapas e perfis para essas obras.', focus: 'reformas de casas, pequenos comércios e forros' },
  { slug: 'embu-colombo', name: 'Embú', place: 'no Embú, em Colombo', context: 'O Embú é um bairro oficial de Colombo, com moradias e serviços locais em área de crescimento da cidade. Construções novas, ampliações e forros de drywall movimentam a procura por materiais de construção a seco no bairro, e a KY fornece esses materiais com entrega programada a partir de Curitiba.', focus: 'construções novas, ampliações e forros' },
  { slug: 'guarani-colombo', name: 'Guarani', place: 'no Guarani, em Colombo', context: 'O Guarani é um bairro oficial e residencial de Colombo, na região da Rua Copérnico, próximo ao Maracanã, à UPA 24 Horas Maracanã e ao Terminal Maracanã, com acesso pela Estrada da Ribeira. Moradias do bairro em reforma usam divisórias, forros e novos cômodos em drywall, e a KY fornece os materiais dessas obras, movimentando instaladores de Colombo.', focus: 'divisórias, forros e reformas residenciais' },
  { slug: 'bonilauri-pinhais', name: 'Bonilauri', place: 'no Bonilauri, em Pinhais', context: 'O Bonilauri é um bairro oficial de Pinhais, de perfil residencial, entre o Centro e a divisa com Curitiba. Reformas de casas, paredes divisórias e forros de drywall aparecem com frequência nas cotações do bairro, e a KY fornece chapas, perfis e massas para essas obras, fortalecendo a mão de obra local.', focus: 'paredes divisórias, forros e reformas de casas' },
  { slug: 'jardim-atuba-pinhais', name: 'Jardim Atuba', place: 'no Jardim Atuba, em Pinhais', context: 'O Jardim Atuba é um bairro oficial de Pinhais, na divisa com o Atuba, em Curitiba, em região de moradias e comércios ligada pelo eixo da Rodovia Deputado João Leopoldo Jacomel. Ampliações, novos cômodos e fechamentos leves em steel frame e drywall são avaliados por quem constrói no bairro, e a KY fornece os materiais dessas obras.', focus: 'ampliações, novos cômodos e fechamentos leves' },
  { slug: 'sao-vicente-araucaria', name: 'São Vicente', place: 'no São Vicente, em Araucária', context: 'O São Vicente, em Araucária, é o bairro da Rua São Vicente de Paulo, onde ficam o Hospital Municipal de Araucária e o Colégio Bom Jesus São Vicente, atendido pelas linhas metropolitanas H11 (Araucária/Pinheirinho) e H12 (Araucária/Portão). Moradias e comércios do bairro usam drywall em reformas internas, divisórias e forros, e a KY fornece os materiais dessas obras.', focus: 'reformas internas, divisórias e forros' },
  { slug: 'barigui-araucaria', name: 'Barigui', place: 'no Barigui, em Araucária', context: 'O Barigui, em Araucária, é conhecido pelas linhas 19 Barigui/Angélica e 42 Barigui/Rodoviária e pelo eixo da Avenida das Araucárias, com moradias e empresas no entorno. Galpões, escritórios e casas do bairro usam divisórias, forros e fechamentos em construção a seco, e a KY fornece os materiais dessas obras, apoiando a atividade produtiva da região.', focus: 'divisórias, forros e fechamentos residenciais e produtivos' },
  { slug: 'estacao-araucaria', name: 'Estação', place: 'no Estação, em Araucária', context: 'O Estação é um bairro oficial de Araucária, na região da antiga estação ferroviária que deu nome ao bairro, com moradias e comércios. Reformas, ampliações e forros de drywall são demandas comuns de quem cota materiais no bairro, e a KY fornece chapas, perfis e isolamentos para essas obras.', focus: 'reformas, ampliações e forros residenciais' },
  { slug: 'cercadinho-campo-largo', name: 'Cercadinho', place: 'no Cercadinho, em Campo Largo', context: 'O Cercadinho é um bairro oficial de Campo Largo, de perfil residencial, com moradias e comércio de bairro. Casas novas, ampliações e troca de forros em drywall e steel frame aparecem nas cotações da região, e a KY fornece os materiais dessas obras, acompanhando o crescimento do bairro.', focus: 'casas novas, ampliações e forros' },
  { slug: 'aparecida-campo-largo', name: 'Aparecida', place: 'no Aparecida, em Campo Largo', context: 'O Aparecida é um bairro oficial de Campo Largo, com moradias consolidadas e serviços locais. Reformas internas, divisórias e isolamento entre ambientes em drywall estão entre os usos mais procurados no bairro, e a KY fornece chapas, perfis e massas para essas obras.', focus: 'reformas internas, divisórias e isolamento' },
  { slug: 'botiatuba-almirante-tamandare', name: 'Botiatuba', place: 'no Botiatuba, em Almirante Tamandaré', context: 'O Botiatuba é uma região conhecida de Almirante Tamandaré, com moradias e áreas em desenvolvimento ligadas ao eixo de acesso a Rio Branco do Sul. Construções, ampliações e forros com planejamento de entrega a partir de Curitiba são o contexto típico de uso dos materiais no bairro, e a KY fornece chapas e perfis para essas obras.', focus: 'construções, ampliações e forros com entrega programada' },
  { slug: 'jardim-roma-almirante-tamandare', name: 'Jardim Roma', place: 'no Jardim Roma, em Almirante Tamandaré', context: 'O Jardim Roma, em Almirante Tamandaré, é um loteamento residencial conhecido da cidade, com casas em construção e reforma. Novos cômodos, divisórias e forros de drywall movimentam a procura por materiais no bairro, e a KY fornece esses materiais para obras que empregam instaladores locais.', focus: 'novos cômodos, divisórias e forros residenciais' },
  { slug: 'santa-maria-fazenda-rio-grande', name: 'Santa Maria', place: 'no Santa Maria, em Fazenda Rio Grande', context: 'O Santa Maria é um bairro oficial de Fazenda Rio Grande, cidade entre as que mais crescem na Região Metropolitana de Curitiba, com loteamentos e moradias novas. Casas em construção e ampliação usam drywall e steel frame pela rapidez da obra a seco, e a KY fornece os materiais dessas obras, acompanhando o crescimento do bairro.', focus: 'casas novas, ampliações e forros' },
  { slug: 'jardim-das-laranjeiras-piraquara', name: 'Jardim das Laranjeiras', place: 'no Jardim das Laranjeiras, em Piraquara', context: 'O Jardim das Laranjeiras, em Piraquara, é uma região residencial conhecida da cidade, com moradias e comércio local. Reformas, divisórias internas e forros de drywall aparecem com frequência nas cotações do bairro, e a KY fornece chapas, perfis e massas para essas obras, valorizando o comércio de bairro.', focus: 'reformas, divisórias internas e forros' },
  { slug: 'santa-luzia-quatro-barras', name: 'Santa Luzia', place: 'no Santa Luzia, em Quatro Barras', context: 'O Santa Luzia, em Quatro Barras, reúne moradias em cidade da Região Metropolitana cercada por áreas verdes, no eixo da Rodovia BR-116. Construções, ampliações e forros com planejamento de entrega a partir de Curitiba são o contexto típico de uso dos materiais no bairro, e a KY fornece esses materiais para as obras da região.', focus: 'construções, ampliações e forros com entrega programada' },
  { slug: 'jardim-daher-campina-grande-do-sul', name: 'Jardim Daher', place: 'no Jardim Daher, em Campina Grande do Sul', context: 'O Jardim Daher, em Campina Grande do Sul, é um bairro residencial conhecido da cidade, vizinho à sede do município. Casas do bairro em reforma e ampliação usam chapas, perfis e forros de drywall, e a KY fornece esses materiais para obras que empregam mão de obra local e movimentam o comércio da cidade.', focus: 'reformas, ampliações e forros residenciais' },
  { slug: 'moradias-augusta-curitiba', name: 'Moradias Augusta', place: 'no Moradias Augusta, em Curitiba', context: 'O Moradias Augusta é um conjunto residencial conhecido do Campo Comprido, em Curitiba, com blocos de apartamentos nas ruas Robert Redzimski e Deputado Paulo Wright, perto do comércio da Rua João Dembinski e da Universidade Positivo. Reformas de apartamentos, divisórias para criar cômodos e troca de forros em drywall são demandas frequentes nos blocos, e a KY fornece os materiais dessas obras, movimentando instaladores da zona oeste da capital.', focus: 'reformas de apartamentos, divisórias e forros' },
  { slug: 'barro-preto-sao-jose-dos-pinhais', name: 'Barro Preto', place: 'no Barro Preto, em São José dos Pinhais', context: 'O Barro Preto é um bairro oficial de São José dos Pinhais, listado pela prefeitura entre os bairros do município, com moradias e áreas de perfil mais espaçado. Casas em reforma ou ampliação e fechamentos leves em drywall e steel frame aparecem nas cotações da região, e a KY fornece chapas, perfis e isolamentos para essas obras, apoiando a mão de obra local.', focus: 'reformas, ampliações e fechamentos leves' },
  { slug: 'italia-sao-jose-dos-pinhais', name: 'Itália', place: 'no Itália, em São José dos Pinhais', context: 'O Itália é um bairro oficial e populoso de São José dos Pinhais, com milhares de domicílios, moradias consolidadas e comércio de bairro. Divisórias, forros e reformas internas em drywall estão entre os pedidos mais comuns de quem mora no bairro, e a KY fornece os materiais dessas obras com entrega programada a partir de Curitiba.', focus: 'divisórias, forros e reformas internas' },
  { slug: 'aruja-sao-jose-dos-pinhais', name: 'Arujá', place: 'no Arujá, em São José dos Pinhais', context: 'O Arujá é um bairro oficial de São José dos Pinhais, de perfil residencial e áreas mais espaçadas, citado nos indicadores da prefeitura. Construções novas, ampliações e forros em construção a seco movimentam a procura por materiais na região, e a KY fornece esses materiais, acompanhando o crescimento do bairro.', focus: 'construções novas, ampliações e forros' },
  { slug: 'cristal-sao-jose-dos-pinhais', name: 'Cristal', place: 'no Cristal, em São José dos Pinhais', context: 'O Cristal é um bairro de São José dos Pinhais registrado nos relatórios de localidades da prefeitura, com moradias e comércio local. Reformas internas, paredes divisórias e isolamento entre ambientes em drywall estão entre os usos mais procurados no bairro, e a KY fornece chapas, perfis e massas para essas obras.', focus: 'reformas internas, divisórias e isolamento' },
  { slug: 'jurema-sao-jose-dos-pinhais', name: 'Jurema', place: 'no Jurema, em São José dos Pinhais', context: 'O Jurema é uma localidade de São José dos Pinhais registrada nos relatórios municipais, com moradias e áreas em desenvolvimento. Casas em reforma e ampliação usam drywall e steel frame pela rapidez da obra a seco, e a KY fornece os materiais dessas obras, gerando trabalho para instaladores da cidade.', focus: 'reformas, ampliações e forros residenciais' },
  { slug: 'sao-cristovao-sao-jose-dos-pinhais', name: 'São Cristóvão', place: 'no São Cristóvão, em São José dos Pinhais', context: 'O São Cristóvão é um bairro de São José dos Pinhais citado nos relatórios de localidades da prefeitura, com moradias consolidadas e serviços de bairro. Divisórias, forros e novos cômodos em drywall aparecem com frequência nas cotações da região, e a KY fornece os materiais dessas obras, fortalecendo o comércio local.', focus: 'divisórias, forros e novos cômodos' },
  { slug: 'arruda-colombo', name: 'Arruda', place: 'no Arruda, em Colombo', context: 'O Arruda é um dos bairros urbanos oficiais de Colombo, listado pela prefeitura entre os 42 bairros do município, com moradias e comércio de bairro. Reformas, divisórias e forros de drywall movimentam a procura por materiais de construção a seco no bairro, e a KY fornece esses materiais com entrega programada a partir de Curitiba.', focus: 'reformas, divisórias e forros residenciais e comerciais' },
  { slug: 'palmital-colombo', name: 'Palmital', place: 'no Palmital, em Colombo', context: 'O Palmital é um bairro urbano oficial de Colombo, na lista de bairros da prefeitura, de perfil residencial. Casas novas, ampliações e troca de forros em drywall e steel frame aparecem nas cotações da região, e a KY fornece os materiais dessas obras, acompanhando o crescimento do bairro.', focus: 'casas novas, ampliações e forros' },
  { slug: 'sao-dimas-colombo', name: 'São Dimas', place: 'no São Dimas, em Colombo', context: 'O São Dimas é um bairro urbano oficial de Colombo, conhecido por ruas com nomes de flores, como a Rua do Girassol, entre a Rua das Margaridas e a Rua das Gérberas. Moradias do bairro em reforma usam divisórias, forros e novos cômodos em drywall, e a KY fornece os materiais dessas obras, movimentando instaladores de Colombo.', focus: 'divisórias, forros e reformas residenciais' },
  { slug: 'rincao-colombo', name: 'Rincão', place: 'no Rincão, em Colombo', context: 'O Rincão é um bairro urbano oficial de Colombo, listado pela prefeitura entre os bairros da área urbana do município, com moradias e serviços locais. Construções, ampliações e forros com planejamento de entrega a partir de Curitiba são o contexto típico de uso dos materiais no bairro, e a KY fornece chapas e perfis para essas obras.', focus: 'construções, ampliações e forros com entrega programada' },
  { slug: 'boqueirao-araucaria', name: 'Boqueirão', place: 'no Boqueirão, em Araucária', context: 'O Boqueirão é um bairro urbano oficial de Araucária, na lista de bairros urbanos da prefeitura, com moradias e comércios. Divisórias, forros e fechamentos em construção a seco são demandas comuns de quem constrói ou reforma no bairro, e a KY fornece os materiais dessas obras, apoiando o desenvolvimento local.', focus: 'divisórias, forros e fechamentos residenciais e comerciais' },
  { slug: 'chapada-araucaria', name: 'Chapada', place: 'no Chapada, em Araucária', context: 'O Chapada é um bairro urbano oficial de Araucária, entre os bairros urbanos reconhecidos pela prefeitura do município. Casas em reforma ou ampliação e pequenos comércios usam paredes de drywall, forros e fechamentos leves, e a KY fornece chapas, perfis e isolamentos para essas obras.', focus: 'reformas de casas, forros e fechamentos leves' },
  { slug: 'vila-nova-araucaria', name: 'Vila Nova', place: 'na Vila Nova, em Araucária', context: 'A Vila Nova é um bairro urbano oficial de Araucária, na lista de bairros urbanos da prefeitura, com moradias consolidadas e comércio local. Ampliações, criação de cômodos e isolamento entre ambientes em drywall estão entre os pedidos de quem reforma na vila, e a KY fornece os materiais dessas obras com entrega programada.', focus: 'ampliações, novos cômodos e isolamento' },
  { slug: 'cachoeira-araucaria', name: 'Cachoeira', place: 'no Cachoeira, em Araucária', context: 'O Cachoeira é um bairro urbano oficial de Araucária, na região do Rio Cachoeira, um dos rios que cortam o município, com ruas como a José Gregório da Silva. Moradias e comércios do bairro usam drywall e steel frame em reformas e ampliações, e a KY fornece os materiais dessas obras para a região.', focus: 'reformas, ampliações e fechamentos leves' },
  { slug: 'guajuvira-araucaria', name: 'Guajuvira', place: 'no Guajuvira, em Araucária', context: 'O Guajuvira é um distrito de Araucária com status de subprefeitura, com acesso fácil ao centro do município e às saídas para Curitiba, Lapa e Campo Largo. Casas, chácaras urbanas e comércios do distrito usam divisórias, forros e fechamentos em construção a seco, e a KY fornece os materiais dessas obras com entrega programada a partir de Curitiba.', focus: 'divisórias, forros e fechamentos com entrega programada' },
  { slug: 'pacotuba-almirante-tamandare', name: 'Pacotuba', place: 'no Pacotuba, em Almirante Tamandaré', context: 'O Pacotuba é uma região conhecida de Almirante Tamandaré, com moradias, chácaras e espaços de lazer, como a arena esportiva da Rua Dalzira Sila. Construções, ampliações e forros em drywall e steel frame movimentam a procura por materiais na região, e a KY fornece esses materiais para obras que empregam mão de obra local.', focus: 'construções, ampliações e forros residenciais' },
  { slug: 'parque-sao-jorge-almirante-tamandare', name: 'Parque São Jorge', place: 'no Parque São Jorge, em Almirante Tamandaré', context: 'O Parque São Jorge, em Almirante Tamandaré, foi um dos bairros contemplados pelo programa estadual Asfalto Novo, Vida Nova, com pavimentação de vias urbanas. Com as ruas renovadas, moradores reformam e ampliam suas casas, e a KY fornece chapas, perfis e massas de drywall para essas obras, valorizando o bairro.', focus: 'reformas e ampliações de casas e forros' },
  { slug: 'jardim-monte-santo-almirante-tamandare', name: 'Jardim Monte Santo', place: 'no Jardim Monte Santo, em Almirante Tamandaré', context: 'O Jardim Monte Santo, em Almirante Tamandaré, é um loteamento residencial conhecido da cidade, com sobrados e casas de uso misto. Novos cômodos, divisórias e forros de drywall movimentam a procura por materiais no bairro, e a KY fornece esses materiais, apoiando instaladores e o comércio da região.', focus: 'novos cômodos, divisórias e forros residenciais' },
  { slug: 'roca-nova-piraquara', name: 'Roça Nova', place: 'no Roça Nova, em Piraquara', context: 'O Roça Nova é uma localidade de Piraquara listada entre os bairros do município, cidade conhecida pelos mananciais da Serra do Mar. Moradias e chácaras urbanas da região usam drywall em reformas, divisórias e forros, e a KY fornece os materiais dessas obras com entrega programada a partir de Curitiba.', focus: 'reformas, divisórias e forros com entrega programada' },
  { slug: 'vila-franca-piraquara', name: 'Vila Franca', place: 'na Vila Franca, em Piraquara', context: 'A Vila Franca é uma localidade de Piraquara listada entre os bairros do município, com moradias e comércio de bairro. Casas em reforma ou ampliação usam chapas, perfis e forros de construção a seco, e a KY fornece esses materiais para obras que empregam instaladores locais.', focus: 'reformas, ampliações e forros residenciais' },
  { slug: 'jardim-dos-estados-quatro-barras', name: 'Jardim dos Estados', place: 'no Jardim dos Estados, em Quatro Barras', context: 'O Jardim dos Estados é um bairro de Quatro Barras, cidade da Região Metropolitana no eixo da Rodovia BR-116, cercada por áreas verdes. Moradias do bairro em construção e reforma usam drywall e steel frame pela rapidez da obra a seco, e a KY fornece os materiais dessas obras, acompanhando o crescimento da cidade.', focus: 'casas novas, reformas e forros' },
  { slug: 'lageado-quatro-barras', name: 'Lageado', place: 'no Lageado, em Quatro Barras', context: 'O Lageado é uma localidade de Quatro Barras, com moradias e áreas de perfil mais espaçado no município da BR-116. Construções, ampliações e forros com planejamento de entrega a partir de Curitiba são o contexto típico de uso dos materiais na região, e a KY fornece chapas e perfis para essas obras.', focus: 'construções, ampliações e forros com entrega programada' },
  { slug: 'vila-fatima-quatro-barras', name: 'Vila Fátima', place: 'na Vila Fátima, em Quatro Barras', context: 'A Vila Fátima é uma localidade de Quatro Barras, com moradias e serviços de bairro em cidade cercada por áreas verdes da Serra do Mar. Reformas internas, divisórias e isolamento entre ambientes em drywall estão entre os usos mais procurados na vila, e a KY fornece chapas, perfis e massas para essas obras.', focus: 'reformas internas, divisórias e isolamento' },
  // Leva 10 (21/12/2026): conjuntos/vilas populares de Curitiba (Atenas, Moradias Belém, Vila Esperança, Gabineto), Colônia Murici, Colônia Zacarias e Campo Largo da Roseira (SJP), Colombo (Alto da Cruz, Jardim Paraná, Vila Nova), Jardim Holandês e centros de Araucária, Campo Largo, Fazenda Rio Grande, Almirante Tamandaré, Piraquara, Quatro Barras, Campina Grande do Sul e Mandirituba, Jardim Esmeralda (Campo Largo), Jardim Greenfield (Fazenda Rio Grande) e Jardim Cecília (Campina Grande do Sul) — localidades reais, conteúdo próprio por localidade.
  { slug: 'conjunto-atenas-curitiba', name: 'Conjunto Atenas', place: 'no Conjunto Atenas, em Curitiba', context: 'O Conjunto Atenas é um conjunto habitacional na Cidade Industrial de Curitiba (CIC), na região do CMEI Conjunto Atenas II, na Rua Cidade de Coronel Freitas. Reformas de apartamentos, divisórias para criar home office e troca de forros em drywall aparecem com frequência nas cotações da região, e a KY fornece os materiais dessas obras, movimentando instaladores da zona oeste da capital.', focus: 'reformas de apartamentos, divisórias e forros' },
  { slug: 'moradias-belem-curitiba', name: 'Moradias Belém', place: 'nas Moradias Belém, em Curitiba', context: 'As Moradias Belém são um conjunto habitacional conhecido do Boqueirão, em Curitiba, com moradias e comércio de bairro na zona sudeste da capital. Casas do conjunto em reforma usam chapas, perfis e forros de drywall para criar cômodos e melhorar o isolamento, e a KY fornece esses materiais para obras que empregam mão de obra local.', focus: 'novos cômodos, forros e reformas residenciais' },
  { slug: 'vila-esperanca-curitiba', name: 'Vila Esperança', place: 'na Vila Esperança, em Curitiba', context: 'A Vila Esperança é uma vila conhecida do Atuba, em Curitiba, na divisa com Pinhais, com moradias e comércio local. Ampliações, divisórias internas e forros de drywall são demandas comuns de quem reforma na vila, e a KY fornece chapas, perfis e massas para essas obras, valorizando o comércio de bairro da região norte.', focus: 'ampliações, divisórias internas e forros' },
  { slug: 'jardim-gabineto-curitiba', name: 'Jardim Gabineto', place: 'no Jardim Gabineto, em Curitiba', context: 'O Jardim Gabineto é uma comunidade residencial na Cidade Industrial de Curitiba (CIC), próxima ao Campo Comprido, com moradias consolidadas e serviços locais. Reformas internas, paredes divisórias e isolamento entre ambientes em drywall estão entre os usos mais procurados no bairro, e a KY fornece os materiais dessas obras para instaladores da zona oeste.', focus: 'reformas internas, divisórias e isolamento' },
  { slug: 'colonia-murici-sao-jose-dos-pinhais', name: 'Colônia Murici', place: 'na Colônia Murici, em São José dos Pinhais', context: 'A Colônia Murici, na área rural de São José dos Pinhais, possui roteiro próprio de turismo rural, com chácaras, restaurantes e moradias. Construções, ampliações de casas e espaços de atendimento ao visitante usam drywall e steel frame pela rapidez da obra a seco, e a KY fornece esses materiais, apoiando o desenvolvimento do turismo e do comércio local.', focus: 'construções, ampliações e espaços comerciais rurais' },
  { slug: 'colonia-zacarias-sao-jose-dos-pinhais', name: 'Colônia Zacarias', place: 'na Colônia Zacarias, em São José dos Pinhais', context: 'A Colônia Zacarias é uma localidade de São José dos Pinhais, com chácaras, moradias e referência na Capela Nossa Senhora do Rosário, na Rua José Francisco Negoseki. Reformas, novos cômodos e forros em construção a seco aparecem nas cotações da região, e a KY fornece chapas, perfis e isolamentos com entrega programada a partir de Curitiba.', focus: 'reformas, novos cômodos e forros com entrega programada' },
  { slug: 'campo-largo-da-roseira-sao-jose-dos-pinhais', name: 'Campo Largo da Roseira', place: 'no Campo Largo da Roseira, em São José dos Pinhais', context: 'O Campo Largo da Roseira é uma localidade conhecida de São José dos Pinhais, com moradias, chácaras e comércio local em área de perfil misto do município. Construções novas, ampliações e fechamentos leves em steel frame e drywall são avaliados por quem constrói na região, e a KY fornece os materiais dessas obras.', focus: 'construções novas, ampliações e fechamentos leves' },
  { slug: 'alto-da-cruz-colombo', name: 'Alto da Cruz', place: 'no Alto da Cruz, em Colombo', context: 'O Alto da Cruz é um bairro residencial conhecido de Colombo, com moradias e comércio de bairro na região alta da cidade. Casas em reforma ou ampliação e pequenos comércios usam paredes de drywall, forros e fechamentos leves, e a KY fornece os materiais dessas obras, fortalecendo a mão de obra local de Colombo.', focus: 'reformas de casas, forros e fechamentos leves' },
  { slug: 'jardim-parana-colombo', name: 'Jardim Paraná', place: 'no Jardim Paraná, em Colombo', context: 'O Jardim Paraná é um bairro residencial de Colombo, com moradias consolidadas e serviços de bairro. Divisórias para criar cômodos, forros rebaixados e isolamento entre ambientes em drywall estão entre os pedidos de quem reforma no bairro, e a KY fornece chapas, perfis e massas para essas obras.', focus: 'divisórias, forros rebaixados e isolamento' },
  { slug: 'vila-nova-colombo', name: 'Vila Nova', place: 'na Vila Nova, em Colombo', context: 'A Vila Nova é uma localidade residencial conhecida de Colombo, com moradias e comércio local. Construções, ampliações e troca de forros em drywall e steel frame aparecem nas cotações da região, e a KY fornece os materiais dessas obras com entrega programada a partir de Curitiba.', focus: 'construções, ampliações e forros' },
  { slug: 'centro-araucaria', name: 'Centro de Araucária', place: 'no Centro, em Araucária', context: 'O Centro de Araucária concentra a prefeitura, o comércio e os serviços da cidade, com lojas, escritórios e moradias no entorno. Comércios e residências do centro usam drywall em divisórias, forros e reformas rápidas, e a KY fornece os materiais dessas obras, acompanhando o comércio central do município.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'centro-campo-largo', name: 'Centro de Campo Largo', place: 'no Centro, em Campo Largo', context: 'O Centro de Campo Largo reúne a prefeitura, a igreja matriz, o comércio e os serviços da cidade conhecida pela louça e pela cerâmica. Lojas, escritórios, clínicas e moradias do centro usam drywall em divisórias, forros e reformas, e a KY fornece os materiais dessas obras, fortalecendo o comércio central.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'jardim-esmeralda-campo-largo', name: 'Jardim Esmeralda', place: 'no Jardim Esmeralda, em Campo Largo', context: 'O Jardim Esmeralda é um bairro residencial de Campo Largo, com moradias e comércio de bairro. Casas novas, ampliações e forros de drywall movimentam a procura por materiais de construção a seco no bairro, e a KY fornece esses materiais para obras que empregam instaladores locais.', focus: 'casas novas, ampliações e forros' },
  { slug: 'centro-fazenda-rio-grande', name: 'Centro de Fazenda Rio Grande', place: 'no Centro, em Fazenda Rio Grande', context: 'O Centro de Fazenda Rio Grande concentra a prefeitura, o comércio e os serviços de uma das cidades que mais crescem na Região Metropolitana de Curitiba. Lojas, escritórios e moradias do centro usam drywall em divisórias, forros e reformas rápidas, e a KY fornece os materiais dessas obras, acompanhando o crescimento do município.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'jardim-greenfield-fazenda-rio-grande', name: 'Jardim Greenfield', place: 'no Jardim Greenfield, em Fazenda Rio Grande', context: 'O Jardim Greenfield é um loteamento residencial conhecido de Fazenda Rio Grande, com casas novas e moradias em consolidação. Construções e ampliações em drywall e steel frame são frequentes em loteamentos novos pela rapidez da obra a seco, e a KY fornece os materiais dessas obras.', focus: 'casas novas, ampliações e forros em loteamento novo' },
  { slug: 'centro-almirante-tamandare', name: 'Centro de Almirante Tamandaré', place: 'no Centro, em Almirante Tamandaré', context: 'O Centro de Almirante Tamandaré reúne a prefeitura, o comércio e os serviços da cidade, no eixo de ligação com Curitiba e Rio Branco do Sul. Lojas, escritórios e moradias do centro usam drywall em divisórias, forros e reformas, e a KY fornece os materiais dessas obras com entrega programada.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'jardim-holandes-piraquara', name: 'Jardim Holandês', place: 'no Jardim Holandês, em Piraquara', context: 'O Jardim Holandês é um loteamento residencial conhecido de Piraquara, município dos mananciais da Região Metropolitana. Casas do loteamento em construção e reforma usam chapas, perfis e forros de drywall, e a KY fornece esses materiais para obras que empregam mão de obra local.', focus: 'construções, reformas e forros residenciais' },
  { slug: 'centro-piraquara', name: 'Centro de Piraquara', place: 'no Centro, em Piraquara', context: 'O Centro de Piraquara concentra a prefeitura, o comércio e os serviços do município dos mananciais, com moradias e lojas no entorno. Comércios e residências do centro usam drywall em divisórias, forros e reformas, e a KY fornece os materiais dessas obras, valorizando o comércio central da cidade.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'centro-quatro-barras', name: 'Centro de Quatro Barras', place: 'no Centro, em Quatro Barras', context: 'O Centro de Quatro Barras reúne a prefeitura, o comércio e os serviços do município no eixo da Rodovia BR-116, cercado por áreas verdes. Lojas, escritórios e moradias do centro usam drywall em divisórias, forros e reformas rápidas, e a KY fornece os materiais dessas obras.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'jardim-cecilia-campina-grande-do-sul', name: 'Jardim Cecília', place: 'no Jardim Cecília, em Campina Grande do Sul', context: 'O Jardim Cecília é um bairro residencial de Campina Grande do Sul, com moradias e comércio de bairro próximos à sede do município. Reformas, ampliações e forros de drywall aparecem nas cotações do bairro, e a KY fornece chapas, perfis e massas para essas obras, movimentando instaladores locais.', focus: 'reformas, ampliações e forros residenciais' },
  { slug: 'centro-campina-grande-do-sul', name: 'Centro de Campina Grande do Sul', place: 'no Centro, em Campina Grande do Sul', context: 'O Centro de Campina Grande do Sul concentra a prefeitura, o comércio e os serviços do município, no eixo da Rodovia BR-116. Lojas, escritórios e moradias do centro usam drywall em divisórias, forros e reformas, e a KY fornece os materiais dessas obras, acompanhando o comércio central da cidade.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'centro-mandirituba', name: 'Centro de Mandirituba', place: 'no Centro, em Mandirituba', context: 'O Centro de Mandirituba reúne a prefeitura, o comércio e os serviços do município, no eixo da Rodovia BR-116 ao sul da Região Metropolitana. Comércios e moradias do centro usam drywall em divisórias, forros e reformas, e a KY fornece os materiais dessas obras com entrega programada a partir de Curitiba.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'centro-lapa', name: 'Centro da Lapa', place: 'no Centro, na Lapa', context: 'O Centro da Lapa é o centro histórico do município, com o casario tombado, o comércio e os serviços da cidade. Lojas, pousadas, escritórios e moradias do centro usam drywall em divisórias, forros e reformas internas, e a KY fornece os materiais dessas obras com entrega programada, respeitando o perfil histórico das construções.', focus: 'divisórias, forros e reformas internas no centro histórico' },
  { slug: 'vila-autodromo-curitiba', name: 'Vila Autódromo', place: 'na Vila Autódromo, em Curitiba', context: 'A Vila Autódromo é uma das subdivisões do Cajuru citadas pela Prefeitura de Curitiba e dá nome à linha de ônibus 323 Vila Autódromo, circular que sai do Terminal Oficinas. Moradias da vila e do entorno da Rua dos Ferroviários e da Rua da Trindade usam drywall em divisórias, forros e reformas internas, e a KY fornece esses materiais a poucos minutos dali, fortalecendo o comércio da zona leste.', focus: 'divisórias, forros e reformas internas perto do Terminal Oficinas' },
  { slug: 'conjunto-mercurio-curitiba', name: 'Conjunto Mercúrio', place: 'no Conjunto Mercúrio, em Curitiba', context: 'O Conjunto Mercúrio é um conjunto residencial do Cajuru citado pela Prefeitura de Curitiba e atendido pela linha 331 Mercúrio, do Terminal Centenário. Apartamentos e casas do conjunto passam por reformas de banheiros, cozinhas e divisórias, demanda atendida com materiais de drywall cotados na KY, que movimenta fornecedores e mão de obra da própria zona leste.', focus: 'reformas de apartamentos, divisórias e forros no Cajuru' },
  { slug: 'jardim-solitude-curitiba', name: 'Jardim Solitude', place: 'no Jardim Solitude, em Curitiba', context: 'O Jardim Solitude é uma das subdivisões do Cajuru relacionadas pela Prefeitura de Curitiba, na região dos terminais Centenário e Oficinas. O bairro residencial concentra casas em reforma e ampliação, obras que usam chapas, perfis e isolamentos de construção a seco fornecidos pela KY, com retirada rápida pela proximidade com a loja da BR-277.', focus: 'ampliações, forros e paredes internas na zona leste' },
  { slug: 'vila-trindade-curitiba', name: 'Vila Trindade', place: 'na Vila Trindade, em Curitiba', context: 'A Vila Trindade, no Cajuru, é atendida pela linha 321 Trindade, que liga os terminais Oficinas e Centenário pela Rua da Trindade, conforme a Urbs. Moradias e pequenos comércios da vila reformam com divisórias e forros de drywall, materiais que a KY fornece na mesma região, apoiando o comércio e os instaladores da zona leste de Curitiba.', focus: 'divisórias, forros e reformas de moradias e comércios' },
  { slug: 'vila-marumbi-curitiba', name: 'Vila Marumbi', place: 'na Vila Marumbi, em Curitiba', context: 'A Vila Marumbi é uma das subdivisões do Cajuru citadas pela Prefeitura de Curitiba, na zona leste da cidade. Casas da vila e do entorno passam por reformas internas, criação de cômodos e troca de forros, obras que consomem materiais de drywall e steel frame fornecidos pela KY, gerando demanda para o comércio e a mão de obra locais.', focus: 'criação de cômodos, forros e reformas residenciais' },
  { slug: 'vila-sao-domingos-curitiba', name: 'Vila São Domingos', place: 'na Vila São Domingos, em Curitiba', context: 'A Vila São Domingos é uma das subdivisões do Cajuru relacionadas pela Prefeitura de Curitiba. O perfil é residencial, com casas que ampliam quartos, fecham áreas de serviço e reformam banheiros, serviços que usam construção a seco e contam com os materiais da KY, na mesma zona leste, com entrega programada para a obra não parar.', focus: 'ampliações de quartos, áreas de serviço e banheiros' },
  { slug: 'roseira-de-sao-sebastiao-sao-jose-dos-pinhais', name: 'Roseira de São Sebastião', place: 'no Roseira de São Sebastião, em São José dos Pinhais', context: 'A Roseira de São Sebastião é bairro oficial de São José dos Pinhais, listado pela prefeitura entre os que mais cresceram em população e domicílios. Na transição entre a área urbana e a rural, casas novas e ampliações são frequentes, e a KY fornece os materiais de drywall e steel frame dessas obras, acompanhando o crescimento do bairro.', focus: 'casas novas, ampliações e fechamentos leves' },
  { slug: 'academia-sao-jose-dos-pinhais', name: 'Academia', place: 'na Academia, em São José dos Pinhais', context: 'A Academia é bairro oficial de São José dos Pinhais, listado nas estatísticas de população e domicílios da prefeitura, com perfil residencial e de chácaras. Moradias do bairro passam por reformas e ampliações que usam drywall e estruturas leves, materiais que a KY cota e fornece a partir de Curitiba, atendendo também as obras do entorno rural do município.', focus: 'reformas, ampliações e fechamentos em moradias e chácaras' },
  { slug: 'cachoeira-sao-jose-dos-pinhais', name: 'Cachoeira', place: 'na Cachoeira, em São José dos Pinhais', context: 'A Cachoeira é bairro oficial de São José dos Pinhais, listado pela prefeitura, em área de perfil mais rural do município. Sítios, chácaras e moradias da região constroem anexos, galpões leves e reformas internas, obras que usam steel frame e drywall e contam com os materiais da KY, com entrega programada a partir do Cajuru.', focus: 'anexos, galpões leves e reformas em área rural' },
  { slug: 'campina-do-taquaral-sao-jose-dos-pinhais', name: 'Campina do Taquaral', place: 'na Campina do Taquaral, em São José dos Pinhais', context: 'A Campina do Taquaral é localidade oficial de São José dos Pinhais, citada nas relações de bairros e regiões rurais da prefeitura. A região de sítios e moradias demanda construções leves, ampliações e fechamentos, serviços que usam materiais de construção a seco fornecidos pela KY, apoiando quem constrói e reforma no interior do município.', focus: 'construções leves, ampliações e fechamentos rurais' },
  { slug: 'dom-rodrigo-sao-jose-dos-pinhais', name: 'Dom Rodrigo', place: 'no Dom Rodrigo, em São José dos Pinhais', context: 'O Dom Rodrigo é bairro oficial de São José dos Pinhais, entre os criados e delimitados pelas leis complementares municipais citadas pela prefeitura. Bairro em consolidação, reúne moradias que reformam e ampliam com divisórias, forros e fechamentos em drywall, materiais fornecidos pela KY para as obras da região.', focus: 'divisórias, forros e ampliações em bairro em consolidação' },
  { slug: 'miringuava-sao-jose-dos-pinhais', name: 'Miringuava', place: 'no Miringuava, em São José dos Pinhais', context: 'O Miringuava é bairro oficial de São José dos Pinhais, listado pela prefeitura, na região do rio Miringuava, curso de água conhecido do município. Moradias e chácaras da região reformam e constroem anexos com estruturas leves, e a KY fornece os materiais de drywall e steel frame dessas obras, com atendimento a partir de Curitiba.', focus: 'anexos, reformas e fechamentos leves' },
  { slug: 'centro-colombo', name: 'Centro de Colombo', place: 'no Centro, em Colombo', context: 'O Centro é um dos bairros urbanos oficiais de Colombo, listado pela prefeitura, e concentra o comércio e os serviços da cidade, com referências como o Bosque da Uva e o Ginásio Gilmar Pavin. Lojas, escritórios e moradias do centro usam drywall em divisórias, forros e reformas, e a KY fornece esses materiais, fortalecendo o comércio central colombense.', focus: 'divisórias comerciais, forros e reformas no centro da cidade' },
  { slug: 'santa-terezinha-colombo', name: 'Santa Terezinha', place: 'no Santa Terezinha, em Colombo', context: 'A Santa Terezinha é um dos bairros urbanos oficiais de Colombo, listado pela prefeitura, no eixo da Avenida Colombo e da Rua João Maria dos Santos. Moradias e comércios do bairro reformam com forros, divisórias e fechamentos em drywall, materiais que a KY fornece para as obras da região norte da Região Metropolitana.', focus: 'forros, divisórias e reformas residenciais e comerciais' },
  { slug: 'jardim-ana-rosa-colombo', name: 'Jardim Ana Rosa', place: 'no Jardim Ana Rosa, em Colombo', context: 'O Jardim Ana Rosa é um loteamento conhecido de Colombo, na região do Arruda, citado pela Câmara Municipal ao tratar da quadra de esporte do Jardim Ana Rosa II, na Rua do Sabiá. Casas do jardim passam por reformas e ampliações que usam materiais de drywall, fornecidos pela KY, movimentando o comércio e os instaladores de Colombo.', focus: 'reformas, ampliações e forros de casas' },
  { slug: 'vila-yara-colombo', name: 'Vila Yara', place: 'na Vila Yara, em Colombo', context: 'A Vila Yara é um bairro conhecido de Colombo, na região da Rua Abel Scuissiato, eixo comercial que liga Colombo ao Atuba, em Curitiba. Moradias e comércios da vila e do entorno reformam com divisórias e forros de drywall, e a KY fornece os materiais dessas obras, apoiando o comércio da divisa entre os dois municípios.', focus: 'divisórias, forros e reformas perto do Atuba' },
  { slug: 'jardim-dos-estados-piraquara', name: 'Jardim dos Estados', place: 'no Jardim dos Estados, em Piraquara', context: 'O Jardim dos Estados é bairro oficial de Piraquara, confirmado pela lei municipal de divisão de bairros de 2026, e recebeu obras de pavimentação da prefeitura em ruas como Goiás, Amazonas e Pernambuco e na Avenida Santa Catarina. Com a infraestrutura avançando, casas do bairro reformam e ampliam, e a KY fornece os materiais de drywall e steel frame dessas obras.', focus: 'reformas, ampliações e forros residenciais' },
  { slug: 'vila-juliana-piraquara', name: 'Vila Juliana', place: 'na Vila Juliana, em Piraquara', context: 'A Vila Juliana é bairro oficial de Piraquara, confirmado pela lei municipal de divisão de bairros de 2026, na região central do município. Moradias da vila passam por reformas internas, divisórias e forros, obras que usam construção a seco e contam com os materiais da KY, fortalecendo o comércio e a mão de obra de Piraquara.', focus: 'divisórias, forros e reformas internas' },
  { slug: 'jardim-tropical-piraquara', name: 'Jardim Tropical', place: 'no Jardim Tropical, em Piraquara', context: 'O Jardim Tropical é bairro oficial de Piraquara, confirmado pela lei municipal de divisão de bairros de 2026, e foi contemplado em obras de pavimentação da prefeitura, em ruas com nomes de cidades como Petrópolis e Uruguaiana. Casas do jardim reformam e criam novos cômodos com drywall, materiais que a KY cota e fornece para a região.', focus: 'novos cômodos, forros e reformas de casas' },
  { slug: 'guarituba-central-piraquara', name: 'Guarituba Central', place: 'no Guarituba Central, em Piraquara', context: 'O Guarituba Central é bairro oficial de Piraquara, criado na divisão de bairros da lei municipal de 2026 dentro da grande região do Guarituba, a mais populosa do município. O comércio da Avenida Pastor Adolfo Weidmann e as moradias do entorno usam drywall em divisórias, forros e reformas, e a KY fornece esses materiais, acompanhando o crescimento da região.', focus: 'divisórias comerciais, forros e reformas no Guarituba' },
  { slug: 'sao-tiago-piraquara', name: 'São Tiago', place: 'no São Tiago, em Piraquara', context: 'O São Tiago é bairro oficial de Piraquara, confirmado pela lei municipal de divisão de bairros de 2026. Bairro residencial do município dos mananciais, reúne casas em reforma e ampliação, obras que usam chapas, perfis e isolamentos de drywall fornecidos pela KY, com atendimento a partir do Cajuru, em Curitiba.', focus: 'ampliações, forros e paredes internas' },
  { slug: 'vila-rosa-piraquara', name: 'Vila Rosa', place: 'na Vila Rosa, em Piraquara', context: 'A Vila Rosa é bairro oficial de Piraquara, confirmado pela lei municipal de divisão de bairros de 2026, e conta com academia ao ar livre instalada pela prefeitura. Moradias da vila reformam banheiros, cozinhas e divisórias internas com materiais de construção a seco, que a KY fornece para as obras de Piraquara e da região dos mananciais.', focus: 'reformas de banheiros, cozinhas e divisórias' },
  { slug: 'parque-das-aguas-pinhais', name: 'Parque das Águas', place: 'no Parque das Águas, em Pinhais', context: 'O Parque das Águas é bairro oficial de Pinhais, na região do parque homônimo, área de lazer conhecida do município. Moradias e comércios do entorno passam por reformas, ampliações e fechamentos que usam drywall e steel frame, materiais que a KY fornece, apoiando o desenvolvimento de um dos municípios que mais crescem na Região Metropolitana.', focus: 'reformas, ampliações e fechamentos leves' },
  { slug: 'borda-do-campo-piraquara', name: 'Borda do Campo', place: 'na Borda do Campo, em Piraquara', context: 'A Borda do Campo é bairro oficial de Piraquara, confirmado pela lei municipal de divisão de bairros de 2026, na saída do município em direção a Quatro Barras e à BR-116. Moradias e chácaras da região constroem anexos, ampliam e reformam com estruturas leves, e a KY fornece os materiais de drywall e steel frame dessas obras.', focus: 'anexos, ampliações e reformas em moradias e chácaras' },
  { slug: 'jardim-roseli-sao-jose-dos-pinhais', name: 'Jardim Roseli', place: 'no Jardim Roseli, em São José dos Pinhais', context: 'O Jardim Roseli é uma das localidades atendidas pela Administração Regional Borda do Campo da Prefeitura de São José dos Pinhais, na região da Estrada da Roseira. Moradias do jardim reformam e ampliam com divisórias, forros e fechamentos leves, e a KY fornece os materiais de construção a seco dessas obras, movimentando o comércio e a mão de obra da região.', focus: 'divisórias, forros e reformas residenciais' },
  { slug: 'jardim-guarani-sao-jose-dos-pinhais', name: 'Jardim Guarani', place: 'no Jardim Guarani, em São José dos Pinhais', context: 'O Jardim Guarani integra a área da Administração Regional Borda do Campo, em São José dos Pinhais, região de moradias em crescimento atendida pela Estrada da Roseira. Casas do jardim criam novos cômodos e reformam ambientes com drywall, e a KY cota e fornece chapas, perfis e isolamentos para essas obras.', focus: 'novos cômodos, forros e ampliações de casas' },
  { slug: 'jardim-santa-ana-sao-jose-dos-pinhais', name: 'Jardim Santa Ana', place: 'no Jardim Santa Ana, em São José dos Pinhais', context: 'O Jardim Santa Ana é localidade da região do Borda do Campo, em São José dos Pinhais, atendida pela administração regional instalada na Estrada da Roseira. Reformas internas, paredes divisórias e forros de drywall são demandas frequentes das moradias do jardim, atendidas com os materiais da KY.', focus: 'paredes divisórias, forros e reformas internas' },
  { slug: 'jardim-martinopolis-sao-jose-dos-pinhais', name: 'Jardim Martinópolis', place: 'no Jardim Martinópolis, em São José dos Pinhais', context: 'O Jardim Martinópolis faz parte das localidades da Administração Regional Borda do Campo, em São José dos Pinhais. O bairro residencial concentra casas em reforma e ampliação, obras que usam construção a seco e contam com o fornecimento da KY, apoiando o desenvolvimento local.', focus: 'ampliações, divisórias e forros residenciais' },
  { slug: 'jardim-dom-bosco-sao-jose-dos-pinhais', name: 'Jardim Dom Bosco', place: 'no Jardim Dom Bosco, em São José dos Pinhais', context: 'O Jardim Dom Bosco é localidade atendida pela Administração Regional Borda do Campo, em São José dos Pinhais, na região leste do município. Moradias do jardim passam por reformas de banheiros, cozinhas e divisórias internas com materiais de drywall fornecidos pela KY.', focus: 'reformas de banheiros, cozinhas e divisórias' },
  { slug: 'jardim-santa-catarina-sao-jose-dos-pinhais', name: 'Jardim Santa Catarina', place: 'no Jardim Santa Catarina, em São José dos Pinhais', context: 'O Jardim Santa Catarina integra a área da Administração Regional Borda do Campo, em São José dos Pinhais. Casas do jardim reformam e criam ambientes com chapas, perfis e lãs de isolamento da KY, materiais que chegam à região a partir da loja do Cajuru, em Curitiba.', focus: 'forros, divisórias e isolamento entre ambientes' },
  { slug: 'libanopolis-sao-jose-dos-pinhais', name: 'Libanópolis', place: 'em Libanópolis, em São José dos Pinhais', context: 'Libanópolis é localidade rural da região do Borda do Campo, em São José dos Pinhais, citada nos registros da administração regional do município. Propriedades e moradias da região constroem anexos, galpões leves e reformas com steel frame e drywall, materiais que a KY fornece para o interior do município.', focus: 'anexos, galpões leves e reformas em propriedades' },
  { slug: 'planta-virginia-sao-jose-dos-pinhais', name: 'Planta Virgínia', place: 'na Planta Virgínia, em São José dos Pinhais', context: 'A Planta Virgínia é localidade da área da Administração Regional Borda do Campo, em São José dos Pinhais. Moradias da planta reformam e ampliam com paredes e forros de drywall, e a KY fornece os materiais dessas obras, fortalecendo a construção local.', focus: 'paredes, forros e ampliações residenciais' },
  { slug: 'mariental-lapa', name: 'Mariental', place: 'em Mariental, na Lapa', context: 'Mariental é distrito da Lapa criado em 1878 por imigrantes alemães do Volga, com a Paróquia Imaculada Conceição como referência da comunidade, às margens da BR-476. Moradias e comércios do distrito reformam e constroem com materiais leves, e a KY fornece drywall e steel frame para as obras da região histórica da Lapa.', focus: 'reformas, divisórias e construções leves no distrito' },
  { slug: 'agua-azul-lapa', name: 'Água Azul', place: 'em Água Azul, na Lapa', context: 'Água Azul é um dos distritos históricos da Lapa, município do Caminho das Tropas, na Região Metropolitana de Curitiba. Casas e propriedades do distrito passam por reformas e ampliações que usam construção a seco, com materiais fornecidos pela KY.', focus: 'ampliações, forros e reformas em moradias e propriedades' },
  { slug: 'sao-luiz-do-puruna-balsa-nova', name: 'São Luiz do Purunã', place: 'em São Luiz do Purunã, em Balsa Nova', context: 'São Luiz do Purunã é distrito de Balsa Nova no alto da Escarpa Devoniana, a cerca de 50 km de Curitiba pela BR-277, conhecido pelo Cânion da Faxina, pelas pousadas e pelo turismo rural dos pomares de kiwi. Chalés, pousadas e casas de campo da região são construídos e reformados em steel frame e drywall, materiais que a KY fornece, apoiando o turismo e o comércio local.', focus: 'chalés, pousadas e casas de campo em steel frame' },
  { slug: 'areia-branca-dos-assis-mandirituba', name: 'Areia Branca dos Assis', place: 'em Areia Branca dos Assis, em Mandirituba', context: 'Areia Branca dos Assis é distrito de Mandirituba criado por lei estadual em 1967, com a Capela São Benedito, de 1910, como marco da comunidade, junto à BR-116. Moradias do distrito reformam e ampliam com drywall, e a KY fornece os materiais, atendendo o sul da Região Metropolitana.', focus: 'reformas, ampliações e forros residenciais' },
  { slug: 'espigao-das-antas-mandirituba', name: 'Espigão das Antas', place: 'no Espigão das Antas, em Mandirituba', context: 'O Espigão das Antas é um dos distritos de Mandirituba, no sul da Região Metropolitana de Curitiba. Propriedades e moradias da localidade constroem anexos e reformam com estruturas leves de steel frame e drywall fornecidas pela KY.', focus: 'anexos, reformas e fechamentos leves' },
  { slug: 'catanduvas-do-sul-contenda', name: 'Catanduvas do Sul', place: 'em Catanduvas do Sul, em Contenda', context: 'Catanduvas do Sul é distrito de Contenda criado pela lei estadual nº 4.926, de 1964, na divisa com Araucária e Quitandinha. Casas e propriedades do distrito passam por reformas e ampliações com materiais de construção a seco fornecidos pela KY.', focus: 'reformas, ampliações e forros em moradias' },
  { slug: 'trigolandia-pien', name: 'Trigolândia', place: 'em Trigolândia, em Piên', context: 'Trigolândia é distrito de Piên, no sul da Região Metropolitana de Curitiba, de colonização alemã e polonesa. Moradias e comércios do distrito reformam e constroem com drywall e steel frame, materiais que a KY cota e fornece para a região.', focus: 'divisórias, forros e construções leves' },
  { slug: 'campina-dos-maias-pien', name: 'Campina dos Maias', place: 'em Campina dos Maias, em Piên', context: 'Campina dos Maias é um dos distritos de Piên, município da Região Metropolitana de Curitiba conhecido pela produção rural. Propriedades e casas do distrito ampliam e reformam com estruturas leves, e a KY fornece os materiais de drywall e steel frame dessas obras.', focus: 'anexos, ampliações e reformas em propriedades' },
  { slug: 'lageado-dos-vieiras-rio-negro', name: 'Lageado dos Vieiras', place: 'no Lageado dos Vieiras, em Rio Negro', context: 'O Lageado dos Vieiras é distrito de Rio Negro, município paranaense na divisa com Santa Catarina, banhado pelo rio Negro. Moradias da localidade reformam e criam novos cômodos com drywall, materiais que a KY fornece para o extremo sul da Região Metropolitana.', focus: 'novos cômodos, forros e reformas residenciais' },
  { slug: 'bateias-campo-largo', name: 'Bateias', place: 'em Bateias, em Campo Largo', context: 'Bateias é distrito de Campo Largo, na Região Metropolitana de Curitiba, conhecido pelas olarias e pela cerâmica do município. Casas e comércios do distrito reformam e ampliam com construção a seco, e a KY fornece chapas, perfis e isolamentos para essas obras.', focus: 'reformas, ampliações e divisórias comerciais' },
  { slug: 'capelinha-adrianopolis', name: 'Capelinha', place: 'na Capelinha, em Adrianópolis', context: 'A Capelinha é um dos distritos de Adrianópolis, município do Vale do Ribeira paranaense, na Região Metropolitana de Curitiba. Moradias da localidade passam por reformas e fechamentos com materiais leves de drywall fornecidos pela KY.', focus: 'reformas, fechamentos e forros residenciais' },
  { slug: 'sete-barras-adrianopolis', name: 'Sete Barras', place: 'em Sete Barras, em Adrianópolis', context: 'Sete Barras é distrito de Adrianópolis, no Vale do Ribeira, região de moradias e propriedades rurais da Região Metropolitana de Curitiba. Construções e reformas na localidade usam steel frame e drywall, materiais que a KY fornece a partir de Curitiba.', focus: 'construções leves, anexos e reformas' },
  { slug: 'barra-do-capivari-bocaiuva-do-sul', name: 'Barra do Capivari', place: 'na Barra do Capivari, em Bocaiúva do Sul', context: 'A Barra do Capivari é o distrito de Bocaiúva do Sul, município da Região Metropolitana de Curitiba no Vale do Ribeira. Casas e propriedades do distrito reformam e ampliam com materiais de construção a seco fornecidos pela KY.', focus: 'ampliações, forros e reformas em propriedades' },
  { slug: 'espirito-santo-campo-do-tenente', name: 'Espírito Santo', place: 'no Espírito Santo, em Campo do Tenente', context: 'O Espírito Santo é um dos distritos de Campo do Tenente, município do sul da Região Metropolitana de Curitiba. Moradias da localidade criam divisórias, forros e novos cômodos com drywall, materiais que a KY cota e fornece para a região.', focus: 'divisórias, forros e novos cômodos' },
  { slug: 'lagoinha-tijucas-do-sul', name: 'Lagoinha', place: 'na Lagoinha, em Tijucas do Sul', context: 'A Lagoinha é um dos distritos de Tijucas do Sul, município da Região Metropolitana de Curitiba conhecido pelas chácaras e pelo turismo rural. Casas de campo e moradias do distrito são reformadas e ampliadas em steel frame e drywall, materiais fornecidos pela KY.', focus: 'casas de campo, ampliações e reformas' },
  { slug: 'tabatinga-tijucas-do-sul', name: 'Tabatinga', place: 'na Tabatinga, em Tijucas do Sul', context: 'A Tabatinga é distrito de Tijucas do Sul, na Região Metropolitana de Curitiba, região de chácaras e moradias em crescimento. Obras na localidade usam chapas, perfis e placas cimentícias da KY em reformas, anexos e fechamentos leves.', focus: 'anexos, fechamentos leves e reformas' },
  { slug: 'vila-pantanal-curitiba', name: 'Vila Pantanal', place: 'na Vila Pantanal, em Curitiba', context: 'A Vila Pantanal, no Alto Boqueirão, reúne mais de 760 famílias e passa por regularização fundiária acompanhada pela Cohab-CT, com Ecoponto próprio nas ruas Tenente Coronel Villigran Cabrita e Nair Ferraz Cazellato. As casas e sobrados da vila e do entorno reformam e ampliam com frequência, e a KY fornece chapas, perfis e isolamentos para essas obras, fortalecendo o comércio e a mão de obra da região do Boqueirão.', focus: 'reformas, ampliações e divisórias em casas e sobrados da vila e do Alto Boqueirão' },
  { slug: 'vila-icarai-curitiba', name: 'Vila Icaraí', place: 'na Vila Icaraí, em Curitiba', context: 'A Vila Icaraí, no Cajuru, é uma das comunidades curitibanas em processo de regularização fundiária pela Cohab-CT, tema de indicações recentes na Câmara Municipal. Fica a poucos minutos da loja da KY na BR-277, o que facilita a retirada de materiais para as reformas e ampliações das moradias da vila e do entorno do Cajuru.', focus: 'reformas residenciais e forros perto da loja do Cajuru' },
  { slug: 'vila-barigui-curitiba', name: 'Vila Barigui', place: 'na Vila Barigui, em Curitiba', context: 'A Vila Barigui, na Cidade Industrial (CIC), é conhecida pelas enchentes do rio Barigui e pelas obras de urbanização e moradia popular da região. Casas e comércios do entorno reformam com materiais leves e de montagem rápida, e a KY fornece drywall e steel frame para essas obras no maior bairro de Curitiba.', focus: 'reformas, divisórias e ampliações residenciais e comerciais no CIC' },
  { slug: 'moradias-arroio-curitiba', name: 'Moradias Arroio', place: 'no Moradias Arroio, em Curitiba', context: 'O Moradias Arroio, na Cidade Industrial (CIC), é empreendimento habitacional da Cohab-CT que recebeu mais de uma centena de casas e sobrados para famílias reassentadas da bacia do rio Formosa. Os moradores ampliam e personalizam as unidades com divisórias e forros leves, e a KY fornece os materiais de construção a seco para essas melhorias no CIC.', focus: 'divisórias, forros e ampliações em unidades habitacionais do CIC' },
  { slug: 'moradias-nilo-curitiba', name: 'Moradias Nilo', place: 'no Moradias Nilo, em Curitiba', context: 'O Moradias Nilo, no Alto Boqueirão, é conjunto habitacional construído pela Cohab-CT para famílias reassentadas de áreas de risco da região. As unidades recebem ampliações, fechamentos e divisórias internas ao longo dos anos, e a KY fornece chapas, perfis e massas para essas obras, com a loja do Cajuru a poucos minutos pela BR-277.', focus: 'ampliações, fechamentos e divisórias em casas do Alto Boqueirão' },
  { slug: 'vila-29-de-outubro-curitiba', name: 'Vila 29 de Outubro', place: 'na Vila 29 de Outubro, em Curitiba', context: 'A Vila 29 de Outubro, no Caximba, é uma das comunidades mais conhecidas do extremo sul de Curitiba, atendida por projetos sociais e obras de infraestrutura da Prefeitura. Moradias e pequenos comércios da vila e do entorno do Caximba reformam e ampliam com materiais de montagem rápida, fornecidos pela KY para as obras da região sul da cidade.', focus: 'reformas e ampliações residenciais no Caximba e no sul de Curitiba' },
  { slug: 'contenda-sao-jose-dos-pinhais', name: 'Contenda', place: 'no Contenda, em São José dos Pinhais', context: 'O Contenda é bairro de perfil rural de São José dos Pinhais, delimitado pelas Leis Complementares 45/2009 e 112/2016, com chácaras, sítios e moradias ao longo das estradas da região. Galpões leves, anexos e reformas de casas de chácara usam drywall e steel frame, e a KY fornece os materiais para as obras do bairro e do entorno rural do município.', focus: 'anexos, galpões leves e reformas em chácaras e moradias rurais' },
  { slug: 'mergulhao-sao-jose-dos-pinhais', name: 'Mergulhão', place: 'no Mergulhão, em São José dos Pinhais', context: 'O Mergulhão é localidade de São José dos Pinhais citada nos relatórios e nas obras públicas do município, na região entre o Guatupê e a zona rural. Moradias e chácaras da localidade reformam e ampliam com frequência, e a KY fornece chapas, perfis e placas cimentícias para essas obras no município.', focus: 'reformas e ampliações de moradias e chácaras da localidade' },
  { slug: 'jardim-apolo-sao-jose-dos-pinhais', name: 'Jardim Apolo', place: 'no Jardim Apolo, em São José dos Pinhais', context: 'O Jardim Apolo é loteamento residencial de São José dos Pinhais incluído no programa municipal de iluminação em LED, com centenas de luminárias instaladas nas ruas do bairro. As casas do loteamento passam por reformas e ampliações constantes, e a KY fornece materiais de drywall e steel frame para as obras do bairro.', focus: 'reformas, forros e ampliações em casas do loteamento' },
  { slug: 'jardim-carmem-sao-jose-dos-pinhais', name: 'Jardim Carmem', place: 'no Jardim Carmem, em São José dos Pinhais', context: 'O Jardim Carmem é bairro residencial de São José dos Pinhais citado nos editais e contratos de pavimentação e conservação viária do município. Moradores reformam e ampliam as casas com divisórias e forros leves, e a KY fornece os materiais de construção a seco para as obras do bairro e do entorno.', focus: 'divisórias, forros e reformas residenciais' },
  { slug: 'gramados-pien', name: 'Gramados', place: 'em Gramados, em Piên', context: 'Gramados é distrito de Piên reconhecido nos cadastros oficiais do Estado, ligado à sede pela PR-281, onde a Prefeitura executa obras de terceira faixa no trecho Gramados–Aterrado Alto. Moradias, chácaras e comércios do distrito reformam e constroem com materiais leves, e a KY fornece drywall e steel frame para as obras da região sul da Região Metropolitana.', focus: 'reformas, divisórias e construções leves no distrito' },
  { slug: 'campo-alto-tijucas-do-sul', name: 'Campo Alto', place: 'em Campo Alto, em Tijucas do Sul', context: 'Campo Alto é distrito de Tijucas do Sul, listado entre os distritos do município nos cadastros oficiais de saneamento e do IBGE, em região de chácaras e produção rural. Casas de campo, anexos e galpões leves do distrito usam estruturas a seco, e a KY fornece os materiais de drywall e steel frame para essas obras.', focus: 'casas de campo, anexos e galpões leves em área rural' },
  { slug: 'lajeado-campo-do-tenente', name: 'Lajeado', place: 'em Lajeado, em Campo do Tenente', context: 'Lajeado é distrito de Campo do Tenente, ao lado do distrito de Espírito Santo, em município de perfil rural do sul da Região Metropolitana. Moradias e propriedades rurais do distrito reformam e ampliam com materiais de montagem rápida, e a KY fornece chapas, perfis e placas para as obras da localidade.', focus: 'reformas e ampliações de moradias e propriedades rurais' },
  { slug: 'villa-motta-adrianopolis', name: 'Villa Motta', place: 'em Villa Motta, em Adrianópolis', context: 'Villa Motta é distrito de Adrianópolis, no Vale do Ribeira, listado com Capelinha e Sete Barras entre os distritos do município nos cadastros oficiais. As moradias e os comércios do distrito, ligados à sede pelas estradas da região, reformam com materiais leves, e a KY fornece drywall e steel frame para essas obras.', focus: 'reformas, divisórias e construções leves no Vale do Ribeira' },
  { slug: 'sao-sebastiao-cerro-azul', name: 'São Sebastião', place: 'em São Sebastião, em Cerro Azul', context: 'São Sebastião é distrito de Cerro Azul criado pela Lei Estadual 790/1951, um dos dois distritos atuais do município do Vale do Ribeira. Moradias e comércios do distrito reformam e ampliam com materiais de construção a seco, e a KY fornece chapas, perfis e isolamentos para as obras da localidade e da sede.', focus: 'reformas e construções leves no distrito e na sede' },
  { slug: 'acungui-rio-branco-do-sul', name: 'Açungui', place: 'em Açungui, em Rio Branco do Sul', context: 'Açungui é distrito de Rio Branco do Sul, um dos dois distritos do município conhecido como Capital do Cimento, no Vale do Ribeira. As moradias do distrito, em região de relevo acidentado e estradas vicinais, reformam com materiais leves de fácil transporte, e a KY fornece drywall e steel frame para essas obras.', focus: 'reformas e ampliações de moradias no distrito' },
  { slug: 'sao-silvestre-campo-largo', name: 'São Silvestre', place: 'em São Silvestre, em Campo Largo', context: 'São Silvestre é distrito de Campo Largo desde 1943, quando foi transferido de Cerro Azul pelo Decreto-Lei Estadual 199, em região de chácaras e produção rural do município. Casas de campo, anexos e galpões do distrito usam estruturas leves, e a KY fornece os materiais de construção a seco para as obras da localidade.', focus: 'casas de campo, anexos e galpões leves em área rural' },
  { slug: 'tres-corregos-campo-largo', name: 'Três Córregos', place: 'em Três Córregos, em Campo Largo', context: 'Três Córregos é localidade rural de Campo Largo, citada entre os bairros e distritos do município, em região de sítios e pequenas propriedades. Moradias e anexos rurais da localidade reformam e ampliam com drywall e steel frame, materiais fornecidos pela KY para as obras do interior do município.', focus: 'reformas e anexos em propriedades rurais' },
  { slug: 'capivari-colombo', name: 'Capivari', place: 'no Capivari, em Colombo', context: 'O Capivari é bairro de Colombo citado nas listas de bairros do município, em região de transição entre a área urbana e as chácaras da zona norte. Casas e comércios do bairro reformam e ampliam com frequência, e a KY fornece chapas, perfis e placas cimentícias para essas obras em Colombo.', focus: 'reformas, ampliações e divisórias residenciais e comerciais' },
  { slug: 'serrinha-contenda', name: 'Serrinha', place: 'na Serrinha, em Contenda', context: 'A Serrinha é localidade de Contenda citada entre os bairros do município, vizinha do distrito de Catanduvas do Sul, em região de pequenas propriedades rurais do sul da Região Metropolitana. Moradias e anexos da localidade usam materiais leves nas reformas, fornecidos pela KY para as obras de Contenda e entorno.', focus: 'reformas e anexos em moradias rurais' },
  { slug: 'taca-campina-grande-do-sul', name: 'Taça', place: 'na Taça, em Campina Grande do Sul', context: 'A Taça é localidade de Campina Grande do Sul citada entre os bairros do município, na região da BR-116 que liga Curitiba ao interior do Estado. Moradias e comércios de beira de estrada da localidade reformam com materiais de montagem rápida, e a KY fornece drywall e steel frame para essas obras.', focus: 'reformas residenciais e comerciais na região da BR-116' },
  { slug: 'cerne-campina-grande-do-sul', name: 'Cerne', place: 'no Cerne, em Campina Grande do Sul', context: 'O Cerne é localidade de Campina Grande do Sul citada entre os bairros do município, em área de chácaras e moradias na zona de transição para Quatro Barras. As casas da localidade passam por reformas e ampliações com divisórias e forros leves, com materiais fornecidos pela KY para as obras da região.', focus: 'reformas, forros e ampliações em chácaras e moradias' },
  { slug: 'jardim-evangelico-rio-branco-do-sul', name: 'Jardim Evangélico', place: 'no Jardim Evangélico, em Rio Branco do Sul', context: 'O Jardim Evangélico é bairro de Rio Branco do Sul citado entre os bairros urbanos do município, a Capital do Cimento no Vale do Ribeira. As casas do bairro reformam e ampliam com frequência, e a KY fornece materiais de drywall e steel frame para essas obras, complementando a tradição cimenteira da cidade com construção a seco.', focus: 'reformas, divisórias e ampliações residenciais' },
  { slug: 'lageado-doutor-ulysses', name: 'Lageado', place: 'em Lageado, em Doutor Ulysses', context: 'Lageado é localidade de Doutor Ulysses citada entre os bairros do município, no Vale do Ribeira, em região de relevo forte e propriedades rurais. Moradias do Lageado e do entorno reformam com materiais leves, de transporte e montagem mais simples nas estradas da região, fornecidos pela KY para as obras do município.', focus: 'reformas e construções leves em área rural' },
  { slug: 'ponte-alta-pien', name: 'Ponte Alta', place: 'na Ponte Alta, em Piên', context: 'A Ponte Alta é bairro de Piên atendido pela unidade de saúde da família localizada na Avenida Paraná, conforme a relação de unidades da Prefeitura de Piên, no eixo do distrito de Trigolândia. Moradias e comércios do bairro reformam e ampliam com frequência, e a KY fornece drywall e steel frame para essas obras, levando materiais de montagem rápida para o interior do município.', focus: 'reformas e ampliações residenciais e comerciais' },
  { slug: 'poco-frio-pien', name: 'Poço Frio', place: 'no Poço Frio, em Piên', context: 'O Poço Frio é bairro de Piên com unidade de saúde da família na estrada principal, citada na relação de unidades da Prefeitura de Piên, e extensão urbana reconhecida nos carnês de IPTU do município. As casas e chácaras do bairro passam por reformas e anexos, com materiais de drywall e steel frame fornecidos pela KY para as obras da região.', focus: 'reformas, forros e anexos em casas e chácaras' },
  { slug: 'quice-pien', name: 'Quicé', place: 'no Quicé, em Piên', context: 'O Quicé é bairro de Piên com unidade de saúde da família na estrada principal, conforme a relação de unidades da Prefeitura de Piên. A comunidade, de perfil rural e residencial, reforma moradias e galpões com materiais leves, e a KY fornece drywall e steel frame para essas obras, facilitando o transporte até as estradas do interior pienense.', focus: 'reformas residenciais e galpões leves' },
  { slug: 'campo-novo-pien', name: 'Campo Novo', place: 'no Campo Novo, em Piên', context: 'O Campo Novo é bairro de Piên com unidade de saúde da família e posto de saúde próprios, citados nos documentos da Prefeitura de Piên. Moradias do bairro e do entorno rural reformam e ampliam com divisórias e forros de drywall, com materiais fornecidos pela KY para as obras da região sul da Região Metropolitana.', focus: 'divisórias, forros e ampliações residenciais' },
  { slug: 'avencal-pien', name: 'Avencal', place: 'no Avencal, em Piên', context: 'O Avencal é um dos bairros urbanos de Piên citados pela Prefeitura na distribuição dos carnês de IPTU, com ecoponto na Rua Uberlândia, próximo à creche do bairro. O comércio e as casas do Avencal reformam com frequência, e a KY fornece materiais de drywall e steel frame para essas obras, apoiando o crescimento do bairro.', focus: 'reformas comerciais e residenciais' },
  { slug: 'fragosos-pien', name: 'Fragosos', place: 'nos Fragosos, em Piên', context: 'Fragosos é bairro de Piên com unidade de saúde da família na estrada principal, conforme a relação da Prefeitura de Piên, e rota regular da coleta municipal. As moradias da comunidade reformam e ganham anexos com construção a seco, e a KY fornece drywall e steel frame para essas obras no interior do município.', focus: 'reformas e anexos em moradias rurais e urbanas' },
  { slug: 'fazendinha-rio-negro', name: 'Fazendinha', place: 'na Fazendinha, em Rio Negro', context: 'A Fazendinha é o Distrito 2 de Rio Negro, com perímetro urbano e macrozoneamento próprios definidos pela Lei Complementar nº 044/2021 do município. O distrito tem vida própria, com moradias e comércio local que reformam e ampliam, e a KY fornece materiais de drywall e steel frame para essas obras no sul da Região Metropolitana.', focus: 'reformas, divisórias e ampliações no distrito' },
  { slug: 'volta-grande-rio-negro', name: 'Volta Grande', place: 'na Volta Grande, em Rio Negro', context: 'A Volta Grande é bairro de Rio Negro com ruas como a São Judas Tadeu e histórico de projetos habitacionais no planejamento municipal. As casas do bairro reformam e ampliam com frequência, e a KY fornece drywall e steel frame para essas obras, levando construção a seco para um dos bairros residenciais mais conhecidos do município.', focus: 'reformas e ampliações residenciais' },
  { slug: 'postinho-tijucas-do-sul', name: 'Postinho', place: 'no Postinho, em Tijucas do Sul', context: 'O Postinho é comunidade de Tijucas do Sul citada na relação de localidades da Secretaria Municipal de Saúde e no caminho rural para a Serra do Quiriri, a cerca de 26 km da sede. Moradias e pousos da comunidade reformam com materiais leves, de transporte mais simples pelas estradas rurais, fornecidos pela KY para as obras do município.', focus: 'reformas leves em moradias e pousos rurais' },
  { slug: 'ambrosios-tijucas-do-sul', name: 'Ambrósios', place: 'nos Ambrósios, em Tijucas do Sul', context: 'Ambrósios é localidade de Tijucas do Sul na Estrada dos Ambrósios, rota de acesso ao Alto Quiriri citada nos roteiros da região. As casas e chácaras da localidade passam por reformas e ampliações, e a KY fornece materiais de drywall e steel frame para essas obras, com peças leves para as estradas de serra.', focus: 'reformas e ampliações em chácaras e moradias' },
  { slug: 'lagoa-tijucas-do-sul', name: 'Lagoa', place: 'na Lagoa, em Tijucas do Sul', context: 'A Lagoa é localidade de Tijucas do Sul com área própria de agentes comunitários de saúde no edital da Prefeitura do município. Moradias do entorno reformam e ganham anexos com construção a seco, e a KY fornece drywall e steel frame para essas obras, atendendo também as comunidades vizinhas do interior tijuquense.', focus: 'reformas residenciais e anexos rurais' },
  { slug: 'quatro-pinheiros-mandirituba', name: 'Quatro Pinheiros', place: 'em Quatro Pinheiros, em Mandirituba', context: 'Quatro Pinheiros é distrito administrativo de Mandirituba, com perímetro urbano definido pelas Leis Complementares nº 78 e 79/2024 e agência comunitária dos Correios instalada pela Prefeitura. O distrito tem comércio e moradias próprios que reformam e ampliam, e a KY fornece materiais de drywall e steel frame para essas obras.', focus: 'reformas comerciais e residenciais no distrito' },
  { slug: 'campestre-dos-paulas-mandirituba', name: 'Campestre dos Paulas', place: 'em Campestre dos Paulas, em Mandirituba', context: 'Campestre dos Paulas é comunidade de Mandirituba com agência comunitária dos Correios instalada pela Prefeitura em 2025, citada entre as comunidades atendidas do município. As moradias da comunidade reformam e ampliam com materiais leves, e a KY fornece drywall e steel frame para essas obras na zona rural mandiritubense.', focus: 'reformas e ampliações em moradias rurais' },
  { slug: 'bugre-balsa-nova', name: 'Bugre', place: 'no Bugre, em Balsa Nova', context: 'O Bugre é distrito de Balsa Nova criado pela Lei Estadual nº 4.582/1962 e a maior localidade do município em população, com CREAS instalado no distrito conforme o projeto de assistência itinerante do Estado. Moradias e comércios do Bugre reformam com frequência, e a KY fornece materiais de drywall e steel frame para essas obras.', focus: 'reformas residenciais e comerciais no distrito' },
  { slug: 'sao-caetano-balsa-nova', name: 'São Caetano', place: 'em São Caetano, em Balsa Nova', context: 'São Caetano é localidade de Balsa Nova com unidade básica de saúde própria, onde também funcionam serviços do CRAS no salão da igreja local, conforme o projeto estadual de assistência itinerante. As casas da localidade reformam e ganham anexos com construção a seco, com materiais fornecidos pela KY para as obras da região.', focus: 'reformas e anexos residenciais' },
  { slug: 'jardim-serrinha-balsa-nova', name: 'Jardim Serrinha', place: 'no Jardim Serrinha, em Balsa Nova', context: 'O Jardim Serrinha é uma das localidades mais urbanizadas de Balsa Nova, citada no diagnóstico do Plano Diretor municipal, com escola municipal que recebe os serviços itinerantes do município. O bairro cresce com novas moradias, e a KY fornece materiais de drywall e steel frame para as construções e reformas da localidade.', focus: 'construções novas, divisórias e forros' },
  { slug: 'campestre-contenda', name: 'Campestre', place: 'no Campestre, em Contenda', context: 'O Campestre é localidade rural de Contenda com a Escola Municipal do Campo Senhor Bom Jesus e a UBS Campestre, ambas na estrada principal, conforme os documentos da Prefeitura. Moradias e propriedades rurais do Campestre reformam e ampliam, e a KY fornece materiais de drywall e steel frame para essas obras.', focus: 'reformas em moradias e propriedades rurais' },
  { slug: 'sao-pedro-contenda', name: 'São Pedro', place: 'em São Pedro, em Contenda', context: 'São Pedro é localidade rural de Contenda com UBS própria na estrada principal e posto de atendimento de saúde citado no plano municipal. As casas da localidade passam por reformas e ampliações com materiais leves, fornecidos pela KY para as obras do interior contendense.', focus: 'reformas e ampliações residenciais rurais' },
  { slug: 'jardim-planalto-contenda', name: 'Jardim Planalto', place: 'no Jardim Planalto, em Contenda', context: 'O Jardim Planalto é bairro urbano de Contenda com equipe de Estratégia Saúde da Família própria, citada no plano de contingência do município, entre os jardins que formam o perímetro urbano. As casas do bairro reformam e ampliam com frequência, e a KY fornece materiais de drywall e steel frame para essas obras.', focus: 'reformas, forros e divisórias residenciais' },
  { slug: 'bomba-cerro-azul', name: 'Bomba', place: 'na Bomba, em Cerro Azul', context: 'A Bomba é distrito de Cerro Azul com perímetro urbano próprio na revisão do Plano Diretor municipal, ao lado do distrito do Tigre. Moradias do distrito reformam e ganham anexos com construção a seco, e a KY fornece materiais de drywall e steel frame para essas obras no Vale do Ribeira paranaense.', focus: 'reformas e anexos em moradias do distrito' },
  { slug: 'tigre-cerro-azul', name: 'Tigre', place: 'no Tigre, em Cerro Azul', context: 'O Tigre é distrito de Cerro Azul com perímetro urbano definido na revisão do Plano Diretor do município. A comunidade, no Vale do Ribeira, reforma casas e comércios com materiais de montagem rápida, e a KY fornece drywall e steel frame para essas obras, facilitando a logística nas estradas da região.', focus: 'reformas comerciais e residenciais no distrito' },
  { slug: 'barra-bonita-cerro-azul', name: 'Barra Bonita', place: 'na Barra Bonita, em Cerro Azul', context: 'Barra Bonita é comunidade da região Ribeira Acima de Cerro Azul, a primeira da ordem de atendimento do Programa Porteira Adentro da Secretaria Municipal de Agricultura. Propriedades rurais e moradias da comunidade reformam com materiais leves, e a KY fornece drywall e steel frame para essas obras.', focus: 'reformas leves em propriedades rurais' },
  { slug: 'colonia-dos-padres-agudos-do-sul', name: 'Colônia dos Padres', place: 'na Colônia dos Padres, em Agudos do Sul', context: 'A Colônia dos Padres é bairro de Agudos do Sul listado entre os bairros do município, vizinho ao Centro e à Vila Nova. As moradias da colônia, de tradição rural, reformam e ampliam com construção a seco, e a KY fornece materiais de drywall e steel frame para essas obras no sul da Região Metropolitana.', focus: 'reformas e ampliações em moradias' },
  { slug: 'doce-grande-quitandinha', name: 'Doce Grande', place: 'no Doce Grande, em Quitandinha', context: 'O Doce Grande é um dos três distritos administrativos de Quitandinha, junto da sede e do Pangaré, conforme a divisão territorial do IBGE, na região da Serra do Doce Grande, que divide o município de Piên. As moradias e propriedades rurais do distrito reformam e ganham anexos com construção leve, e a KY fornece drywall e steel frame para essas obras, levando material de montagem rápida ao interior do município e movimentando o comércio de materiais da região.', focus: 'reformas, anexos e construções leves no distrito' },
  { slug: 'pangare-quitandinha', name: 'Pangaré', place: 'no Pangaré, em Quitandinha', context: 'O Pangaré é distrito de Quitandinha com unidade de saúde própria da prefeitura (UBS Pangaré), que também atende as localidades vizinhas do Cerrinho, do Quicé e do Doce Fino. Casas do distrito e do entorno rural ampliam cômodos e reformam interiores com frequência, e a KY abastece essas obras com chapas, perfis e isolamentos, contribuindo para o desenvolvimento das comunidades do interior quitandinhense.', focus: 'ampliações e reformas residenciais no distrito e no entorno rural' },
  { slug: 'lagoa-verde-quitandinha', name: 'Lagoa Verde', place: 'na Lagoa Verde, em Quitandinha', context: 'A Lagoa Verde é localidade rural de Quitandinha atendida pelo Centro de Saúde da Lagoa Verde da prefeitura, na estrada principal da comunidade. Moradias e galpões das propriedades da região pedem fechamentos e forros de reposição rápida, e a KY fornece os materiais de drywall e steel frame dessas obras, com lista planejada para aproveitar a viagem a partir da loja do Cajuru, em Curitiba.', focus: 'fechamentos, forros e reformas em moradias e galpões rurais' },
  { slug: 'turvo-quitandinha', name: 'Turvo', place: 'no Turvo, em Quitandinha', context: 'O Turvo é localidade de Quitandinha com Centro de Saúde próprio da prefeitura, que também cobre as cachoeiras Knopik e do Ipanema e a comunidade da Campina, em área rural cortada pelos rios do município, como o Rio da Várzea. Quem constrói ou reforma no Turvo busca material leve e fácil de transportar pelas estradas do interior, e a KY atende essas obras com drywall e steel frame, apoiando o crescimento das comunidades rurais de Quitandinha.', focus: 'construções e reformas leves em área rural' },
  { slug: 'azaleia-campo-do-tenente', name: 'Azaléia', place: 'na Azaléia, em Campo do Tenente', context: 'A Azaléia é bairro de Campo do Tenente listado na relação oficial de CEPs da prefeitura, cortado pela Avenida Gabriel Kais, uma das vias principais da sede do município. As casas do bairro reformam interiores e ganham novos cômodos com divisórias de drywall, e a KY fornece chapas, perfis e forros para essas obras no sul da Região Metropolitana, fortalecendo o comércio de materiais que atende a cidade.', focus: 'divisórias, forros e reformas residenciais' },
  { slug: 'divino-campo-do-tenente', name: 'Divino', place: 'no Divino, em Campo do Tenente', context: 'O Divino é um dos bairros mais conhecidos de Campo do Tenente, citado na relação de CEPs da prefeitura e em estudos da Universidade Federal do Paraná sobre o município, com ruas como a Rogério Przbiecien. Moradias do Divino ampliam e modernizam interiores com construção a seco, e a KY abastece essas reformas com materiais de drywall e steel frame, contribuindo para a melhoria das casas do bairro.', focus: 'reformas internas e ampliações de moradias' },
  { slug: 'bela-vista-campo-do-tenente', name: 'Bela Vista', place: 'na Bela Vista, em Campo do Tenente', context: 'A Bela Vista é bairro de Campo do Tenente por onde passam a Avenida Miguel Komarchewski, eixo principal da cidade, e avenidas como a São João Maria e a São Sebastião, conforme a relação oficial de logradouros da prefeitura. O bairro concentra moradias e pequenos comércios que reformam com divisórias e forros de drywall, com materiais fornecidos pela KY para as obras da sede do município.', focus: 'divisórias comerciais, forros e reformas de moradias' },
  { slug: 'vila-esperanca-campo-do-tenente', name: 'Vila Esperança', place: 'na Vila Esperança, em Campo do Tenente', context: 'A Vila Esperança é bairro de Campo do Tenente listado pela prefeitura, com trechos da Avenida Miguel Komarchewski e da Rua Emílio da Silva, na saída da sede do município. As famílias da vila reformam e ampliam as casas com novos cômodos em drywall e coberturas leves, e a KY fornece os materiais dessas obras, ajudando o bairro a crescer com construção mais rápida e limpa.', focus: 'novos cômodos, forros e ampliações residenciais' },
  { slug: 'estacao-nova-rio-negro', name: 'Estação Nova', place: 'na Estação Nova, em Rio Negro', context: 'A Estação Nova é um dos bairros centrais de Rio Negro, citado no Plano Municipal de Saúde da prefeitura entre os bairros onde mora a maior parte da população, e faz parte do percurso da Meia Maratona de Rio Negro. Moradias e comércios do bairro reformam interiores com drywall e forros, e a KY fornece os materiais dessas obras no sul do Paraná, apoiando o comércio e os serviços do centro expandido da cidade.', focus: 'reformas comerciais e residenciais em bairro central' },
  { slug: 'passa-tres-rio-negro', name: 'Passa Três', place: 'no Passa Três, em Rio Negro', context: 'O Passa Três é bairro de Rio Negro que integra o percurso da Meia Maratona da cidade, ao lado da Estação Nova, do Bom Jesus e do Campo do Gado. O bairro tem perfil residencial, com casas que ganham ampliações e reformas internas em construção a seco, e a KY abastece essas obras com drywall e steel frame, levando material planejado da loja de Curitiba para o município.', focus: 'ampliações e reformas internas de casas' },
  { slug: 'campo-do-gado-rio-negro', name: 'Campo do Gado', place: 'no Campo do Gado, em Rio Negro', context: 'O Campo do Gado é bairro central de Rio Negro citado no Plano Municipal de Saúde da prefeitura entre os bairros mais populosos da sede, próximo ao Centro e à Estação Nova. Casas e pontos comerciais do bairro passam por reformas de divisórias, forros e fechamentos, e a KY fornece os materiais de drywall e steel frame dessas obras, contribuindo para a renovação do parque de imóveis da cidade.', focus: 'divisórias, forros e fechamentos em imóveis centrais' },
  { slug: 'bairro-alto-rio-negro', name: 'Bairro Alto', place: 'no Bairro Alto, em Rio Negro', context: 'O Bairro Alto é um dos bairros tradicionais de Rio Negro, citado pela prefeitura entre os bairros da sede, ao lado do Bom Jesus, do Campo do Gado e da Estação Nova. Moradias do bairro reformam e criam novos ambientes com paredes de drywall, e a KY atende essas obras com materiais de construção a seco, apoiando a valorização dos imóveis do município na divisa com Santa Catarina.', focus: 'paredes internas, forros e reformas de moradias' },
  { slug: 'palmito-pien', name: 'Palmito', place: 'no Palmito, em Piên', context: 'O Palmito é localidade de Piên citada pela prefeitura entre as comunidades do município, ao lado de Trigolândia, Fragosos, Boa Vista, Gramados, Poço Frio e Mosquito. As propriedades e moradias do Palmito reformam e ganham anexos com materiais leves, e a KY fornece drywall e steel frame para essas obras no interior pienense, movimentando a cadeia de materiais que atende o meio rural.', focus: 'anexos, fechamentos e reformas em propriedades rurais' },
  { slug: 'boa-vista-pien', name: 'Boa Vista', place: 'na Boa Vista, em Piên', context: 'A Boa Vista é localidade de Piên relacionada pela prefeitura entre as comunidades atendidas pelos programas municipais, em área rural do município. Casas da Boa Vista ampliam cômodos e reformam interiores com divisórias de drywall e forros, com materiais fornecidos pela KY a partir de Curitiba, o que encurta o tempo de obra nas estradas do interior de Piên.', focus: 'divisórias, forros e ampliações de casas rurais' },
  { slug: 'aterrado-alto-pien', name: 'Aterrado Alto', place: 'no Aterrado Alto, em Piên', context: 'O Aterrado Alto é localidade de Piên com Unidade Básica de Saúde própria, citada pela prefeitura entre as unidades que atendem as comunidades do interior do município. Moradias do Aterrado Alto e do entorno reformam e constroem anexos com construção a seco, e a KY abastece essas obras com chapas, perfis e isolamentos, contribuindo para o desenvolvimento das comunidades rurais pienenses.', focus: 'reformas e anexos em moradias do interior' },
  { slug: 'campina-dos-crispins-pien', name: 'Campina dos Crispins', place: 'na Campina dos Crispins, em Piên', context: 'A Campina dos Crispins é localidade rural de Piên com Unidade Básica de Saúde própria da prefeitura, vizinha da Campina dos Maia, comunidade já atendida nesta expansão. As famílias da Campina dos Crispins reformam casas e galpões com materiais leves de montagem rápida, e a KY fornece drywall e steel frame para essas obras, apoiando quem produz e mora no interior de Piên.', focus: 'reformas de casas e galpões em comunidade rural' },
  { slug: 'mato-preto-cerro-azul', name: 'Mato Preto', place: 'no Mato Preto, em Cerro Azul', context: 'O Mato Preto é localidade do interior de Cerro Azul que forma, com a Bocaina, uma das regiões de atendimento da rede municipal de ensino, conforme edital da prefeitura. Moradias e propriedades rurais do Mato Preto reformam com materiais leves, adequados às estradas do Vale do Ribeira, e a KY fornece drywall e steel frame para essas obras, ajudando as comunidades do interior cerro-azulense a construir com menos entulho e mais rapidez.', focus: 'reformas e construções leves em área rural do Vale do Ribeira' },
  { slug: 'morro-grande-cerro-azul', name: 'Morro Grande', place: 'no Morro Grande, em Cerro Azul', context: 'O Morro Grande é localidade de Cerro Azul citada pela prefeitura entre as regiões do interior do município, ao lado da Bocaina, em área de relevo forte do Vale do Ribeira paranaense. Casas do Morro Grande ganham ampliações e reformas internas com construção a seco, e a KY abastece essas obras com materiais planejados de drywall e steel frame, contribuindo para o desenvolvimento das comunidades rurais do município.', focus: 'ampliações e reformas internas em comunidade rural' },
  { slug: 'papanduva-bocaiuva-do-sul', name: 'Papanduva', place: 'na Papanduva, em Bocaiúva do Sul', context: 'A Papanduva é localidade rural de Bocaiúva do Sul registrada nos descritivos de setores do Censo 2022 do IBGE, na região do Rio Tapera e da Represa do Capivari, ao lado de comunidades como Bela Vista, Palmital e Bom Retiro. Propriedades da Papanduva reformam moradias e galpões com materiais leves, e a KY fornece drywall e steel frame para essas obras, apoiando o desenvolvimento do interior bocaiuvense.', focus: 'reformas de moradias e galpões em área rural' },
  { slug: 'palmital-bocaiuva-do-sul', name: 'Palmital', place: 'no Palmital, em Bocaiúva do Sul', context: 'O Palmital é localidade de Bocaiúva do Sul citada nos mapas e descritivos do Censo 2022 do IBGE, entre as comunidades rurais da região do Rio Tapera, como Papanduva e Bela Vista. As casas do Palmital ampliam cômodos e trocam forros com construção a seco, e a KY atende essas obras com materiais de drywall e steel frame, levando fornecimento planejado ao interior do município.', focus: 'forros, divisórias e ampliações de casas rurais' },
  { slug: 'porto-novo-adrianopolis', name: 'Porto Novo', place: 'no Porto Novo, em Adrianópolis', context: 'O Porto Novo é bairro de Adrianópolis onde fica a Escola Municipal João Gonçalves de Almeida, que atende alunos das comunidades rurais do município, e é rota do programa municipal Busão Social, instituído por lei em 2026. Moradias do bairro, às margens do Rio Ribeira, reformam e ampliam com materiais leves, e a KY fornece drywall e steel frame para essas obras no Vale do Ribeira, contribuindo para o desenvolvimento do bairro escolar da cidade.', focus: 'reformas e ampliações residenciais no Vale do Ribeira' },
  { slug: 'corrego-das-mocas-adrianopolis', name: 'Córrego das Moças', place: 'no Córrego das Moças, em Adrianópolis', context: 'O Córrego das Moças é localidade rural de Adrianópolis citada na lei municipal do Busão Social e entre as comunidades atendidas pela Escola Municipal João Gonçalves de Almeida, ao lado de Sete Barras, Tatupeva e Porto Velho. As famílias da localidade reformam casas com construção a seco, de transporte mais simples pelas estradas do Vale do Ribeira, e a KY fornece os materiais de drywall e steel frame dessas obras.', focus: 'reformas de casas em comunidade rural' },
  { slug: 'sete-quedas-doutor-ulysses', name: 'Sete Quedas', place: 'em Sete Quedas, em Doutor Ulysses', context: 'Sete Quedas é uma das três áreas de equipes de Saúde da Família da prefeitura de Doutor Ulysses, junto de Cerrado e Caraguatá, cobrindo comunidades como a Barra do Tigre, no Vale do Ribeira. Moradias de Sete Quedas e do entorno reformam com materiais leves, pensados para as distâncias do interior do município, e a KY fornece drywall e steel frame para essas obras, apoiando o desenvolvimento das comunidades ulissenses.', focus: 'reformas e construções leves em área rural' },
  { slug: 'caraguata-doutor-ulysses', name: 'Caraguatá', place: 'no Caraguatá, em Doutor Ulysses', context: 'O Caraguatá é área de equipe de Saúde da Família da prefeitura de Doutor Ulysses, que cobre também a comunidade do Teixeira, em território rural do Vale do Ribeira paranaense. Casas do Caraguatá ganham novos cômodos e reformas internas com divisórias de drywall e estruturas leves, com materiais fornecidos pela KY, o que ajuda as famílias do interior a construir sem o peso da alvenaria tradicional.', focus: 'novos cômodos, divisórias e reformas em comunidade rural' },
  { slug: 'vila-nova-agudos-do-sul', name: 'Vila Nova', place: 'na Vila Nova, em Agudos do Sul', context: 'A Vila Nova é bairro de Agudos do Sul listado entre os bairros do município, próximo ao Centro e à Colônia dos Padres. As casas do bairro reformam e ganham novos cômodos com divisórias e forros de drywall, com materiais fornecidos pela KY para as obras da cidade e do entorno rural.', focus: 'divisórias, forros e reformas residenciais' },
  { slug: 'cerrado-doutor-ulysses', name: 'Cerrado', place: 'no Cerrado, em Doutor Ulysses', context: 'O Cerrado é uma das três áreas de equipes de Saúde da Família da prefeitura de Doutor Ulysses, com a unidade Profª Hetty Rosa de Moura e Costa como matriz, cobrindo também o Centro, o entorno urbano e comunidades como Joaquim Monteiro, no Vale do Ribeira. As casas do Cerrado e do centro reformam e ganham divisórias e forros com materiais leves, pensados para as estradas do interior do município, e a KY fornece drywall e steel frame para essas obras, apoiando o desenvolvimento das comunidades ulissenses.', focus: 'reformas, divisórias e forros em comunidade rural' },
  { slug: 'cordeiros-doutor-ulysses', name: 'Cordeiros', place: 'nos Cordeiros, em Doutor Ulysses', context: 'Os Cordeiros têm unidade rural de saúde própria em Doutor Ulysses, a UBS Vereador Noboru Fujimoto, e reúnem comunidades vizinhas como Pinas, Sabinos, Cabeceira do Burrinho, Monjolinho e Ribeirão Claro, segundo o edital de agentes de saúde da prefeitura. Moradias dessa região rural do Vale do Ribeira ampliam cômodos e reformam por dentro com drywall e estruturas leves, com materiais fornecidos pela KY, o que movimenta a mão de obra e o comércio das comunidades do interior.', focus: 'ampliações e reformas internas em área rural' },
  { slug: 'tigre-doutor-ulysses', name: 'Tigre', place: 'no Tigre, em Doutor Ulysses', context: 'O Tigre é comunidade rural de Doutor Ulysses atendida pela UBS Rural Antonio João Ricci, unidade de apoio da equipe de Sete Quedas, na região sul do município, próxima à PR-092, conforme a divisão territorial de saúde da prefeitura. As famílias do Tigre constroem e reformam com materiais de transporte simples pelas estradas do Vale do Ribeira, e a KY fornece os materiais de drywall e steel frame dessas obras, apoiando o desenvolvimento local.', focus: 'construções e reformas leves em comunidade rural' },
  { slug: 'barra-do-teixeira-doutor-ulysses', name: 'Barra do Teixeira', place: 'na Barra do Teixeira, em Doutor Ulysses', context: 'A Barra do Teixeira é comunidade rural de Doutor Ulysses com a UBS Rural José Julio Desplanches, unidade de apoio da equipe do Caraguatá, que cobre o norte e o nordeste do município, na região da Estrada da Limeira e do Faxinal de Cima, segundo a prefeitura. Casas da Barra do Teixeira ganham novos cômodos e reformas internas com divisórias de drywall e estruturas leves, com materiais fornecidos pela KY, ajudando as famílias do interior a construir sem o peso da alvenaria tradicional.', focus: 'novos cômodos, divisórias e reformas em comunidade rural' },
  { slug: 'marques-de-abrantes-tunas-do-parana', name: 'Marquês de Abrantes', place: 'no Marquês de Abrantes, em Tunas do Paraná', context: 'O Marquês de Abrantes é a colônia histórica de Tunas do Paraná, com perímetro urbano próprio descrito nos mapas de setores do IBGE, ligada à sede pela estrada que passa pela Colônia João XXIII e por Campinhos. As casas e os pequenos comércios da colônia reformam e ampliam com divisórias, forros e fechamentos leves, com materiais de drywall e steel frame fornecidos pela KY, o que fortalece as obras e o desenvolvimento da comunidade tunense.', focus: 'divisórias, forros e ampliações na colônia' },
  { slug: 'colonia-joao-xxiii-tunas-do-parana', name: 'Colônia João XXIII', place: 'na Colônia João XXIII, em Tunas do Paraná', context: 'A Colônia João XXIII é uma das colônias de Tunas do Paraná listadas nos boletins oficiais da Secretaria Municipal de Saúde, no caminho entre a sede e o Marquês de Abrantes. Moradias da colônia e do entorno rural reformam por dentro e ganham novos cômodos com drywall e estruturas de steel frame, materiais leves para as estradas do interior, fornecidos pela KY em apoio às obras e ao desenvolvimento local.', focus: 'reformas internas e novos cômodos em colônia rural' },
  { slug: 'vila-industrial-tunas-do-parana', name: 'Vila Industrial', place: 'na Vila Industrial, em Tunas do Paraná', context: 'A Vila Industrial é bairro urbano da sede de Tunas do Paraná, listado nos boletins da Secretaria Municipal de Saúde junto do Centro e das Tuneiras, com casas e pequenos comércios em ruas já consolidadas. Reformas e ampliações do bairro pedem obra limpa e rápida, com divisórias e forros de drywall e fechamentos de steel frame, e a KY fornece esses materiais para as obras da Vila Industrial e de toda Tunas do Paraná.', focus: 'reformas e ampliações residenciais e comerciais' },
  { slug: 'tuneiras-tunas-do-parana', name: 'Tuneiras', place: 'nas Tuneiras, em Tunas do Paraná', context: 'As Tuneiras formam um dos bairros mais populosos da sede de Tunas do Paraná, sempre entre os maiores nos boletins por bairro da Secretaria Municipal de Saúde, com moradias e comércio local em crescimento. As casas das Tuneiras ganham quartos, divisórias e forros com materiais de drywall e steel frame fornecidos pela KY, o que gera obra nas mãos de instaladores da própria cidade e desenvolve o bairro.', focus: 'divisórias, forros e novos cômodos residenciais' },
  { slug: 'feixo-lapa', name: 'Feixo', place: 'no Feixo, na Lapa', context: 'O Feixo é comunidade quilombola da Lapa reconhecida nos registros da Fundação Palmares, no interior do município tropeiro, e aparece ao lado de Mariental nas reivindicações de ampliação do abastecimento de água tratadas pela Câmara e pela Defensoria Pública. As moradias do Feixo reformam e ampliam com materiais leves de drywall e steel frame, de transporte simples pelas estradas rurais lapeanas, fornecidos pela KY em apoio ao desenvolvimento da comunidade.', focus: 'reformas e ampliações em comunidade rural' },
  { slug: 'restinga-lapa', name: 'Restinga', place: 'na Restinga, na Lapa', context: 'A Restinga é comunidade quilombola da Lapa registrada pela Fundação Palmares entre as comunidades negras rurais do Paraná, em território rural do município histórico do Caminho das Tropas. Casas da Restinga e do entorno ganham divisórias, forros e fechamentos com drywall e steel frame, materiais que chegam com facilidade pelas estradas do interior e são fornecidos pela KY, apoiando as obras e o desenvolvimento das famílias lapeanas.', focus: 'divisórias, forros e fechamentos em área rural' },
  { slug: 'sao-bento-lapa', name: 'São Bento', place: 'no São Bento, na Lapa', context: 'São Bento é localidade rural da Lapa citada nos descritivos de setores do IBGE para o distrito de Água Azul, cortada pela estrada que liga São Bento à BR-476 e pelo rio São Bento, também chamado rio dos Lagartos. As propriedades e moradias de São Bento reformam galpões, casas e anexos com estruturas leves de steel frame e divisórias de drywall, com materiais fornecidos pela KY, o que apoia a produção e o desenvolvimento do interior lapeano.', focus: 'estruturas leves, galpões e reformas rurais' },
  { slug: 'tamandua-balsa-nova', name: 'Tamanduá', place: 'no Tamanduá, em Balsa Nova', context: 'O Tamanduá é o povoado histórico que deu origem a Balsa Nova, onde foi construída a Capela de Nossa Senhora da Conceição do Tamanduá, endereço rural de importância histórica registrado no plano diretor e nos planos de saúde do município. As casas e propriedades do Tamanduá reformam e ampliam com divisórias de drywall e estruturas de steel frame, materiais fornecidos pela KY que ajudam a preservar o casario antigo e a desenvolver a localidade.', focus: 'reformas e ampliações em localidade histórica rural' },
  { slug: 'rodeio-grande-balsa-nova', name: 'Rodeio Grande', place: 'no Rodeio Grande, em Balsa Nova', context: 'Rodeio Grande é um dos povoados que formaram a base econômica histórica de Balsa Nova, citado nos planos municipais de saúde ao lado do Bugre, de São Luiz do Purunã, de Santo Antônio e de São Caetano, em área rural do Vale do Iguaçu. Moradias e galpões do Rodeio Grande ganham fechamentos e divisórias com steel frame e drywall, com materiais fornecidos pela KY, apoiando as obras e o desenvolvimento do interior balsanovense.', focus: 'fechamentos, galpões e reformas rurais' },
  { slug: 'santo-antonio-balsa-nova', name: 'Santo Antônio', place: 'no Santo Antônio, em Balsa Nova', context: 'Santo Antônio é localidade rural de Balsa Nova citada nos planos municipais de saúde entre os povoados que sustentaram a economia do município desde o período do Tamanduá, com moradias e propriedades de campo. As obras de Santo Antônio usam materiais leves de drywall e steel frame, fáceis de transportar pelas estradas rurais, fornecidos pela KY, o que movimenta instaladores da região e o desenvolvimento local.', focus: 'reformas e construções leves em área rural' },
  { slug: 'vermelhinho-quitandinha', name: 'Vermelhinho', place: 'no Vermelhinho, em Quitandinha', context: 'O Vermelhinho é localidade rural de Quitandinha que consta da planilha oficial de tarifas de táxi da prefeitura e dos pedidos de linha de ônibus registrados na Câmara Municipal, na região do Rio Vermelhinho, onde fica a Escola Municipal Antônio Calizário Neto. As casas do Vermelhinho reformam e ganham novos cômodos com divisórias e forros de drywall e estruturas leves, com materiais fornecidos pela KY, apoiando as famílias e o desenvolvimento do interior quitandinhense.', focus: 'reformas, divisórias e forros em comunidade rural' },
  { slug: 'cerro-verde-quitandinha', name: 'Cerro Verde', place: 'no Cerro Verde, em Quitandinha', context: 'Cerro Verde é localidade rural de Quitandinha com festa da comunidade no calendário oficial da prefeitura, cemitério próprio e registro na planilha de tarifas de táxi do município. Moradias e salões comunitários do Cerro Verde reformam com forros e divisórias de drywall e ampliações em steel frame, materiais de transporte simples pelas estradas do interior, fornecidos pela KY em apoio às obras e ao desenvolvimento local.', focus: 'forros, divisórias e ampliações em comunidade rural' },
  { slug: 'campina-quitandinha', name: 'Campina', place: 'na Campina, em Quitandinha', context: 'A Campina é localidade rural de Quitandinha com posto de saúde próprio, citado nas emendas da Câmara Municipal, e percursos registrados na planilha oficial de táxi, como Campina/Chico Lemos e Campina/Posto de Saúde. As casas da Campina ganham quartos, banheiros e reformas internas com drywall e estruturas leves de steel frame, com materiais fornecidos pela KY, o que ajuda as famílias a construir melhor e desenvolve a localidade.', focus: 'reformas internas e novos cômodos em área rural' },
  { slug: 'jardim-cecilia-campo-magro', name: 'Jardim Cecília', place: 'no Jardim Cecília, em Campo Magro', context: 'O Jardim Cecília é um dos bairros que mais crescem em Campo Magro, com a Escola Municipal João Menegusso Filho e o destacamento da Polícia Militar na Rua Piauí, na rota de quem vem de Santa Felicidade, em Curitiba. As casas do bairro, muitas de famílias que trabalham na capital, ganham divisórias, forros e ampliações com drywall e steel frame, materiais fornecidos pela KY, o que gera obra com instaladores locais e desenvolve o bairro.', focus: 'divisórias, forros e ampliações residenciais' },
  { slug: 'retiro-campo-magro', name: 'Retiro', place: 'no Retiro, em Campo Magro', context: 'O Retiro é bairro de Campo Magro com unidade de saúde própria e escolas estadual e municipal, como o Colégio Nossa Senhora da Conceição e a Escola Mercedes M. dos Santos, atendendo também Meia Lua dos Freitas, Capivara e Barra de Santa Rita, segundo os editais da prefeitura. Moradias e propriedades do Retiro reformam e ampliam com materiais leves de drywall e steel frame fornecidos pela KY, apoiando as obras e o desenvolvimento dessa região do município.', focus: 'reformas e ampliações residenciais e rurais' },
  { slug: 'jardim-bom-pastor-campo-magro', name: 'Jardim Bom Pastor', place: 'no Jardim Bom Pastor, em Campo Magro', context: 'O Jardim Bom Pastor é bairro residencial de Campo Magro atendido pela Unidade de Saúde Viviane, com escola municipal própria, na faixa de bairros que cresce entre a sede e o Jardim Boa Vista. As casas do Jardim Bom Pastor ganham novos cômodos, divisórias e forros com materiais de drywall e steel frame fornecidos pela KY, obra limpa e rápida que emprega mão de obra local e acompanha o desenvolvimento do bairro.', focus: 'novos cômodos, divisórias e forros residenciais' },
  { slug: 'paiol-de-baixo-campina-grande-do-sul', name: 'Paiol de Baixo', place: 'no Paiol de Baixo, em Campina Grande do Sul', context: 'O Paiol de Baixo é distrito de Campina Grande do Sul criado por lei estadual, com unidade de saúde própria, a Jacira Paulina Balbino Ferreira, e a região do Terra Boa às margens da BR-116, a Rodovia Régis Bittencourt, segundo a prefeitura. Casas, comércios de beira de rodovia e galpões do distrito reformam e ampliam com steel frame e drywall, materiais fornecidos pela KY, o que apoia o comércio local e o desenvolvimento do interior campinense.', focus: 'reformas comerciais, galpões e ampliações no distrito' },
  { slug: 'terra-boa-campina-grande-do-sul', name: 'Terra Boa', place: 'na Terra Boa, em Campina Grande do Sul', context: 'A Terra Boa é a região do distrito de Paiol de Baixo, em Campina Grande do Sul, com o Colégio Estadual do Campo Terra Boa, o CMEI Ernesto Zanona e o tradicional posto e restaurante Tio Doca às margens da BR-116, conforme o site da prefeitura. Moradias e comércios da Terra Boa ganham divisórias, forros e fechamentos com drywall e steel frame, materiais fornecidos pela KY, gerando obra e renda ao longo do corredor da rodovia.', focus: 'divisórias, forros e fechamentos residenciais e comerciais' },
  { slug: 'ribeirao-grande-campina-grande-do-sul', name: 'Ribeirão Grande', place: 'no Ribeirão Grande, em Campina Grande do Sul', context: 'O Ribeirão Grande é bairro rural de Campina Grande do Sul com unidade de saúde própria, a Zacarias SantAna do Nascimento, e escolas como o Colégio Danilo Zanona Ribeiro e a Escola Santa Letícia, listado no plano municipal de assistência social entre os bairros do interior. As propriedades e casas do Ribeirão Grande reformam e constroem anexos com estruturas leves de steel frame e divisórias de drywall, com materiais fornecidos pela KY, apoiando a produção e o desenvolvimento local.', focus: 'anexos, reformas e construções leves em área rural' },
  { slug: 'palmitalzinho-quatro-barras', name: 'Palmitalzinho', place: 'no Palmitalzinho, em Quatro Barras', context: 'O Palmitalzinho é comunidade rural de Quatro Barras com unidade básica de saúde própria, a UBS Osório Alves Pires, na Rua Nossa Senhora da Luz, e macrozona específica no plano diretor do município, entre a sede e a Serra da Baitaca. As moradias do Palmitalzinho reformam e ampliam com divisórias e forros de drywall e fechamentos de steel frame, materiais leves para as estradas do interior, fornecidos pela KY em apoio às obras e ao desenvolvimento da comunidade.', focus: 'reformas, divisórias e ampliações em comunidade rural' },
  { slug: 'colonia-johannesdorf-lapa', name: 'Colônia Johannesdorf', place: 'na Colônia Johannesdorf, na Lapa', context: 'A Colônia Johannesdorf é núcleo colonial da Lapa fundado por imigrantes russos, alemães e austríacos, com a Escola Municipal do Campo Padre Feijó e presença no edital de servidores da prefeitura entre as localidades atendidas. As chácaras e casas da colônia reformam e ampliam com divisórias e forros de drywall e estruturas leves de steel frame, materiais fáceis de transportar pelas estradas do interior, fornecidos pela KY, o que apoia as famílias, gera obra com mão de obra da região e desenvolve a colônia.', focus: 'reformas, divisórias e ampliações em colônia rural' },
  { slug: 'passa-dois-lapa', name: 'Passa Dois', place: 'no Passa Dois, na Lapa', context: 'O Passa Dois é localidade rural da Lapa com a Escola Municipal do Campo São Miguel, citada nos registros eleitorais e nos editais da prefeitura como ponto de atendimento da zona rural lapeana. Moradias e propriedades do Passa Dois ganham novos cômodos, forros e divisórias com drywall e steel frame, materiais leves fornecidos pela KY que chegam bem às estradas do interior, apoiando as obras das famílias e o desenvolvimento da localidade.', focus: 'novos cômodos, forros e divisórias em área rural' },
  { slug: 'colonia-municipal-lapa', name: 'Colônia Municipal', place: 'na Colônia Municipal, na Lapa', context: 'A Colônia Municipal é um dos núcleos coloniais históricos da Lapa, citada nos estudos da UFPR sobre as colônias do município e com biblioteca rural própria nos registros eleitorais da zona rural. As casas e chácaras da Colônia Municipal reformam cozinhas, quartos e salões com divisórias e forros de drywall e ampliações em steel frame, com materiais fornecidos pela KY, gerando trabalho para instaladores da região e acompanhando o desenvolvimento da colônia.', focus: 'reformas internas e ampliações em colônia rural' },
  { slug: 'jardim-meliane-campo-largo', name: 'Jardim Meliane', place: 'no Jardim Meliane, em Campo Largo', context: 'O Jardim Meliane é um dos bairros mais populosos de Campo Largo, com o CRAS Meliane, a Estação Cidadania (CEU Meliane) na Rua Professor Ovídio Jorge Nogueira e rede local de proteção social própria, segundo a prefeitura. As casas e os comércios do bairro reformam e dividem ambientes com drywall e ganham ampliações leves em steel frame, materiais fornecidos pela KY, o que movimenta o comércio de materiais, emprega instaladores locais e desenvolve o Jardim Meliane.', focus: 'divisórias, forros e ampliações residenciais e comerciais' },
  { slug: 'jardim-guarani-campo-largo', name: 'Jardim Guarani', place: 'no Jardim Guarani, em Campo Largo', context: 'O Jardim Guarani é bairro de Campo Largo na região do Ferraria, incluído pela prefeitura no itinerário da Caravana de Natal junto do Dom Pedro e do Cercadinho, na faixa de bairros entre a sede e Curitiba. Moradias do Jardim Guarani ganham divisórias, forros e novos cômodos com drywall e steel frame, materiais fornecidos pela KY, obra limpa que ocupa mão de obra local e acompanha o crescimento do bairro.', focus: 'divisórias, forros e novos cômodos residenciais' },
  { slug: 'salgadinho-campo-largo', name: 'Salgadinho', place: 'no Salgadinho, em Campo Largo', context: 'O Salgadinho é bairro oficial de Campo Largo na lista de bairros definida pela Lei Municipal nº 2.421/2012, citada no plano municipal de assistência social, na região dos distritos do interior do município. Casas e propriedades do Salgadinho reformam e constroem anexos com estruturas leves de steel frame e divisórias de drywall, materiais fornecidos pela KY, apoiando as famílias do interior e o desenvolvimento da localidade.', focus: 'anexos, reformas e construções leves em área rural' },
  { slug: 'tronco-mandirituba', name: 'Tronco', place: 'no Tronco, em Mandirituba', context: 'O Tronco é localidade rural de Mandirituba citada na relação oficial de agentes comunitários de saúde da prefeitura, na área de cobertura junto do Ribeirão Velho. As moradias e chácaras do Tronco reformam e ampliam com forros e divisórias de drywall e fechamentos de steel frame, materiais leves fornecidos pela KY para as estradas do interior, o que apoia as obras das famílias e o desenvolvimento da comunidade.', focus: 'forros, divisórias e ampliações em comunidade rural' },
  { slug: 'colonia-retiro-mandirituba', name: 'Colônia Retiro', place: 'na Colônia Retiro, em Mandirituba', context: 'A Colônia Retiro é comunidade rural de Mandirituba que recebeu, segundo a prefeitura, 2.200 metros de ampliação da rede de água em parceria com a Sanepar, beneficiando 25 famílias. Com a infraestrutura chegando, as casas da Colônia Retiro reformam e ganham novos cômodos com drywall e steel frame, materiais fornecidos pela KY, gerando obra local e acompanhando o desenvolvimento da colônia.', focus: 'reformas e novos cômodos em comunidade rural' },
  { slug: 'avencal-mandirituba', name: 'Avencal', place: 'no Avencal, em Mandirituba', context: 'O Avencal é comunidade rural de Mandirituba onde a Sanepar, em parceria com o município, implantou o abastecimento de água tratada para famílias da região, conforme a Agência Estadual de Notícias, junto da comunidade do Barco. Moradias do Avencal reformam cozinhas, banheiros e quartos com divisórias e forros de drywall e ampliações em steel frame, materiais fornecidos pela KY, apoiando as famílias e o desenvolvimento local.', focus: 'reformas internas e ampliações residenciais rurais' },
  { slug: 'capinzal-araucaria', name: 'Capinzal', place: 'no Capinzal, em Araucária', context: 'O Capinzal é localidade rural de Araucária listada no portal oficial de bairros da prefeitura, com a Escola do Campo Presidente Castelo Branco e unidade de saúde da família própria nos registros municipais. As propriedades e casas do Capinzal constroem anexos, galpões leves e reformas internas com steel frame e drywall, materiais fornecidos pela KY, o que apoia a produção rural e o desenvolvimento da localidade.', focus: 'anexos, galpões leves e reformas em área rural' },
  { slug: 'oncas-araucaria', name: 'Onças', place: 'nas Onças, em Araucária', context: 'Onças é localidade rural de Araucária presente na lista oficial de bairros e comunidades do portal da prefeitura, com unidade básica de saúde da família própria nos registros da secretaria de saúde. Moradias e chácaras das Onças reformam e ampliam com divisórias e forros de drywall e estruturas leves de steel frame, materiais de transporte simples fornecidos pela KY, apoiando as obras das famílias e o desenvolvimento da comunidade.', focus: 'reformas, divisórias e ampliações em comunidade rural' },
  { slug: 'rio-abaixinho-araucaria', name: 'Rio Abaixinho', place: 'no Rio Abaixinho, em Araucária', context: 'O Rio Abaixinho é localidade rural de Araucária listada no portal oficial de bairros da prefeitura, com a Escola Municipal do Campo João Sperandio, na Rodovia do Xisto, e unidade de saúde própria. As casas e propriedades do Rio Abaixinho ganham novos cômodos, forros e fechamentos com drywall e steel frame, materiais fornecidos pela KY, gerando obra com trabalhadores da região e desenvolvendo a localidade.', focus: 'novos cômodos, forros e fechamentos em área rural' },
  { slug: 'jardim-apucarana-almirante-tamandare', name: 'Jardim Apucarana', place: 'no Jardim Apucarana, em Almirante Tamandaré', context: 'O Jardim Apucarana é bairro de Almirante Tamandaré com escola municipal própria, a Jardim Alvorada, e centro municipal de educação infantil, nos registros do Censo Escolar, na faixa de bairros residenciais que mais recebe famílias vindas de Curitiba. As casas do Jardim Apucarana ganham divisórias, forros e ampliações com drywall e steel frame, materiais fornecidos pela KY, obra rápida que emprega instaladores locais e desenvolve o bairro.', focus: 'divisórias, forros e ampliações residenciais' },
  { slug: 'sao-joao-batista-almirante-tamandare', name: 'São João Batista', place: 'no São João Batista, em Almirante Tamandaré', context: 'O São João Batista é bairro de Almirante Tamandaré com unidade de saúde própria na Rua Zilda Barbosa e centro de assistência social, segundo a prefeitura, atendendo a região norte do município. Moradias e pequenos comércios do São João Batista reformam e dividem ambientes com drywall e ganham fechamentos em steel frame, materiais fornecidos pela KY, o que movimenta o comércio local e acompanha o desenvolvimento do bairro.', focus: 'reformas, divisórias e fechamentos residenciais e comerciais' },
  { slug: 'jardim-das-oliveiras-almirante-tamandare', name: 'Jardim das Oliveiras', place: 'no Jardim das Oliveiras, em Almirante Tamandaré', context: 'O Jardim das Oliveiras é bairro residencial de Almirante Tamandaré com escola municipal própria, a Atílio Bini, nos registros do Censo Escolar, entre os bairros que crescem no eixo da Rodovia dos Minérios. As casas do Jardim das Oliveiras ganham quartos, divisórias e forros com drywall e ampliações leves em steel frame, materiais fornecidos pela KY, gerando obra e renda no bairro e apoiando seu desenvolvimento.', focus: 'novos cômodos, divisórias e forros residenciais' },
  { slug: 'jardim-taruma-piraquara', name: 'Jardim Tarumã', place: 'no Jardim Tarumã, em Piraquara', context: 'O Jardim Tarumã é planta do bairro Guarituba, em Piraquara, citada nas leis municipais de denominação de ruas, como a Lei nº 362/1998 da Rua Egon Laschewitz, e nas ações de regularização fundiária da prefeitura. Com os registros de imóveis avançando, as casas do Jardim Tarumã reformam e ampliam com divisórias e forros de drywall e estruturas de steel frame, materiais fornecidos pela KY, o que valoriza os imóveis, gera obra local e desenvolve a planta.', focus: 'reformas, divisórias e ampliações residenciais' },
  { slug: 'monte-libano-piraquara', name: 'Monte Líbano', place: 'no Monte Líbano, em Piraquara', context: 'O Monte Líbano é jardim da região do Guarituba, em Piraquara, citado pela prefeitura entre os bairros contemplados pela regularização fundiária e pela PMPR entre os bairros da Regional 3 do município. Moradias do Monte Líbano ganham divisórias, forros e novos cômodos com drywall e steel frame, materiais fornecidos pela KY, acompanhando a regularização dos lotes, empregando mão de obra local e desenvolvendo o bairro.', focus: 'divisórias, forros e novos cômodos residenciais' },
  { slug: 'jardim-olinda-piraquara', name: 'Jardim Olinda', place: 'no Jardim Olinda, em Piraquara', context: 'O Jardim Olinda é bairro de Piraquara citado pela prefeitura entre os contemplados nas entregas de registros do Núcleo de Regularização Fundiária, junto do Jardim Tarumã e do Monte Líbano. As famílias do Jardim Olinda, com o imóvel regularizado, reformam e ampliam suas casas com drywall e steel frame, materiais fornecidos pela KY, o que gera obra com instaladores da região e desenvolve o bairro.', focus: 'reformas e ampliações residenciais' },
  { slug: 'papanduva-rio-branco-do-sul', name: 'Papanduva', place: 'no Papanduva, em Rio Branco do Sul', context: 'O Papanduva é bairro de Rio Branco do Sul com unidade de saúde própria, que atende também a Vila Abraão e o Jardim Paraíso, segundo o edital de processo seletivo da prefeitura. Casas e comércios do Papanduva reformam e ganham divisórias e forros de drywall e ampliações em steel frame, materiais fornecidos pela KY, apoiando o comércio do bairro e o desenvolvimento local.', focus: 'reformas, divisórias e forros residenciais e comerciais' },
  { slug: 'nodari-ii-rio-branco-do-sul', name: 'Nodari II', place: 'no Nodari II, em Rio Branco do Sul', context: 'O Nodari II é bairro de Rio Branco do Sul atendido pela Unidade de Saúde Jardim Albarana, citado nos editais da prefeitura junto do Santo Antônio e do La Santa, na área urbana do município do Vale do Ribeira. Moradias do Nodari II ganham novos cômodos, divisórias e forros com drywall e steel frame, materiais fornecidos pela KY, obra limpa que ocupa instaladores locais e acompanha o desenvolvimento do bairro.', focus: 'novos cômodos, divisórias e forros residenciais' },
  { slug: 'itaretama-rio-branco-do-sul', name: 'Itaretama', place: 'em Itaretama, em Rio Branco do Sul', context: 'Itaretama é localidade rural de Rio Branco do Sul citada nos editais da prefeitura na área da Unidade de Saúde Tacaniça dos Costas, junto do Cordeiro e da Olaria, no interior do Vale do Ribeira. As propriedades e casas de Itaretama constroem anexos e reformam com estruturas leves de steel frame e divisórias de drywall, materiais fornecidos pela KY que chegam bem pelas estradas do interior, apoiando as famílias e o desenvolvimento da localidade.', focus: 'anexos, reformas e construções leves em área rural' },
  { slug: 'capinzal-itaperucu', name: 'Capinzal', place: 'no Capinzal, em Itaperuçu', context: 'O Capinzal é bairro de Itaperuçu citado no jornal oficial do município entre os bairros que recebem melhorias e campeonatos de futebol da secretaria de esportes, na cidade dos minérios do Vale do Ribeira. As casas do Capinzal reformam e ampliam com divisórias e forros de drywall e fechamentos em steel frame, materiais fornecidos pela KY, gerando obra com mão de obra local e desenvolvendo o bairro.', focus: 'reformas, divisórias e ampliações residenciais' },
  { slug: 'jardim-pinheiro-itaperucu', name: 'Jardim Pinheiro', place: 'no Jardim Pinheiro, em Itaperuçu', context: 'O Jardim Pinheiro é bairro de Itaperuçu citado no jornal oficial do município entre os bairros atendidos pelas melhorias de pavimentação e infraestrutura da prefeitura. Moradias do Jardim Pinheiro ganham divisórias, forros e novos cômodos com drywall e steel frame, materiais fornecidos pela KY, acompanhando a infraestrutura que chega ao bairro, com obra de instaladores locais.', focus: 'divisórias, forros e novos cômodos residenciais' },
  { slug: 'candidos-itaperucu', name: 'Cândidos', place: 'nos Cândidos, em Itaperuçu', context: 'Cândidos é bairro de Itaperuçu citado no jornal oficial do município entre os bairros que recebem melhorias, junto do Jardim Itaú e do Capinzal. As famílias dos Cândidos reformam suas casas e comércios com forros e divisórias de drywall e ampliações leves em steel frame, materiais fornecidos pela KY, o que movimenta o comércio de materiais da cidade e desenvolve o bairro.', focus: 'forros, divisórias e ampliações residenciais e comerciais' }
];

export const CITIES_RMC = [
  "Curitiba", "Pinhais", "São José dos Pinhais", "Colombo", "Araucária", "Campo Largo",
  "Almirante Tamandaré", "Fazenda Rio Grande", "Piraquara", "Quatro Barras", "Campina Grande do Sul",
  "Campo Magro", "Itaperuçu", "Rio Branco do Sul"
];

export const SERVICES: Service[] = [
  {
    id: 'steel-frame',
    title: 'Construção com Steel Frame',
    description: "Sistema construtivo com perfis de aço galvanizado e fechamentos definidos em projeto. Dimensionamento, fundação, proteção contra umidade e desempenho devem ser avaliados pelo responsável técnico. Consulte a KY sobre materiais e escopo do atendimento.",
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/projeto-stell-frame.png-bAiwJLHNjOpiURXX8I0tGfLyNCau5x.jpeg'
  },
  {
    id: 'telhado-steel',
    title: 'Estrutura Steel Frame para Telhado',
    description: "Estrutura de cobertura em perfis de aço, dimensionada conforme cargas, vãos e telhas especificadas. Compatibilidade com Shingle, telhas cerâmicas ou metálicas depende do projeto e dos apoios.",
    image: 'https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'drywall',
    title: 'Forro e Parede com Drywall',
    description: "Paredes e forros com chapas de gesso acartonado. A composição das placas, perfis e isolamento deve considerar o ambiente, cargas e desempenho esperado. Consulte materiais e escopo de instalação.",
    image: '/forro-e-parede-em-drywall.jpeg'
  },
  {
    id: 'shingle',
    title: 'Cobertura com Telhado Shingle',
    description: "Sistema de cobertura com telhas asfálticas. Base, subcobertura, ventilação, inclinação e fixações devem seguir o projeto e as orientações do fabricante escolhido.",
    image: '/telhado-shingle.jpg'
  },
  {
    id: 'pvc-modular',
    title: 'Placa Modular de PVC',
    description: "Forros modulares em placas de PVC, com possibilidade de acesso às instalações acima do forro. Dimensões, acabamento e requisitos de reação ao fogo devem ser confirmados para o produto especificado.",
    image: 'https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b43',
    title: "Parafusos e fixações para drywall e steel frame em Curitiba: tipos e onde cada um entra",
    excerpt: "Parafuso errado solta a chapa e trinca o acabamento: veja os tipos para drywall e steel frame — ponta agulha, ponta broca, lentilha, chipboard e buchas — e onde cada fixação entra na obra.",
    img: '/blog/parafusos-fixacoes-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalador parafusando chapa de drywall em perfil metálico em obra em Curitiba, com parafusadeira e caixa de parafusos ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Jan 2027'
  },
  {
    id: 'b44',
    title: "Garagem e cobertura em steel frame em Curitiba: estrutura leve e materiais",
    excerpt: "Garagem e cobertura lateral em steel frame pesam pouco sobre a casa existente e montam rápido: veja perfis, fechamentos, telhas e os materiais de cada parte da estrutura.",
    img: '/blog/garagem-cobertura-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de garagem com estrutura de steel frame e cobertura metálica em construção ao lado de casa em Curitiba, com perfis galvanizados e telhas',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Jan 2027'
  },
  {
    id: 'b41',
    title: "Tratamento de juntas do drywall em Curitiba: fita, massa e acabamento sem trinca",
    excerpt: "O acabamento do drywall mora na junta: fita de papel ou telada, massa em camadas e lixamento certo evitam a trinca que aparece meses depois. Veja os materiais e a ordem de aplicação.",
    img: '/blog/tratamento-de-juntas-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalador aplicando massa e fita nas juntas de parede de drywall em obra em Curitiba, com desempenadeira e chapas ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b42',
    title: "Sobrado em steel frame em Curitiba: laje seca, escada e materiais dos dois pavimentos",
    excerpt: "Sobrado em steel frame pede laje seca bem especificada, escada metálica e fechamentos por pavimento: veja os materiais de cada nível e como montar a lista sem esquecer itens.",
    img: '/blog/sobrado-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de sobrado em steel frame em construção em Curitiba, com painéis de perfis galvanizados nos dois pavimentos e laje seca sendo montada',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b39',
    title: "Placa OSB e membrana para steel frame em Curitiba: fechamento e vedação",
    excerpt: "No steel frame, a placa OSB entra como contraventamento e base do fechamento, e a membrana hidrófuga protege a parede da umidade: veja como os dois materiais trabalham juntos.",
    img: '/blog/placa-osb-membrana-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de painéis de steel frame recebendo placas OSB e membrana de vedação em obra em Curitiba, com perfis galvanizados e rolo de membrana ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b40',
    title: "Drywall para clínica e consultório em Curitiba: divisórias, higiene e acústica",
    excerpt: "Clínica e consultório pedem divisória com privacidade acústica, superfícies fáceis de higienizar e passagem de instalações: veja os materiais certos para cada sala.",
    img: '/blog/drywall-clinica-consultorio-curitiba.svg',
    imageAlt: 'Ilustração realista de divisórias de drywall sendo montadas em clínica em Curitiba, com perfis metálicos, chapas e ambiente de consultório ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b37',
    title: "Forro mineral e forro modular em Curitiba: placas, perfis e manutenção",
    excerpt: "Forro mineral e forro modular são o padrão de escritórios, lojas e clínicas: veja placas, perfis T, tirantes e como planejar a manutenção sem parar o ambiente.",
    img: '/blog/forro-mineral-modular-curitiba.svg',
    imageAlt: 'Ilustração realista de forro modular com placas minerais e perfis T sendo instalado em escritório em Curitiba, com placas removíveis apoiadas ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Materiais',
    date: 'Dez 2026'
  },
  {
    id: 'b38',
    title: "Chapa RF rosa para drywall em Curitiba: onde usar a chapa resistente ao fogo",
    excerpt: "A chapa RF, a rosa, é a chapa de drywall resistente ao fogo: entenda onde ela é exigida, como entra na parede e o que vai junto na lista de materiais.",
    img: '/blog/chapa-rf-rosa-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de chapas de drywall rosa resistentes ao fogo empilhadas ao lado de parede em montagem em Curitiba, com perfis metálicos',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b35',
    title: "Isolamento acústico em drywall em Curitiba: lã, chapa dupla e banda acústica",
    excerpt: "Quarto, home office e sala de TV pedem silêncio: veja como lã de vidro ou de rocha, chapa dupla e banda acústica entram na lista de materiais da parede de drywall.",
    img: '/blog/isolamento-acustico-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de parede de drywall com isolamento acústico de lã mineral sendo instalada em Curitiba, com perfis metálicos e rolos de lã ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b36',
    title: "Fundação para steel frame em Curitiba: radier, ancoragem e materiais da base",
    excerpt: "A casa de steel frame começa na base: radier ou sapatas, impermeabilização, guias de arranque e ancoragem química ou mecânica — veja o que entra na primeira lista de materiais.",
    img: '/blog/fundacao-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de radier de concreto com guias de steel frame sendo ancoradas em Curitiba, com perfis galvanizados aguardando a montagem dos painéis',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b33',
    title: "Drywall em cozinha em Curitiba: chapas certas, umidade e área de serviço",
    excerpt: "Cozinha e área de serviço pedem chapa resistente à umidade, reforço para armários e bancada e atenção à gordura: veja como montar a lista de materiais.",
    img: '/blog/drywall-cozinha-curitiba.svg',
    imageAlt: 'Ilustração realista de parede de drywall resistente à umidade em montagem em cozinha em Curitiba, com chapas verdes, perfis metálicos e bancada ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b34',
    title: "Casa em steel frame em Curitiba: etapas da obra e materiais de cada fase",
    excerpt: "Da fundação leve ao fechamento externo: a ordem das etapas e a lista de materiais que entra em cada fase de uma casa em steel frame.",
    img: '/blog/casa-steel-frame-etapas-curitiba.svg',
    imageAlt: 'Ilustração realista de casa em steel frame em construção em Curitiba, com estrutura de aço galvanizado montada e placas de fechamento externo sendo instaladas',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b31',
    title: "Drywall em apartamento em Curitiba: regras de condomínio e materiais",
    excerpt: "Reformar o apartamento com drywall pede atenção ao regimento, ao elevador de serviço e à lista certa de chapas e perfis: veja o passo a passo.",
    img: '/blog/drywall-apartamento-condominio-curitiba.svg',
    imageAlt: 'Ilustração realista de parede de drywall em montagem dentro de apartamento em Curitiba, com estrutura de perfis metálicos, chapas apoiadas e ferramentas de instalador',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b32',
    title: "Steel frame ou alvenaria em Curitiba: comparativo de materiais e prazos de obra",
    excerpt: "Peso na fundação, entulho, velocidade de montagem e lista de materiais: compare os dois sistemas antes de decidir como construir.",
    img: '/blog/steel-frame-ou-alvenaria-curitiba.svg',
    imageAlt: 'Ilustração realista de casa em steel frame em construção em Curitiba, com estrutura de aço galvanizado e placas de fechamento sendo instaladas',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b29',
    title: "Drywall para home office em Curitiba: divisória acústica e materiais",
    excerpt: "Trabalhar de casa pede silêncio e um canto só seu: como planejar a divisória com lã, a porta e os pontos de rede antes de comprar.",
    img: '/blog/home-office-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de divisória de drywall em montagem criando um home office em apartamento em Curitiba, com perfis metálicos, lã mineral nos vãos, chapas empilhadas e mesa de trabalho montada ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b30',
    title: "Edícula e área gourmet em steel frame em Curitiba: materiais e estrutura",
    excerpt: "Um anexo no quintal para receber a família sem obra pesada: fundação leve, fechamentos e cobertura do steel frame explicados.",
    img: '/blog/edicula-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de edícula em steel frame em construção no quintal de casa em Curitiba, com estrutura de aço galvanizado, placas cimentícias, painéis OSB, telhas empilhadas e araucárias ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b27',
    title: "Forro de drywall ou forro de PVC em Curitiba: como escolher para cada ambiente",
    excerpt: "Sala e quarto pedem o acabamento do drywall; área de serviço, banheiro e comércio avaliam o PVC modular: compare antes de comprar.",
    img: '/blog/forro-drywall-ou-pvc-curitiba.svg',
    imageAlt: 'Ilustração realista de instalador parafusando chapa de drywall em forro de sala em Curitiba, com forro de PVC modular branco já instalado na cozinha ao lado e araucárias pela janela',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b28',
    title: "Parede de drywall com porta de correr embutida em Curitiba: estrutura e materiais",
    excerpt: "A porta que some dentro da parede pede kit próprio, vão reforçado e medidas exatas: o que planejar antes de fechar as chapas.",
    img: '/blog/porta-de-correr-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalador medindo estrutura de perfis de drywall com kit de porta de correr embutida em apartamento em Curitiba, com chapas apoiadas ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b25',
    title: "Sanca de drywall e forro rebaixado em Curitiba: iluminação embutida e acabamento",
    excerpt: "Sanca aberta, fechada ou invertida muda a luz e o pé-direito percebido da sala: veja os materiais e os cuidados antes de cotar o forro.",
    img: '/blog/sanca-forro-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalador aplicando massa em forro rebaixado de drywall com sanca iluminada por LED em sala de apartamento em Curitiba, com araucárias ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b26',
    title: "Criar um quarto novo com divisória de drywall em Curitiba: passo a passo dos materiais",
    excerpt: "Sala grande virando quarto, home office ou suíte: como planejar a divisória, a lã, a porta e as instalações antes de comprar.",
    img: '/blog/divisoria-quarto-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de divisória de drywall em montagem dentro de apartamento em Curitiba, com estrutura de perfis metálicos, lã mineral nos vãos e chapas empilhadas ao lado',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b23',
    title: "Drywall em loja e área comercial de alto tráfego em Curitiba: resistência e manutenção",
    excerpt: "Parede de loja sofre impacto de carrinho, estoque e público: veja como especificar chapas, reforços e proteções para durar.",
    img: '/blog/drywall-comercial-alto-trafego-curitiba.svg',
    imageAlt: 'Ilustração realista de instalador parafusando chapa de drywall em parede de loja movimentada em Curitiba, com vitrine e prateleiras ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b24',
    title: "Ampliação de casa em steel frame em Curitiba: anexo e novos cômodos sem obra úmida",
    excerpt: "Um quarto a mais, home office ou área gourmet ao lado da casa: como planejar a ampliação lateral em steel frame com projeto.",
    img: '/blog/ampliacao-casa-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de ampliação lateral de casa em Curitiba com estrutura de steel frame em montagem e chapas cimentícias, com araucárias ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b21',
    title: "Manutenção de drywall em Curitiba: furos, trincas e troca de chapa",
    excerpt: "Furo de maçaneta, trinca na junta e mancha de umidade pedem soluções diferentes: saiba o que reparar e quando trocar a chapa.",
    img: '/blog/manutencao-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalador aplicando massa sobre remendo com tela em parede de drywall em apartamento em Curitiba',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b22',
    title: "Como calcular materiais de drywall em Curitiba: chapas, perfis e margem",
    excerpt: "Área da parede, faces, vãos e margem para cortes: o passo a passo para montar o quantitativo antes de cotar e comprar.",
    img: '/blog/planejamento-compra-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de conferência de quantidades em depósito de materiais de drywall em Curitiba, com pilhas de chapas, perfis metálicos e rolos de lã isolante',
    imageCaption: 'Ilustração por IA',
    tag: 'Materiais & Aplicação',
    date: 'Dez 2026'
  },
  {
    id: 'b19',
    title: "Lã de vidro e lã de rocha para drywall em Curitiba: isolamento",
    excerpt: "Manta, espessura e densidade mudam o resultado: entenda como escolher o isolamento da parede e do forro antes de comprar.",
    img: '/blog/la-isolamento-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de manta de lã mineral encaixada entre montantes metálicos de parede de drywall em Curitiba',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b20',
    title: "Chapa cimentícia para steel frame em Curitiba: fechamento externo",
    excerpt: "A chapa cimentícia fecha a fachada do steel frame: veja onde ela entra, o que conferir e como cotar os materiais.",
    img: '/blog/chapa-cimenticia-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de chapas cimentícias sendo parafusadas na fachada de casa em steel frame em Curitiba',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b17',
    title: "Parede de drywall em Curitiba: como planejar espessura e isolamento",
    excerpt: "Guia e montante definem a espessura; chapas, lã e vedações definem o isolamento. Veja o que decidir antes de comprar.",
    img: '/blog/parede-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalação de parede de drywall em Curitiba, com montantes metálicos, lã isolante e chapa sendo parafusada',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b18',
    title: "Perfis de drywall em Curitiba: guia, montante, tabica e F530",
    excerpt: "Cada perfil tem função no sistema: entenda onde entra guia, montante, tabica e F530 e como cotar sem misturar itens.",
    img: '/blog/perfis-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de perfis metálicos de drywall em loja de materiais em Curitiba, com guias, montantes e chapas de gesso',
    imageCaption: 'Ilustração por IA',
    tag: 'Materiais & Aplicação',
    date: 'Dez 2026'
  },
  {
    id: 'b15',
    title: "Drywall em banheiro em Curitiba: chapa RU, umidade e cuidados",
    excerpt: "Chapa verde não é impermeabilização: entenda onde o drywall entra no banheiro, o que definir e como cotar os materiais.",
    img: '/blog/drywall-banheiro-curitiba.svg',
    imageAlt: 'Ilustração realista de instalação de chapa verde RU de drywall em parede de banheiro em Curitiba, com perfis metálicos',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b16',
    title: "Telhado shingle em steel frame em Curitiba: estrutura e materiais",
    excerpt: "Base, subcobertura, ventilação e fixação: o que o projeto da cobertura precisa definir antes da compra das telhas.",
    img: '/blog/telhado-shingle-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de casa em steel frame em Curitiba recebendo telhado shingle, com araucárias ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Telhado',
    date: 'Dez 2026'
  },
  {
    id: 'b13',
    title: "Divisória de drywall para escritório e loja em Curitiba",
    excerpt: "Como planejar divisórias comerciais: layout, isolamento, portas, instalações e a lista de materiais para cotar.",
    img: '/blog/divisoria-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalação de divisória de drywall em escritório em Curitiba, com perfis metálicos, lã isolante e chapas',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b14',
    title: "Segundo pavimento em steel frame em Curitiba: leveza e cuidados",
    excerpt: "Ampliar para cima com estrutura leve exige avaliação da construção existente, projeto e lista de materiais bem definida.",
    img: '/blog/segundo-pavimento-steel-frame-curitiba.svg',
    imageAlt: 'Ilustração realista de segundo pavimento em steel frame sobre casa térrea em Curitiba, com perfis de aço galvanizado e araucárias ao fundo',
    imageCaption: 'Ilustração por IA',
    tag: 'Steel Frame',
    date: 'Dez 2026'
  },
  {
    id: 'b11',
    title: "Materiais para drywall em Curitiba: lista completa para comprar certo",
    excerpt: "Chapas, perfis, parafusos, massas, fitas e lã: o que entra em cada sistema e como montar a lista para cotar sem retrabalho.",
    img: '/blog/materiais-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de depósito com chapas de drywall, perfis metálicos, lã isolante e parafusos em Curitiba',
    imageCaption: 'Ilustração por IA',
    tag: 'Materiais & Aplicação',
    date: 'Dez 2026'
  },
  {
    id: 'b12',
    title: "Forro de drywall em Curitiba: estrutura, chapas e cuidados na compra",
    excerpt: "Tirantes, perfis F530, tabicas e chapas: entenda o sistema do forro suspenso e o que informar para cotar os materiais.",
    img: '/blog/forro-drywall-curitiba.svg',
    imageAlt: 'Ilustração realista de instalação de forro de drywall com estrutura metálica suspensa em Curitiba',
    imageCaption: 'Ilustração por IA',
    tag: 'Drywall',
    date: 'Dez 2026'
  },
  {
    id: 'b1',
    title: "Steel Frame: como planejar uma obra em Curitiba",
    excerpt: "Entenda os componentes do sistema, a importância do projeto e os cuidados para comparar propostas.",
    img: '/blog/planejamento-steel.webp',
    imageAlt: 'Ilustração por IA: projeto e modelo de estrutura em Steel Frame',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Steel Frame',
    date: 'Jan 2025'
  },
  {
    id: 'b2',
    title: "Drywall: como avaliar isolamento térmico e acústico",
    excerpt: "Veja quais partes do sistema influenciam o desempenho de paredes e forros.",
    img: '/blog/isolamento.webp',
    imageAlt: 'Ilustração por IA: camadas de uma parede drywall com isolamento',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Drywall',
    date: 'Dez 2024'
  },
  {
    id: 'b3',
    title: "Telhado Shingle: o que conferir no projeto",
    excerpt: "Conheça os itens que precisam ser definidos além da telha.",
    img: '/blog/shingle.webp',
    imageAlt: 'Ilustração por IA: telhas Shingle, base e subcobertura',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Telhado',
    date: 'Nov 2024'
  },
  {
    id: 'b4',
    title: "Quanto custa construir em Steel Frame? Itens para comparar",
    excerpt: "Organize materiais, serviços e acabamento para solicitar um orçamento comparável.",
    img: '/blog/custos.webp',
    imageAlt: 'Ilustração por IA: materiais e planilha para comparar custos',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Custos & Economia',
    date: 'Fev 2025'
  },
  {
    id: 'b5',
    title: "Steel Frame: perguntas para levar ao responsável técnico",
    excerpt: "Confira pontos sobre cargas, corrosão, conforto e manutenção antes de construir.",
    img: '/blog/tecnico.webp',
    imageAlt: 'Ilustração por IA: consulta de projeto com perfis de aço',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Curiosidades & Engenharia',
    date: 'Mar 2025'
  },
  {
    id: 'b6',
    title: "Etapas de uma obra em Steel Frame",
    excerpt: "Do projeto aos acabamentos, entenda a sequência a combinar com a equipe.",
    img: '/blog/etapas.webp',
    imageAlt: 'Ilustração por IA: sequência de estrutura e fechamento',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Guia Executivo',
    date: 'Abr 2025'
  },
  {
    id: 'b7',
    title: "Como organizar a compra de materiais na KY Drywall",
    excerpt: "Prepare sua lista e confirme disponibilidade, retirada e entrega com a equipe.",
    img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ky-loja-cajuru-drywall-stell-fame.png-CAi9KHi0wcqQLptb0qLFGSWQZaXr98.jpeg',
    imageAlt: 'Fachada real da loja KY Drywall no Cajuru, Curitiba',
    imageCaption: 'Fachada real da KY • Cajuru, Curitiba',
    tag: 'Distribuição & Logística',
    date: 'Mai 2025'
  },
  {
    id: 'b8',
    title: "Orçamento de drywall e Steel Frame: como calcular o escopo",
    excerpt: "Saiba quais informações reunir para cotar paredes, forros e estruturas.",
    img: '/blog/escopo.webp',
    imageAlt: 'Ilustração por IA: instrumentos e planta para levantar quantitativos',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Custos & Orçamento',
    date: 'Jun 2025'
  },
  {
    id: 'b9',
    title: "Steel Frame no clima de Curitiba: cuidados com o conforto",
    excerpt: "Isolamento, umidade e ventilação precisam ser avaliados em conjunto.",
    img: '/blog/conforto.webp',
    imageAlt: 'Ilustração por IA: fechamento com isolamento e janela',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Conforto & Engenharia',
    date: 'Jul 2025'
  },
  {
    id: 'b10',
    title: "Placas ST, RU e RF: guia de escolha para drywall",
    excerpt: "Entenda a finalidade de cada chapa e o que conferir na especificação.",
    img: '/blog/chapas.webp',
    imageAlt: 'Ilustração por IA: amostras de chapas ST, RU e RF',
    imageCaption: 'Ilustração por IA · não é obra da KY',
    tag: 'Materiais & Aplicação',
    date: 'Ago 2025'
  }
];

export const getRandomCTA = () => [
  "Consultar Preço no WhatsApp",
  "Consultar Condições",
  "Falar com Especialista KY",
  "Solicitar Orçamento"
][Math.floor(Math.random() * 4)];

export const normalizeLocationName = (name: string): string => {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');
};

export const denormalizeLocationName = (slug: string): string => {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const REDIRECTIONS: Record<string, string> = {
  'cidade-industrial-de-curitiba': 'cic',
  'cidade-industrial': 'cic',
  'cic-norte': 'cic',
  'cic-central': 'cic',
  'cic-sul': 'cic',
  'area-industrial-cic': 'cic',
  'polo-industrial-cic': 'cic',
  'distrito-industrial-cic': 'cic',
  'parque-industrial-cic': 'cic'
};
