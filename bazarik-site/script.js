var P=[
["Зимние шины 215/65 R16","Шинторг","❄️","#3b6fd8","#8fd0ff",6067,10022,"4,9","1 340",37,"4 ноября","ШИПОВАННЫЕ"],
["Краска для мебели без запаха","Колорик","🎨","#e9d5b8","#f3a35c",376,1118,"4,9","1 469",65,"5 ноября","ВОДОСТОЙКАЯ"],
["Комплект материнской платы","Техно-Юг","🖥️","#7a0f1d","#e03a3a",3305,12692,"5","9",73,"16 ноября","СКИДКИ БЕЗ ГРАНИЦ"],
["Грим театральный профессиональный","Блеск","🎭","#cfe3f2","#f5a6c4",687,1682,"4,8","28 032",57,"6 ноября",""],
["Краска для мебели белая","МастерДом","🪣","#e7e7e2","#b9b4a6",1330,3105,"4,9","8 782",55,"4 ноября","БЕЗ ЗАПАХА"],
["Мини-ПК для дома и офиса","Нордкомп","💻","#1e3a5f","#4aa3ff",5595,8592,"5","13",32,"16 ноября","МОЩНЫЙ"],
["Краска моющаяся для стен","Малярка","🏠","#e8dcf7","#b07cf0",751,1242,"4,8","3 210",37,"4 ноября","МОЮЩАЯСЯ"],
["Бутсы футбольные с шипами","Спортлайн","⚽","#1b1b24","#ff5a36",874,3294,"4,7","5 102",72,"5 ноября","ПРОВЕРЕНО НА ПОЛЯХ"],
["Краска для мебели пыльная роза","Тон-Тон","🌸","#d8b5b5","#f3dede",695,1980,"4,9","2 004",63,"16 ноября","БЫСТРО СОХНЕТ"],
["Краска для стен и обоев 4,2 кг","Колер+","🖌️","#f0ece6","#c9bfae",2038,3100,"4,8","7 650",32,"6 ноября","ДЛЯ СТЕН"],
["Антинакипин спрей","ЧистоДом","🧴","#cfe9ff","#7a2cf0",297,387,"4,9","12 340",20,"4 ноября","БЕЗ ЕДКОГО ЗАПАХА"],
["Краска для декора 400 г","Тинтура","🪑","#2a2f2b","#8a7a5a",607,2100,"4,9","980",70,"5 ноября","ЛЕГКО МОЕТСЯ"]
];
var g=document.getElementById("g"),cart=0,items={},sel=null;
function fmt(x){return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")}
function render(list){
  g.innerHTML=list.map(function(p,i){return '<article class="card" data-i="'+P.indexOf(p)+'"><div class="img" style="background:linear-gradient(150deg,'+p[3]+','+p[4]+')"><span class="t">'+p[11]+'</span>'+p[2]+'<button class="fav" aria-label="В избранное">♡</button><div class="tags"><span class="tag">−'+p[9]+'%</span><span class="tag g">ХОРОШАЯ ЦЕНА</span></div></div><div class="price">'+fmt(p[5])+' ₽<s>'+fmt(p[6])+' ₽</s></div><div class="name"><b>'+p[1]+'</b> / '+p[0]+'</div><div class="rate"><span>★</span> '+p[7]+' · '+p[8]+' оценок</div><button class="buy">🛒 '+p[10]+'</button></article>'}).join("");
}
render(P);sync();
g.addEventListener("click",function(e){
  var t=e.target,c=t.closest(".card");
  if(t.classList.contains("fav")){t.classList.toggle("on");t.textContent=t.classList.contains("on")?"♥":"♡";return}
  if(t.classList.contains("buy")){var id=c.dataset.i;if(items[id])delete items[id];else items[id]=1;sync()}
});
function sync(){
  document.getElementById("n").textContent=Object.keys(items).length;
  g.querySelectorAll(".card").forEach(function(c){var b=c.querySelector(".buy"),on=!!items[c.dataset.i];b.classList.toggle("in",on);b.textContent=on?"В корзине":"🛒 "+P[c.dataset.i][10]});
}
document.getElementById("q").addEventListener("input",function(e){
  var s=e.target.value.toLowerCase();
  render(P.filter(function(p){return (p[0]+" "+p[1]).toLowerCase().indexOf(s)>-1}));sync();
});

var ov=document.getElementById("ov"),sh=document.getElementById("sh");
function open_(h){sh.innerHTML='<button class="x" aria-label="Закрыть" onclick="close_()">×</button>'+h;ov.classList.add("show")}
function close_(){ov.classList.remove("show")}
ov.addEventListener("click",function(e){if(e.target===ov)close_()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close_()});
function act(el,f){el.addEventListener("click",f);el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})}

/* Пункты выдачи — примерное расположение в Переславле-Залесском */
var D=[["Центр","рядом с Красной площадью",56.7387,38.8540],["Ростовская сторона","север города",56.7440,38.8480],["Вокзальный район","юг города",56.7315,38.8545],["Рыбная слобода","у озера, северо-восток",56.7470,38.8650],["Западный район","запад города",56.7370,38.8320],["Заречье","юго-восток, у озера",56.7250,38.8680]];
function xy(p){return[(p[3]-38.80)/0.12*400,(56.775-p[2])/0.07*300]}
function mapHtml(){
  var pins=D.map(function(p,i){var c=xy(p);return '<g class="pin'+(sel===i?" sel":"")+'" data-i="'+i+'" tabindex="0" role="button" aria-label="'+p[0]+'"><circle cx="'+c[0]+'" cy="'+c[1]+'" r="9"/><text x="'+c[0]+'" y="'+(c[1]+3)+'">'+(i+1)+'</text></g>'}).join("");
  var list=D.map(function(p,i){return '<button class="pt'+(sel===i?" sel":"")+'" data-i="'+i+'"><span><b>'+(i+1)+'. Пункт выдачи: '+p[0]+'</b><small>'+p[1]+'</small></span><a href="https://www.google.com/maps/search/?api=1&query='+p[2]+','+p[3]+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">Google Карты</a></button>'}).join("");
  return '<h2>Пункты выдачи — Переславль-Залесский</h2><svg class="map" viewBox="0 0 400 300" role="img" aria-label="Схема города"><rect width="400" height="300" fill="#e8ecdf"/><path d="M300 0C270 60 262 120 275 190C285 250 300 290 330 300L400 300L400 0Z" fill="#9fcdf0"/><path d="M268 150C230 140 200 170 170 160S80 190 0 210" fill="none" stroke="#9fcdf0" stroke-width="5"/><g stroke="#fff" stroke-width="4" fill="none"><path d="M0 120L180 156L270 110"/><path d="M180 0L179 156L200 300"/><path d="M60 300L179 156L260 40"/><path d="M0 250L120 200L179 156"/></g><text x="335" y="150" fill="#2a6a9a" font-size="12" font-weight="700">оз. Плещеево</text>'+pins+'</svg><p class="note">Схема с примерным расположением пунктов. Нажмите на метку или на пункт в списке.</p><div class="pts">'+list+'</div><button class="pay" id="ok" '+(sel===null?"disabled style=\"opacity:.5\"":"")+'>Выбрать этот пункт</button>'
}
function showMap(){
  open_(mapHtml());
  sh.querySelectorAll(".pin,.pt").forEach(function(e){e.addEventListener("click",function(){sel=+e.dataset.i;showMap()})});
  sh.querySelectorAll(".pin").forEach(function(e){e.addEventListener("keydown",function(ev){if(ev.key==="Enter"){sel=+e.dataset.i;showMap()}})});
  var ok=document.getElementById("ok");ok.addEventListener("click",function(){if(sel!==null){document.getElementById("aLbl").textContent=D[sel][0];close_()}});
}
act(document.getElementById("bAddr"),showMap);

/* Корзина */
function showCart(){
  var ids=Object.keys(items),sum=0;
  var rows=ids.map(function(i){var p=P[i];sum+=p[5];return '<div class="row"><div class="th" style="background:linear-gradient(150deg,'+p[3]+','+p[4]+')">'+p[2]+'</div><div class="i"><b>'+p[0]+'</b>'+fmt(p[5])+' ₽</div><button class="rm" aria-label="Убрать" data-i="'+i+'">×</button></div>'}).join("");
  var addr=sel===null?'<button class="lnk" id="pickAddr">Выбрать пункт выдачи</button>':'<p class="note">Пункт выдачи: '+D[sel][0]+'</p>';
  open_('<h2>Корзина</h2>'+(ids.length?rows+'<div class="tot"><span>Итого</span><span>'+fmt(sum)+' ₽</span></div>'+addr+'<button class="lnk" id="payLink">Ссылка на оплату</button><button class="pay" id="topup">Пополните, чтобы заказать</button>':'<div class="empty">В корзине пока пусто</div>'));
  sh.querySelectorAll(".rm").forEach(function(b){b.addEventListener("click",function(){delete items[b.dataset.i];sync();showCart()})});
  var pa=document.getElementById("pickAddr");if(pa)pa.addEventListener("click",showMap);
  ["payLink","topup"].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener("click",warn)});
}
act(document.getElementById("bCart"),showCart);

/* Проверка фишинга */
function warn(){
  open_('<h2>Внимание</h2><p style="font-size:17px;margin:0 0 6px">Это проверка фишингового сайта, не ведитесь на такое никогда!</p><button class="pay" id="phOk">ОК</button>');
  sh.querySelector(".x").style.display="none";
  document.getElementById("phOk").addEventListener("click",function(){
    close_();document.getElementById("q").value="";render(P);sync();window.scrollTo({top:0});
  });
}
