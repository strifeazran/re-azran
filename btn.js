(()=>{const g=document.getElementById('g');if(!g||g.dataset.r)return;g.dataset.r=1;g.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:10px';
const C=[['E6F1FB','0C447C'],['EEEDFE','3C3489'],['FAEEDA','633806'],['FBEAF0','72243E'],['E1F5EE','085041'],['EFEFEF','444444']];
g.dataset.b.split(',').forEach((t,i)=>{const[b,f]=C[i%6],x=document.createElement('div');x.textContent=t;x.tabIndex=0;x.setAttribute('role','button');
x.style.cssText=`background:#${b}!important;color:#${f}!important;border-radius:8px;padding:8px 14px;font-size:14px;cursor:pointer`;
x.onclick=()=>{if(g.dataset.k)return;g.dataset.k=1;[...g.children].forEach(c=>{if(c!==x)c.style.opacity=.55});sendPrompt(t.split(' ')[1]+'（正文先，按鈕最後）')};
x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.onclick()}};g.append(x)})})();
['pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','mouseover','mousemove'].forEach(n=>addEventListener(n,e=>e.stopImmediatePropagation(),{capture:true,passive:true}));
addEventListener('click',e=>{if(!e.target.closest('[role=button],a,button,input'))e.stopImmediatePropagation()},true);
