(function(){
"use strict";
// always start at the doors after a refresh, not at the old scroll position
if("scrollRestoration" in history)history.scrollRestoration="manual";
// Gallery: add file names here after putting pictures in the photos folder, e.g. ["1.jpg","2.jpg"]
var GALLERY=[];
var $=function(i){return document.getElementById(i)},all=function(q){return [].slice.call(document.querySelectorAll(q))};
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.documentElement.classList.add("js");

// wide screens repeat the 400-unit artwork
var N=Math.max(1,Math.round(innerWidth/430));

// marigold toran
function toran(){var o="",c=["#ffb01f","#ff7a1a","#ffcf3d"],n=0;
 function fl(x,y,r){var k=c[n++%3];return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r+'" fill="'+k+'"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r*.45+'" fill="#c94a10" opacity=".55"/>'}
 for(var i=0;i<4*N;i++)for(var t=0;t<=12;t++){var u=t/12;o+=fl(i*100+u*100,7+4*26*u*(1-u),5.6)}
 for(i=0;i<=4*N;i++){o+="<g>";for(t=0;t<(i%2?5:7);t++)o+=fl(i*100,10+t*9.5,5.4);var y=10+t*9.5;o+='<path d="M'+i*100+' '+(y-3)+'q-9 11 0 26q9-15 0-26z" fill="#2f8a4e"/></g>'}
 for(i=0;i<4*N;i++)o+='<path d="M'+(i*100+50)+' 36q-10 12 0 29q10-17 0-29z" fill="#2f8a4e"/>';return o}
all("[data-toran]").forEach(function(s){s.setAttribute("viewBox","0 0 "+400*N+" 108");s.setAttribute("aria-hidden","true");s.innerHTML=toran()});

// skyline of domes
(function(){var p="M0 120V70",x=0,h=[28,44,20,54,24,40,30,48];for(var n=0;n<N;n++)h.forEach(function(v){var y=92-v;p+="H"+(x+5)+"V"+y+"q-3-17 18-25l2-9 2 9q21 8 18 25V78";x+=50;p+="H"+x});$("cityp").parentNode.setAttribute("viewBox","0 0 "+400*N+" 120");$("cityp").setAttribute("d",p+"V120z")})();

// procession
var SK="#b9713f";
function lady(x,c,d,item){return '<g transform="translate('+x+' 0)"><g class="bob" style="animation-delay:-'+(x%7)/10+'s"><path d="M-21 0Q-12-30-8-52H8Q12-30 21 0z" fill="'+c+'"/><path d="M-20-6H20" stroke="#ffd257" stroke-width="3"/><path d="M-9-76H9L8-48H-8z" fill="'+d+'"/><path d="M-9-72L-17-88-11-101M9-72L17-88 11-101" stroke="'+SK+'" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-11-92Q0-104 11-92L13-62Q0-70-13-50z" fill="'+d+'"/><circle cy="-87" r="8.5" fill="'+SK+'"/><path d="M-9-89Q0-104 9-89Q0-95-9-89z" fill="#2a1020"/><circle cy="-89" r="1.3" fill="#d3123f"/><ellipse cy="-102" rx="21" ry="4.5" fill="#ffd257"/>'+item+'</g></g>'}
var I={cloth:'<path d="M-15-103Q0-128 15-103z" fill="#e0316e"/><path d="M-10-110H10" stroke="#ffd257" stroke-width="2"/>',sweet:'<g fill="#ffa52b"><circle cx="-9" cy="-108" r="5.5"/><circle cx="2" cy="-108" r="5.5"/><circle cx="11" cy="-107" r="5"/><circle cx="-3" cy="-116" r="5.5"/><circle cx="6" cy="-116" r="5"/></g>',pot:'<path d="M-9-104Q-15-118-5-121H5Q15-118 9-104z" fill="#d9822b"/><path d="M0-119q-13-9-12-15q9 2 12 12q3-10 12-12q1 6-12 15" fill="#2f8a4e"/><circle cy="-127" r="6" fill="#7b4a22"/>'};
function man(x,c,t,extra){return '<g transform="translate('+x+' 0)"><g class="bob" style="animation-delay:-'+(x%5)/8+'s"><path d="M-9-34L-11 0H-3L0-30 3 0H11L9-34z" fill="#fff3dc"/><path d="M-12-76Q0-82 12-76L14-26H-14z" fill="'+c+'"/><path d="M0-78V-40" stroke="#ffd257" stroke-width="2"/><circle cy="-88" r="9" fill="'+SK+'"/><path d="M-12-91Q-10-106 2-106Q13-104 12-91Q0-97-12-91z" fill="'+t+'"/><path d="M8-103q9-8 5-13q-7 2-8 11" fill="#ffd257"/><path d="M-5-83q5-3 10 0" stroke="#2a1020" stroke-width="2.4" fill="none"/>'+extra+'</g></g>'}
var E={dhol:'<path d="M-9-72L16-48M10-72L-14-50" stroke="#8a1f43" stroke-width="3"/><rect x="-22" y="-58" width="46" height="24" rx="10" fill="#c4581f"/><path d="M-12-58L-4-34 4-58 12-34" stroke="#ffe9b8" stroke-width="2" fill="none"/><rect x="-24" y="-59" width="6" height="26" rx="3" fill="#fff3dc"/><rect x="20" y="-59" width="6" height="26" rx="3" fill="#fff3dc"/><path d="M12-72L30-62" stroke="'+SK+'" stroke-width="4.5" stroke-linecap="round"/><path class="stick" d="M30-62L26-44" stroke="#ffe9b8" stroke-width="3" stroke-linecap="round"/>',
 horn:'<path d="M10-70L22-78" stroke="'+SK+'" stroke-width="4.5" stroke-linecap="round"/><path d="M7-85L34-80" stroke="#7b3f16" stroke-width="4"/><path d="M32-83L47-88V-68L32-77z" fill="#ffc93f"/>',
 chhatri:'<path d="M12-66V-150" stroke="#ffd257" stroke-width="3"/><path d="M-26-128Q12-172 50-128q-9 7-19 0q-9 7-19 0q-9 7-19 0q-9 7-19 0z" fill="#e0316e"/><path d="M-7-128Q0-152 12-151Q24-152 31-128" fill="none" stroke="#ffd257" stroke-width="2"/><circle cx="12" cy="-153" r="4" fill="#ffd257"/>'};
function group(){return '<svg viewBox="0 -155 510 155">'+man(455,"#1d7f78","#e0316e",E.horn)+man(390,"#f08a24","#a3184e",E.dhol)+lady(325,"#1f8f63","#e0316e",I.pot)+lady(273,"#e0316e","#ffb01f",I.sweet)+man(205,"#fff0cf","#e8502a",E.chhatri)+lady(150,"#f2a01e","#a3184e",I.cloth)+lady(98,"#8d2f9c","#ffb01f",I.pot)+man(42,"#2a6fb0","#ffb01f",E.dhol)+'</svg>'}
$("walk1").innerHTML=group();$("walk2").innerHTML=group();

// characters, shown until a real photo is added
function face(x,o){var h=o.hair||"#2a1420",sk=o.skin||"#c98250",s='<g transform="translate('+x+' 0)'+(o.s?' scale('+o.s+')':'')+'">';
 if(o.w)s+='<path d="M-46 105Q-52 30 0 28Q52 30 46 105L62 220H-62z" fill="'+o.veil+'"/><path d="M-38 92Q-40 40 0 40Q40 40 38 92V120H-38z" fill="'+h+'"/>';
 s+='<path d="M-72 400V250Q-72 160-24 152H24Q72 160 72 250V400z" fill="'+o.c+'"/><path d="M-13 128H13V156Q0 170-13 156z" fill="'+sk+'"/><ellipse cy="98" rx="33" ry="39" fill="'+sk+'"/>';
 if(o.w)s+='<path d="M-34 92Q-30 56 0 56Q30 56 34 92Q20 66 0 62Q-20 66-34 92z" fill="'+h+'"/><circle cy="80" r="4" fill="#d3123f"/><path d="M0 58V70" stroke="#ffd257" stroke-width="3"/><circle cx="-34" cy="110" r="5" fill="#ffd257"/><circle cx="34" cy="110" r="5" fill="#ffd257"/><path d="M-22 154Q0 184 22 154" stroke="#ffd257" stroke-width="6" fill="none"/><path d="M-58 130Q-64 200-50 250H-20Q-44 190-44 120z" fill="'+o.veil+'"/><path d="M-58 130Q-64 200-50 250" stroke="#ffd257" stroke-width="4" fill="none"/>';
 else{s+='<path d="M0 158V250" stroke="#ffd257" stroke-width="4"/><path d="M-18 153L0 172 18 153" stroke="#ffd257" stroke-width="5" fill="none"/>';
  s+=o.turban?'<path d="M-42 84Q-46 30 4 28Q46 32 42 84Q0 58-42 84z" fill="'+o.turban+'"/><path d="M-41 72Q0 38 40 66M-38 56Q0 28 34 50" stroke="#ffd257" stroke-width="4" fill="none"/><path d="M4 44q-14-26 6-36q12 16 2 36" fill="#ffd257"/><circle cx="6" cy="48" r="6" fill="#d3123f"/>':'<path d="M-35 94Q-42 46 0 46Q42 46 35 94Q30 72 14 68Q-14 74-28 70Q-34 80-35 94z" fill="'+h+'"/>';
  if(o.mo)s+='<path d="M-15 116Q-7 108 0 113Q7 108 15 116Q7 120 0 117Q-7 120-15 116z" fill="'+h+'"/>'}
 s+='<path d="M-20 90q7-5 13 0M7 90q6-5 13 0" stroke="'+h+'" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-13" cy="98" r="3.6" fill="#24101c"/><circle cx="13" cy="98" r="3.6" fill="#24101c"/><path d="M-11 '+(o.mo?122:118)+'Q0 '+(o.mo?131:130)+' 11 '+(o.mo?122:118)+'" stroke="#8a2030" stroke-width="3" fill="none" stroke-linecap="round"/>';
 if(o.gl)s+='<g fill="none" stroke="#4a2a1a" stroke-width="2.5"><circle cx="-13" cy="98" r="10"/><circle cx="13" cy="98" r="10"/><path d="M-3 98H3"/></g>';
 if(o.dr)s+='<path d="M-25 152Q-34 190-14 206M25 152Q36 184 24 214" stroke="#24303f" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="24" cy="220" r="9" fill="#e9eef2" stroke="#7f8c99" stroke-width="3"/><path d="M-14 206q-9 8-4 18M-14 206q9 5 7 17" stroke="#9aa7b3" stroke-width="4" fill="none" stroke-linecap="round"/>';
 return s+'</g>'}
var G="#dcd6d2",WHO={groom:[200,250,face(100,{dr:1,c:"#f6ead2",turban:"#d4245f"})],bride:[200,250,face(100,{dr:1,w:1,c:"#f6c9a8",veil:"#d4204a"})],
 couple:[300,240,face(92,{dr:1,c:"#f6ead2",turban:"#d4245f"})+face(208,{dr:1,w:1,c:"#f6c9a8",veil:"#d4204a"})],
 parents:[300,240,face(92,{w:1,c:"#1f8f63",veil:"#2aa876"})+face(208,{c:"#31508f",mo:1})],
 nana:[260,250,face(190,{w:1,c:"#8d2f9c",veil:"#a445b5",hair:G})+face(76,{c:"#fff6e3",turban:"#e8502a",hair:G,mo:1,gl:1})],
 mama:[260,250,face(190,{w:1,c:"#e0316e",veil:"#f0588a"})+face(76,{c:"#1d7f78",turban:"#ffad1f",mo:1})],
 family:[460,330,face(106,{c:"#1d7f78",turban:"#ffad1f",mo:1})+face(354,{w:1,c:"#e0316e",veil:"#f0588a"})+'<g transform="translate(0 -14)">'+face(230,{c:"#f08a24"})+'</g><g transform="translate(0 92)">'+face(296,{w:1,c:"#8d2f9c",veil:"#a445b5",hair:G})+face(164,{c:"#fff6e3",turban:"#e8502a",hair:G,mo:1,gl:1})+'</g>'],
 purvang:[200,200,'<g transform="translate(0 -18)">'+face(100,{c:"#f08a24"})+'</g>']};
all(".pic").forEach(function(p){var w=WHO[p.dataset.who];p.innerHTML='<svg viewBox="0 0 '+w[0]+' '+w[1]+'" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+w[2]+'</svg>';
 var i=new Image();i.alt=p.dataset.alt;i.onload=function(){if(p.dataset.fit)p.style.aspectRatio=i.naturalWidth+"/"+i.naturalHeight;p.appendChild(i)};i.src="photos/"+p.dataset.photo});

// wire of lights above each family picture
all(".hang").forEach(function(h){var s='<svg class="wire" viewBox="0 0 400 74" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14Q200 84 400 14" stroke="#1d0a26" stroke-width="2.5" fill="none"/></svg><svg class="wire" viewBox="0 0 400 74" preserveAspectRatio="none" aria-hidden="true">';
 ["#ffd257","#ff6f91","#7be0b0","#ffd257","#ff9a3d"].concat(["#7be0b0","#ffd257","#ff6f91"]).forEach(function(c,k){var u=(k+.5)/8;if(k===3||k===4)return;s+='<g class="bulb"><circle cx="'+400*u+'" cy="'+(22+140*u*(1-u))+'" r="12" fill="'+c+'" opacity=".28"/><circle cx="'+400*u+'" cy="'+(22+140*u*(1-u))+'" r="5.5" fill="'+c+'"/></g>'});
 h.insertAdjacentHTML("afterbegin",s+"</svg>")});

// thals
var TH=[["વસ્ત્રો","ભાણેજ માટે મોસાળનું હેત",'<path d="M38 14L46 10Q50 16 54 10L62 14L84 28L76 44L69 39V88H31V39L24 44L16 28Z" fill="#8a1f43" stroke="#5d123f" stroke-width="2" stroke-linejoin="round"/><path d="M44 11Q50 18 56 11M17 30L24 42M83 30L76 42" stroke="#ffd257" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M50 16V52" stroke="#ffd257" stroke-width="2"/><rect x="31" y="80" width="38" height="6" fill="#ffd257"/><g fill="#ffd257"><circle cx="50" cy="25" r="2.6"/><circle cx="50" cy="35" r="2.6"/><circle cx="50" cy="45" r="2.6"/></g>'],
["શ્રીફળ","શુભ શરૂઆતનું શુકન",'<path d="M20 86Q34 70 50 80Q66 70 80 86Q50 94 20 86z" fill="#2f7a4a"/><ellipse cx="50" cy="56" rx="24" ry="28" fill="#8c5a2b" stroke="#5e3a17" stroke-width="2"/><path d="M50 29Q44 16 37 11M50 29Q50 14 50 7M50 29Q56 16 63 11" stroke="#a87a45" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38 40Q35 56 40 74M62 40Q65 56 60 74" stroke="#6e4420" stroke-width="1.5" fill="none" opacity=".6"/><path d="M50 50V66M42 58H58M50 50H56M58 58V64M50 66H44M42 58V52" stroke="#d3204f" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#d3204f"><circle cx="46" cy="54" r="1.4"/><circle cx="54" cy="54" r="1.4"/><circle cx="46" cy="62" r="1.4"/><circle cx="54" cy="62" r="1.4"/></g>'],
["મીઠાઈ","મોં મીઠું કરાવવા",'<g fill="#f08a1c" stroke="#b85c0c" stroke-width="2"><circle cx="28" cy="70" r="15"/><circle cx="56" cy="74" r="15"/><circle cx="78" cy="62" r="13"/><circle cx="42" cy="46" r="15"/><circle cx="66" cy="44" r="14"/><circle cx="54" cy="24" r="13"/></g>'],
["આશીર્વાદ","સૌથી મોટી ભેટ",'<path d="M16 60Q50 96 84 60Q50 70 16 60z" fill="#a8481a" stroke="#7a2f0e" stroke-width="2"/><path d="M50 62Q30 44 50 10Q70 44 50 62z" fill="#f0561c"/><path d="M50 60Q41 46 50 28Q59 46 50 60z" fill="#fff0b0"/>']];
TH.forEach(function(t,k){var b=document.createElement("button");b.className="thal";b.setAttribute("aria-expanded","false");b.setAttribute("aria-label","થાળ ખોલો");
 b.innerHTML='<span class="plate"><svg viewBox="0 0 100 100" aria-hidden="true">'+t[2]+'</svg><span class="cloth"></span></span><span class="name"></span>';
 b.onclick=function(){if(b.getAttribute("aria-expanded")==="true")return;b.setAttribute("aria-expanded","true");b.removeAttribute("aria-label");b.querySelector(".name").innerHTML=t[0]+"<i>"+t[1]+"</i>";var r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.width/2,26)};$("thals").appendChild(b)});

// flower shower on the couple
var WISH=["સુખી રહો, સ્વસ્થ રહો!","જનમોજનમનો સાથ રહે!","ઘર હંમેશાં હસતું રહે!","ખૂબ ખૂબ આશીર્વાદ!"],wn=0;
$("shower").onclick=function(){var box=$("bless");$("wish").textContent=WISH[wn++%WISH.length];if(calm||box.querySelectorAll(".fl").length>90)return;
 for(var i=0;i<30;i++){var f=document.createElement("span"),c=COL[i%4];f.className="fl";f.style.cssText="left:"+(Math.random()*96-2)+"%;--x:"+(Math.random()*70-35)+"px;--r:"+(Math.random()*900-450)+"deg;animation-delay:"+Math.random()*.9+"s";
  f.innerHTML='<svg viewBox="-12 -12 24 24" aria-hidden="true">'+(i%3?'<g fill="'+c+'"><circle cx="0" cy="-6" r="5"/><circle cx="6" cy="-2" r="5"/><circle cx="4" cy="5" r="5"/><circle cx="-4" cy="5" r="5"/><circle cx="-6" cy="-2" r="5"/></g><circle r="3.5" fill="#fff3dc"/>':'<path d="M0-9Q9 0 0 9Q-9 0 0-9z" fill="'+c+'"/>')+"</svg>";
  f.addEventListener("animationend",function(){this.remove()});box.appendChild(f)}};

// party plot gate
(function(){var o='<ellipse cx="200" cy="232" rx="230" ry="26" fill="#1f5a3a"/><path d="M70 230V96Q72 70 104 62Q130 22 200 8Q270 22 296 62Q328 70 330 96V230H286V120Q280 74 200 60Q120 74 114 120V230z" fill="#a3184e" stroke="#ffcf57" stroke-width="4"/><path d="M114 230V120Q120 74 200 60Q280 74 286 120V230z" fill="#ffb43c" opacity=".35"/>';
 for(var t=0;t<=20;t++){var a=Math.PI*(1-t/20);o+='<circle class="bulb" cx="'+(200+108*Math.cos(a)).toFixed(1)+'" cy="'+(112-78*Math.sin(a)).toFixed(1)+'" r="4.2" fill="#ffe9a6"/>'}
 for(t=0;t<9;t++)o+='<circle class="bulb" cx="92" cy="'+(112+t*13)+'" r="3.6" fill="#ffe9a6"/><circle class="bulb" cx="308" cy="'+(112+t*13)+'" r="3.6" fill="#ffe9a6"/>';
 [[30,120],[370,120]].forEach(function(q){o+='<path d="M'+q[0]+' 230V'+q[1]+'" stroke="#5a3320" stroke-width="5"/><circle cx="'+q[0]+'" cy="'+(q[1]-14)+'" r="32" fill="#2f7a4a"/>';for(var k=0;k<7;k++)o+='<circle class="bulb" cx="'+(q[0]+22*Math.cos(k*.9))+'" cy="'+(q[1]-14+22*Math.sin(k*.9))+'" r="3" fill="#ffd257"/>'});
 $("gate").innerHTML=o})();

// gallery
if(GALLERY.length){GALLERY.forEach(function(f){var i=new Image();i.loading="lazy";i.alt="પરિવારની યાદ";i.src="photos/"+f;$("gal").appendChild(i)});$("galsec").hidden=false}

// petals + fireworks
var cv=$("fx"),cx=cv.getContext("2d"),W,H,P=[],F=[],COL=["#ffb01f","#ff7a1a","#e0316e","#ffd257"],night=false,last=0,nextF=0;
function size(){var r=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)}
function burst(x,y,n,c){if(calm)return;for(var i=0;i<n;i++){var a=Math.random()*6.283,v=(.35+Math.random()*.65)*(c?3.6:5);F.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:c&&Math.random()<.8?c:COL[i%4],r:c?2:4})}}
function petal(top){return{x:Math.random()*W,y:top?-12:Math.random()*H,r:3.5+Math.random()*4,v:.5+Math.random()*.8,a:Math.random()*6,c:COL[Math.floor(Math.random()*4)]}}
function frame(t){requestAnimationFrame(frame);var k=Math.min(3,(t-last)/16.7||1);last=t;cx.clearRect(0,0,W,H);
 P.forEach(function(p,i){p.y+=p.v*k;p.a+=.03*k;p.x+=Math.sin(p.a)*.6*k;if(p.y>H+12)P[i]=petal(true);cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.scale(1,.35+.65*Math.abs(Math.cos(p.a)));cx.globalAlpha=.85;cx.fillStyle=p.c;cx.beginPath();cx.ellipse(0,0,p.r,p.r*.6,0,0,7);cx.fill();cx.restore()});
 if(night&&t>nextF){nextF=t+900+Math.random()*700;burst(W*(.15+.7*Math.random()),H*(.1+.3*Math.random()),46,["#ffd257","#ff6f91","#7be0b0","#ffffff"][Math.floor(Math.random()*4)])}
 F=F.filter(function(p){p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.05*k;p.vx*=.985;p.l-=.014*k;if(p.l<=0)return false;cx.globalAlpha=p.l;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();return true});cx.globalAlpha=1}
size();addEventListener("resize",size);if(!calm){for(var i=0;i<14;i++)P.push(petal());requestAnimationFrame(frame)}

// sky follows the scroll
var s2=document.querySelector(".s2"),s3=document.querySelector(".s3");
function sky(){var m=document.documentElement.scrollHeight-innerHeight,u=m>0?scrollY/m:0;s2.style.opacity=Math.min(1,Math.max(0,(u-.06)/.22));s3.style.opacity=Math.min(1,Math.max(0,(u-.48)/.3))}
addEventListener("scroll",sky,{passive:true});sky();

// reveal
var rv=all("section h2,.lamps,.jh,.hang,.also,.thals,.story,.steth,.bless,.route,.btn,.end");
if("IntersectionObserver" in window){rv.forEach(function(e){e.classList.add("rv")});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)});
 new IntersectionObserver(function(es){es.forEach(function(e){night=e.isIntersecting;if(night)$("walk2").classList.add("in")})},{threshold:.3}).observe(document.querySelector(".plot"))}
else $("walk2").classList.add("in");

// doors
var dr=$("doors");dr.hidden=false;document.body.classList.add("shut");scrollTo(0,0);
$("open").onclick=function(){scrollTo(0,0);dr.classList.add("opened");document.body.classList.remove("shut");burst(W/2,H/2,70);setTimeout(function(){dr.hidden=true},1600);startMusic()};

// music: starts when the doors are opened (phones allow sound only after a tap). If music.mp3 is missing, nothing shows.
var mus=null,mb=$("music");
function startMusic(){if(mus)return;try{mus=new Audio("music.mp3");mus.loop=true;mus.volume=0;var p=mus.play();
 if(p&&p.then)p.then(function(){mb.hidden=false;var v=0,f=setInterval(function(){v=Math.min(.7,v+.05);mus.volume=v;if(v>=.7)clearInterval(f)},120)}).catch(function(){mus=null})}catch(e){mus=null}}
function playMus(){var q=mus.play();if(q&&q.catch)q.catch(function(){})}
mb.onclick=function(){if(!mus)return;if(mus.paused){playMus();mb.classList.remove("muted");mb.setAttribute("aria-label","સંગીત બંધ કરો")}else{mus.pause();mb.classList.add("muted");mb.setAttribute("aria-label","સંગીત ચાલુ કરો")}};
document.addEventListener("visibilitychange",function(){if(!mus||mb.classList.contains("muted"))return;if(document.hidden)mus.pause();else playMus()});

// countdown, 5:00 PM India time
var T=Date.UTC(2027,1,15,11,30);
function g(n){return String(n).padStart(2,"0").replace(/\d/g,function(x){return String.fromCharCode(0xAE6+ +x)})}
function tick(){var r=Math.floor((T-Date.now())/1000);if(r<=0){$("cd").hidden=true;clearInterval(tm);return}$("cd").hidden=false;$("d").textContent=g(Math.floor(r/86400));$("h").textContent=g(Math.floor(r/3600)%24);$("m").textContent=g(Math.floor(r/60)%60);$("s").textContent=g(r%60)}
var tm=setInterval(tick,1000);tick();

if(/Android|Windows/.test(navigator.userAgent))$("cal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&dates=20270215T113000Z/20270215T143000Z&text="+encodeURIComponent("ડૉ. ચિંતનનું મોસાળું")+"&location="+encodeURIComponent("લક્ષ્મીવાડી પાર્ટી પ્લોટ, પાલ હવેલી સામે, હજીરા રોડ, પાલ-અડાજણ, સુરત")+"&details="+encodeURIComponent("https://maps.app.goo.gl/dpjQFiDhxMShDrfU9");
if(/^http/.test(location.protocol)){$("wa").href="https://wa.me/?text="+encodeURIComponent("ડૉ. ચિંતનનું રૂડું મોસાળું\n૧૫/૦૨/૨૦૨૭, સોમવાર, સાંજે ૦૫:૦૦ કલાકે\n"+location.href.split(/[?#]/)[0]);$("wa").hidden=false}
})();
