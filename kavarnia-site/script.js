// Фото напоїв: додайте адресу в поле img (6-й елемент), коли будуть реальні фото
var D=[
["Кава","Еспресо","Класичний, насичений, з щільною кремою",55,"☕","images/espresso.jpg"],
["Кава","Американо","Еспресо з гарячою водою, чистий смак",65,"☕"],
["Кава","Капучино","Еспресо та шовковиста молочна піна",85,"☕"],
["Кава","Лате","М’який, молочний, з ніжною текстурою",90,"🥛"],
["Кава","Раф","Вершково-ванільний, оксамитовий",110,"☕"],
["Кава","Флет вайт","Подвійний еспресо та тонка молочна пінка",95,"☕"],
["Кава","Мокачино","Еспресо, шоколад і молоко",100,"🍫"],
["Вода","Вода негазована, 0,5 л","Чиста гірська вода",35,"💧"],
["Вода","Вода газована, 0,5 л","Освіжаючі тонкі бульбашки",35,"🫧"],
["Кола","Кола, 0,33 л","Класична, подається дуже холодною",50,"🥤"],
["Кола","Кола Zero, 0,33 л","Той самий смак без цукру",50,"🥤"],
["Спрайт","Спрайт, 0,33 л","Лимон-лайм, легкий та бадьорий",50,"🍋"],
["Спрайт","Спрайт Zero, 0,33 л","Без цукру, з чітким цитрусовим смаком",50,"🍋"],
["Холодні","Айс-лате","Еспресо, молоко та багато льоду",105,"🧊"],
["Холодні","Колд брю","Настоюється 14 годин, м’який і солодкий",110,"🧊"],
["Холодні","Лимонад лимон-м’ята","Свіжий цитрус та м’ята",95,"🍋"],
["Холодні","Лимонад полуниця-базилік","Ягідний з пряним ароматом",95,"🍓"],
["Холодні","Еспресо-тонік","Бадьорий, гіркувато-цитрусовий",100,"🍊"]
];
var CATS=["Усе","Кава","Вода","Кола","Спрайт","Холодні"],CN={Усе:"Усе меню",Кава:"Кава",Вода:"Вода",Кола:"Кола",Спрайт:"Спрайт",Холодні:"Холодні напої та лимонади"};
var G=[
{t:"Сиропи",one:1,o:[["Ванільний",15],["Карамельний",15],["Фундук",15],["Лавандовий",20],["Солона карамель",20]]},
{t:"Рослинне молоко",one:1,o:[["Вівсяне",25],["Мигдальне",30],["Кокосове",30],["Соєве",25]]},
{t:"Екстра",o:[["Додатковий еспресо",30],["Збиті вершки",20]]},
{t:"Топінги",o:[["Шоколадна стружка",10],["Кориця",5],["Зефір",15],["Карамельний соус",10],["Печиво Лотус",15]]}
];
var $=function(s){return document.querySelector(s)},cur="Усе",pick=new Set(),di=3;
function ph(c,e,i){return '<div class="ph" data-c="'+c+'"'+(i?' style="background-image:url(\''+i+'\')"':'')+'><span>'+(i?'':e)+'</span></div>'}
function crumbs(){var c=cur=="Усе"?'Меню':'<a href="#menu" data-f="Усе">Меню</a><span>/</span>'+CN[cur];$("#crumbs").innerHTML='<a href="#home">Головна</a><span>/</span>'+c}
function grid(){
  $("#grid").innerHTML=D.map(function(d,i){return d}).map(function(d,i){if(cur!="Усе"&&d[0]!=cur)return"";
    return '<article class="card" style="animation-delay:'+(i%6)*50+'ms">'+ph(d[0],d[4],d[5])+'<div class="in"><h3>'+d[1]+'</h3><p>'+d[2]+'</p><div class="bt"><span class="price">'+d[3]+' ₴</span><button class="mini" data-i="'+i+'">Обрати</button></div></div></article>'}).join("");
  crumbs();
  $("#filters").innerHTML=CATS.map(function(c){return '<button class="chip'+(c==cur?' on':'')+'" data-f="'+c+'">'+CN[c]+'</button>'}).join("");
}
function toast(t){var e=$("#toast");e.textContent=t;e.classList.add("s");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("s")},2600)}
function calc(){
  var d=D[di],t=d[3],l='<li><span>'+d[1]+'</span><span>'+d[3]+' ₴</span></li>';
  G.forEach(function(g,gi){g.o.forEach(function(o,oi){if(pick.has(gi+"-"+oi)){t+=o[1];l+='<li><span>+ '+o[0]+'</span><span>'+o[1]+' ₴</span></li>'}})});
  $("#lst").innerHTML=l;$("#tot").textContent=t+" ₴";return t;
}
function build(){
  $("#sel").innerHTML=D.map(function(d,i){return '<option value="'+i+'">'+d[1]+' — '+d[3]+' ₴</option>'}).join("");$("#sel").value=di;
  $("#panel").insertAdjacentHTML("beforeend",G.map(function(g,gi){return '<h3>'+g.t+(g.one?'<small>один варіант</small>':'')+'</h3><div class="opts">'+g.o.map(function(o,oi){return '<button class="opt" data-k="'+gi+"-"+oi+'" data-g="'+gi+'">'+o[0]+'<em>+'+o[1]+' ₴</em></button>'}).join("")+'</div>'}).join(""));
  calc();
}
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-f],[data-i],.opt,#add,#bg,nav a");if(!t)return;
  if(t.dataset.f){cur=t.dataset.f;grid();if(t.classList.contains("chip")==false)$("#menu").scrollIntoView({behavior:"smooth"})}
  else if(t.dataset.i){di=+t.dataset.i;$("#sel").value=di;calc();location.hash="addons";toast("Обрано: "+D[di][1])}
  else if(t.classList.contains("opt")){var k=t.dataset.k,g=G[+t.dataset.g];
    if(pick.has(k)){pick.delete(k)}else{if(g.one)g.o.forEach(function(_,j){pick.delete(t.dataset.g+"-"+j)});pick.add(k)}
    document.querySelectorAll(".opt").forEach(function(b){b.classList.toggle("on",pick.has(b.dataset.k))});calc()}
  else if(t.id=="add"){var ad=[];G.forEach(function(g,gi){g.o.forEach(function(o,oi){if(pick.has(gi+"-"+oi))ad.push(o[0])})});var pr=calc();O.push({n:D[di][1],a:ad.join(", "),p:pr,w:0});PD={};renderPay();toast("«"+D[di][1]+"» додано до замовлення — "+pr+" ₴")}
  else if(t.id=="bg"){$("#hd").classList.toggle("open")}
  else if(t.matches("nav a")){$("#hd").classList.remove("open")}
});
$("#sel").onchange=function(){di=+this.value;calc()};
var K=["home","about","menu","addons","why","contacts"];
function route(first){
  var h=location.hash.slice(1),pg=h=="payment",nf=h&&!pg&&K.indexOf(h)<0,R=document.documentElement;
  R.classList.toggle("pg",pg);R.classList.toggle("nf",nf);$("#hd").classList.toggle("sc",pg||scrollY>60);
  document.title=nf?"404 — Noir & Crema":pg?"Оплата рахунку — Noir & Crema":"Noir & Crema — кав’ярня в Одесі";
  if(nf||pg)return window.scrollTo(0,0);
  var el=document.getElementById(h||"home");if(el)el.scrollIntoView({behavior:first?"auto":"smooth"})
}
window.addEventListener("hashchange",function(){route()});
window.addEventListener("scroll",function(){$("#hd").classList.toggle("sc",scrollY>60||document.documentElement.classList.contains("pg"))},{passive:true});
var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
document.querySelectorAll(".frames .ph").forEach(function(p){if(p.dataset.img)p.style.backgroundImage="url('"+p.dataset.img+"')"});
var O=[],PM="all",SM="eq",NP=2,TIP=10,MT="Картка",PD={};
function amounts(){
  var sub=O.reduce(function(s,o){return s+o.p},0),tot=Math.round(sub*(1+TIP/100)),a,sum=0;
  if(PM=="all")a=[{l:"Весь рахунок",s:sub}];
  else{a=[];for(var i=0;i<NP;i++)a.push({l:"Гість "+(i+1),s:0});
    if(SM=="eq")a.forEach(function(x){x.s=sub/NP});
    else O.forEach(function(o){a[Math.min(o.w||0,NP-1)].s+=o.p})}
  a.forEach(function(x,i){x.t=i<a.length-1?Math.round(x.s*(1+TIP/100)):tot-sum;sum+=x.t});
  return{a:a,sub:sub,tip:tot-sub,tot:tot};
}
function sg(k,items,cur){return '<div class="seg">'+items.map(function(i){return '<button data-p="'+k+'" data-v="'+i[0]+'" class="'+(i[0]==cur?'on':'')+'">'+i[1]+'</button>'}).join("")+'</div>'}
function chips(k,items,cur,f){return '<div class="opts">'+items.map(function(v){return '<button class="chip'+(v==cur?' on':'')+'" data-p="'+k+'" data-v="'+v+'">'+f(v)+'</button>'}).join("")+'</div>'}
function renderPay(){
  var b=$("#payBody");$("#cnt").textContent=O.length||"";
  if(!O.length){b.innerHTML='<div class="panel empty"><h3>Замовлення порожнє</h3><p class="lead">Додайте напої в конструкторі або скористайтеся прикладом, щоб побачити, як працює оплата.</p><a href="#menu" class="btn">До меню</a> <button class="chip" data-p="demo" style="padding:14px 26px">Додати приклад</button></div>';return}
  var r=amounts(),by=PM=="split"&&SM=="by";
  var h='<div class="panel"><h3>Ваше замовлення</h3><ul class="ol">'+O.map(function(o,j){
    var sel=by?'<select data-p="as" data-j="'+j+'">'+Array.apply(0,Array(NP)).map(function(_,i){return '<option value="'+i+'"'+(Math.min(o.w||0,NP-1)==i?' selected':'')+'>Гість '+(i+1)+'</option>'}).join("")+'</select>':'';
    return '<li><span>'+o.n+(o.a?'<small>+ '+o.a+'</small>':'')+'</span><span class="r">'+sel+o.p+' ₴ <button class="x" data-p="rm" data-j="'+j+'" aria-label="Прибрати">×</button></span></li>'}).join("")+'</ul>';
  h+='<h3>Як оплатити</h3>'+sg("mode",[["all","Оплатити весь рахунок"],["split","Розділити рахунок"]],PM);
  if(PM=="split")h+=sg("sm",[["eq","Порівну"],["by","За позиціями"]],SM)+'<h3>Кількість гостей</h3><div class="step"><button data-p="np" data-v="-1" aria-label="Менше">−</button>'+NP+'<button data-p="np" data-v="1" aria-label="Більше">+</button></div>';
  h+='<h3>Чайові</h3>'+chips("tip",[0,5,10,15],TIP,function(v){return v?v+'%':'Без чайових'});
  h+='<h3>Спосіб оплати</h3>'+chips("mt",["Картка","Apple Pay","Google Pay","Готівка"],MT,function(v){return v})+'</div>';
  var due=r.a.filter(function(x,i){return x.t>0}),all=due.every(function(x){return PD[r.a.indexOf(x)]});
  h+='<div class="panel sum"><h3>До сплати</h3><div class="row2"><span>Сума</span><span>'+r.sub+' ₴</span></div><div class="row2"><span>Чайові</span><span>'+r.tip+' ₴</span></div><div class="tot"><span>Разом</span><b>'+r.tot+' ₴</b></div>';
  if(all)h+='<div class="done"><div class="ck">✓</div><h3>Дякуємо!</h3><p>Рахунок на '+r.tot+' ₴ сплачено ('+MT+').</p><button class="btn" data-p="reset">Нове замовлення</button></div>';
  else h+=r.a.map(function(x,i){return '<div class="pr"><span>'+x.l+'<small>'+MT+'</small></span><b>'+x.t+' ₴</b>'+(x.t<=0?'<span class="ok">—</span>':PD[i]?'<span class="ok">✓ Оплачено</span>':'<button class="mini" data-p="pay" data-k="'+i+'">Сплатити</button>')+'</div>'}).join("");
  b.innerHTML=h+'<p class="demo">Демо-режим: реальні платежі не проводяться.</p></div>';
}
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-p]");if(!t||t.tagName=="SELECT")return;
  var a=t.dataset.p,v=t.dataset.v;
  if(a=="pay"){PD[t.dataset.k]=1;toast("Оплату прийнято ✓")}
  else{PD={};
    if(a=="rm")O.splice(+t.dataset.j,1);
    else if(a=="demo")O.push({n:"Раф",a:"Ванільний сироп",p:125,w:0},{n:"Флет вайт",a:"Вівсяне молоко",p:120,w:1},{n:"Лимонад лимон-м’ята",a:"",p:95,w:1});
    else if(a=="mode")PM=v;else if(a=="sm")SM=v;
    else if(a=="np")NP=Math.max(2,Math.min(8,NP+ +v));
    else if(a=="tip")TIP=+v;else if(a=="mt")MT=v;
    else if(a=="reset"){O=[];PM="all";SM="eq";NP=2}}
  renderPay();
});
document.addEventListener("change",function(e){var t=e.target;if(t.dataset&&t.dataset.p=="as"){O[+t.dataset.j].w=+t.value;PD={};renderPay()}});
grid();build();renderPay();route(true);
