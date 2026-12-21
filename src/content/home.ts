import type { Locale } from './site';

interface Product {
  id: string;
  name: string;
  symbol: string;
  stage: string;
  stageTone: 'active' | 'highlight' | 'planned';
  description: string;
  detail: string;
}
interface HomeContent {
  eyebrow: string;
  heroLead: string;
  heroMeta: [string, string, string];
  contextTitle: string;
  contextIntro: string;
  contexts: [string, string, string, string][];
  ecosystemTitle: string;
  ecosystemIntro: string;
  products: Product[];
  provenanceLabel: string;
  intelligenceTitle: string;
  intelligenceIntro: string;
  demoLabel: string;
  demoFlow: string;
  request: string;
  flow: [string, string][];
  responseTitle: string;
  response: string;
  demoNote: string;
  signatureLabel: string;
  signatureTitle: string;
  signatureIntro: string;
  signatureFeatures: [string, string][];
  signatureCaptions: [string, string, string];
  architectureLabel: string;
  architectureTitle: string;
  architectureIntro: string;
  architectureNote: string;
  sourceTitle: string;
  sourceTag: string;
  sources: string[];
  coreTitle: string;
  coreTag: string;
  coreText: string;
  coreDetail: string;
  apiTitle: string;
  apiTag: string;
  apiText: string;
  apiDetail: string;
  channels: [string, string, string][];
  evolutionTitle: string;
  evolutionIntro: string;
  evolution: [string, string, string][];
  roadmap: string;
  engineering: string;
  faqIntro: string;
}

export const home: Record<Locale, HomeContent> = {
  'pt-BR': {
    eyebrow: 'Relações com Investidores · B3',
    heroLead:
      'Comunicados oficiais, proventos e agenda de eventos organizados por empresa — com origem preservada e leitura calma, sem ruído de mercado.',
    heroMeta: [
      'PRÉVIA COM DADOS DE EXEMPLO',
      'SEM COTAÇÕES EM TEMPO REAL',
      'NATIVO EM SWIFTUI',
    ],
    contextTitle: 'Cada acontecimento faz parte de uma história.',
    contextIntro:
      'Um comunicado aqui. Uma data em outro lugar. O Lasso RI está sendo construído para reunir as peças e tornar o contexto mais fácil de acompanhar.',
    contexts: [
      [
        '01 / DOCUMENTOS',
        'Documentos e comunicados',
        'Fatos relevantes, resultados e publicações oficiais. A informação acompanhada de sua origem.',
        'Publicação → fonte → contexto',
      ],
      [
        '02 / PROVENTOS E AGENDA',
        'Proventos e próximos eventos',
        'Dividendos, juros sobre capital próprio e assembleias. Cada tipo de evento com suas datas e seu significado.',
        'Anúncio → data-com → pagamento',
      ],
      [
        '03 / CONTINUIDADE',
        'Empresas e continuidade',
        'Uma lista de interesse e um histórico de acontecimentos. Para retomar a leitura de onde você parou.',
        'Descoberta → acompanhamento → histórico',
      ],
    ],
    ecosystemTitle: 'Um ecossistema. Várias formas de acompanhar.',
    ecosystemIntro:
      'Uma base de informação compartilhada, com experiências pensadas para diferentes momentos. Conheça o que existe e o que estamos planejando.',
    products: [
      {
        id: 'apple',
        name: 'Apple Apps',
        symbol: '⌘',
        stage: 'Em desenvolvimento',
        stageTone: 'active',
        description: 'O contexto das empresas, em uma experiência nativa.',
        detail:
          'Base SwiftUI com empresas, documentos, proventos e agenda de exemplo. iPhone e demais plataformas Apple, com evolução por plataforma. Sem distribuição pública anunciada.',
      },
      {
        id: 'web',
        name: 'Lasso RI Web',
        symbol: '⊞',
        stage: 'Site disponível · portal planejado',
        stageTone: 'highlight',
        description: 'A plataforma também começa pela web.',
        detail:
          'Este website apresenta o ecossistema. O futuro portal, com acompanhamento de empresas, dependerá da API e de uma implementação própria de conta e permissões.',
      },
      {
        id: 'api',
        name: 'Lasso RI API',
        symbol: '{ }',
        stage: 'Planejada',
        stageTone: 'planned',
        description: 'Uma infraestrutura comum para novas experiências.',
        detail:
          'REST e OpenAPI previstos para dados, autenticação, permissões, watchlists e serviços compartilhados. Sem endpoint público ou emissão de chaves.',
      },
      {
        id: 'mcp',
        name: 'Lasso RI MCP',
        symbol: '⌁',
        stage: 'Planejado',
        stageTone: 'planned',
        description: 'Uma ponte para clientes compatíveis.',
        detail:
          'Adapter planejado sobre a API para clientes MCP compatíveis, sem duplicar regras de negócio. Conexão e ferramentas ainda não disponíveis.',
      },
      {
        id: 'monitoring',
        name: 'Webhooks e Monitoramento',
        symbol: '↗',
        stage: 'Planejados',
        stageTone: 'planned',
        description: 'Informação organizada para outros fluxos.',
        detail:
          'Monitoramentos com fontes verificadas e entregas para automações externas fazem parte da visão do backend. Dependem da ingestão oficial e dos controles de acesso.',
      },
    ],
    provenanceLabel: 'Proveniência e Acompanhamento',
    intelligenceTitle: 'Do que você quer acompanhar ao que merece sua atenção.',
    intelligenceIntro:
      'A visão de acompanhamento contínuo do ecossistema: organizar novidades por empresa e tipo, sempre conectadas às fontes oficiais.',
    demoLabel: 'Demonstração conceitual',
    demoFlow: 'Fluxo ilustrativo · sem consulta a dados reais',
    request:
      'Monitore TAEE11 e BBAS3. Quero acompanhar novos fatos relevantes e dividendos anunciados.',
    flow: [
      [
        'Solicitação',
        'Empresas e assuntos de interesse definidos pelo investidor.',
      ],
      [
        'Monitoramento',
        'Consulta periódica a fontes autorizadas e identificação de novidades.',
      ],
      [
        'Acontecimentos',
        'Publicações normalizadas com data, origem oficial e histórico.',
      ],
      [
        'Resumo',
        'Contexto organizado com links diretos para os documentos originais.',
      ],
    ],
    responseTitle: 'Como um resumo poderia ser organizado',
    response:
      'Novos acontecimentos seriam agrupados por empresa e tipo, com data de publicação, origem e links para leitura. Fatos e interpretação seriam apresentados separadamente.',
    demoNote:
      'Fluxo ilustrativo de uma integração planejada. Nenhum monitoramento foi configurado. Não há consulta a dados reais nesta demonstração.',
    signatureLabel: 'Experiência Apple · Lasso Signature',
    signatureTitle: 'Clareza em cada detalhe.',
    signatureIntro:
      'Lasso Signature é a direção da experiência Apple: uma leitura organizada pelo que acontece nas empresas, com espaço para aprofundar.',
    signatureFeatures: [
      [
        'Um radar, com foco',
        'Próximos eventos, novidades e empresas acompanhadas em uma hierarquia clara — sem barra de abas, sem ruído.',
      ],
      [
        'Proventos sem ambiguidade',
        'Dividendo e JCP identificados. Anúncio, data-com e pagamento com papéis distintos e valores em fonte tabular.',
      ],
      [
        'Da síntese ao documento',
        'Contexto primeiro. Documentos, origem oficial e histórico completo para continuar a leitura sem sair da linha.',
      ],
    ],
    signatureCaptions: ['01 · Início', '02 · Documento', '03 · Provento'],
    architectureLabel: 'Arquitetura da Plataforma',
    architectureTitle: 'Uma plataforma por trás de cada experiência.',
    architectureIntro:
      'A informação percorre uma base comum antes de chegar a cada canal. A origem permanece parte da história.',
    architectureNote:
      'Visão de arquitetura planejada. As conexões representam o desenho da plataforma, não serviços em execução.',
    sourceTitle: '01 · Fontes oficiais e autorizadas',
    sourceTag: 'ORIGEM VERIFICADA',
    sources: [
      'CVM',
      'B3',
      'Relações com Investidores',
      'Documentos e notícias autorizados',
    ],
    coreTitle: '02 · Lasso RI Core',
    coreTag: 'PLANEJADO · POSTGRES',
    coreText: 'Organizar a informação. Preservar a origem.',
    coreDetail:
      'Ingestão, normalização, deduplicação, proveniência, armazenamento e processamento. A direção aprovada prevê Postgres e serviços de backend; a ingestão e os direitos de uso dependem de validação.',
    apiTitle: '03 · Lasso RI API',
    apiTag: 'PLANEJADA · REST / OPENAPI',
    apiText: 'Uma linguagem comum entre os canais.',
    apiDetail:
      'Autenticação, permissões, watchlists e serviços compartilhados. Os clientes consomem o mesmo contrato; o MCP será um adapter, sem duplicar regras de negócio.',
    channels: [
      ['⌘', 'Apple Apps', 'Em dev.'],
      ['⊞', 'Portal Web', 'Planejado'],
      ['{ }', 'API REST', 'Planejada'],
      ['⌁', 'MCP', 'Planejado'],
      ['✳', 'Monitoramento', 'Planejado'],
      ['↗', 'Webhooks', 'Planejados'],
    ],
    evolutionTitle: 'Uma visão ambiciosa. Uma evolução transparente.',
    evolutionIntro:
      'O ecossistema está em desenvolvimento. Cada nova experiência depende de fontes verificadas, contratos claros e validação antes de ser disponibilizada.',
    evolution: [
      [
        'Agora',
        'A fundação',
        'Website institucional e base dos apps Apple com dados de exemplo.',
      ],
      [
        'Próximas bases',
        'Core e API',
        'Ingestão oficial, proveniência e serviços compartilhados antes das integrações.',
      ],
      [
        'Na visão',
        'Novas experiências',
        'MCP, monitoramento com fontes, portal e webhooks, sem promessa de datas ou lançamento.',
      ],
    ],
    roadmap: 'Acompanhe a evolução',
    engineering: 'Como construímos',
    faqIntro:
      'Respostas diretas sobre o estágio atual do Lasso RI, dados de exemplo e privacidade.',
  },
  en: {
    eyebrow: 'Investor Relations · B3',
    heroLead:
      'Official filings, distributions and event calendars organized by company — with sources preserved and a calm reading experience, without market noise.',
    heroMeta: [
      'PREVIEW WITH SAMPLE DATA',
      'NO REAL-TIME QUOTES',
      'NATIVE IN SWIFTUI',
    ],
    contextTitle: 'Every event is part of a bigger story.',
    contextIntro:
      'An announcement here. A date somewhere else. Lasso RI is being built to bring the pieces together and make company context easier to follow.',
    contexts: [
      [
        '01 / DOCUMENTS',
        'Documents and announcements',
        'Material facts, earnings and official publications. Information with a clear path back to its source.',
        'Publication → source → context',
      ],
      [
        '02 / DISTRIBUTIONS AND CALENDAR',
        'Distributions and upcoming events',
        'Dividends, interest on equity and shareholder meetings. Each event with its own dates and meaning.',
        'Announcement → entitlement → payment',
      ],
      [
        '03 / CONTINUITY',
        'Companies and continuity',
        'A watchlist and a history of company events. A considered way to pick up where you left off.',
        'Discovery → following → history',
      ],
    ],
    ecosystemTitle: 'One ecosystem. More ways to stay informed.',
    ecosystemIntro:
      'A shared information foundation, with experiences for different moments. Explore what exists today and what we are planning.',
    products: [
      {
        id: 'apple',
        name: 'Apple Apps',
        symbol: '⌘',
        stage: 'In development',
        stageTone: 'active',
        description: 'Company context in a native experience.',
        detail:
          'A SwiftUI foundation with sample companies, documents, distributions and events. iPhone and other Apple platforms, evolving individually. No announced public distribution.',
      },
      {
        id: 'web',
        name: 'Lasso RI Web',
        symbol: '⊞',
        stage: 'Website available · portal planned',
        stageTone: 'highlight',
        description: 'The platform starts on the web, too.',
        detail:
          'This website introduces the ecosystem. The future company-following portal will depend on the API and an account and permissions implementation.',
      },
      {
        id: 'api',
        name: 'Lasso RI API',
        symbol: '{ }',
        stage: 'Planned',
        stageTone: 'planned',
        description: 'A common foundation for new experiences.',
        detail:
          'Planned REST and OpenAPI contracts for data, authentication, permissions, watchlists and shared services. No public endpoint or API key issuance.',
      },
      {
        id: 'mcp',
        name: 'Lasso RI MCP',
        symbol: '⌁',
        stage: 'Planned',
        stageTone: 'planned',
        description: 'A bridge for compatible clients.',
        detail:
          'A planned API adapter for compatible MCP clients, without duplicating business rules. Connections and tools are not available yet.',
      },
      {
        id: 'monitoring',
        name: 'Webhooks and Monitoring',
        symbol: '↗',
        stage: 'Planned',
        stageTone: 'planned',
        description: 'Organized information for other workflows.',
        detail:
          'Monitors with verified sources and deliveries to external automations are part of the backend vision. They depend on official ingestion and access controls.',
      },
    ],
    provenanceLabel: 'Provenance & Monitoring',
    intelligenceTitle: 'From what you follow to what needs your attention.',
    intelligenceIntro:
      'The ecosystem vision for ongoing awareness: organize updates by company and type, always connected to official sources.',
    demoLabel: 'Concept demonstration',
    demoFlow: 'Illustrative flow · no real data queried',
    request:
      'Monitor TAEE11 and BBAS3. I want to follow new material facts and dividend announcements.',
    flow: [
      ['Request', 'Companies and topics of interest chosen by the investor.'],
      [
        'Monitoring',
        'Periodic checks of authorized sources and identification of updates.',
      ],
      [
        'Events',
        'Normalized publications with date, official source and history.',
      ],
      [
        'Summary',
        'Organized context with direct links to the original documents.',
      ],
    ],
    responseTitle: 'How a summary could be organized',
    response:
      'New events would be grouped by company and type, with publication dates, sources and links for further reading. Facts and interpretation would be presented separately.',
    demoNote:
      'Illustration of a planned integration. No monitor has been configured. This demonstration does not query real data.',
    signatureLabel: 'Apple experience · Lasso Signature',
    signatureTitle: 'Clarity in every detail.',
    signatureIntro:
      'Lasso Signature is the direction for the Apple experience: reading organized around company events, with room to explore further.',
    signatureFeatures: [
      [
        'A focused radar',
        'Upcoming events, updates and followed companies in a clear hierarchy — without a tab bar, without noise.',
      ],
      [
        'Distributions, clearly defined',
        'Dividends and interest on equity (JCP) identified. Announcement, entitlement and payment dates kept distinct, with tabular figures.',
      ],
      [
        'From overview to document',
        'Context first. Documents, official sources and a complete history to keep reading without leaving the thread.',
      ],
    ],
    signatureCaptions: ['01 · Home', '02 · Document', '03 · Distribution'],
    architectureLabel: 'Platform architecture',
    architectureTitle: 'One platform behind every experience.',
    architectureIntro:
      'Information travels through a common foundation before reaching each channel. Its source stays part of the story.',
    architectureNote:
      'Planned architecture. Connections illustrate the platform design, not running services.',
    sourceTitle: '01 · Official and authorized sources',
    sourceTag: 'VERIFIED ORIGIN',
    sources: [
      'CVM',
      'B3',
      'Investor Relations',
      'Authorized documents and news',
    ],
    coreTitle: '02 · Lasso RI Core',
    coreTag: 'PLANNED · POSTGRES',
    coreText: 'Organize information. Preserve its source.',
    coreDetail:
      'Ingestion, normalization, deduplication, provenance, storage and processing. The approved direction includes Postgres and backend services; ingestion and usage rights require validation.',
    apiTitle: '03 · Lasso RI API',
    apiTag: 'PLANNED · REST / OPENAPI',
    apiText: 'A shared language across channels.',
    apiDetail:
      'Authentication, permissions, watchlists and shared services. Clients use the same contract; MCP will be an adapter without duplicating business rules.',
    channels: [
      ['⌘', 'Apple Apps', 'In dev.'],
      ['⊞', 'Web portal', 'Planned'],
      ['{ }', 'REST API', 'Planned'],
      ['⌁', 'MCP', 'Planned'],
      ['✳', 'Monitoring', 'Planned'],
      ['↗', 'Webhooks', 'Planned'],
    ],
    evolutionTitle: 'An ambitious vision. Transparent progress.',
    evolutionIntro:
      'The ecosystem is in development. Every new experience depends on verified sources, clear contracts and validation before it becomes available.',
    evolution: [
      [
        'Today',
        'The foundation',
        'The institutional website and an Apple app foundation with sample data.',
      ],
      [
        'Next foundations',
        'Core and API',
        'Official ingestion, provenance and shared services before integrations.',
      ],
      [
        'The vision',
        'New experiences',
        'MCP, source-linked monitoring, portal and webhooks, with no promised dates or launch.',
      ],
    ],
    roadmap: 'Follow our progress',
    engineering: 'How we build',
    faqIntro:
      'Direct answers about the current stage of Lasso RI, sample data and privacy.',
  },
};
