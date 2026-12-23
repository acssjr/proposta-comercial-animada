function connect(yes){
 live=yes;$('#jump').disabled=yes;$('#status').classList.toggle('live',yes)
 $('#status').textContent=yes?'● Sincronizado':'Modo manual'
 $('#launch').textContent=yes?'Mostrar slides ↗':'Abrir apresentação ↗'
}
$('#launch').onclick=()=>{
 if(live&&win&&!win.closed){win.focus();return}
 win=window.open('./'+arquivo+'#monitor','_blank','popup,width=1280,height=800')
 $('#status').textContent=win?'Conectando…':'Janela bloqueada · modo manual'
 setTimeout(()=>{if(!live&&win)connect(false)},5500)
}
addEventListener('message',e=>{
 if(!win||e.source!==win||e.data?.type!=='proposta-slide'||!slides[e.data.index])return
 if(!live)connect(true)
 draw(e.data.index,e.data.step)
})
function navigate(key){
 if(live&&win&&!win.closed)win.postMessage({type:'proposta-control',key},'*')
 else{connect(false);draw(key==='home'?0:pos+key)}
}
$('#prev').onclick=()=>navigate(-1);$('#forward').onclick=()=>navigate(1)
addEventListener('keydown',e=>{
 if(document.querySelector('dialog').open||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.matches('select'))return
 if(['ArrowRight','ArrowLeft','Home'].includes(e.key)){e.preventDefault();navigate(e.key==='Home'?'home':e.key==='ArrowRight'?1:-1)}
})
$('#sources').onclick=()=>study(true)
function scale(n){zoom=Math.max(.85,Math.min(1.55,zoom+n));$('article').style.setProperty('--scale',zoom)}
$('#plus').onclick=()=>scale(.1);$('#minus').onclick=()=>scale(-.1)
$('#timer').onclick=()=>{if(start){offset+=Date.now()-start;start=null}else start=Date.now();tick()}
function tick(){
 if(live&&win.closed)connect(false)
 const seconds=Math.floor((offset+(start?Date.now()-start:0))/1000)
 $('#timer').textContent=(start?'Ⅱ ':'▶ ')+pad(Math.floor(seconds/60))+':'+pad(seconds%60)
}
setInterval(tick,500);draw(0)
