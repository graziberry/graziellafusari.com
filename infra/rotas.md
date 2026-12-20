# Mudança de endereços de graziellafusari.com

O mapa `destinoAntigo` em `ritmos/dados.ts` reúne cinco endereços antigos e três variações históricas sob `/servicos/`. As regras abrangem apenas esses oito caminhos, com ou sem a barra final. Cada um leva diretamente ao destino definitivo.

## Exportação estática

O [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) serve as páginas estáticas de transição. Cada uma contém um link para o novo endereço, a URL canônica e a instrução `noindex`. O navegador troca a página e mantém os parâmetros e a âncora com JavaScript. Sem JavaScript, a atualização automática usa o destino simples.

**O GitHub Pages sozinho não envia HTTP 301 para esses novos destinos.** Para isso, as regras precisam ser executadas por um servidor, proxy ou serviço de hospedagem compatível. A exportação já contém `out/_redirects` no formato do [Cloudflare Pages para arquivos estáticos](https://developers.cloudflare.com/pages/configuration/redirects/). As rotas atendidas por Pages Functions exigem tratamento próprio.

## Alternativa para Nginx

Em um servidor Nginx que atenda o domínio, estas diretivas cabem no bloco `server` de HTTPS, antes das regras genéricas de reescrita. O modificador [`permanent`](https://nginx.org/en/docs/http/ngx_http_rewrite_module.html#rewrite) gera HTTP 301. Os parâmetros originais seguem para o novo endereço.

```nginx
rewrite ^/arquitetura-terapeutica/?$                  /alquimia-do-lar/      permanent;
rewrite ^/perfumaria-terapeutica/?$                   /alquimia-dos-sentidos/ permanent;
rewrite ^/terapias-individuais/?$                     /alquimia-da-alma/      permanent;
rewrite ^/servicos/?$                                 /                       permanent;
rewrite ^/processo/?$                                 /alquimia-do-lar/       permanent;
rewrite ^/servicos/arquitetura-terapeutica/?$         /alquimia-do-lar/       permanent;
rewrite ^/servicos/perfumaria-terapeutica/?$          /alquimia-dos-sentidos/ permanent;
rewrite ^/servicos/atendimentos-terapeuticos-individuais/?$ /alquimia-da-alma/ permanent;
```

Estas regras são uma proposta de configuração. Nenhuma alteração foi aplicada à hospedagem.

## Verificação após a configuração

Confira a primeira resposta sem seguir redirecionamentos, por exemplo com `curl -I 'https://graziellafusari.com/processo/?utm_source=teste'`. O resultado esperado é HTTP 301 com `Location` apontando para `/alquimia-do-lar/?utm_source=teste`. Confira as duas formas de cada endereço e verifique se a página de destino responde com HTTP 200 sem nova mudança de endereço.
