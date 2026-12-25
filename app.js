const products=[
{id:'kostyum-model-213-karmelanzh',name:'Костюм 213',en:'THE EVERYDAY SET',category:'Костюмы',color:'Кармеланж',hex:'#bcbcb8',price:480,group:'213'},
{id:'hudi-zip-model-144-krasnij',name:'Худи Zip 144',en:'THE STATEMENT ZIP',category:'Худи',color:'Красный',hex:'#8d2428',price:310,group:'144'},
{id:'dzhoggeri-model-205-karmelanzh',name:'Джоггеры 205',en:'ROOM TO MOVE',category:'Брюки',color:'Кармеланж',hex:'#bcbcb8',price:220,group:'pants'},
{id:'kostyum-model-213-chernij',name:'Костюм 213',en:'AFTER HOURS',category:'Костюмы',color:'Чёрный',hex:'#242424',price:480,group:'213'},
{id:'hudi-zip-model-144-chernij',name:'Худи Zip 144',en:'THE ESSENTIAL ZIP',category:'Худи',color:'Чёрный',hex:'#242424',price:310,group:'144'},
{id:'dzhoggeri-model-164-chernij',name:'Джоггеры 164',en:'OFF DUTY',category:'Брюки',color:'Чёрный',hex:'#242424',price:220,group:'pants'}];
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const names=['OFF DUTY','DAY OFF','ALL BLACK'],files=['cherry','gray','black'],looks=[[1,5],[0,2],[3,4,5]]
const photo=i=>'images/'+products[i].id+'-0.jpg'
$('.tape div').innerHTML='YOS DESIGN<b>✳</b>OFF DUTY<b>✳</b>MINSK, BY<b>✳</b>CITY COLLECTION<b>✳</b>'.repeat(8)
let current=0
function slide(i){
 current=(i+3)%3
 $('#title').innerHTML=names[current].replace(' ','<br>')
 $('#num').textContent='0'+(current+1)+' / 03'
 all('.switch button,#photos img').forEach((el,k)=>el.classList.toggle('active',k%3===current))
 $('.star').style.display=current===0?'block':'none'
}
all('.switch button').forEach((b,i)=>b.onclick=()=>slide(i))
let x,y
$('#top').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
$('#top').ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>Math.max(50,Math.abs(y-e.changedTouches[0].clientY)))slide(current+Math.sign(dx))}
slide(0)
function scene(i){
 $('#frame').src=files[i]+'.webp'
 $('#caption').textContent=names[i]
 $('#hot').onclick=()=>panel('<h3>В стиле '+names[i]+'</h3>'+looks[i].map(j=>line(j)).join(''))
 $('#tabs').innerHTML=names.map((n,j)=>'<button class="'+(i===j?'active':'')+'" onclick="scene('+j+')">'+n+'</button>').join('')
}
scene(1)
let fav=[],bag=[],cat='Все'
try{[fav,bag]=JSON.parse(localStorage.yosCity||'[[],[]]')}catch{}
function sync(){
 try{localStorage.yosCity=JSON.stringify([fav,bag])}catch{}
 $('#count').textContent=bag.reduce((a,b)=>a+b.q,0)
 $('#dot').classList.toggle('on',fav.length>0)
}
function render(c=cat){
 cat=c;sync()
 $('#filters').innerHTML=['Все','Худи','Брюки','Костюмы'].map(n=>`<button onclick="render('${n}')" class="${cat===n?'active':''}">${n}</button>`).join('')
 $('#grid').innerHTML=products.map((p,i)=>c==='Все'||p.category===c?`<article><button onclick="product(${i})"><span class="pic"><img loading="lazy" src="${photo(i)}" alt="${p.color}"></span><span class="between"><strong>${p.name}</strong> ${p.price} BYN</span><small>${p.color}</small></button><button class="love ${fav.includes(i)?'liked':''}" aria-label="В избранное" aria-pressed="${fav.includes(i)}" onclick="like(${i})"><svg><use href="#heart"/></svg></button></article>`:'').join('')
}
render()
function like(i){fav=fav.includes(i)?fav.filter(j=>i!==j):[...fav,i];render()}
const modal=$('#drawer')
function panel(html){
 $('#inside').innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 all('#inside a').forEach(a=>a.onclick=()=>modal.close())
}
modal.onclick=e=>{if(e.clientX<modal.getBoundingClientRect().left)modal.close()}
function line(i,more=''){
 const p=products[i]
 return `<div class="row"><button onclick="product(${i})"><img src="${photo(i)}" alt="${p.name}"></button><div><button onclick="product(${i})">${p.name} · ${p.price} BYN</button><small>${p.color}</small>${more}</div></div>`
}
function saved(){panel('<h3>Избранное</h3>'+(fav.length?fav.map(i=>line(i,`<button onclick="like(${i});saved()">Убрать</button>`)).join(''):'<p>Нажми на сердечко у понравившейся вещи.</p>')+'<a class="cta" href="#shop">В каталог</a>')}
let size=''
function product(i){
 const p=products[i];size=''
 panel(`<img class="big" src="${photo(i)}" alt="${p.name}"><h3 class="between">${p.name} <span>${p.price} BYN</span></h3><small>${p.color} · Выбери размер</small><div class="sizes">${['XS','S','M','L'].map(s=>`<button onclick="size='${s}';all('.sizes button').forEach(b=>b.classList.toggle('active',b===this));$('#warn').hidden=true">${s}</button>`).join('')}</div><p hidden id="warn" role="alert">Сначала выбери размер</p><button class="cta" onclick="add(${i})">В корзину</button><button onclick="like(${i});this.textContent=fav.includes(${i})?'Убрать из избранного':'В избранное'">${fav.includes(i)?'Убрать из избранного':'В избранное'}</button><small>Демо-витрина. Размеры и наличие уточняй на yos.by.</small>`)
}
function add(i){
 if(!size){$('#warn').hidden=false;return}
 let item=bag.find(b=>b.i===i&&b.s===size)
 if(item)item.q++;else bag.push({i,s:size,q:1})
 basket()
}
function adjust(j,n){bag[j].q+=n;bag=bag.filter(b=>b.q>0);basket()}
function basket(){
 sync()
 panel('<h3>Корзина</h3>'+(bag.length?bag.map(({i,s,q},j)=>line(i,`${s} &nbsp; <button onclick="adjust(${j},-1)">−</button> ${q} <button onclick="adjust(${j},1)">+</button><button onclick="adjust(${j},-${q})">Убрать</button>`)).join('')+`<h3>Итого ${bag.reduce((a,b)=>a+products[b.i].price*b.q,0)} BYN</h3><small>Демо-корзина, без оформления заказа. На сайте бренда товары нужно выбрать заново.</small><a class="cta" href="https://yos.by/" target="_blank" rel="noopener">Перейти на yos.by</a>`:'<p>В корзине пока пусто.</p>')+'<a href="#shop">В каталог</a>')
}
