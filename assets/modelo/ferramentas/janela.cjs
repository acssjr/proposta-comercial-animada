// Controla o Chrome ou o Edge já instalado, sem pacotes. Requer Node 22 ou mais novo.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {navegador}=require('./projeto.cjs')
const espera=ms=>new Promise(r=>setTimeout(r,ms))
module.exports=async function abrir(arquivo,{largura=1600,altura=900,semMovimento=true,escala=1}={}){
 const perfil=fs.mkdtempSync(path.join(os.tmpdir(),'proposta-'))
 const proc=spawn(navegador(),['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,'--no-first-run','--hide-scrollbars','--disable-extensions','about:blank'],{stdio:'ignore'})
 const porta=path.join(perfil,'DevToolsActivePort')
 for(let i=0;i<150&&!(fs.existsSync(porta)&&fs.readFileSync(porta,'utf8').includes('\n'));i++)await espera(100)
 const base='http://127.0.0.1:'+fs.readFileSync(porta,'utf8').split('\n')[0]
 const alvo=(await (await fetch(base+'/json')).json()).find(t=>t.type==='page')
 const ws=new WebSocket(alvo.webSocketDebuggerUrl)
 await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no})
 let id=0;const pendentes=new Map(),erros=[],ouvintes=new Map()
 ws.onmessage=e=>{
  const m=JSON.parse(e.data)
  if(m.id){const [ok,no]=pendentes.get(m.id);pendentes.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result);return}
  if(m.method==='Runtime.exceptionThrown')erros.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)
  ouvintes.get(m.method)?.(m.params)
 }
 const cdp=(method,params={})=>new Promise((ok,no)=>{pendentes.set(++id,[ok,no]);ws.send(JSON.stringify({id,method,params}))})
 await cdp('Page.enable');await cdp('Runtime.enable')
 await cdp('Emulation.setDeviceMetricsOverride',{width:largura,height:altura,deviceScaleFactor:escala,mobile:false})
 await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:semMovimento?'reduce':'no-preference'}]})
 const carregou=new Promise(ok=>ouvintes.set('Page.loadEventFired',ok))
 await cdp('Page.navigate',{url:pathToFileURL(arquivo).href});await carregou
 async function avaliar(expression){
  const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
  if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text)
  return r.result.value
 }
 await avaliar('document.fonts.ready.then(()=>true)')
 return {avaliar,erros,espera,cdp,
  async foto(destino,formato='jpeg'){
   const {data}=await cdp('Page.captureScreenshot',formato==='png'?{format:'png'}:{format:'jpeg',quality:86})
   fs.writeFileSync(destino,Buffer.from(data,'base64'))
  },
  async pdf(destino){
   const {data}=await cdp('Page.printToPDF',{preferCSSPageSize:true,printBackground:true})
   fs.writeFileSync(destino,Buffer.from(data,'base64'))
  },
  async fechar(){
   const saiu=new Promise(r=>proc.once('exit',r))
   await cdp('Browser.close').catch(()=>{});ws.close();await Promise.race([saiu,espera(4000)])
   try{fs.rmSync(perfil,{recursive:true,force:true,maxRetries:5,retryDelay:200})}catch{}
  }}
}
