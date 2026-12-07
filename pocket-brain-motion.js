"use strict";
(() => {
  const targets = document.querySelectorAll(".cog-mascot--wave, .cog-mascot--dashboard-wave");
  if (!targets.length || !("IntersectionObserver" in window)) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const dashboardWaves = [...targets].filter(target=>target.classList.contains("cog-mascot--dashboard-wave"));
  const inView = new WeakMap(), pauseFor = new WeakSet();
  let waveDecoded=false;
  const scriptURL = document.currentScript.src;
  function loadSheet(name){
    return new Promise(resolve => {
      const sprites = new Image();
      sprites.onload = () => resolve(true);
      sprites.onerror = () => resolve(false);
      sprites.src = new URL(name, scriptURL).href;
      if(sprites.decode) sprites.decode().then(() => resolve(true), () => {});
    });
  }
  const ready = loadSheet("pocket-brain-wave.png");
  function globalPause(){
    try{return sessionStorage.getItem("cognitum-motion")==="paused";}catch{return false;}
  }
  function syncDashboardWave(target){
    const paused=pauseFor.has(target);
    const disabled=reduced.matches||globalPause();
    const label=paused?"Resume mascot movement":"Pause mascot movement";
    target.setAttribute("aria-label",label);
    target.title=label;
    target.disabled=disabled;
    target.classList.toggle("cog-mascot--playing",waveDecoded&&inView.get(target)===true&&!paused&&!disabled&&!document.hidden);
  }
  dashboardWaves.forEach(target=>target.addEventListener("click",()=>{
    if(pauseFor.has(target))pauseFor.delete(target);
    else pauseFor.add(target);
    syncDashboardWave(target);
  }));
  function sync(){dashboardWaves.forEach(syncDashboardWave);}
  reduced.addEventListener?.("change",sync);
  window.addEventListener("storage",e=>{if(e.key==="cognitum-motion")sync();});
  document.addEventListener("visibilitychange",sync);
  ready.then(ok=>{waveDecoded=ok;sync();});
  const watcher = new IntersectionObserver(records => records.forEach(record => {
    const target = record.target;
    const visible=record.isIntersecting&&record.intersectionRatio>=.45;
    if(target.classList.contains("cog-mascot--dashboard-wave")){
      inView.set(target,visible);
      syncDashboardWave(target);
      return;
    }
    if(!visible)return;
    watcher.unobserve(target);
    ready.then(ok => {
      if (!ok || !target.isConnected || reduced.matches || globalPause()) return;
      target.addEventListener("animationend", () => target.classList.remove("cog-mascot--playing"), {once:true});
      target.classList.add("cog-mascot--playing");
    });
  }), {threshold:0.45});
  targets.forEach(target => watcher.observe(target));
})();
