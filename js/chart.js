(function(){
/* Edit the amounts below (Rs.) to update the chart. All zero shows a preview. */
var DATA=[{n:"Food",v:110000,c:"#9a1b25",t:"Food aid for families in need, across four projects."},{n:"Education",v:90000,c:"#5a1a20",t:"Palestine School Project to keep a small school running."},{n:"Shelter",v:65000,c:"#d4505b",t:"Tent project for displaced families."},{n:"Medicine",v:19500,c:"#e8a1a7",t:"Medical aid for the sick and injured."}];
var NS="http://www.w3.org/2000/svg",svg=document.getElementById("pie"),lg=document.getElementById("legend"),note=document.getElementById("pnote");
var total=DATA.reduce(function(a,d){return a+d.v},0),preview=total===0;
if(preview)total=DATA.length;
var cx=120,cy=120,R=100,r=62,sel=-1,paths=[],btns=[];
function pt(rad,a){return[cx+rad*Math.cos(a),cy+rad*Math.sin(a)]}
function mk(t,at){var el=document.createElementNS(NS,t);for(var k in at)el.setAttribute(k,at[k]);return el}
var a=-Math.PI/2;
DATA.forEach(function(d,i){
var val=preview?1:d.v,sw=val/total*2*Math.PI,a1=a+sw,big=sw>Math.PI?1:0;
var p0=pt(R,a),p1=pt(R,a1),q1=pt(r,a1),q0=pt(r,a);
var path=mk("path",{d:"M"+p0+" A"+R+" "+R+" 0 "+big+" 1 "+p1+" L"+q1+" A"+r+" "+r+" 0 "+big+" 0 "+q0+" Z",fill:d.c,tabindex:0});
d.mid=a+sw/2;d.pct=Math.round(val/total*100);
path.onmouseenter=path.onfocus=function(){pick(i)};
path.onclick=function(){pick(i)};
svg.appendChild(path);paths.push(path);
var b=document.createElement("button");b.className="lg";
b.innerHTML='<i style="background:'+d.c+'"></i>'+d.n+'<em>'+(preview?"":d.pct+"%")+'</em>';
b.onclick=b.onmouseenter=function(){pick(i)};
lg.appendChild(b);btns.push(b);
a=a1;
});
var t1=mk("text",{x:cx,y:cy-2,"font-size":16,"font-weight":600}),t2=mk("text",{x:cx,y:cy+18,"font-size":12});
svg.appendChild(t1);svg.appendChild(t2);
function fmt(v){return"Rs. "+v.toLocaleString("en-US")}
function reset(){
sel=-1;
paths.forEach(function(p){p.style.transform="";p.style.opacity=1});
btns.forEach(function(b){b.classList.remove("on")});
t1.textContent=preview?"Contributions":fmt(total);
t2.textContent=preview?"Amounts coming soon":"Total raised";
note.textContent=defNote;
}
function pick(i){
sel=i;var d=DATA[i];
paths.forEach(function(p,j){
var m=DATA[j].mid;
p.style.transform=j===i?"translate("+(Math.cos(m)*8)+"px,"+(Math.sin(m)*8)+"px)":"";
p.style.opacity=j===i?1:.45;
btns[j].classList.toggle("on",j===i);
});
t1.textContent=d.n;
note.textContent=d.t||defNote;
t2.textContent=preview?"Amount to be added":fmt(d.v)+" \u00b7 "+d.pct+"%";
}
svg.onmouseleave=lg.onmouseleave=reset;
var defNote=preview?"Hover or tap a slice to explore.":"Hover or tap a slice to see each field. Figures from the donation summary, rounded as reported.";
note.textContent=defNote;
reset();
})();
