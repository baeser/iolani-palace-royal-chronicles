/* The pop-up card in every room. Tap a painting or a white dot in the drawing and its story opens on top of the drawing,
   so nobody has to scroll down to find it. The story itself is still written in each room's index.html.
   This borrows the room's own #say box while the card is open and puts it back afterwards. */
(()=>{
const say=document.getElementById('say'),tabs=[...document.querySelectorAll('#tabs button')];if(!say||!tabs.length)return;
document.head.insertAdjacentHTML('beforeend',`<style>
dialog.pk{padding:0;border:0;border-radius:10px;width:min(94vw,1120px);max-width:none;max-height:92vh;max-height:92dvh;margin:auto;overflow:hidden;color:#fff;box-shadow:0 0 0 3px #d9a02a,0 24px 70px #000a}
dialog.pk[open]{display:grid;grid-template-rows:auto minmax(0,1fr)}dialog.pk::backdrop{background:#0b0608b3}
.pk-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 20px;border-bottom:1px solid #ffffff40}.pk-bar h3{flex:1 1 220px;font-size:28px;margin:0;color:#fff}
.pk-bar button{color:#fff;border-color:#fff;font-weight:600}.pk-bar .pk-x{background:#fff;color:#1d1416}
.pk-body{overflow:auto;padding:20px}.pk #say{margin:0}.pk #say h3{display:none}
html:has(dialog.pk[open]){overflow:hidden}
@media(max-width:720px){.pk-bar{padding:10px 14px;gap:8px}.pk-bar h3{flex-basis:100%;font-size:24px}.pk-bar button{flex:1}.pk-body{padding:14px}}
</style>`);
const box=document.createElement('dialog'),gap=document.createElement('div');box.className='pk look';box.setAttribute('aria-labelledby','pk-h');
box.innerHTML='<div class="pk-bar"><h3 id="pk-h"></h3><button type="button" data-step="-1">Back</button><button type="button" data-step="1">Next</button><button type="button" class="pk-x">Close</button></div><div class="pk-body"></div>';
document.body.append(box);
const body=box.lastChild,title=box.querySelector('h3');let at=0,from;
const name=i=>{at=i;title.textContent=tabs[i].textContent;body.scrollTop=0};
box.addEventListener('click',e=>{const s=e.target.closest('[data-step]');
 if(s){const i=(at+ +s.dataset.step+tabs.length)%tabs.length;tabs[i].click();name(i)}
 else if(e.target==box||e.target.closest('.pk-x,a[href^="#"]'))box.close()});
/* The Throne Room hides its dots during the 1895 trial scene. If they are hidden on closing, go back to the spot that was tapped. */
box.addEventListener('close',()=>{gap.replaceWith(say);if(getComputedStyle(from).display=='none')tabs[from.dataset.i].click()});
document.addEventListener('click',e=>{const g=e.target.closest('#frames [data-i],#pins [data-i]');if(!g||box.open)return;from=g;
 gap.style.height=say.offsetHeight+'px';say.replaceWith(gap);body.append(say);name(+g.dataset.i);box.showModal();box.querySelector('.pk-x').focus({preventScroll:true})});
})();
