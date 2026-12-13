// Magnetic print. All layout measurements stay outside the drawing loop.
(() => {
  const shell=document.querySelector('.magnetic-hero');
  if(!shell) return;
  const canvas=shell.querySelector('.magnetic-print'), ctx=canvas.getContext('2d');
  if(!ctx) return;
  const root=document.documentElement, portrait=shell.querySelector('.collage');
  const control=document.querySelector('.motion-toggle'), dialog=document.querySelector('#viewer');
  const track=document.querySelector('.margin-stars'), floats=[...shell.querySelectorAll('.orbit span')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const phone=matchMedia('(max-width:760px)');
  const {sin,cos,sqrt,PI,min,max,exp}=Math;
  const clamp=x=>max(0,min(x,1));
  let seed=2323;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const dust=Array.from({length:1100},()=>[rnd(),rnd(),rnd(),rnd(),rnd()]);
  const field=[];
  for(let j=-22;j<=22;j++)for(let i=-22;i<=22;i++){
    const a=(i+(j%2)*.5)/22,b=j/22,l=a*a+b*b;
    if(l<=1.03)field.push([a,b,l, l>.74&&((j+2*i)%7===0)]);
  }
  let w,h,bx,by,rad,scale,ratio,cut,unit,mobile,available=true,night=false;
  let pointerX=0,pointerY=0,attraction=0,power=0,releaseAt=0;
  let impactX=0,impactY=0,impact=-10,clock=0,frame=0,prev=0,scrolled=0,progress=0;
  let pauseByUser=false,heroTop=0,dirty=false;
  try {pauseByUser=localStorage.getItem('rk-motion')==='paused'}catch{}
  let paused=pauseByUser||reduced.matches;
  const playing=()=>!paused&&!document.hidden&&available&&!dialog?.open;
  const schedule=()=>{if(!frame&&playing())frame=requestAnimationFrame(tick)};
  function tick(now){
    frame=0;
    if(!playing())return;
    const dt=min(.055,(now-prev)/1000);
    if(dt<.029){schedule();return}
    prev=now;clock+=dt;
    if(releaseAt&&clock>releaseAt){power=releaseAt=0}
    attraction+=(power-attraction)*(1-exp(-dt*8));
    progress+=(scrolled-progress)*(1-exp(-dt*7));
    paint();schedule();
  }
  function paint(){
    if(!w||!h)return;
    const warm=night?'#ff7244':'#ff531e',ink=night?'#ffe6ce':'#35271e';
    const par=paused?0:progress, pX=attraction*(pointerX-bx)/rad,pY=attraction*(pointerY-by)/rad;
    const x0=bx+max(-1,min(pX,1))*rad*.07;
    const y0=by+max(-1,min(pY,1))*rad*.052-par*rad*.14;
    const r=rad*(1+par*.1),time=clock,age=clock-impact;
    const pulse=age>=0&&age<1.35;
    ctx.clearRect(0,0,w,h);
    const glow=ctx.createRadialGradient(x0,y0,0,x0,y0,r*1.47);
    glow.addColorStop(0,night?'#ec541835':'#ff70213d');
    glow.addColorStop(1,'#fb5d1600');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    const spotlight=night?'#ffc487':'#ff905d';
    function point(x,y,size,colour,opacity){
      // Displacement never captures the pointer or changes the portrait.
      if(attraction>.005){
        const dx=x-pointerX,dy=y-pointerY,fall=(dx*dx+dy*dy)/(unit*unit);
        const k=attraction*1.79/(1+fall*.77);
        x+=dx*k;y+=dy*k;
      }
      if(pulse){
        const dx=x-impactX,dy=y-impactY,d=sqrt(dx*dx+dy*dy),f=(d-age*rad*2.18)/unit;
        if(f>-3&&f<3){
          const k=exp(-f*f*1.5)*unit*(1-age/1.35)/max(5,d);
          x+=dx*k;y+=dy*k;
        }
      }
      if(x<-14||y<-14||x>w+14||y>h+14)return;
      if(mobile){
        opacity*=clamp((y-cut)/(rad*.32));
      }else{
        const wing=clamp((x-cut)/(rad*.61));
        const fringe=clamp((y-h*.83)/(h*.16))*clamp((x-w*.28)/(w*.2));
        opacity*=max(wing,fringe*.94);
      }
      if(opacity<.025||size<.06)return;
      ctx.globalAlpha=opacity;ctx.fillStyle=colour;
      ctx.beginPath();ctx.arc(x,y,size,0,2*PI);ctx.fill();
    }
    for(const [a,b,l,black] of field){
      const ang=1.56*l+.075*sin(time*.76+4*b)+.18*sin(time*.39)+par*.64;
      const c=cos(ang),s=sin(ang);
      point(x0+r*(a*c-b*s),y0+r*(b*c+a*s),max(.46,r*.037*(1.07-l)*(1+.09*cos(a*6+time))),black?ink:warm,1);
    }
    const count=mobile?700:dust.length;
    for(let i=0;i<count;i++){
      const [a,b,c,d,e]=dust[i],q=(a+time*(.009+e*.013))%1;
      const ang=2*PI*b+.147*time+1.8*q+par*.4,scatter=r*(.66+.9*q);
      let x=x0+cos(ang)*scatter,y=y0+sin(ang)*scatter;
      if(c>.53){
        const u=2*q-1;
        x=x0+u*r*2.35;
        y=y0-r*(u*.96+.36*sin(4*u+time*.42+par))+(d-.5)*r*(.23+.93*e);
      }
      y-=par*r*(d*.38);
      const k=(.35+2.25*c*c)*scale;
      point(x,y,k,e<.17?ink:d>.38?warm:spotlight,.62+.36*sin(1.4*time+9*e)**2);
    }
    ctx.globalAlpha=1;
    floats.forEach((el,i)=>{
      const k=1+(i%4),f=time*(.44+.04*k)+i*2.31;
      const dx=sin(f)*(3+k)*scale+max(-1,min(1,pX))*(k-2.2)*4;
      const dy=cos(f*.9)*(5+k)*scale-par*rad*(.028+.037*k)+max(-1,min(1,pY))*(3-k)*4;
      const deg=el.classList.contains('rotor')?time*(i%2?-12:11)+par*125:sin(f)*4;
      el.style.transform='translate3d('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px,0) rotate('+deg.toFixed(1)+'deg)';
      el.style.opacity=(.81+.16*cos(f*1.9)).toFixed(2);
    });
  }
  function onScroll(){
    dirty=false;
    if(!h)return;
    const visible=scrollY-heroTop;
    scrolled=paused?0:clamp((visible+(mobile?60:30))/h);
    if(track){
      track.style.opacity=paused?'0':String(clamp((visible-h*.55)/(h*.44))*.66);
      track.style.setProperty('--travel',paused?'0px':(-scrollY*.115).toFixed(1)+'px');
    }
  }
  function measure(){
    const box=shell.getBoundingClientRect(),p=portrait.getBoundingClientRect();
    w=box.width;h=box.height;if(!w||!h)return;
    heroTop=scrollY+box.top;mobile=phone.matches;
    ratio=min(devicePixelRatio||1,2,sqrt(2350000/(w*h)));
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
    bx=p.left-box.left+p.width*.505;by=p.top-box.top+p.height*.57;
    rad=p.width*(mobile?.415:.422);
    scale=min(1.55,max(.72,rad/231));unit=max(37,rad*.32);
    cut=mobile?p.top-box.top-5:bx-p.width*.495;
    night=root.dataset.theme==='dark';
    onScroll();progress=scrolled;paint();schedule();
  }
  function updateControl(){
    control.hidden=false;
    const label=paused?'Play background motion':'Pause background motion';
    control.setAttribute('aria-label',label);control.title=label;
    control.classList.toggle('paused',paused);root.classList.toggle('motion-off',paused);
    if(paused){cancelAnimationFrame(frame);frame=0;attraction=power=releaseAt=0;impact=-10}
    measure();
  }
  control.addEventListener('click',()=>{
    paused=!paused;pauseByUser=paused;
    try{localStorage.setItem('rk-motion',paused?'paused':'on')}catch{}
    updateControl();
  });
  reduced.addEventListener?.('change',()=>{paused=reduced.matches||pauseByUser;updateControl()});
  function interact(e){
    if(paused||e.target.closest('a,button'))return;
    const b=shell.getBoundingClientRect();
    pointerX=e.clientX-b.left;pointerY=e.clientY-b.top;power=1;releaseAt=0;
    if(e.type==='pointerdown'){impact=clock;impactX=pointerX;impactY=pointerY}
  }
  shell.addEventListener('pointermove',interact,{passive:true});
  shell.addEventListener('pointerdown',interact,{passive:true});
  shell.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')power=0});
  shell.addEventListener('pointerup',e=>{if(e.pointerType==='touch')releaseAt=clock+.92},{passive:true});
  shell.addEventListener('pointercancel',()=>power=0);
  addEventListener('scroll',()=>{if(!dirty&&!paused){dirty=true;requestAnimationFrame(onScroll)}},{passive:true});
  document.addEventListener('visibilitychange',schedule);
  addEventListener('pageshow',schedule);
  addEventListener('resize',measure,{passive:true});
  if(window.ResizeObserver){
    const resize=new ResizeObserver(measure);resize.observe(shell);resize.observe(portrait);
  }
  if(window.IntersectionObserver)new IntersectionObserver(entries=>{
    available=entries[0].isIntersecting;
    if(available){onScroll();progress=scrolled;schedule()}
  }).observe(shell);
  if(window.MutationObserver){
    new MutationObserver(()=>{night=root.dataset.theme==='dark';paint()}).observe(root,{attributes:true,attributeFilter:['data-theme']});
    if(dialog)new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']});
  }
  updateControl();
  shell.classList.add('magnetic-ready');
})();
