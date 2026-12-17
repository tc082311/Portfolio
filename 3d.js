/* 3D add-on for the portfolio */
document.head.insertAdjacentHTML('beforeend',`<style>
/* 3D layer */
.stage{position:absolute;right:8vw;top:50%;width:250px;height:500px;margin-top:-230px;perspective:1100px}
.phone{position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateX(var(--rx,8deg)) rotateY(var(--ry,-28deg));transition:transform .15s ease-out}
.layer{position:absolute;inset:0;border-radius:34px;border:1px solid var(--border2);padding:28px 20px;display:flex;flex-direction:column;gap:14px;animation:float 6s ease-in-out infinite}
.layer i{display:block;height:54px;border-radius:12px}
.l1{--z:-70px;background:#111}.l1 i{border:1px dashed rgba(255,255,255,.2)}
.l2{--z:0px;background:rgba(31,31,31,.7)}.l2 i{background:rgba(200,240,92,.15)}
.l3{--z:70px;border-color:rgba(200,240,92,.5);justify-content:flex-end;font:13px/1.8 monospace;color:var(--accent);white-space:pre}
@keyframes float{0%,100%{transform:translateZ(var(--z))}50%{transform:translateZ(calc(var(--z) * 1.35))}}
.skill-card{transform-style:preserve-3d}
.skill-card .skill-icon{transition:transform .25s}.skill-card:hover .skill-icon{transform:translateZ(45px)}
@media(min-width:1000px){.hero-inner{padding-right:320px}.hero h1{font-size:min(5.6vw,5.2rem)}}
@media(max-width:999px){.hero{flex-direction:column;justify-content:center}.stage{position:relative;right:auto;top:auto;margin:4rem auto 3rem;width:200px;height:380px}}
@media(prefers-reduced-motion:reduce){.layer{animation:none;transform:translateZ(var(--z))}}
</style>`);
document.querySelector('.hero-inner').insertAdjacentHTML('beforebegin',`<div class="stage" aria-hidden="true"><div class="phone">
<div class="layer l1"><i></i><i style="height:140px"></i><i></i><i></i></div>
<div class="layer l2"><i></i><i style="height:140px"></i><i></i><i></i></div>
<div class="layer l3">@Composable
fun Portfolio() {
  Design()
  Build()
}</div>
</div></div>`);

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const phone=document.querySelector('.phone');
  addEventListener('pointermove',e=>{
    phone.style.setProperty('--ry',(-28+(e.clientX/innerWidth-.5)*36)+'deg');
    phone.style.setProperty('--rx',(8-(e.clientY/innerHeight-.5)*20)+'deg');
  });
  if(matchMedia('(hover: hover)').matches)
  document.querySelectorAll('.skill-card,.project-card,.cert-img-card,.timeline-card,.cert-card').forEach(el=>{
    el.addEventListener('pointermove',e=>{
      const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transition='transform .1s';
      el.style.transform=`perspective(900px) rotateX(${-y*10}deg) rotateY(${x*10}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave',()=>{el.style.transition='';el.style.transform=''});
  });
}

/* 3D scroll reveal + moving star depth */
(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.head.insertAdjacentHTML('beforeend',`<style>
  .reveal{transform:perspective(900px) rotateX(35deg) translateY(60px) scale(.94);transform-origin:50% 100%;transition:opacity .8s,transform .9s cubic-bezier(.2,.8,.2,1)}
  .reveal.visible{transform:perspective(900px) rotateX(0) translateY(0) scale(1)}
  #stars{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
  </style>`);
  const c=document.createElement('canvas');c.id='stars';document.body.prepend(c);
  const g=c.getContext('2d');let w,h;
  const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight};size();addEventListener('resize',size);
  const spawn=()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*.9+.1});
  const stars=Array.from({length:innerWidth<768?70:160},spawn);
  (function draw(){
    g.clearRect(0,0,w,h);g.fillStyle='#c8f05c';
    for(const s of stars){
      s.z-=.0015;
      if(s.z<.08) Object.assign(s,spawn(),{z:1});
      g.globalAlpha=(1-s.z)*.6;
      g.beginPath();g.arc(w/2+s.x/s.z*w/3,h/2+s.y/s.z*h/3,(1-s.z)*2,0,7);g.fill();
    }
    requestAnimationFrame(draw);
  })();
})();
