(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  function estacao(agora) {
    const partes = new Intl.DateTimeFormat("pt-BR",{timeZone:"America/Sao_Paulo",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(agora);
    const {year,month,day} = Object.fromEntries(partes.map(({type,value})=>[type,Number(value)]));
    const md = month*100+day;
    // A primeira prévia abre no verão, inclusive antes do dia 21.
    if(year===2026 && md>=1218) return 'verao';
    return md<320||md>=1221 ? 'verao' : md<621 ? 'outono' : md<922 ? 'inverno' : 'primavera';
  }
  const nomes = ['verao','outono','inverno','primavera'];
  const tema = new URLSearchParams(location.search).get('estacao');
  const atual = nomes.includes(tema) ? tema : estacao(new Date());
  document.body.classList.remove(...nomes.map(s=>'estacao-'+s));
  document.body.classList.add('estacao-'+atual);
  $$('[data-estacao]').forEach(img=>{
    if(atual!=='verao'){
      img.src=img.src.startsWith('data:')?window.aquarelas[atual]:'/ritmos/arte/'+atual+'.webp';
      img.height=(atual==='inverno'||atual==='primavera')?500:667;
    }
  });
  if(nomes.includes(tema)) $$('a[href^="/"]').forEach(a=>{a.search='?estacao='+tema;});
  const menu=$('.menu'), cab=$('.cabecalho');
  function abrirMenu(sim){
    if(!menu)return;
    menu.setAttribute('aria-expanded',String(sim));
    menu.setAttribute('aria-label',sim?'Fechar menu':'Abrir menu');
    cab.classList.toggle('aberto',sim);
  }
  menu?.addEventListener('click',()=>abrirMenu(menu.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('click',e=>{if(!e.target.closest('.menu'))abrirMenu(false);});
  document.addEventListener('focusin',e=>{if(!cab?.contains(e.target))abrirMenu(false);});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && cab?.classList.contains('aberto')){abrirMenu(false);menu.focus();}
  });
  matchMedia('(max-width: 1050px)').addEventListener('change',()=>abrirMenu(false));
  $('[data-copiar]')?.addEventListener('click',async e=>{
    const btn=e.currentTarget, addr=$('.email a');
    try {
      await navigator.clipboard.writeText(addr.textContent);
      btn.textContent="E-mail copiado!";
    } catch {
      const range=document.createRange(), sel=getSelection();
      range.selectNodeContents(addr);
      sel.removeAllRanges();sel.addRange(range);
      btn.textContent="E-mail selecionado para copiar";
    }
    setTimeout(()=>btn.textContent="Copiar e-mail",3200);
  });
  $('.assinatura')?.addEventListener('submit',e=>{
    e.preventDefault();
    $('#status-carta').textContent='O cadastro ainda não está ativo. Seu e-mail não foi enviado.';
  });
  $$('[data-comprar]').forEach(b=>b.addEventListener('click',()=>$('#pagamento').showModal()));
  $$('dialog').forEach(d=>{
    d.querySelector('[data-fechar]').addEventListener('click',()=>d.close());
    d.addEventListener('click',e=>{
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
    });
  });
  const dialog=$('#ampliacao'), pagina=$('.papel'), zoom=$('[data-zoom]');
  function ampliar(sim) {
    pagina.classList.toggle('zoom-ativo',sim);
    zoom.textContent=sim?'Reduzir':'Ampliar';
    pagina.scrollTo(0,0);
  }
  $$('[data-amostra]').forEach(b=>b.addEventListener('click',()=>{
    const img=b.querySelector('img'), dentro=pagina.querySelector('img');
    dentro.src=img.src;dentro.alt=img.alt;
    $('#titulo-amostra').textContent='Pág. '+b.dataset.amostra+' · '+img.alt;
    ampliar(false);
    dialog.showModal();
    pagina.scrollTo(0,0);
  }));
  zoom?.addEventListener('click',()=>ampliar(!pagina.classList.contains('zoom-ativo')));
  const galeria=$('.amostras'), seletores=$$('[data-foto]');
  if(galeria){
    const botao=i=>galeria.children[i];
    seletores.forEach((b,i)=>b.addEventListener('click',()=>galeria.scrollTo({left:botao(i).offsetLeft-botao(0).offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})));
    galeria.addEventListener('scroll',()=>{
      const ultimo=galeria.scrollLeft>=galeria.scrollWidth-galeria.clientWidth-2;
      const index=ultimo?2:Math.round(galeria.scrollLeft/(botao(1).offsetLeft-botao(0).offsetLeft));
      seletores.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    },{passive:true});
  }
})();
