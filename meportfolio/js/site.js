document.addEventListener("click",function(e){
var a=e.target.closest("a[href$='.html']");
if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey)return;
e.preventDefault();
document.body.classList.add("leaving");
setTimeout(function(){location.href=a.href},320);
});
window.addEventListener("pageshow",function(){document.body.classList.remove("leaving")});
