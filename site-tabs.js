(() => {
  const tabs=[...document.querySelectorAll('[data-site-tab]')];
  const panels=[...document.querySelectorAll('[data-site-panel]')];
  if(!tabs.length||!panels.length)return;
  const panelForHash=()=>{
    let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return panels[0];}
    if(!id||id==='top')return panels[0];
    return document.getElementById(id)?.closest('[data-site-panel]')||panels[0];
  };
  function headerSize(){document.documentElement.style.setProperty('--site-header-h',document.querySelector('.site-header').getBoundingClientRect().height+'px');}
  const nav=document.getElementById('nav');
  const menu=document.getElementById('siteTabsToggle');
  const menuLabels={ru:['Все разделы','Свернуть разделы'],en:['All sections','Close sections'],fr:['Toutes les rubriques','Fermer les rubriques'],ar:['جميع الأقسام','إغلاق الأقسام']};
  function refreshMenu(){if(!menu)return;const opened=nav.classList.contains('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',(menuLabels[document.documentElement.lang]||menuLabels.ru)[opened?1:0]);}
  menu?.addEventListener('click',()=>{nav.classList.toggle('open');refreshMenu();headerSize();});
  function activate(panel,focusTab=false){
    nav.classList.remove('open');refreshMenu();headerSize();
    panels.forEach(p=>p.hidden=p!==panel);
    tabs.forEach(t=>{const on=t.dataset.siteTab===panel.dataset.sitePanel;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;});
    const tab=tabs.find(t=>t.dataset.siteTab===panel.dataset.sitePanel);
    document.body.dataset.siteView=panel.dataset.sitePanel;
    if(tab){if(focusTab)tab.focus({preventScroll:true});tab.scrollIntoView({block:'nearest',inline:'nearest'});}
  }
  function route(scroll=true){
    const panel=panelForHash();activate(panel);
    if(scroll)requestAnimationFrame(()=>{
      let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{id='';}
      const target=id ? document.getElementById(id.startsWith('ci-clip-') ? 'ci-videos' : id) : null;
      if(target?.closest('[data-site-panel]')===panel)target.scrollIntoView({block:'start',behavior:'auto'});
      else window.scrollTo({top:0,behavior:'auto'});
    });
  }
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href]');if(!link||link.target==='_blank'||link.hasAttribute('download'))return;
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin||url.pathname!==location.pathname||!url.hash)return;
    let id;try{id=decodeURIComponent(url.hash.slice(1));}catch{return;}
    const target=document.getElementById(id);
    const panel=(id==='top'?panels[0]:target?.closest('[data-site-panel]'));
    if(!panel)return;
    event.preventDefault();
    if(location.hash!==url.hash)history.pushState(null,'',url.pathname+url.search+url.hash);
    activate(panel);
    if(link.matches('[data-site-tab]'))window.scrollTo({top:0,behavior:'auto'});
    else requestAnimationFrame(()=>{
      if(id==='top')window.scrollTo({top:0,behavior:'auto'});
      else target.scrollIntoView({block:'start',behavior:'auto'});
    });
  });
  tabs.forEach((tab,index)=>tab.addEventListener('keydown',event=>{
    let next;const rtl=document.documentElement.dir==='rtl';
    if(event.key==='ArrowRight')next=(index+(rtl?-1:1)+tabs.length)%tabs.length;
    else if(event.key==='ArrowLeft')next=(index+(rtl?1:-1)+tabs.length)%tabs.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=tabs.length-1;
    else if(event.key===' '){event.preventDefault();tab.click();return;}
    else return;
    event.preventDefault();tabs[next].click();tabs[next].focus({preventScroll:true});
  }));
  window.addEventListener('popstate',()=>route());
  window.addEventListener('hashchange',()=>route());
  window.addEventListener('resize',headerSize);
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{headerSize();activate(panelForHash());}));
  document.body.classList.add('site-tabs-ready');headerSize();route();
})();
