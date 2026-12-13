(function(){
var chips=document.querySelectorAll(".fchip"),works=[].slice.call(document.querySelectorAll(".work"));
chips.forEach(function(c){c.onclick=function(){
chips.forEach(function(x){x.classList.toggle("on",x===c)});
works.forEach(function(w){w.hidden=!(c.dataset.f==="all"||w.dataset.cat===c.dataset.f)});
}});
var lb=document.getElementById("lb"),lbi=document.getElementById("lbi"),lbc=document.getElementById("lbc"),cur=[],idx=0;
function items(){return works.filter(function(w){return !w.hidden&&w.querySelector("img")})}
function open(i){cur=items();idx=(i+cur.length)%cur.length;var w=cur[idx],im=w.querySelector("img"),c=w.querySelector("figcaption");lbi.src=im.src;lbi.alt=im.alt;lbc.textContent=c?c.textContent:"";lb.hidden=false}
works.forEach(function(w){var im=w.querySelector("img");if(im)im.onclick=function(){open(items().indexOf(w))}});
document.getElementById("lbx").onclick=function(){lb.hidden=true};
document.getElementById("lbp").onclick=function(){open(idx-1)};
document.getElementById("lbnx").onclick=function(){open(idx+1)};
lb.onclick=function(e){if(e.target===lb)lb.hidden=true};
document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")lb.hidden=true;if(e.key==="ArrowLeft")open(idx-1);if(e.key==="ArrowRight")open(idx+1)});
})();
