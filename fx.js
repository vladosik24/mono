/* анімації, щоденна нагорода, звання (вставляється всередину модуля гри) */
const css=document.createElement('style');css.textContent=`
html body{background:linear-gradient(#c5ced8,#d9d6cc 60%,#b7c2ae) fixed}
html body .hero,html body button.y,html body .ch.on,html body #nav b.on,html body #toast{background:#d9bc85}
html body button,html body .chip,html body .ch{background:#a9bccd}
html body button.r{background:#cc948c}html body button.n{background:#ece7dc}
html body .ban,html body .rm,html body .pcard,html body .box,html body .wait,html body .st3 div,html body .sk,html body .tcol,html body .ow,html body #sc,html body .stkp,html body .cs,html body #nav,html body .news,html body .in,html body .pl{background-color:#f1ece1}
html body #bd{background:#a3b597}html body #mid{background:#dde2e4}
html body .pl.on{background:#ecdcae}html body.iso #bw{background:linear-gradient(#bcc9d6,#c6ceb9)}
#daily{margin:12px 0;padding:14px;border:3px solid var(--k);border-radius:20px;background:#f1ece1;box-shadow:0 5px 0 var(--k)}
#daily button{width:100%;margin-top:10px}#daily button:not(:disabled){animation:pls 1.4s ease-in-out infinite}
@keyframes pls{50%{scale:1.04}}
.fx{position:fixed;z-index:99;pointer-events:none;font-weight:900!important;font-size:18px;white-space:nowrap;text-shadow:0 1px 0 #fff,0 0 6px #fff}
button{position:relative;overflow:hidden}`;document.head.appendChild(css);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const an=(el,k,o)=>{if(el&&!calm)return el.animate(k,o)};
const buzz=t=>{try{t=='ok'?tg.HapticFeedback.notificationOccurred('success'):tg.HapticFeedback.impactOccurred(t)}catch(e){}};
function fly(txt,x,y,color,dx,dy,ms){if(calm)return;const s=document.createElement('span');s.className='fx';s.textContent=txt;s.style.cssText=`left:${x}px;top:${y}px;color:${color||'#26283a'}`;document.body.appendChild(s);
s.animate([{transform:'translate(-50%,0) scale(.4)',opacity:0},{opacity:1,offset:.15},{transform:`translate(calc(-50% + ${dx}px),${dy}px) scale(1.15) rotate(${dx}deg)`,opacity:0}],{duration:ms,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>s.remove()}
const burst=(x,y,ch,n=18)=>{for(let i=0;i<n;i++){const a=i/n*6.283,r=60+Math.random()*90;fly(ch,x,y,'',Math.cos(a)*r,Math.sin(a)*r,900+Math.random()*500)}};
const mid_=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button,.ch,#nav b,.sk,.rm,.t');if(!b)return;buzz('light');an(b.classList.contains('t')?b.firstElementChild:b,[{scale:1},{scale:.92},{scale:1.04},{scale:1}],{duration:320});
if(b.tagName=='BUTTON'){const r=b.getBoundingClientRect(),w=document.createElement('i');w.style.cssText=`position:absolute;left:${e.clientX-r.left-10}px;top:${e.clientY-r.top-10}px;width:20px;height:20px;border-radius:50%;background:#fff9;pointer-events:none`;b.appendChild(w);const a=an(w,[{transform:'scale(0)',opacity:1},{transform:'scale(14)',opacity:0}],500);a?a.onfinish=()=>w.remove():w.remove()}});
const enter=()=>document.querySelectorAll('#lob .ban,#lob .rm,#lob .pcard,#lob .sk,#lob .st3 div,#daily').forEach((el,i)=>an(el,[{opacity:0,transform:'translateY(28px) scale(.94)'},{opacity:1,transform:'none'}],{duration:420,delay:i*55,fill:'backwards',easing:'cubic-bezier(.2,1.3,.4,1)'}));
window.tab=i=>{tab(i);enter()};setTimeout(enter,200);
// звання та щоденна нагорода
const RANKS=[[0,'Новачок'],[500,'Підприємець'],[1500,'Бізнесмен'],[3500,'Мільйонер'],[7000,'Магнат'],[15000,'Імператор бізнесу']];
const day=d=>new Date(Date.now()-d*864e5).toDateString();
const streakNext=()=>ls('day')==day(1)?(+ls('streak')||0)+1:1;
const prize=s=>20+10*Math.min(s-1,6);
function daily(){let box=$('daily');if(!box){box=document.createElement('div');box.id='daily';$('ra').before(box)}
const xp=(+ls('g')||0)*100+(+ls('w')||0)*300,k=RANKS.filter(r=>xp>=r[0]).length-1,nx=RANKS[k+1],got=ls('day')==day(0),s=got?+ls('streak')||1:streakNext(),pc=nx?(xp-RANKS[k][0])/(nx[0]-RANKS[k][0])*100:100;
const h=`<b>🎖 ${RANKS[k][1]}</b><small style="float:right">${nx?xp+' / '+nx[0]+' XP':'максимум'}</small><div class="xpb"><i style="width:${pc}%"></i></div><button class="y" onclick="claim()" ${got?'disabled':''}>${got?'✅ Забрано · серія '+s+' дн.':'🎁 Щоденна нагорода · 💎 '+prize(s)}</button>`;
if(box.dataset.h!==h){box.dataset.h=h;box.innerHTML=h}}
window.claim=()=>{if(ls('day')==day(0))return;const s=streakNext(),p=prize(s),[x,y]=mid_($('daily'));ls('streak',String(s));ls('day',day(0));setGem(gm()+p);burst(x,y,'💎',22);fly('+'+p+' 💎',x,y,'',0,-110,1600);buzz('ok');daily();$('wins').textContent='💎 '+gm()};
const oldLob=renderLob;renderLob=function(){oldLob();daily()};
// ефекти в партії
let pm_={},po={},ph_={},seen_='',lastLog=0,turn_='',won='';
const oldGame=renderGame;renderGame=function(){oldGame();const fresh=seen_!==room;if(fresh){seen_=room;pm_={};po={};ph_={};turn_='';lastLog=0}
document.querySelectorAll('#top .pl').forEach((el,i)=>{const id=G.order[i],p=G.players[id],d=p.m-pm_[id];if(d){const[x,y]=mid_(el);fly((d>0?'+':'−')+fm(Math.abs(d)),x,y,d>0?'#2f6b46':'#9c3f38',0,70,1500);an(el,[{scale:1},{scale:1.1},{scale:1}],450)}pm_[id]=p.m});
for(let i=0;i<40;i++){const o=G.own[i]||'',h=G.hs[i]||0,el=document.querySelector(`#bd .t[data-i="${i}"] .in`);if(!fresh&&el&&((o&&o!==po[i])||h>(ph_[i]||0))){an(el,[{transform:'rotateY(0) scale(1)'},{transform:'rotateY(180deg) scale(1.7)'},{transform:'rotateY(360deg) scale(1)'}],800);setTimeout(()=>{const[x,y]=mid_(el);burst(x,y,h>(ph_[i]||0)?'⭐':'✨',12)},350)}po[i]=o;ph_[i]=h}
const last=G.logs[G.logs.length-1];if(last&&last.i!==lastLog){lastLog=last.i;an($('log').lastElementChild,[{opacity:0,transform:'translateX(-40px)'},{opacity:1,transform:'none'}],350)}
const c=cur(G);if(G.status=='play'&&c!==turn_){turn_=c;if(c==uid){buzz('heavy');fly('🎲 Твій хід!',innerWidth/2,innerHeight*.45,'',0,-60,1500)}an($('acts'),[{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],400)}
if(G.status=='end'&&won!==room){won=room;buzz('ok');[0,400,800].forEach(t=>setTimeout(()=>burst(innerWidth*(.2+Math.random()*.6),innerHeight*(.2+Math.random()*.4),'🎉'),t))}};
let shown=false;new MutationObserver(()=>{const v=$('md').style.display=='grid';if(v&&!shown)an($('md').querySelector('.box'),[{opacity:0,transform:'translateY(60px) scale(.8)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,1.4,.4,1)'});shown=v}).observe($('md'),{attributes:true,childList:true});
