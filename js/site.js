document.addEventListener("click",function(e){
var a=e.target.closest("a[href$='.html']");
if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey)return;
e.preventDefault();
location.href=a.href;
});

(function(){
if(matchMedia("(prefers-reduced-motion: reduce)").matches||!matchMedia("(hover:hover)").matches)return;
document.querySelectorAll(".row,.tile,.sc,.sk,.fact,.shot,.stat").forEach(function(el){
el.classList.add("tilt");
el.addEventListener("mousemove",function(e){
var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
el.style.transformOrigin="center";
el.style.transform="perspective(700px) rotateX("+(-y*12)+"deg) rotateY("+(x*12)+"deg) scale(1.03)";
});
el.addEventListener("mouseleave",function(){el.style.transform="";el.style.transformOrigin="";});
});
})();

(function(){
var bar=document.querySelector(".bar");
if(!bar)return;
var mobile=matchMedia("(max-width: 700px)");
var lastY=window.scrollY||0;
function setHidden(hidden){bar.classList.toggle("nav-hidden",hidden)}
function onScroll(){
var y=window.scrollY||0;
if(!mobile.matches){setHidden(false);lastY=y;return}
if(y<=48||bar.contains(document.activeElement)){setHidden(false)}
else if(y>lastY+2){setHidden(true)}
else if(y<lastY-2){setHidden(false)}
if(Math.abs(y-lastY)>2)lastY=y;
}
window.addEventListener("scroll",onScroll,{passive:true});
window.addEventListener("resize",function(){
lastY=window.scrollY||0;
if(!mobile.matches)setHidden(false);
});
bar.addEventListener("focusin",function(){setHidden(false)});
})();
