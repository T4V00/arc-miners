(function(){
  var $=function(s){return document.querySelector(s)},nav=$('#nav'),q=$('#q'),res=$('#res'),root=document.documentElement;
  $('#menu').onclick=function(){this.setAttribute('aria-expanded',nav.classList.toggle('open'))};
  $('#theme').onclick=function(){var d=root.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');d=d==='dark'?'light':'dark';root.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(e){}};
  var on=nav.querySelector('.on');if(on&&on.offsetTop>innerHeight-160)nav.scrollTop=on.offsetTop-200;
  var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  function find(v){
    var w=v.toLowerCase().split(/\s+/).filter(Boolean),out=[];
    (window.IDX||[]).forEach(function(e){var h=(e[2]+' '+e[3]).toLowerCase(),t=e[4].toLowerCase(),s=0;
      for(var i=0;i<w.length;i++){var a=h.indexOf(w[i])>=0,b=t.indexOf(w[i])>=0;if(!a&&!b)return;s+=(a?10:0)+(b?1:0)}
      if(t.indexOf(v.toLowerCase())>=0)s+=4;out.push([s,e,w])});
    return out.sort(function(a,b){return b[0]-a[0]}).slice(0,12)}
  function show(){
    var v=q.value.trim();if(v.length<2){res.hidden=true;return}
    var r=find(v);res.hidden=false;
    res.innerHTML=r.length?r.map(function(x){var e=x[1],i=Math.max(0,e[4].toLowerCase().indexOf(x[2][0])-40),t=esc((i?'…':'')+e[4].slice(i,i+130));
      x[2].forEach(function(w){t=t.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>')});
      return '<a href="'+e[0]+'.html'+(e[1]?'#'+e[1]:'')+'"><b>'+esc(e[3]?e[2]+' › '+e[3]:e[2])+'</b><span>'+t+'</span></a>'}).join(''):'<p>'+esc(q.dataset.none)+'</p>'}
  q.oninput=show;q.onfocus=show;
  q.onkeydown=function(e){var a=[].slice.call(res.querySelectorAll('a')),i=a.findIndex(function(x){return x.classList.contains('sel')});
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(i>=0)a[i].classList.remove('sel');i=(i+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;if(a[i]){a[i].classList.add('sel');a[i].scrollIntoView({block:'nearest'})}}
    if(e.key==='Enter'&&a.length)location.href=(a[i]||a[0]).href;if(e.key==='Escape'){res.hidden=true;q.blur()}};
  document.addEventListener('click',function(e){if(!e.target.closest('.search')||e.target.closest('#res a'))res.hidden=true});
  document.addEventListener('keydown',function(e){if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});
  var f=$('#filter');if(f)f.oninput=function(){var v=f.value.toLowerCase();document.querySelectorAll('main .tw').forEach(function(t){var n=0;t.querySelectorAll('tbody tr').forEach(function(r){var y=r.textContent.toLowerCase().indexOf(v)>=0;r.hidden=!y;n+=y});t.hidden=!n;
    var h=t.previousElementSibling;while(h&&!/H[23]/.test(h.tagName)){h.hidden=!n;h=h.previousElementSibling}if(h)h.hidden=!n&&h.tagName==='H3'||!n})};
  var ls=[].slice.call(document.querySelectorAll('aside a')),hs=ls.map(function(a){return document.getElementById(a.hash.slice(1))});
  if(ls.length)addEventListener('scroll',function(){var k=0;hs.forEach(function(h,i){if(h&&h.getBoundingClientRect().top<110)k=i});ls.forEach(function(a,i){a.classList.toggle('on',i===k)})},{passive:true});
  // Weapons, ARC and missions use folding cards: the filter works on them too
  var sp=[].slice.call(document.querySelectorAll('main .spoiler'));if(f&&sp.length)f.addEventListener('input',function(){var v=f.value.toLowerCase();sp.forEach(function(d){d.hidden=d.textContent.toLowerCase().indexOf(v)<0})});
  var go=function(){var e=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));if(e&&e.tagName==='DETAILS'){e.open=true;e.scrollIntoView()}};addEventListener('hashchange',go);go();
  // Links from links.js. An empty one shows as "coming soon" or stays hidden
  var L=window.LINKS||{},ok=function(u){return /^https:\/\//.test(u||'')};
  document.querySelectorAll('[data-link]').forEach(function(a){var u=L[a.dataset.link];if(ok(u))a.href=u+(a.dataset.add||'');else if(a.dataset.off==='text')a.replaceWith(a.textContent);else a.hidden=true});
  // Key in links.js: pack_fabric, pack_neoforge, mod_fabric or mod_neoforge
  var dl=$('#dl');if(dl){var ra=[].slice.call(document.querySelectorAll('[name=ld],[name=wh]')),val=function(n){return document.querySelector('[name='+n+']:checked').value};
    var up=function(){var l=val('ld'),w=val('wh'),u=L[w+'_'+l];$('#modneeds').hidden=w!=='mod';$('#dls').textContent=ok(u)?dl.dataset[l]:dl.dataset.soon;dl.classList.toggle('soon',!ok(u));if(ok(u)){dl.href=u;dl.removeAttribute('aria-disabled')}else{dl.removeAttribute('href');dl.setAttribute('aria-disabled','true')}};
    ra.forEach(function(r){r.onchange=up});up()}
})();
