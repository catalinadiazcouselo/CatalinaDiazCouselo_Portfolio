(()=>{
const sec=document.getElementById('about'),head=sec.querySelector('.swatch-heading'),chars=[...head.querySelectorAll('.sw95-char')],last=chars.at(-1),plane=document.createElement('div');plane.className='sw96-glyph-guides';plane.setAttribute('aria-hidden','true');sec.prepend(plane);
const rules=Array.from({length:chars.length+1},()=>{const el=document.createElement('i');plane.append(el);return el});
let frame=0;function update(){frame=0;if(!sec.clientWidth)return;const r=sec.getBoundingClientRect(),hr=head.getBoundingClientRect();const seen=[];[...chars,last].forEach((ch,i)=>{const b=ch.getBoundingClientRect(),x=(i===chars.length?b.right:b.left)-r.left,y=Math.max(0,hr.top-r.top);const el=rules[i];el.style.left=x.toFixed(2)+'px';el.style.top=y.toFixed(2)+'px';el.hidden=seen.some(v=>Math.abs(v-x)<1.25)||x<0||x>r.width;seen.push(x);});}
function schedule(){if(!frame)frame=requestAnimationFrame(update)}const ro=new ResizeObserver(schedule);[sec,head,...chars].forEach(e=>ro.observe(e));new MutationObserver(schedule).observe(sec,{attributes:true,attributeFilter:['class']});addEventListener('resize',schedule);document.fonts?.ready.then(schedule);schedule();
})();
