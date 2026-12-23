// O fundo e os elementos do destino atravessam o slide anterior em planos separados.
let finishCut=()=>{}
function transitionTo(from,to,forward){
 const dir=forward?1:-1, animations=[], cast=new Set()
 const shared=new Set()
 const out='cubic-bezier(.18,.85,.23,1)', sweep='cubic-bezier(.72,0,.16,1)'
 const find=sel=>to.querySelector(sel)
 const ground=document.createElement('div')
 ground.className='sceneGround'
 ground.style.background=getComputedStyle(to).background
 to.classList.add('transit')
 to.append(ground)
 from.inert=true
 let done=false
 function close(){
   if(done)return
   done=true
   animations.forEach(a=>a.cancel())
   ground.remove()
   from.inert=false
   from.classList.remove('outgoing')
   to.classList.remove('transit')
   finishCut=()=>{}
 }
 finishCut=close
 function play(el,frames,duration,delay=0,easing=out){
   if(!el)return
   const animation=el.animate(frames,{duration,delay,easing,fill:'both'})
   animations.push(animation)
   return animation
 }
 function lead(el,frames,ms,start=0,ease){
   if(!el)return
   cast.add(el)
   play(el,frames,ms,start,ease)
 }
 const none='inset(0% 0% 0% 0% round 0px)'
 const edge=dir>0?'inset(0% 0% 0% 100% round 0px)':'inset(0% 100% 0% 0% round 0px)'
 const diagonal=dir>0?'polygon(125% 0,130% 0,130% 100%,100% 100%)':'polygon(-30% 0,-25% 0,0 100%,-30% 100%)'
 const open='polygon(-25% 0,125% 0,125% 100%,-25% 100%)'
 const masks={
  slash:[diagonal,open],
  lift:['inset(100% 0% 0% 0% round 80px)',none],
  spine:['inset(0% 49.99% 0% 49.99% round 18px)',none],
  lens:['circle(0% at 73% 48%)','circle(110% at 73% 48%)'],
  panel:[edge,none],
  letterbox:['inset(50% 0% 50% 0% round 0px)',none],
  card:['inset(50% 12% 50% 72% round 100px)',none]
 }
 let mask='panel',wait=0,reading=335,tail=485
 const first=to.querySelector(':scope > h2,:scope > .copy,:scope > .intro')
 const box=el=>el.getBoundingClientRect()
 // Relaciona as posições medidas na janela ao espaço de desenho de 1600 × 900.
 function bridge(target,source,ms=740){
   if(!target||!source)return false
   const a=box(source),b=box(target),s=box(deck).width/1600
   if(!a.width||!b.width)return false
   const x=(a.left+a.width/2-b.left-b.width/2)/s,y=(a.top+a.height/2-b.top-b.height/2)/s
   shared.add(source)
   const zoom=Math.min(1.25,a.width/b.width,a.height/b.height)
   const ratio=Math.max(.32,zoom)
   lead(target,[
    {translate:x+'px '+y+'px',scale:ratio+' '+ratio,clipPath:'inset(0 round 12px)'},
    {translate:'0px 0px',scale:'1 1',clipPath:'inset(0 round 0px)'}
   ],ms,45,'cubic-bezier(.52,.02,.12,1)')
   play(source,[{opacity:1},{opacity:0}],110,30)
   return true
 }
 const fold=(el,angle=65)=>lead(el,[{transform:'perspective(1400px) rotateY('+dir*angle+'deg) translateZ(-340px)',clipPath:edge},{transform:getComputedStyle(el).transform,clipPath:none}],740,65)
 const take=(el,dx,dy,deg=0,ms=700)=>lead(el,[{translate:dir*dx+'px '+dy+'px',rotate:dir*deg+'deg',scale:'.86'},{translate:'0px 0px',rotate:'0deg',scale:'1'}],ms,0)
 if(to.matches('.divider')){
   const icon=find('.objeto'),id=+to.dataset.idx%8
   mask=['lens','slash','card','lens','letterbox','card','lift','slash'][id]
   wait=55;reading=320
   const [x,y,r]=[[780,-235,-40],[410,-850,25],[810,170,17],[670,690,45],[-150,-850,-24],[220,825,-18],[-40,-850,9],[780,20,-26]][id]
   lead(icon,[{translate:dir*x+'px '+y+'px',rotate:dir*r+'deg',scale:'.54'},
    {translate:'0px 0px',rotate:'0deg',scale:'1'}],820,0,'cubic-bezier(.27,.78,.15,1)')
   lead(first,[{clipPath:'inset(0 100% 0 0)',translate:'-52px 0'},{clipPath:none,translate:'0px 0px'}],515,320)
 }else if(to.matches('.journey')){
   mask='panel'
   reading=245
 }else if(to.matches('.identity')){
   mask='spine';wait=95;reading=315
   lead(find('.testtype'),[{translate:'320px 0',opacity:0},{translate:'0px 0px',opacity:.47}],900,55)
 }else if(find('.sheets')){
   mask='slash';wait=58
   take(find('.sheets'),610,-180,12)
 }else if(to.matches('.demo')){
   mask='card';wait=80
   if(!bridge(find('.mac'),from.querySelector('.opened .destination')||from.querySelector('.searchbox')))fold(find('.mac'))
 }else if(to.matches('.search')){
   mask='lens'
   const engine=find('.engine')
   if(!bridge(engine,from.querySelector('.web')))lead(engine,[{clipPath:'inset(0 49.9% 82% 49.9% round 60px)'},{clipPath:'inset(0 0 82% 0 round 42px)',offset:.56},{clipPath:none}],720,115)
 }else if(to.matches('.awareness')){
   mask='panel';wait=100
   fold(find('.sourcebook'),-84)
 }else if(to.matches('.local')){
   mask='lens';wait=55
   if(!bridge(find('.business'),from.querySelector('.objeto')))take(find('.business'),680,130,12)
 }else if(to.matches('.igdemo,.ref,.sample,.whats,.bot,.linkedin')){
   const device=find('.phone,.movie,.chat,.post')
   mask=to.matches('.sample,.bot,.igdemo')?'card':to.matches('.linkedin')?'slash':'letterbox'
   wait=58
   const source=from.querySelector('.phone,.movie,.chat,.objeto,.adapt article:last-child,.network article:last-child .icon')
   if(!bridge(device,source))take(device,710,135,13)
 }else if(to.matches('.fees')){
   mask='lift';wait=20
   lead(find('.items'),[{clipPath:'inset(0 0 100% 0)'},{clipPath:none}],590,190)
 }else if(to.matches('.offer')){
   mask='slash';wait=68;reading=350
   const price=find('.anchor del')
   if(price&&from.querySelector('.sum.unveil span')){
     cast.add(first)
     price.style.display='inline-block'
     bridge(price,from.querySelector('.sum span'),790)
     play(price,[{color:'#1e544b'},{color:'#c3c9c6'}],390,160)
     play(find('h2'),[{clipPath:edge},{clipPath:none}],420,415)
     play(find('.anchor'),[{color:'transparent'},{color:'#c3c9c6'}],300,455)
   }
 }else if(to.matches('.thanks')){
   mask='slash';wait=58
   take(find('.studio'),840,-480,24,930)
   lead(find('.depth'),[{clipPath:'inset(0 0 100% 0)'},{clipPath:none}],460,340)
 }else if(to.matches('.agenda,.cover')){
   mask='spine'
   if(find('.sculpt'))take(find('.sculpt'),770,10,12)
 }else{
   const group=find('.trio,.duo,.editor')
   mask=to.matches('.network,.adapt,.terms')?'spine':to.matches('.metrics,.media,.timeline')?'lift':'letterbox'
   if(group){
    cast.add(group)
    const panels=Array.from(group.children)
    panels.forEach((item,i)=>{
     const pair=panels.length===2,side=i===0?-1:1
     const entry=pair?{translate:side*dir*660+'px 0',clipPath:side===1?edge:'inset(0 100% 0 0)'}:
      {translate:'0 '+(i%2===0?520:-680)+'px',clipPath:'inset(48% 0 48% 0)'}
     play(item,[entry,{translate:'0px 0px',clipPath:none}],pair?640:710,pair?110:80)
    })
   }
 }
 const [start,end]=masks[mask]
 play(ground,[{clipPath:start},{clipPath:end}],tail,wait,sweep)
 // O texto sai em conjunto. O cabeçalho e a paginação permanecem fixos.
 const vertical=mask==='lift'||mask==='letterbox'
 for(const part of from.children){
   if(shared.has(part)||part.matches('.sceneGround'))continue
   const exit=vertical?'inset(0 0 100% 0)':dir===1?'inset(0 100% 0 0)':'inset(0 0 0 100%)'
   const target=part.matches('.papers,.objeto,.sculpt,.phone,.movie,.mac,.studio,.sourcebook,.post,.chat,.business')
   const frames=target?
    [{scale:1,opacity:1},{scale:.69,opacity:0,translate:(-dir*180)+'px 0'}]:
    [{clipPath:'inset(0 -15% -12% -15%)',translate:'0px 0px'},{clipPath:exit,translate:vertical?'0 -88px':(-dir*116)+'px 0'}]
   play(part,frames,part.matches('aside')?165:295,0,'cubic-bezier(.55,0,.32,1)')
 }
 if(from.matches('.white')!==to.matches('.white')){
   const ink=from.matches('.white')?'#101114':'white'
   for(const bar of [deck.querySelector('header'),deck.querySelector('footer')]){
     play(bar,[{color:ink},{color:getComputedStyle(bar).color}],140,wait+235)
   }
 }
 for(const el of Array.from(to.children)){
   if(el===ground||cast.has(el))continue
   const main=el===first,sign=dir*(mask==='lift'?0:1)
   play(el,[{translate:sign*(main?90:36)+'px '+(mask==='lift'?75:22)+'px',opacity:0,filter:main?'blur(9px)':'blur(0px)'},
    {translate:'0px 0px',opacity:1,filter:'blur(0px)'}],main?470:380,reading+(main?0:65))
 }
 Promise.allSettled(animations.map(a=>a.finished)).then(close)
}
