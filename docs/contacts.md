# Contatos do Lasso RI

| Canal   | Destino                                           | Uso                                       |
| ------- | ------------------------------------------------- | ----------------------------------------- |
| Suporte | [support@lassori.app](mailto:support@lassori.app) | Ajuda, feedback e privacidade             |
| Equipe  | [team@lassori.app](mailto:team@lassori.app)       | Parcerias, imprensa e permissões de marca |

- [Suporte](https://lassori.app/support/) e [Support](https://lassori.app/en/support/) permitem escrever ao suporte e consultar as perguntas frequentes.
- [Contato](https://lassori.app/contact/) e [Contact](https://lassori.app/en/contact/) priorizam a equipe.
- [Privacidade](https://lassori.app/privacy/) explica como os dados locais são removidos. A versão atual do app não tem contas.
- Para vulnerabilidades, siga a [política de segurança](../SECURITY.md).

## Manutenção

Altere `contacts` em [site.ts](../src/content/site.ts). Confira os textos nos dois idiomas e o destinatário de cada link gerado. O componente [ContactEmail](../src/components/ContactEmail.astro) copia apenas o endereço escolhido, por ação explícita. Sem a API da área de transferência, o visitante ainda pode selecionar o texto ou abrir um link de e-mail.

O site não envia e-mails e não tem formulários ou templates transacionais. Se um serviço transacional for adotado, use o endereço da equipe como remetente somente após verificação do domínio. Direcione respostas ao suporte e preserve o recebimento no iCloud.

O [app Apple](https://github.com/cursi-dev/lasso-ri) mantém o menu de ajuda e os originais do kit de marca, inclusive o ZIP. Sincronize as cópias públicas usando as [instruções do kit](../README.md#arquivos-da-marca) e compare os hashes antes da entrega. Os repositórios de backend e MCP não têm pontos de envio nem contratos a atualizar nesta versão.

Rode `npm run verify` e `npm run deploy:check`. Consulte o [processo de entrega e reversão](deployment.md). Após publicação, confira os destinos em cada idioma sem disparar mensagens.
