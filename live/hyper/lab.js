const note=document.createElement('div');note.id='response';note.role='status';document.body.append(note);let t
function feedback(text){note.textContent=text;note.className='show';clearTimeout(t);t=setTimeout(()=>note.className='',1700)}
document.addEventListener('click',e=>{let b=e.target.closest('button,a');if(b){e.preventDefault(); if(b.hasAttribute('aria-expanded')||b.hasAttribute('popovertarget'))return; feedback('本地演示  ·  '+(b.innerText.trim()||'已选择').slice(0,36))}},true)
document.addEventListener('submit',e=>{e.preventDefault();feedback('本地演示 · 未提交数据')},true)
