/* Character animation is staged in a fixed SVG coordinate system. */
(() => {
  const scene = document.querySelector(".memory-scene");
  if (!scene) return;
  const actors = [...scene.querySelectorAll(".scene-agent")];
  const cells = [...scene.querySelectorAll(".scene-cell")];
  const spark = scene.querySelector(".scene-spark");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const homes = [[49,109],[85,122],[122,109],[245,108],[283,122]];
  const departures = [6.9,5.55,4.25,3.07,2.08];
  const jumpCounts = [4,4,3,2,2];
  const idleStart = [.42,.59,.79,.53,.94];
  const cycle = 12.6;
  let visible = false, started = 0, raf = 0, last = -Infinity;
  const clamp = x => Math.max(0, Math.min(1,x));
  const ease = x => x*x*(3-2*x);
  function paint(time, still = false) {
    let flash = 0;
    actors.forEach((actor,i) => {
      const [hx,hy] = homes[i], left = departures[i], hops = jumpCounts[i];
      const elapsed=time-left, beat=.255, duration=(hops-1)*beat+.31;
      const reset = clamp((time-11.65)/.54);
      let x=hx, y=hy, alpha=1, sx=1, sy=1, bright=.36, grounded=true;
      if (!still && elapsed < 0) {
        const idle=time-idleStart[i];
        if(idle>=0 && idle<.29){
          const q=idle/.29;
          y-=Math.round(4*q*(1-q)*(i%2===0?8:6));
        } else if(idle>=.29 && idle<.39) {
          sy=.88+.12*(idle-.29)/.10;
        } else if(elapsed>-.09) {
          sy=1-.14*clamp((elapsed+.09)/.09);
          sx=1+.07*clamp((elapsed+.09)/.09);
        }
      } else if(!still && elapsed>=0) {
        const step=Math.min(hops-1,Math.floor(elapsed/beat));
        const last=step===hops-1;
        const u=clamp((elapsed-step*beat)/(last?.31:.205));
        const progress=(step+u)/hops;
        x=hx+(349-hx)*progress;
        y=hy+(110-hy)*progress-4*u*(1-u)*(last?23:(step%2===0?11:8));
        grounded=!last && u===1;
        if(grounded){sy=.91;sx=1.05;}
        if(last){
          const tuck=clamp((u-.61)/.39);
          sx=1-.57*tuck;sy=sx;
          alpha=1-clamp((u-.83)/.17);
        }
        bright=.36+.64*ease(clamp((elapsed-duration+.065)*10));
        if(elapsed>duration-.05 && elapsed<duration+.22) flash=Math.max(flash,1-(elapsed-duration+.05)/.27);
        if(reset>0){x=hx;y=hy;alpha=ease(reset);sx=1;sy=1;bright=1-.64*reset;}
      }
      actor.setAttribute("transform", `translate(${Math.round(x)} ${Math.round(y+(grounded?14*(1-sy):0))}) scale(${sx.toFixed(2)} ${sy.toFixed(2)})`);
      actor.setAttribute("opacity", alpha.toFixed(3));
      cells[i].setAttribute("opacity", (still?.75:bright).toFixed(3));
    });
    spark.setAttribute("opacity", (.85*flash).toFixed(3));
  }
  const moving = () => visible && !document.hidden && !preference.matches && !document.documentElement.classList.contains("motion-paused");
  function tick(now) {
    raf=0;
    if(!moving())return;
    if(!started) started=now;
    if(now-last>28){paint(((now-started)/1000)%cycle);last=now;}
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    if(moving()){if(!raf)raf=requestAnimationFrame(tick);}
    else { if(raf)cancelAnimationFrame(raf);raf=0;started=0;last=-Infinity;paint(0,true); }
  }
  if("IntersectionObserver" in window){
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.17}).observe(scene);
  } else {visible=true;sync();}
  document.addEventListener("visibilitychange",sync);
  preference.addEventListener?.("change",sync);
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
})();
