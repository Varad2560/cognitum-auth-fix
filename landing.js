"use strict";
const header=document.querySelector("#header");
const resizeNav=()=>header.classList.toggle("scrolled",window.scrollY>85);
window.addEventListener("scroll",resizeNav,{passive:true});resizeNav();
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
 document.documentElement.classList.add("will-reveal");
 const observer=new IntersectionObserver(list=>{for(const element of list){if(element.isIntersecting){element.target.classList.add("shown");observer.unobserve(element.target)}}},{threshold:.08});
 document.querySelectorAll("[data-reveal]").forEach(node=>observer.observe(node));
}
const routes=["home","conversation","memory"],tabs=[...document.querySelectorAll("[data-preview]")];
function preview(view){
 if(!routes.includes(view))return;
 const selection=tabs.find(tab=>tab.dataset.preview===view);
 if(selection.getAttribute("aria-pressed")==="true")return;
 tabs.forEach(tab=>tab.setAttribute("aria-pressed",String(tab===selection)));
 document.querySelector("#preview-frame").src="workspace.html?embed=1&view="+view;
 document.querySelector("#open-preview").href=view==="home"?"workspace.html":"workspace.html?view="+view;
}
tabs.forEach((tab,i)=>{
 tab.addEventListener("click",()=>preview(tab.dataset.preview));
 tab.addEventListener("keydown",event=>{
  if(event.key!=="ArrowRight"&&event.key!=="ArrowLeft")return;
  event.preventDefault();
  const next=(i+(event.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
  tabs[next].focus();preview(tabs[next].dataset.preview);
 });
});
