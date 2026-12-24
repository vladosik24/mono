/* кімнати: пульс, прибирання, вихід (вставляється всередину модуля гри) */
let ALL={},off=0;
const now=()=>Date.now()+off;
onValue(ref(db,'.info/serverTimeOffset'),s=>off=s.val()||0);
const beat=r=>Math.max(r.ts||0,...Object.values(r.seen||{}));
const live=r=>now()-beat(r)<60000;
const gone_=(r,id)=>now()-((r.seen||{})[id]||r.ts||0)>180000;
const idle=r=>now()-Math.max(beat(r),...Object.values(r.logs||{}).map(l=>l.i||0))>600000;
const dirty=r=>!r.players||!r.order||idle(r)||(r.status=='wait'&&r.order.some(id=>gone_(r,id)));
function drop(x,id){x.order=x.order.filter(i=>i!=id);delete x.players[id];if(x.host==id)x.host=x.order[0]||''}
function sweep(){if(!uid)return;Object.entries(ALL).forEach(([c,r])=>{if(c==room||!dirty(r))return;
runTransaction(ref(db,'monoRooms/'+c),x=>{if(!x)return x;if(!x.players||!x.order||idle(x))return null;if(x.status=='wait'){x.order.filter(id=>gone_(x,id)).forEach(id=>drop(x,id));if(!x.order.length)return null}return x}).catch(()=>{})})}
const ping=()=>{if(!room||!G||!G.players)return;if(G.players[uid])set(ref(db,'monoRooms/'+room+'/seen/'+uid),now()).catch(()=>{});else if(G.status=='wait'){leave(true);toast('Тебе прибрано з кімнати через неактивність')}};
setInterval(ping,15000);
setTimeout(sweep,4000);
setInterval(()=>{sweep();if(!G){ROOMS=ROOMS.filter(live);const m=($('mode')||{}).value,c=($('rc')||{}).value;renderLob();if(m&&$('mode'))$('mode').value=m;if(c&&$('rc'))$('rc').value=c}},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ping()});
const oldLeave=leave;
leave=async function(skip){const c=room,g=G,me=uid;await oldLeave(true);
if(skip||!c||!g||g.status=='end'||!g.players[me])return;
await runTransaction(ref(db,'monoRooms/'+c),x=>{if(!x||!x.players[me])return x;if(x.seen)delete x.seen[me];
if(x.status=='wait'){drop(x,me);return x.order.length?x:null}
if(x.status=='play'&&x.players[me].alive){x.own=x.own||{};x.hs=x.hs||{};x.mg=x.mg||{};x.logs=x.logs||[];const mine=cur(x)==me;if(x.auc&&x.auc.lead==me){x.auc.lead='';x.auc.bid=0}bust(x,me);if(mine&&x.status=='play'){x.auc=null;nextTurn(x)}}return x})};
window.leave=leave;
window.quit=()=>{if(confirm('Вийти з гри? Ти здасися.'))leave()};
document.querySelector('.hb').insertAdjacentHTML('beforeend','<button class="ib" onclick="quit()">🚪</button>');
