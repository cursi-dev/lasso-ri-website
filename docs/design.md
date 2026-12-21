# Design editorial

A identidade editorial aprovada em 21/12/2026 sucede C2 — Monochrome + Signature Accent
e a Richmond Ink histórica. O website usa papel creme, verde-floresta e laranja
queimado, com Playfair Display, Inter e JetBrains Mono servidas localmente.
O slogan é **A empresa além da cotação.**, com adaptação inglesa
**The company beyond the stock price.** Ícone da prancheta com três barras,
aprovado em 18/12/2026 e registrado no
[ADR-011](https://github.com/cursi-dev/lasso-ri/blob/main/Docs/adr/ADR-011-Clipboard-App-Icon.md).
Os arquivos em `public/assets` e `public/brand/kit` são cópias do repositório Apple.

## Fonte canônica

[Marca](https://github.com/cursi-dev/lasso-ri/blob/main/Docs/Ecosystem/Brand.md),
[sistema e tipografia](https://github.com/cursi-dev/lasso-ri/blob/main/Docs/Ecosystem/DesignSystem.md),
[tokens v1.0.0](https://github.com/cursi-dev/lasso-ri/blob/main/Docs/Ecosystem/DesignTokens.json),
[arquitetura](https://github.com/cursi-dev/lasso-ri/blob/main/Docs/PlatformArchitecture.md),
[ADR-009](https://github.com/cursi-dev/lasso-ri/blob/main/Docs/adr/ADR-009-C2-Design-and-Governance.md) e
[governança](https://github.com/cursi-dev/lasso-ri/blob/main/Docs/Ecosystem/CrossRepoGovernance.md)
ficam no repositório Apple existente. Links apontam à branch de revisão canônica;
retarget para revisão imutável/main após revisão, sem fetch de tokens no build.

## Aplicação Web

`src/design/tokens.json` é o snapshot editorial do website, alinhado aos mockups
aprovados em 21/12/2026. `src/design/source.json` identifica versão, revisão e
SHA-256. O gerador `node scripts/c2-tokens.mjs` produz `src/styles/tokens.css`;
`--check` rejeita drift e valida os pares de contraste da fonte. A troca de
paleta se concentra na especificação, seguida de geração/revisão dos consumidores.

Aliases Web mapeiam bg/surface/text/muted/accent e os tokens editoriais
(`--bg-canvas`, `--fill-primary`, `--text-orange`) para os papéis da paleta
aprovada. O modo claro usa `#F5F2EB`, `#193F2E` e `#C96A19`; o modo escuro usa
`#141714`, `#242A24`, `#2F6B4F` e `#E8A15A`. Diagramas técnicos da marca
permanecem em papel claro `#F5F2EB` mesmo no tema escuro.

Sistema tipográfico local: Playfair Display, Inter e JetBrains Mono em
`public/fonts/`, com `font-display: swap` e zero pedidos a CDNs. Dimensões de
texto seguem a escala editorial e o layout reflui com texto ampliado. Temas
manuais/sistema, menu e FAQ funcionam sem JS; sem persistir preferências.
Animações são breves e respeitam Reduce Motion. O mockup é uma demonstração
conceitual com dados sintéticos rotulados, não uma versão distribuída.

## História e referências

CURSI-105, o redesign Richmond da PR #23 e a migração C2 permanecem histórico.
A paleta editorial aprovada em 21/12/2026 supersede essas cores no website.
Figma/HTML anteriores são referências históricas. Os mockups aprovados desta
entrega são a referência visual ativa.

Gerar imagens OG: `node scripts/generate-social-images.mjs`. O gerador usa o
snapshot editorial. As composições PNG são assets editoriais e não relatórios de QA.
