(() => {
  const root=document.getElementById('cs-technology');
  if(!root)return;
  const tabs=[...root.querySelectorAll('[data-geo-tab]')];
  const panels=[...root.querySelectorAll('[data-geo-panel]')];
  function activate(tab,focus=false){
    tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});
    panels.forEach(p=>p.hidden=p.dataset.geoPanel!==tab.dataset.geoTab);
    if(focus)tab.focus();
  }
  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>activate(tab));
    tab.addEventListener('keydown',event=>{
      let next;const rtl=document.documentElement.dir==='rtl';
      if(event.key==='ArrowRight')next=(index+(rtl?-1:1)+tabs.length)%tabs.length;
      else if(event.key==='ArrowLeft')next=(index+(rtl?1:-1)+tabs.length)%tabs.length;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=tabs.length-1;
      else return;
      event.preventDefault();activate(tabs[next],true);
    });
  });
})();
