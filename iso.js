/* Ізометричне 3D-поле для «Монополія Україна». Логіка гри не чіпається. */
(()=>{
const $=id=>document.getElementById(id),bd=$('bd'),mid=$('mid');if(!bd||!mid)return;
const st=document.createElement('style');st.textContent=`
#bw{position:relative}
#isob{position:absolute;right:8px;top:8px;z-index:9;padding:7px 11px;font-size:12px;border-radius:12px}
body.iso{--b:min(64vw,310px)}
body.iso #bw{height:min(80vw,390px);overflow:hidden;border-radius:22px;border:1px solid #6d4c0c;background:radial-gradient(ellipse at 50% 40%,#1d1a2e,#07080c 75%);margin-bottom:8px}
body.iso #bd{position:absolute;left:50%;top:50%;width:var(--b);height:var(--b);margin:calc(var(--b)/-2) 0 0 calc(var(--b)/-2);aspect-ratio:1!important;padding:10px!important;gap:2px;transform-style:preserve-3d;transform:translate(var(--tx,0px),var(--ty,0px)) scale(var(--z,1)) rotateX(55deg) rotateZ(-45deg);transition:transform .6s ease;animation:none;box-shadow:0 0 0 1px #6d4c0c;border-radius:14px}
body.iso #bd::after{content:"МОНОПОЛІЯ\\A УКРАЇНА";white-space:pre;position:absolute;inset:16%;display:grid;place-items:center;text-align:center;font:700 clamp(8px,3vw,18px)/1.5 Unbounded,sans-serif;color:#e8b94a;opacity:.5;letter-spacing:2px;pointer-events:none}
body.iso .t{transform-style:preserve-3d}
body.iso .t::before{content:"";position:absolute;inset:0;border-radius:9px;background:#5b4010;transform:translateZ(-9px)}
body.iso .tk{left:50%;top:50%;max-width:none;flex-wrap:nowrap;gap:0;transform-style:preserve-3d;transform:translate(-50%,-50%) rotateZ(45deg) rotateX(-55deg) translateY(-55%);z-index:6;pointer-events:none}
body.iso .tk s{width:calc(var(--b)/11);height:calc(var(--b)/11);overflow:visible;border-width:2px;box-shadow:0 3px 8px #000c;position:relative}
body.iso .tk s+s{margin-left:-35%}
body.iso .tk s img{border-radius:50%}
body.iso .tk s::after{content:"";position:absolute;left:50%;bottom:-7px;margin-left:-5px;border:5px solid transparent;border-top-color:var(--c);border-bottom:0}
body.iso #mid{margin:0 0 8px;height:210px;outline:0}
body.iso #acts{background:linear-gradient(#1a1708,#0d0e14);border:1px solid #6d4c0c;border-radius:20px;padding:8px}
body.iso #acts button.y:first-child{font:700 17px Unbounded,Manrope,sans-serif;letter-spacing:2px;padding:16px 8px}
`;document.head.appendChild(st);
const w=document.createElement('div');w.id='bw';bd.before(w);w.appendChild(bd);
const btn=document.createElement('button');btn.id='isob';btn.className='n';w.appendChild(btn);
let mode;try{mode=localStorage.getItem('isoM')}catch(e){}
if(!['follow','fit','flat'].includes(mode))mode='follow';
const NM={follow:'🎯 3D',fit:'🧊 3D',flat:'▦ 2D'};
function cam(){const z=mode=='follow'?2.3:1;let tx=0,ty=0;
if(mode=='follow'){const c=bd.querySelector('.t.cur');if(c){const B=bd.offsetWidth,x=c.offsetLeft+c.offsetWidth/2-B/2,y=c.offsetTop+c.offsetHeight/2-B/2;tx=-(x+y)*.7071*z;ty=-(y-x)*.7071*.5736*z}}
bd.style.setProperty('--z',z);bd.style.setProperty('--tx',tx+'px');bd.style.setProperty('--ty',ty+'px')}
function place(){const iso=mode!='flat';document.body.classList.toggle('iso',iso);btn.textContent=NM[mode];
if(iso){if(mid.parentNode===bd)w.after(mid)}else if(mid.parentNode!==bd)bd.appendChild(mid);cam()}
btn.onclick=()=>{mode=mode=='follow'?'fit':mode=='fit'?'flat':'follow';try{localStorage.setItem('isoM',mode)}catch(e){}place()};
let raf=0;new MutationObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(cam)}).observe(bd,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',cam);place();
})();
