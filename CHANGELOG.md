# Changelog

Mudanças relevantes seguem commits convencionais; a seção Unreleased não implica
publicação nem uma versão já distribuída.

## Unreleased

- Documenta a revisão de mensagens de suporte e disponibilidade de assinaturas, sem mudanças nas páginas públicas.

- Adota o redesign editorial aprovado: papel creme, verde-floresta, laranja
  queimado, Playfair Display, Inter e JetBrains Mono locais, telas reais do app
  iOS e o mesmo layout em português e inglês.
- Atualiza o guia de marca, as imagens sociais e a privacidade para fontes
  locais, sem pedidos a CDNs.

- Troca o ícone pela prancheta com três barras no cabeçalho, nos favicons claro e
  escuro, no ícone da tela de início, nas imagens sociais e no kit. Adiciona o
  manifest com ícones, inclusive um recortável para Android.
- Refaz a página de marca em português e inglês, com ideia, construção, cores do
  ícone, área de respiro, tamanhos mínimos e usos errados.

- A página inicial em português e inglês explica que a prévia usa dados de exemplo.
  A descrição é a mesma no site, na busca e no compartilhamento.

- Adiciona contato geral em português e inglês, suporte com perguntas frequentes
  e cópia de endereços. Alinha o guia de marca e o ZIP ao contato do Lasso RI.

- Adiciona o guia de marca bilíngue, o kit e a assinatura da cursi. e identifica o responsável nos termos.

- O processamento de seletores de SVG e as verificações de HTML usam a mesma
  versão corrigida de `css-what` (8.1.0).

- O favicon usa os ícones originais claro e escuro do Lasso RI, com cantos
  arredondados e transparentes. A variante acompanha a aparência do navegador.

- Wrangler 4.171 e resoluções corrigidas de `ws` e `cross-spawn` para manter
  a auditoria das ferramentas de desenvolvimento no CI.

- typescript-eslint 8.73 e Wrangler 4.166, com TypeScript 7.1 beta fixado para
  satisfazer o peer do parser e manter a instalação reproduzível com `npm ci`.

- Correção do seletor de aparência: opções em linhas completas, sem quebra de
  palavras ou sobreposição com o título em PT-BR/EN, desktop e mobile.

- Workers Builds conectado ao website: publicação automática de `main`, Node 22,
  token próprio e validações antes do deploy; previews desabilitados.

- TypeScript 7.0.2 para a verificação nativa, com o pacote oficial de
  compatibilidade da API 6 para Astro check e ESLint; instalação limpa sem
  ignorar peer dependencies e ambos os verificadores de tipos no gate existente.

- Migração C2 v1.0.0: superfícies monocromáticas, azul seletivo, cores semânticas e ícones originais conforme o tema.
- Snapshot canônico com SHA-256, geração CSS, contraste e detecção de drift.
- Governança e checklist dos quatro repositórios; sem merge ou deploy.

- Redesign institucional premium: Lasso RI como ecossistema de inteligência de RI,
  com Richmond Ink, slogan oficial, narrativa e metadados PT-BR/EN.
- Radar Signature demonstrativo, fluxo conceitual de Intelligence e arquitetura
  Core/API/canais com detalhes nativos, identificando recursos planejados.
- Temas claro/escuro/sistema sem JavaScript, menu móvel e navegação acessível.
- Engenharia e roadmap ampliados, Open Graph bilíngue e microdata factual.
- QA ampliado para quatro combinações de viewport/tema, sem-JS, 320 px, ultrawide,
  texto ampliado, teclado, movimento reduzido e estabilidade de layout.
- Nenhum recurso externo, dependência, merge ou deploy de produção nesta mudança.

- Atualização dos indicadores do repositório e da orientação de releases.

- Resoluções corrigidas de `fast-uri` e Undici 7 para as ferramentas de validação,
  preservando o Undici 8 do Astro e o gate de `npm audit`.
- Uma versão anterior limitou TypeScript a `~6.0.3` para manter compatibilidade
  com Astro check e typescript-eslint. A atualização posterior para 7.0.2 exige
  revisão de compatibilidade antes de uma instalação limpa.

- Site institucional em português brasileiro e inglês, com identidade do Lasso RI.
- Páginas de suporte, privacidade, termos, acessibilidade, próximos passos e engenharia.
- Astro estático, SEO por idioma, sitemap, robots configurável e 404.
- Testes, formatação, lint, tipos, CI e documentação de contribuição e operação.
- Publicação em Cloudflare Workers Static Assets, sem backend de aplicação.
