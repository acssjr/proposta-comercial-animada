function announceChapter(s){
 const chapter=s.dataset.group
 const title=chapter===undefined?s.dataset.title:$('.divider[data-idx="'+chapter+'"]').dataset.title
 $('#chapter').textContent=title
 $('#chapter').title='Voltar ao índice (I)'

}
all('[data-jump]').forEach(btn=>btn.onclick=()=>go(slides.indexOf($('.divider[data-idx="'+btn.dataset.jump+'"]'))))
$('#chapter').onclick=()=>go(1)
addEventListener('keydown',e=>{if(!media.open&&!e.ctrlKey&&!e.metaKey&&e.key.toLowerCase()==='i')go(1)})
