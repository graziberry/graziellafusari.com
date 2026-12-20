/* Empacota uma prévia privada de arquivo único. Não participa do build público. */
import {readFileSync,writeFileSync,readdirSync,statSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(process.argv[2]||'previa');
const local = rel => join(root,rel);
const texto = rel => readFileSync(local(rel),'utf8');
const url = (name,mime) => 'data:'+mime+';base64,'+readFileSync(local(name)).toString('base64');
const paginas = {};
for(const nome of ['',...readdirSync(root).filter(n=>statSync(local(n)).isDirectory()&&n!=='ritmos')]){
  const html=texto(join(nome,'index.html'));
  if(!html.includes('data-pagina='))continue;
  paginas[nome?'/'+nome+'/':'/']={
    titulo:html.match(/<title>(.*?)<\/title>/)[1],
    texto:html.match(/<body[^>]*>([\s\S]+)<\/body>/)[1]
      .replaceAll('src="/ritmos/','data-arquivo="/ritmos/')
      .replaceAll('href="/','href="#/')
  };
}
if(Object.keys(paginas).length!==8)throw new Error("Faltam páginas");
const recursos={};
for(const grupo of ['arte','amostras']){
 for(const f of readdirSync(local('/ritmos/'+grupo)).filter(f=>f.endsWith('.webp'))){
   const k='/ritmos/'+grupo+'/'+f;
   recursos[k]=url(k,'image/webp');
 }
}
const css = texto('ritmos/estilo.css').replace(/url\('(\/ritmos\/fonts\/[^']+)'\)/g,(_,nome)=>"url('"+url(nome,'font/woff2')+"')");
const js=texto('ritmos/interface.js')
  .replace("new URLSearchParams(location.search).get('estacao')","escolha.value")
  .replaceAll("document.addEventListener(","ouvir(document,")
  .replace("matchMedia('(max-width: 1050px)').addEventListener(","ouvir(matchMedia('(max-width: 1050px)'),");
const licencas = readdirSync(local('ritmos/fonts')).filter(f=>f.endsWith('.txt')).map(f=>texto('ritmos/fonts/'+f)).join('\n');
const html=`<!doctype html><html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Graziella Fusari · Prévia</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" href="${url('/marca.svg','image/svg+xml')}"><style>${css}
.revisao{font:450 16px/1.35 Jost,sans-serif;color:#43573e;background:#eee8da;padding:16px;display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap}
.revisao select{border:1px solid #54674e;border-radius:25px;background:#faf7f0;color:#3e3a33;font:inherit;padding:9px 14px}
</style></head>
<body class="estacao-verao">
<div id="site">${paginas['/'].texto.replace(/data-arquivo="([^"]+)"/g,(_,chave)=>'src="'+recursos[chave]+'"')}</div>
<aside class="revisao"><label for="estacao">Estação da prévia</label>
<select id="estacao"><option value="verao">Verão</option><option value="outono">Outono</option><option value="inverno">Inverno</option><option value="primavera">Primavera</option></select></aside>
<noscript><style>.revisao{display:none}</style>Para navegar pelas outras páginas, abra esta prévia em um navegador com JavaScript habilitado.</noscript>
<script type="text/plain" id="licencas-das-fontes">${licencas}</script>
<script>
const paginas=${JSON.stringify(paginas)};
const imagens=${JSON.stringify(recursos)};
const escolha=document.getElementById('estacao'),site=document.getElementById('site');
window.aquarelas=Object.fromEntries(['verao','outono','inverno','primavera'].map(n=>[n,imagens['/ritmos/arte/'+n+'.webp']]));
let sessao;
function montar(){
 if(location.hash==='#conteudo' && sessao){document.getElementById('conteudo')?.focus();return;}
 sessao?.abort();sessao=new AbortController();
 const ouvir=(alvo,nome,funcao)=>alvo.addEventListener(nome,funcao,{signal:sessao.signal});
 const pagina=paginas[location.hash.slice(1)]||paginas['/'];
 document.title='Prévia · '+pagina.titulo;
 site.innerHTML=pagina.texto;
 site.querySelectorAll('[data-arquivo]').forEach(img=>img.src=imagens[img.dataset.arquivo]);
 const atalho=site.querySelector('.pular');
 atalho.onclick=e=>{e.preventDefault();document.querySelector('main').focus();};
 ${js}
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',montar);
escolha.addEventListener('change',montar);
montar();
</script></body></html>`;
const destino=process.argv[3]||join(dirname(fileURLToPath(import.meta.url)),'..','Previa_Graziella_Fusari.html');
writeFileSync(destino,html,'utf8');
console.log(destino,Buffer.byteLength(html));
