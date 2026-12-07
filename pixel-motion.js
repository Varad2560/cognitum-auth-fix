/* Cognitum’s dotted field: layered wave bands and small stepped pixels. */
(() => {
  "use strict";
  const canvas = document.getElementById("pixel-field");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.getElementById("motion-control");
  let paused = false;
  try { paused = sessionStorage.getItem("cognitum-motion") === "paused"; } catch {}
  const moving = () => !preference.matches && !paused;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const tau = Math.PI * 2;
  const dice = n => { const x = Math.sin(n * 114.517 + 60.132) * 43758.5453; return x - Math.floor(x); };
  const pockets = [[.12,.28,.13,.20],[.88,.37,.14,.22],[.24,.68,.16,.15],[.78,.72,.18,.17],[.53,.82,.22,.11],[.65,.18,.22,.12],[.47,.47,.23,.17]];
  const fieldPhase = (x,y) => y*1.12 + x*.52 + Math.sin(x*5.1+y*1.3)*.255 + Math.sin(x*10.4-y*2.7)*.055;
  const palette = [[213,177,204],[196,165,204],[222,184,179]];
  let w=0,h=0,grid=12,points=[],blocks=[],scale=1,raf=0,lastPaint=-Infinity,scroll=window.scrollY,travel=0;
  let pointerX=-1000,pointerY=-1000,pointerAt=-1e9;
  let headingObserver=null;
  const activeHeadings = new Map();

  function resize() {
    w=Math.round(canvas.clientWidth); h=Math.round(canvas.clientHeight);
    if (!w || !h) return;
    scale=Math.min(2,window.devicePixelRatio || 1);
    grid=w<650 ? 7 : 9;
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.imageSmoothingEnabled=false;
    const cols=Math.floor(w/grid),rows=Math.floor(h/grid);
    points=[];blocks=[];
    for (let j=2;j<rows-1;j++) for (let i=1;i<cols;i++){
      const n=i*1009+j*149+57,x=(i*grid+4)/w,y=(j*grid+4)/h;
      const weight=pockets.reduce((v,p)=>Math.max(v,Math.exp(-(((x-p[0])/p[2])**2+((y-p[1])/p[3])**2))),0);
      const edge = Math.abs(x-.5)*2;
      if (dice(n)>Math.min(.98,.56+weight*.28+edge*.15)) continue;
      const opacity=(.045+.085*weight+.029*edge)*(.74+.32*dice(n+3));
      const phase=fieldPhase(x,y);
      points.push({x:i*grid+4,y:j*grid+4,alpha:opacity,size:dice(n+19)>.68?2:1,co:dice(n+23)>.83?2:1,phase,weight,edge});
    }
    const count=w<650 ? 36 : 65;
    for(let i=0;i<count;i++){
      const n=7919+i*103;
      const p=pockets[i%pockets.length];
      const spreadX=w<650?.095:.12;
      const x=clamp(p[0]+(dice(n+11)-.5)*spreadX*2,.035,.965);
      const y=clamp(p[1]+(dice(n+13)-.5)*.24,.12,.90);
      const phase=fieldPhase(x,y)+(dice(n+18)-.5)*.03;
      blocks.push({x:Math.round((x*w-4)/grid)*grid+4,y:Math.round((y*h-4)/grid)*grid+4,phase,size:2+Math.floor(dice(n+4)*4),co:i%3,strength:.20+dice(n+17)*.22});

    }
    paint(performance.now());
  }

  // The same phase drives brightness AND stepped displacement. Dots brighten
  // together along a bent wavefront instead of twinkling independently.
  const crest = phase => Math.max(0, Math.cos(tau*phase))**8;
  function paint(now) {
    if (!w||!h) return;
    const animated=moving();
    const t=animated?now/1000:0;
    ctx.clearRect(0,0,w,h);
    const eased=animated?scroll:0;
    const wave=t*.156 + eased*.00016;
    const driftY=Math.round(((eased*.035)%grid + grid)%grid);
    for(const p of points){
      let y=p.y-driftY;
      if(y<8)y+=h-grid*2;
      const a=animated?crest(p.phase-wave):0;
      const b=animated?crest(p.phase-wave-.44)*.67:0;
      const pulse=Math.max(a,b);
      ctx.fillStyle=p.co===2?"#dbb8bc":"#cbb0cc";
      ctx.globalAlpha=Math.min(.48,p.alpha + pulse*(.105+.14*p.weight+.055*p.edge));
      const lift=Math.round(pulse*(2.5+2*p.edge));
      ctx.fillRect(p.x,y-lift,p.size,p.size);
    }
    for(const block of blocks){
      const offset=block.phase-wave;
      const a=animated?crest(offset):0;
      const b=animated?crest(offset-.44)*.67:0;
      const pulse=Math.max(a,b);
      const step=pulse>.84?2:pulse>.47?1:0;
      const shift=step*Math.ceil(grid*.66);
      let y=block.y-driftY-Math.round(shift*.48);
      if(y<10)y+=h-grid*2;
      const x=block.x+shift;
      const near=animated && now-pointerAt<1150 ? Math.max(0,1-Math.hypot(x-pointerX,y-pointerY)/120) : 0;
      const shade=block.strength*(.41+.74*pulse);
      ctx.fillStyle="rgb("+palette[block.co].join(",")+")";
      ctx.globalAlpha=Math.min(.68,shade+near*.14+travel*.018);
      ctx.fillRect(Math.round(x-block.size/2),Math.round(y-block.size/2),block.size,block.size);
      if(animated && step>0 && block.size>=4){
        ctx.globalAlpha=shade*.28;
        ctx.fillRect(x-Math.ceil(grid*.66)-1,y+Math.round(grid*.32)-1,2,2);
      }
    }
    ctx.globalAlpha=1;
  }

  function tick(now) {
    raf=0;
    if(document.hidden||!moving())return;
    if(now-lastPaint>=32){
      scroll+=(window.scrollY-scroll)*.36;
      travel*=.86;
      paint(now);
      lastPaint=now;
    }
    raf=requestAnimationFrame(tick);
  }

  function syncMotion() {
    canvas.dataset.state=moving()?"moving":"still";
    canvas.dataset.pattern="waves";
    document.documentElement.classList.toggle("motion-paused",!moving());
    if(toggle){
      toggle.hidden=preference.matches;
      toggle.textContent=paused?"Resume motion":"Pause motion";
    }
    if(!moving()){
      if(raf)cancelAnimationFrame(raf);
      raf=0;
      for(const finish of [...activeHeadings.values()])finish();
      paint(performance.now());
    }else if(!document.hidden&&!raf){
      raf=requestAnimationFrame(tick);
    }
  }

  function reveal(heading) {
    if(!moving()||heading.dataset.revealDone==="true")return;
    const style=getComputedStyle(heading),bounds=heading.getBoundingClientRect();
    const width=Math.round(bounds.width),height=Math.round(bounds.height);
    if(width<20||height<20||!Number.isFinite(parseFloat(style.lineHeight)))return;
    const layer=document.createElement("canvas");
    layer.width=width;layer.height=height;
    layer.className="pixel-heading-surface";layer.setAttribute("aria-hidden","true");
    const picture=layer.getContext("2d",{willReadFrequently:true});
    if(!picture)return;
    const lines=heading.innerText.split("\n").map(x=>x.trim()).filter(Boolean);
    const fontSize=parseFloat(style.fontSize),lineHeight=parseFloat(style.lineHeight);
    picture.font=[style.fontWeight,style.fontSize,style.fontFamily].join(" ");
    if("letterSpacing" in picture)picture.letterSpacing=style.letterSpacing;
    picture.textAlign=style.textAlign==="center"?"center":"left";
    picture.textBaseline="alphabetic";
    picture.fillStyle="#fff";
    lines.forEach((text,i)=>{
      const m=picture.measureText(text);
      const mainTop=(lineHeight - (m.fontBoundingBoxAscent||fontSize*.78) - (m.fontBoundingBoxDescent||fontSize*.22))/2;
      picture.fillText(text,picture.textAlign==="center"?width/2:0,mainTop+i*lineHeight+(m.fontBoundingBoxAscent||fontSize*.78),width);
    });
    const rgba=picture.getImageData(0,0,width,height).data;
    const lattice=fontSize<50?4:5, glyph=[];
    for(let py=1;py<height;py+=lattice)for(let px=2;px<width;px+=lattice){
      if(rgba[(py*width+px)*4+3]>100)glyph.push([px,py,dice(py*173+px),dice(py*29+px*31)]);
    }
    picture.clearRect(0,0,width,height);
    if(!glyph.length)return;
    heading.dataset.revealDone="true";
    heading.classList.add("pixel-playing");heading.append(layer);
    let id=0;
    const started=performance.now(),duration=660;
    function finish(){
      if(id)cancelAnimationFrame(id);
      activeHeadings.delete(heading);
      heading.classList.remove("pixel-playing");
      layer.remove();
    }
    function draw(now){
      const p=clamp((now-started)/duration,0,1);
      picture.clearRect(0,0,width,height);
      picture.fillStyle="#f5ece7";
      for(const [x,y,a,b] of glyph){
        const delay=(x/width)*.23+a*.42;
        const k=clamp((p-delay)*2.65+.08,0,1);
        if(k<.035)continue;
        const stepped=Math.round((1-k)*3);
        const size=Math.max(1,Math.round(k*(lattice-1)));
        picture.globalAlpha=.22+.78*k;
        picture.fillRect(x+(a>.5?stepped:-stepped), y+Math.round((b-.42)*stepped*3),size,size);
      }
      if(p<1)id=requestAnimationFrame(draw);else finish();
    }
    activeHeadings.set(heading,finish);
    id=requestAnimationFrame(draw);
  }

  if(toggle)toggle.addEventListener("click",()=>{
    paused=!paused;
    try{sessionStorage.setItem("cognitum-motion",paused?"paused":"playing");}catch{}
    syncMotion();
  });
  window.addEventListener("scroll",()=>{travel=Math.min(5,Math.abs(window.scrollY-scroll)/18);},{passive:true});
  window.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){pointerX=e.clientX;pointerY=e.clientY;pointerAt=performance.now();}},{passive:true});
  window.addEventListener("resize",resize,{passive:true});
  preference.addEventListener?.("change",syncMotion);
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}
    else syncMotion();
  });
  if("IntersectionObserver" in window){
    headingObserver=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        headingObserver.unobserve(entry.target);
        if(document.fonts?.status==="loading")document.fonts.ready.then(()=>reveal(entry.target));
        else reveal(entry.target);
      }
    },{threshold:.27,rootMargin:"0px 0px -9% 0px"});
    document.querySelectorAll("[data-pixel-reveal]").forEach(node=>headingObserver.observe(node));
  }
  resize();syncMotion();
})();
