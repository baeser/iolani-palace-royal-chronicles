/* "Start over": erases the answers a student has saved in this browser, after asking first.
   It touches only the seven names below. Other sites on the same web address keep their own data.
   If you add a room, or change the KEY in a room, change it here too. */
(()=>{
const ROOMS=[['grand-hall','Grand Hall','grand-hall-1'],['gold-room','Gold Room','song-list-1'],['dining-room','Dining Room','dining-room-1'],['library','Library','library-1'],['blue-room','Blue Room','blue-room-1'],['throne-room','Throne Room','throne-room-1'],['imprisonment-room','Imprisonment Room','queens-riddle-1']];
const FLAG='royal-chronicles-erased',here=ROOMS.find(r=>location.pathname.split('/').includes(r[0]));
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
/* The sound setting alone does not count as an answer. */
const full=v=>v!=null&&v!==false&&(typeof v!='object'||Object.values(v).some(full));
const has=r=>{const t=get(r[2]);if(!t)return false;try{return Object.entries(JSON.parse(t)||{}).some(([k,v])=>k!='mute'&&full(v))}catch{return true}};
const list=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const fresh=()=>location.replace(location.pathname+location.search);
const erase=rs=>{let ok=true;rs.forEach(r=>{try{localStorage.removeItem(r[2])}catch{ok=false}});
 try{sessionStorage.setItem(FLAG,ok?(rs.length>1?'Your answers in all seven rooms are erased.':`Your answers in the ${rs[0][1]} are erased.`):'This browser would not let us erase the answers.')}catch{}
 fresh()};

document.head.insertAdjacentHTML('beforeend',`<style>
.rs-row{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:0 0 24px;max-width:none}.rs-row span{flex:1 1 260px;max-width:60ch}
.rs-bar{background:#fff3cf;color:#2a1a10;border-bottom:1px solid #d9b95c;padding:10px max(5vw,16px)}.rs-bar>div{max-width:1080px;margin:auto;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}.rs-bar p{margin:0;max-width:none}.rs-bar button{color:#2a1a10;border-color:#2a1a10;background:none}
.rs-row button,.rs-bar button,.rs-ask button{font:inherit;min-height:44px;border-radius:6px;border:1.5px solid currentColor;padding:8px 16px;cursor:pointer}.rs-row button{color:inherit;background:none}
.rs-ask{border:0;border-radius:10px;padding:26px;width:min(92vw,520px);max-height:92vh;overflow:auto;background:#fff;color:#1d1416;color-scheme:light;font:400 18px/1.5 SS,system-ui,sans-serif}.rs-ask::backdrop{background:#0b0608d9}
.rs-ask h2{font:700 28px/1.15 OS,Georgia,serif;margin:0 0 12px;color:inherit}.rs-ask p{margin:0 0 12px;max-width:none}.rs-do{display:grid;gap:10px;margin-top:20px}.rs-ask button{text-align:center;background:#fff;color:#1d1416}.rs-ask .rs-no{background:#1d1416;color:#fff;font-weight:700}.rs-ask .rs-yes{color:#a3122b;font-weight:700}.rs-ask .rs-yes:hover{background:#fdecef}
.rs-ask :focus-visible{outline:3px solid #2f6fd6;outline-offset:3px}
@media print{.rs-row,.rs-bar{display:none!important}}</style>`);

let box;
const ask=()=>{const saved=ROOMS.filter(has),others=saved.filter(r=>r!=here);
 if(!box){box=document.createElement('dialog');box.className='rs-ask';box.setAttribute('aria-labelledby','rs-h');box.setAttribute('aria-describedby','rs-p');document.body.append(box);
  box.onclick=e=>{if(e.target==box)return box.close();const b=e.target.closest('button');if(!b)return;if(b.dataset.e=='one')erase([here]);else if(b.dataset.e=='all')erase(ROOMS);else box.close()}}
 box.innerHTML=here||saved.length?`<h2 id="rs-h">Are you sure you want to start over?</h2><div id="rs-p"><p>${saved.length?`This device has saved answers for the ${list(saved.map(r=>r[1]))}.`:`This clears everything you have done in the ${here[1]}.`}</p><p><b>Once they are erased, you cannot get them back.</b> Anything you wrote on paper is safe.</p></div>
  <div class="rs-do"><button class="rs-no" autofocus>No, keep my answers</button>${here?`<button class="rs-yes" data-e="one">Yes, erase ${others.length?'only ':''}the ${here[1]}</button>`:''}${others.length?`<button class="rs-yes" data-e="all">Yes, erase all seven rooms</button>`:''}</div>`
 :`<h2 id="rs-h">There is nothing to erase</h2><p id="rs-p">No answers are saved on this device.</p><div class="rs-do"><button class="rs-no" autofocus>Close</button></div>`;
 box.showModal();box.querySelector('.rs-no').focus()};
const btn=t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.startOver='';b.onclick=ask;return b};
const row=t=>{const p=document.createElement('p'),s=document.createElement('span');p.className='rs-row';s.textContent=t;p.append(btn('Start over'),s);return p};

/* The button: where a page has <div data-reset></div>, or above the sources at the end of a room. */
document.querySelectorAll('[data-reset]').forEach(d=>d.append(row('Erase the answers saved on this device. We will ask you first.')));
if(here){const d=[...document.querySelectorAll('details')].find(d=>d.querySelector('summary')?.textContent.trim()=='Sources');d?.before(row('Erase your answers and do this room again. We will ask you first.'))}

/* A bar near the top: after erasing, or when someone’s answers are already here. */
let msg=null;try{msg=sessionStorage.getItem(FLAG);sessionStorage.removeItem(FLAG)}catch{}
const bar=(text,b)=>{const n=document.createElement('div');n.className='rs-bar';n.innerHTML='<div><p role="status"></p></div>';if(b)n.firstChild.append(btn('Start over'));
 const at=document.querySelector('nav[aria-label="Parts of this lesson"]')||document.querySelector('header')||document.querySelector('nav');at.after(n);n.querySelector('p').textContent=text};
if(msg){bar(msg);scrollTo(0,0)}else if(here&&has(here))bar('This room remembers the answers from last time. Not yours, or want a fresh start?',1);

/* If the answers are erased in another tab, or this page comes back from the browser’s memory, load it clean. */
if(here){let had=false;addEventListener('storage',e=>{if(e.key===here[2]&&e.newValue===null)fresh()});addEventListener('pagehide',()=>had=get(here[2])!=null);addEventListener('pageshow',e=>{if(e.persisted&&had&&get(here[2])==null)fresh()})}
})();
