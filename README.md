# Graziella Fusari · A Alquimia dos Ritmos

Site estático em português do Brasil, publicado no domínio `https://graziellafusari.com` pelo GitHub Pages. A versão visual, os textos, as aquarelas, as fontes locais e as duas fotografias de perfumaria vieram da pasta aprovada pela autora em `Documents/Codex/2026-12-18/new-chat/site`.

## Conteúdo confirmado

- Almanaque **A Alquimia dos Ritmos**, edição **2027**, por **R$ 37,00**.
- Checkout: `https://pay.hotmart.com/X109054823Y`.
- Atendimento exclusivamente online, sem indicação de cidade.
- Alquimia do Lar — Arquitetura Holística.
- Alquimia dos Sentidos — Perfumaria Botânica.
- Alquimia da Alma — Atendimentos Integrativos.
- Carta dos Ritmos desativada: nenhuma página apresenta formulário de coleta de e-mails ou integração de cadastro.
- Condições de garantia remetidas ao checkout, sem promessa de prazo ou condição não confirmada.

`ritmos/dados.ts` concentra os dados públicos, as rotas e os metadados. `ritmos/inicio.ts`, `ritmos/almanaque.ts` e `ritmos/internas.ts` contêm os textos e modelos aprovados. `app/globals.css` preserva a identidade visual. As fontes em `public/ritmos/fonts` acompanham suas licenças OFL. Os arquivos em `public/ritmos/amostras` são amostras do almanaque; o PDF completo não é publicado.

As métricas da Vercel ficam desativadas por padrão, porque GitHub Pages não fornece o endpoint `/_vercel/insights/script.js`. A opção `NEXT_PUBLIC_VERCEL_ANALYTICS_ENABLED=true` só deve ser usada em uma hospedagem que forneça esse serviço. Os nomes dos eventos existentes são preservados no código.

## Verificação e compilação

Requer Node 22.14 ou posterior.

```sh
npm ci
npm run lint
npm run build
node scripts/verificar-publicacao.mjs out
```

O pós-build gera as oito páginas de transição de endereços antigos. O verificador inspeciona as oito páginas atuais, recursos e links internos, metadados, dados estruturados, contatos, checkout, edição, preço, ausência de cadastro ativo e preservação das rotas antigas com parâmetros e âncoras.

Para gerar somente uma prévia estática a partir dos mesmos modelos:

```sh
npm run previa
```

## Publicação e endereços antigos

O workflow `.github/workflows/deploy.yml` compila e publica `out` ao receber mudanças em `main`. O arquivo `public/CNAME` mantém o domínio. As URLs atuais têm canonical, OpenGraph, sitemap e dados estruturados próprios.

As páginas antigas encaminham para os novos destinos com JavaScript e fallback de atualização automática, mantendo um link explícito, canonical e `noindex`. A navegação com JavaScript conserva parâmetros e âncoras. Os identificadores históricos da consultoria, Projeto Integral e fundamentos foram preservados em Alquimia do Lar.

GitHub Pages não aplica o arquivo `_redirects` como regras HTTP 301. Consulte [infra/rotas.md](infra/rotas.md) para distinguir as transições estáticas publicadas das opções de redirecionamento HTTP em serviços compatíveis.

## Backup e recuperação

A versão anterior está preservada no GitHub em `codex/backup-site-before-ritmos-2026-12-20`, apontando para `d8b5b3378aabc66cedf0bee91cb3871d4462554f`. O histórico do repositório permanece íntegro.

Se for necessário retornar à versão anterior, prepare um commit de reversão da publicação e envie-o a `main`, seguindo a validação habitual. Não reescreva o histórico nem use force push.
