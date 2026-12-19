
const select=selector=>document.querySelector(selector),product=document.body.className,controls=document.querySelectorAll('[data-pick]'),output=select('output'),slider=select('input')
function pick(index){
 controls.forEach((button,position)=>button.setAttribute('aria-pressed',position===index))
 if(product==='stemscribe')document.querySelectorAll('.tracks div').forEach((row,position)=>row.classList.toggle('on',position===index))
 if(product==='lumen-finder'){output.textContent=controls[index].textContent;select('#result').textContent=['文稿 / 春季发布计划.md','音乐 / 周五录音.wav','设计 / 产品草图.png'][index]}
 if(product==='newmud')output.textContent=['门缝里透出一点灯火。“客官，夜深了。”','“还记得那年渡口的剑法吗？”','风穿过竹林。身后有人说：“下回见。”'][index]
 if(product==='tokenglow'){output.textContent=['62 K','418 K','1.8 M'][index];select('.meter').style.setProperty('--share',[51,64,37][index]+'%')}
 if(product==='glance')output.textContent=['light · 光','travels · 传播','through · 穿过','glass · 玻璃'][index]
}
controls.forEach((button,index)=>button.onclick=()=>pick(index));if(controls.length)pick(0)
if(slider){slider.oninput=()=>{
 if(product==='lumora')select('.view').style.setProperty('--crop',slider.value+'%')
 if(product==='mud-world'){document.querySelectorAll('.map i').forEach((node,index)=>node.classList.toggle('on',index<slider.value));output.textContent=`第 ${slider.value} 步 · 已到达 ${slider.value} 个地点`}
 if(product==='lumen'){output.textContent=slider.value.replace(/^#+ +/,'');output.style.fontSize=slider.value.startsWith('# ')?'2em':'1.12em'}
};slider.oninput()}
select('#share').onclick=async event=>{const button=event.currentTarget,url=select('link[rel=canonical]').href;try{await navigator.clipboard.writeText(url);button.textContent='链接已复制'}catch{button.textContent=url}}
