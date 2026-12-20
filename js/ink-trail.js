(()=>{
const c=document.createElement('canvas');c.id='ink-trail95';c.setAttribute('aria-hidden','true');document.body.append(c);const ctx=c.getContext('2d'),fine=matchMedia('(hover:hover) and (pointer:fine)'),rm=matchMedia('(prefers-reduced-motion: reduce)');
let pts=[],frame=0,last=null,dpr=1,fadeStart=null,lastScroll=-Infinity;
const lifetime=2600,hold=780,scrollFade=190,scrollQuiet=145;
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
function clear(){pts=[];last=null;fadeStart=null;ctx.clearRect(0,0,innerWidth,innerHeight)}
function resize(){dpr=Math.min(devicePixelRatio||1,2);c.width=Math.round(innerWidth*dpr);c.height=Math.round(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);clear()}
function color(){const sec=document.getElementById('about');return document.body.classList.contains('sample-ink-phase')&&sec.style.getPropertyValue('--selection-field').toUpperCase()==='#EC008C'?'#00AEEF':'#EC008C'}

function draw(t){frame=0;ctx.clearRect(0,0,innerWidth,innerHeight);if(!fine.matches||rm.matches){clear();return;}const globalFade=fadeStart===null?1:1-smooth((t-fadeStart)/scrollFade);if(globalFade<=.001){clear();return;}pts=pts.filter(p=>t-p.t<lifetime);ctx.lineCap='round';ctx.lineJoin='round';
for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(b.break)continue;const prev=i>1&&!a.break?pts[i-2]:a,next=i+1<pts.length&&!pts[i+1].break?pts[i+1]:b;const age=t-b.t,opacity=1-smooth((age-hold)/(lifetime-hold));ctx.globalAlpha=.88*opacity*globalFade;ctx.strokeStyle=b.color;ctx.lineWidth=1.45*(.64+.36*opacity);ctx.beginPath();ctx.moveTo((prev.x+a.x)/2,(prev.y+a.y)/2);ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);if(next===b){ctx.quadraticCurveTo(b.x,b.y,b.x,b.y)}ctx.stroke();}
ctx.globalAlpha=1;if(pts.length){schedule()}else last=null;}
function scrollErase(){const t=performance.now();lastScroll=t;last=null;if(pts.length&&fadeStart===null){fadeStart=t;schedule()}}
addEventListener('pointermove',e=>{if(!fine.matches||rm.matches||e.pointerType==='touch')return;if(e.target.closest?.('input,textarea,select,dialog,.overlay')){last=null;return;}const t=performance.now();if(t-lastScroll<scrollQuiet||fadeStart!==null)return;const x=e.clientX,y=e.clientY;if(last&&Math.hypot(x-last.x,y-last.y)<1.5)return;const p={x,y,t,color:color(),break:!last||t-last.t>380||Math.hypot(x-last.x,y-last.y)>180};pts.push(p);if(pts.length>950)pts.splice(0,pts.length-950);last=p;schedule()},{passive:true});
addEventListener('pointerout',e=>{if(!e.relatedTarget)last=null});addEventListener('scroll',scrollErase,{passive:true,capture:true});addEventListener('wheel',scrollErase,{passive:true});addEventListener('resize',resize);addEventListener('hashchange',clear);addEventListener('blur',clear);fine.addEventListener('change',clear);rm.addEventListener('change',clear);resize();
})();
