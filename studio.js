const fit=$('#fit'), picks=[1,2], sizes=['',''],ids=[1,4,2,5]
fit.innerHTML=`<div class="room"><div id="doll" role="img"></div><span class="stamp">YOS FIT STUDIO</span><button class="shuffle" aria-label="Другой образ" onclick="mix()">Перемешать</button></div>
<div class="wardrobe"><h2>FIT ROOM</h2><p>Выбери худи и брюки на вешалке.</p>
<div class="rack">${ids.map((n,k)=>`<button aria-label="${products[n].name}, ${products[n].color}" onclick="wear(${k})" data-piece="${k}" draggable="true" style="--pos:${k*100/3}%"><span></span></button>`).join('')}</div>
${[0,1].map(k=>`<div class="piece"><div><button class="linkProduct" onclick="product(picks[${k}])"></button><small></small></div><div class="measure">${['XS','S','M','L'].map(s=>`<button aria-pressed="false" onclick="chooseSize(${k},this)">${s}</button>`).join('')}</div></div>`).join('')}
<div id="hint" role="status"></div><button id="complete" onclick="completeLook()" class="cta">Весь образ в корзину · 530 BYN</button><small>Визуализация образа с помощью ИИ. Нажми на название вещи, чтобы увидеть фото YOS.</small></div>`
const doll=$('#doll'),room=$('.room'),pieces=all('.rack button')
function outfit(){
 doll.style.backgroundPosition=(picks[0]===1?'0%':'100%')+' '+(picks[1]===2?'0%':'100%')
 doll.setAttribute('aria-label',picks.map(i=>products[i].name+' '+products[i].color).join(', '))
 pieces.forEach((b,k)=>b.setAttribute('aria-pressed',picks.includes(ids[k])))
 picks.forEach((id,k)=>{
 let p=products[id],node=all('.piece')[k]
 node.querySelector('button').textContent=p.name
 node.querySelector('small').textContent=p.color+' · '+p.price+' BYN'
 })
 $('#complete').textContent='Весь образ в корзину · '+picks.reduce((v,n)=>v+products[n].price,0)+' BYN'
}
function wear(k){
 const slot=k>>1
 if(picks[slot]===ids[k])return
 picks[slot]=ids[k];outfit()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 doll.animate([{filter:'brightness(1.7)'},{filter:'brightness(1)'}],{duration:280})
 pieces[k].animate([{transform:'rotate(0)'},{transform:'rotate(9deg)'},{transform:'rotate(-5deg)'},{transform:'rotate(0)'}],{duration:510})
 }
}
function mix(){
 let a=(picks[0]===4?1:0)+(picks[1]===5?2:0)
 a=(a+1+Math.floor(Math.random()*3))%4;wear(a%2);wear(2+(a>>1))
}
pieces.forEach((b,k)=>b.ondragstart=e=>{e.dataTransfer.setData('text/plain',String(k));room.classList.add('target')})
fit.ondragend=()=>room.classList.remove('target')
room.ondragover=e=>e.preventDefault()
room.ondrop=e=>{e.preventDefault();let k=e.dataTransfer.getData('text/plain');if(/^[0-3]$/.test(k))wear(+k)}
function chooseSize(k,btn){
 sizes[k]=btn.textContent
 btn.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('#hint').textContent=''
}
function completeLook(){
 if(sizes.includes('')){$('#hint').textContent='Выбери размер '+(!sizes[0]&&!sizes[1]?'худи и брюк':!sizes[0]?'худи':'брюк');return}
 picks.forEach((i,k)=>{let s=sizes[k],item=bag.find(b=>b.i===i&&b.s===s);if(item)item.q++;else bag.push({i,s,q:1})})
 basket()
}
outfit()
const film=document.createElement('video'),toggle=document.createElement('button'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
film.defaultMuted=film.muted=film.loop=film.playsInline=true
film.preload=reduce.matches?'none':'auto'
film.src='hero.mp4'
film.setAttribute('aria-hidden','true')
$('#photos').append(film)
toggle.className='pause'
$('#top').append(toggle)
let stopped=reduce.matches,onscreen=true
function playback(){
 toggle.hidden=current!==0
 const run=!stopped&&current===0&&onscreen&&!document.hidden
 if(run)film.play().catch(e=>{if(e.name==='NotAllowedError'){stopped=true;playback()}})
 else film.pause()
 toggle.textContent=stopped?'▶':'Ⅱ'
 toggle.setAttribute('aria-label',stopped?'Воспроизвести видео':'Приостановить видео')
 film.classList.toggle('show',current===0&&film.readyState>=2)
}
film.onplaying=()=>film.classList.toggle('show',current===0)
film.onerror=()=>{toggle.style.display='none';film.remove()}
toggle.onclick=()=>{stopped=!stopped;playback()}
document.addEventListener('visibilitychange',playback)
new MutationObserver(playback).observe($('#num'),{childList:true})
new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;playback()}).observe($('#top'))
playback()
