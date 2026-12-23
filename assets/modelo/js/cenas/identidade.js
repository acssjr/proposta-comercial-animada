// Parede de assinaturas em movimento, desenhada em SVG com o nome da cliente.
cena('identidade',()=>{
// Cada desenho usa coordenadas próprias numa prancheta de 360 × 154.
const studyBoard=$('.testtype')
const studyInk=(font,size,word,x=180,y=92,tracking=0,extra='')=>
 '<text text-anchor="middle" x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+size+'" letter-spacing="'+tracking+'" '+extra+'>'+word+'</text>'
function signatureStudies(){
 const t=studyInk, a='Saans',b='bodoni-moda',c='great-vibes',d='bebas-neue',e='fraunces',f='caveat',g='syncopate'
 const stroke=(path,w=4)=>'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'" d="'+path+'"/>'
 const solid=path=>'<path fill-rule="evenodd" d="'+path+'"/>'
 const radial=(n,element)=>Array.from({length:n},(_,i)=>'<g transform="rotate('+i*360/n+')">'+element+'</g>').join('')
 const sun='<circle cy="-14" r="8"/>'
 const symbols=[
  stroke('M12-20C-6-38-32-16-7-2L5 5C25 17 2 37-17 19M-21-6C-33 18-5 24 4 4L9-7C17-24 36-3 19 14',3.7),
  solid('M-28 21V-9L-15-21V9L-5-1V-18L10-31V-7L27-24V-4L2 21Z'),
  radial(6,'<ellipse cy="-14" rx="9" ry="16"/>')+'<circle r="6" fill="var(--paper)"/>',
  stroke('M-25 23V0A25 25 0 0 1 25 0V23M-17 23V0A17 17 0 0 1 17 0V23M-9 23V0A9 9 0 0 1 9 0V23',3),
  solid('M-26 21Q-26-4 0-4Q0 21-26 21M2-5Q2-29 26-29Q26-5 2-5M2-3Q26-3 26 21Q2 21 2-3M-26-29Q-2-29-2-5Q-26-5-26-29'),
  stroke('M-18-24V24H7C28 24 28 0 7 0H-6C-15 0-15-16-6-16H10M-18-24H9Q30-24 16-5',5),
  radial(12,'<rect y="-30" x="-3" width="6" height="21" rx="3"/>'),
  stroke('M-29 5C-4-35 0 35 28-6M-29 16C-4-24 0 46 28 5',5)+sun,
  radial(3,'<ellipse rx="11" ry="21" cy="-9" fill="none" stroke="currentColor" stroke-width="3"/>'),
  solid('M0-31Q2-2 29 0Q2 2 0 31Q-2 2-29 0Q-2-2 0-31')+stroke('M-22-20Q0-34 22-20M-22 20Q0 34 22 20',2),
  solid('M-26 24V11H-11V-4H4V-19H-5L9-31 26-19H17V24Z'),
  stroke('M-24 0C-24-36 24-36 24 0C24 36-24 36-24 0M0-26C-26 1 26-1 0 26M0-26C26 1-26-1 0 26',2.7)
 ]
 // Tintas, símbolo e desenho da assinatura em cada direção visual.
 const styles=[
 ['efe5d5','422318',b,36,-1.7],['174cca','e5f4ff',a,32,-1.8],['f6a9bf','901142',e,35,-1.6],['172e28','e9c582',g,19,0],
 ['c9ddae','133f35',a,38,-2],['35243b','ffe0be',b,32,-1.5],['302290','f3fc76',g,21,-.5],['bd411c','fff4d8',e,29,-1.6],
 ['1e3946','c1e5e1',c,39,0],['e7def8','442351',b,32,-1.6],['15392d','f7b637',d,42,1.4],['fbf6ea','664230',a,31,-1.5],
 ['532f22','f7cb96',e,30,-1.2],['bfdbf6','07245d',g,21,-.7],['b82150','ffe6d7',a,32,-1.2],['f5ebd9','304635',b,35,-2],
 ['0f463d','e6ecbe',f,40,0],['f0d5bb','451c35',c,39,0],['e6ef7a','231a6d',a,32,-1.5],['ffcfb1','67250f',b,34,-1.4],
 ['d6e6e2','123a3b',g,20,-.5],['49286b','eed2ff',e,32,-2],['e7ab40','1a3328',a,33,-2],['38281d','f6e9d6',d,38,1]
 ]
 // Nomes longos encolhem para caber na prancheta.
 const ajuste=Math.min(1,15/proposta.cliente.length)
 return styles.map(([paper,ink,font,size,spacing],i)=>{
  const side=i%2===(i<12?1:0), x=side?218:180
  const name=esc(font===g?proposta.cliente.toUpperCase():[4,14,18].includes(i)?proposta.cliente.toLowerCase():proposta.cliente)
  const symbol='<g style="--paper:#'+paper+'" transform="translate('+(side?'54 77':'180 42')+') scale('+(side?1.06:.79)+')">'+symbols[i%12]+'</g>'
  const lettering=t(font,size*ajuste,name,x,side?77:font===c?99:104,spacing,font===a?'font-weight="700"':'')
  const line=t(a,15*Math.min(1,24/proposta.assinatura.length),esc(proposta.assinatura),x,side?104:134,.75)
  return [paper,ink,symbol+lettering+line]
 })
}
const signatures=signatureStudies()
return {entrar(){
 if(studyBoard.children.length)return
 studyBoard.innerHTML=[[0,4,5,3,8,7],[9,1,11,2,6,10]].map(row=>{
   const strip=row.map(i=>{
    const [paper,ink,shape]=signatures[i]
    return '<svg viewBox="0 0 360 154" style="background:#'+paper+';color:#'+ink+'" fill="currentColor">'+shape+'</svg>'
   }).join('')
   return '<div>'+strip+strip+'</div>'
 }).join('')
}}
})
