/* Opens a document from ../documents/ in a pop-up. Without this script, or if loading fails, the cards still work as links. */
(()=>{
const home=new URL('./',document.currentScript.src).href,local=location.href.startsWith(home);let page,box,from;
const load=()=>page??=fetch(home).then(r=>{if(!r.ok)throw r.status;return r.text()}).then(t=>new DOMParser().parseFromString(t,'text/html')).catch(e=>{page=null;throw e});
/* tap a word for its meaning */
document.addEventListener('click',e=>{const g=e.target.closest('.dx .g');if(!g)return;const n=g.nextElementSibling;
 if(n?.classList.contains('gd')){n.remove();g.setAttribute('aria-expanded',false);return}
 const s=document.createElement('span');s.className='gd';s.lang='en';s.setAttribute('role','status');g.after(s);s.textContent=g.dataset.d;g.setAttribute('aria-expanded',true)});
if(local){document.querySelectorAll('.dx .g').forEach(g=>g.setAttribute('aria-expanded',false));return}
const locked=a=>a.getAttribute('aria-disabled')=='true';
const make=()=>{box=document.createElement('dialog');box.className='dx-box';box.setAttribute('aria-labelledby','dx-title');
 box.innerHTML='<div class="dx-bar"><span>Document reader</span><button type="button">Close</button></div><div class="dx-scroll" tabindex="-1"></div>';
 document.body.append(box);box.querySelector('button').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target==box)box.close()});
 box.addEventListener('close',()=>from?.focus({preventScroll:true}))};
const show=async(id,href)=>{let d;try{d=(await load()).getElementById(id)}catch{}
 if(!d){location.href=href;return}
 if(!box)make();const a=document.importNode(d,true),w=box.lastElementChild;a.removeAttribute('id');
 a.querySelector('h2').id='dx-title';a.querySelectorAll('.g').forEach(g=>g.setAttribute('aria-expanded',false));
 a.querySelectorAll('a[href^="http"]').forEach(l=>{l.target='_blank';l.rel='noopener'});
 a.querySelector('.dx-look').insertAdjacentHTML('afterend','<p class="dx-tip">Tap a dotted word for its meaning.'+(a.querySelector('.dx-t .cut')?' The mark <span class="cut">[…]</span> shows where we left words out.':'')+'</p>');
 a.querySelector('.dx-print')?.remove();
 const all=[...document.querySelectorAll('a.doc')],i=all.findIndex(x=>x.dataset.doc==id),{then,to}=all[i]?.dataset??{},nx=i<0||then?null:all.slice(i+1).find(x=>!locked(x)&&x.dataset.doc!=id);
 const row=document.createElement('div');row.className='dx-next';
 if(nx)row.innerHTML=`<a href="${nx.getAttribute('href')}" data-doc="${nx.dataset.doc}">Next in this room: ${nx.querySelector('b').textContent}</a>`;
 const pr=`<a href="${home}#${id}">Open a page you can print</a>`,end=`<button type="button">${then||'Close'}</button>`;
 row.insertAdjacentHTML('beforeend',then?end+pr:pr+end);row.querySelector('button').onclick=()=>{box.close();if(to)document.getElementById(to)?.scrollIntoView({behavior:'instant'})};
 w.replaceChildren(a,row);box.style.setProperty('--ac',d.style.getPropertyValue('--ac'));if(!box.open)box.showModal();w.scrollTop=0;w.focus({preventScroll:true})};
/* a card with data-then ends with that button instead of the next document, and goes to the part of the page named in data-to */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-doc]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
 e.preventDefault();if(locked(a))return;if(!box?.open)from=a;show(a.dataset.doc,a.href)});
/* some documents give away an answer, so they wait until the student has chosen */
document.querySelectorAll('a.doc[data-wait]').forEach(a=>{const t=document.querySelector(a.dataset.wait),s=a.querySelector('span'),was=s.innerHTML;
 const ck=()=>{const on=!!t.textContent.trim();if(on!=locked(a))return;a.setAttribute('aria-disabled',!on);s.innerHTML=on?was:a.dataset.hint};
 a.setAttribute('aria-disabled',!!t.textContent.trim());ck();new MutationObserver(ck).observe(t,{childList:true,subtree:true,characterData:true})});
document.querySelectorAll('a.doc').forEach(a=>{a.addEventListener('pointerenter',()=>load().catch(()=>{}),{once:true});a.setAttribute('aria-haspopup','dialog')});
})();
