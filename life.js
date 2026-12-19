const clips=[];
const palettes=["46eaff 7952ff ff5acc", "58ceff 464bff ff54c7", "76ffe0 087fff 9e89ff", "ffc980 ff475c ca53ff", "fafffa 458ba3 ffd07d", "6affb9 009abb ffd66d", "ff9388 b812ff 49fbd6", "fbf7ff 5774b2 b3baff", "7bfaff 8148ff ff6484", "8fffe7 775cff ffc26a"],phrases=["\u8ba9\u60f3\u6cd5\uff0c\u957f\u51fa\u751f\u547d\u3002", "\u628a\u4e00\u9996\u6b4c\uff0c\u62c6\u5f00\u6765\u542c\u3002", "\u53ea\u8bb0\u5f97\u4e00\u53e5\u8bdd\uff0c\u4e5f\u80fd\u627e\u5230\u90a3\u4efd\u6587\u4ef6\u3002", "\u622a\u4f4f\u4e00\u77ac\uff0c\u4e5f\u5f55\u4e0b\u4e00\u6bb5\u65f6\u95f4\u3002", "\u518d\u9047\u89c1\u4ed6\uff0c\u4ed6\u8fd8\u8bb0\u5f97\u4f60\u3002", "\u8ba9\u6574\u4e2a\u4e16\u754c\uff0c\u4ece\u7b2c\u4e00\u4ef6\u4e8b\u91cd\u6765\u3002", "\u770b\u89c1\u6bcf\u4e00\u6b21\u8c03\u7528\u7684\u53bb\u5411\u3002", "\u843d\u7b14\u65f6\uff0c\u5df2\u7ecf\u662f\u6587\u7ae0\u3002", "\u6846\u4f4f\u4e00\u53e5\u8bdd\uff0c\u7559\u4f4f\u4e00\u4e2a\u8bcd\u3002", "\u5148\u505a\u7ed9\u81ea\u5df1\u7528\u3002"],voices=["\u4f60\u597d\u5440\uff0c\u6211\u662f\u6728\u7075\u3002\u4f38\u51fa\u624b\uff0c\u9001\u4f60\u4e00\u9897\u661f\u661f\u3002", "\u628a\u4e00\u9996\u6b4c\uff0c\u62c6\u5f00\u6765\u542c\u3002", "\u53ea\u8bb0\u5f97\u4e00\u53e5\u8bdd\uff0c\u4e5f\u80fd\u627e\u5230\u90a3\u4efd\u6587\u4ef6\u3002", "\u622a\u4f4f\u4e00\u77ac\uff0c\u4e5f\u5f55\u4e0b\u4e00\u6bb5\u65f6\u95f4\u3002", "\u518d\u9047\u89c1\u4ed6\uff0c\u4ed6\u8fd8\u8bb0\u5f97\u4f60\u3002", "\u8ba9\u6574\u4e2a\u4e16\u754c\uff0c\u4ece\u7b2c\u4e00\u4ef6\u4e8b\u91cd\u6765\u3002", "\u770b\u89c1\u6bcf\u4e00\u6b21\u8c03\u7528\u7684\u53bb\u5411\u3002", "\u843d\u7b14\u65f6\uff0c\u5df2\u7ecf\u662f\u6587\u7ae0\u3002", "\u6846\u4f4f\u4e00\u53e5\u8bdd\uff0c\u7559\u4f4f\u4e00\u4e2a\u8bcd\u3002", "\u5148\u505a\u7ed9\u81ea\u5df1\u7528\u3002"],recordings=0;

const get=selector=>document.querySelector(selector),works=XIUMU.works,pet=get('#pet'),dialog=get('dialog'),sky=get('#sky'),space=sky.getContext('2d'),orb=get('#orb').getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const {sin,cos,PI}=Math,tau=2*PI,base=new URL(document.baseURI),dots=Array.from({length:950},()=>[Math.random(),Math.random(),Math.random()])
let page=-1,width,height,colors,stars,mouseX=0,mouseY=0,arrival=0,last=0,speaking=false,sound=false,player,context,analyser,samples,timer,utterance,power=0,trail=[],down,lock=0,sum=0,used=false,visited=new Set(),mode=0
try{visited=new Set(JSON.parse(localStorage.getItem('mu.seeds')||'[]'))}catch{}
function light(ctx,left,top,radius,color){const fill=ctx.createRadialGradient(left,top,0,left,top,radius);fill.addColorStop(0,color);fill.addColorStop(1,'transparent');ctx.fillStyle=fill;ctx.fillRect(left-radius,top-radius,radius*2,radius*2)}
function prepare(){
 width=innerWidth;height=innerHeight;const ratio=Math.min(devicePixelRatio,1.5,1900/width);sky.width=width*ratio;sky.height=height*ratio;space.scale(ratio,ratio)
 stars=document.createElement('canvas');stars.width=width;stars.height=height;const ink=stars.getContext('2d');ink.fillStyle='#030416';ink.fillRect(0,0,width,height);ink.globalCompositeOperation='lighter'
 const center=pet.offsetLeft,level=pet.offsetTop,unit=Math.min(width,height);colors.forEach((color,index)=>light(ink,center+(index-1)*unit*.29,level+sin(index*4)*unit*.24,unit*.67,color+'50'))
 for(const [across,high,depth] of dots){const left=across*width,top=high*height;ink.fillStyle='#dbeeff';ink.globalAlpha=.2+depth*.7;ink.fillRect(left,top,depth*2,depth*2);if(depth>.974){light(ink,left,top,12,colors[0]+'77');ink.fillRect(left-4,top,9,.6);ink.fillRect(left,top-5,.6,11)}}last=-100
}
function core(time){
 let target=speaking?.6+.24*sin(time*12)+.13*cos(time*19):.08
 if(analyser&&player&&!player.paused){analyser.getByteTimeDomainData(samples);target=Math.min(1,Math.sqrt(samples.reduce((total,value)=>total+(value-128)**2,0)/samples.length)/21)}
 if(speaking&&performance.now()-syllable<135)target=.96;if(player)target=(energy[page][Math.floor(player.currentTime*25)]||0)/100;power+=(target-power)*.4;orb.globalCompositeOperation='source-over';orb.fillStyle='#070736';orb.fillRect(0,0,320,280);orb.globalCompositeOperation='lighter'
 for(let layer=0;layer<3;layer++){
  const phase=layer*tau/3+time;light(orb,160+cos(phase)*77,140+sin(phase*2)*48,125,colors[layer]+'a0');orb.strokeStyle=colors[layer]
  for(let strand=0;strand<18;strand++){
   const mix=strand/18;orb.globalAlpha=strand===0?.92:.14;orb.lineWidth=strand===0?3:1.6;orb.beginPath()
   for(let pixel=0;pixel<=320;pixel+=4){const pos=pixel/320,angle=pos*6+phase+mix,amp=sin(pos*PI)*(50+power*65);orb.lineTo(pixel,140+amp*(sin(angle+sin(time*2+pos*5))*.56+cos(pos*13-phase*2+mix*2)*.32+sin(pos*21+phase*4)*power*.21)+(mix-.5)*32)}orb.stroke()
  }orb.globalAlpha=1
 }light(orb,160,140,43+power*30,'#ffffffa0');light(orb,102,45,45,'#ffffff90')
}
function draw(now){
 requestAnimationFrame(draw);if(dialog.open||document.hidden||now-last<30||reduced.matches&&last>0&&!speaking&&!trail.length)return
 last=now;const time=reduced.matches?0:now/1000;core(time);space.drawImage(stars,0,0);space.save();space.globalCompositeOperation='lighter'
 const center=pet.offsetLeft+mouseX*15,level=pet.offsetTop+mouseY*12,unit=pet.offsetWidth,progress=reduced.matches?1:Math.min(1,(now-arrival)/1050),warp=(1-progress)**3
 space.translate(center,level);space.scale(1+warp*1.6,1+warp*1.6)
 const spectrum=space.createLinearGradient(-center,0,width-center,0);[colors[1],colors[0],colors[1],colors[2],colors[0]].forEach((tone,index)=>spectrum.addColorStop(index/4,tone));space.strokeStyle=spectrum
 for(let strand=0;strand<84;strand++){
  const factor=strand/84,phase=time*.52+factor*2+page*.9;space.globalAlpha=strand%21===0?.68:.064;space.lineWidth=strand%21===0?1.2:1+factor*3;space.beginPath()
  for(let pixel=-center-10;pixel<width-center+15;pixel+=9){const pos=pixel/width,flow=sin(pos*7+phase)*.15+sin(pos*12-phase*.7)*.08+factor*.17;space.lineTo(pixel,height*(flow-pos*.28+.03)+power*30*sin(pos*10+time))}space.stroke()
 }
 for(let ring=0;ring<4;ring++){
  space.save();space.rotate(time*.13*(ring%2?1:-1)+ring*1.6);space.strokeStyle=colors[ring%3];space.globalAlpha=.55;space.lineWidth=1;space.beginPath();space.arc(0,0,unit*(.54+ring*.026+power*.015),0,PI*1.22);space.stroke();light(space,unit*(.54+ring*.026),0,14,colors[ring%3]);space.restore()
 }
 for(let index=0;index<dots.length;index++){
  const [seed,high,depth]=dots[index],angle=seed*tau+time*(.05+.1*depth),radius=unit*(.51+high**3*.6+warp*depth),across=cos(angle)*radius,vertical=sin(angle)*radius
  space.globalAlpha=.25+.65*depth;space.fillStyle=colors[index%3];space.fillRect(across,vertical,depth*2+1,depth*2+1)
  if(page&&index<58){space.font=`${10+depth*16}px serif`;space.fillText(['','♫♪♩','⌕⌘◇','⌗▢◩','剑山雨','✧✦❋','101','文墨字','译あA','❧✧❀'][page][index%3],across,vertical)}
 }
 space.restore();space.save();space.globalCompositeOperation='lighter';trail=trail.filter(point=>now-point.birth<1350)
 for(const point of trail){const age=(now-point.birth)/1350;space.globalAlpha=1-age;light(space,point.left+point.dx*age,point.top+point.dy*age,point.size*(1-age)+1,point.color)}space.restore()
}
function scatter(left,top,count){for(let index=0;index<count;index++){const angle=Math.random()*tau,speed=30+Math.random()*count*2;trail.push({left,top,birth:performance.now(),dx:speed*cos(angle),dy:speed*sin(angle),size:6+Math.random()*16,color:colors[index%3]})}}
function stop(){volume(.065);clearTimeout(timer);speaking=false;pet.classList.remove('talk');get('#line').textContent='轻触木灵，听它说话';if(player){player.onended=player.onerror=null;player.pause();player=null}if(utterance){utterance.onend=utterance.onerror=null;utterance=null;speechSynthesis.cancel()}last=-100}

let music,master,beat=0,clock=0,syllable=-200,suppressUntil=0
const phrasesSpoken=['嗨，你来啦。我是木灵，陪我走一小段吧。','听，鼓声藏在这里。我们慢一点听。','忘了文件名？想想，你写过哪句话呢？','这一刻真好看。我们把它留住吧。','嘘，竹林里，好像有人来了。','把时间往回拨一点，会发生什么呢？','来看看，今天的用量都花在哪儿了。','别着急，先写下第一句话吧。','这个词，我们下次还会遇见的。','谢谢你，陪我走到这里。下次见啦。']
function volume(level){if(master)master.gain.setTargetAtTime(level,music.currentTime,.28)}
function note(key,start,length,gain){
 const tone=music.createOscillator(),env=music.createGain()
 tone.frequency.value=440*2**((key-69)/12)
 env.gain.setValueAtTime(0,start);env.gain.linearRampToValueAtTime(gain,start+length*.12);env.gain.exponentialRampToValueAtTime(.0001,start+length)
 tone.connect(env).connect(master);tone.start(start);tone.stop(start+length+.05)
}
function compose(){
 if(!music||music.state!=='running')return
 clock=Math.max(clock,music.currentTime+.02)
 while(clock<music.currentTime+.45){
  const chord=[[50,57,61,66],[45,52,59,64],[47,54,57,62],[43,50,57,59]][Math.floor(beat/8)%4]
  if(beat%8===0)chord.forEach((key,index)=>note(key,clock+.12*index,7,.19))
  if(beat%4!==3)note(chord[[2,1,3,0,1,3,2,0][beat%8]]+12,clock,3.6,.16)
  if(beat%8===2)note(chord[(page+1)%4]+24,clock+.31,2,.065)
  beat++;clock+=.67
 }
}
function startMusic(){
 if(!window.AudioContext||document.hidden)return
 if(!music){music=new AudioContext();master=music.createGain();master.gain.value=.065;master.connect(music.destination);setInterval(compose,200)}
 if(music.state==='suspended')music.resume().then(compose);else compose()
}
for(const action of ['pointerdown','pointerup','keydown','click'])addEventListener(action,startMusic,{capture:true,passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();music?.suspend()}else if(music)startMusic()})
addEventListener('click',event=>{if(performance.now()<suppressUntil){event.preventDefault();event.stopImmediatePropagation()}},true)
window.speechSynthesis?.getVoices()
const energy=[[6,19,21,17,10,7,4,4,13,18,19,17,16,15,20,22,24,20,14,12,8,8,8,8,6,26,66,99,100,95,94,78,55,26,15,12,11,10,8,18,38,34,34,52,59,82,86,75,85,94,100,100,89,56,15,8,6,6,5,5,4,16,20,25,21,20,14,12,8,7,18,16,16,13,7,5,26,44,24,22,39,47,54,60,53,36,49,51,52,41,10,3,6,11,11,5,5,7,6,4,2,1,0,19,60,74,75,78,40,9,66,54,49,67,23,39,82,65,22,100,100,71,37,81,64,45,22,8,3,3,2,2,2,1,1,0,0,0,0],[0,0,0,0,0,1,1,0,2,15,24,24,23,16,12,10,9,9,9,8,12,48,100,69,56,37,23,4,1,0,7,19,19,16,13,12,16,14,13,11,6,5,4,4,36,71,74,74,45,22,58,97,61,48,28,24,51,54,71,36,100,92,27,13,87,85,83,96,56,49,52,47,37,17,7,8,20,30,24,20,14,12,6,6,7,13,11,8,6,9,14,11,6,4,3,17,44,51,52,54,62,66,82,91,84,60,36,43,43,29,77,63,60,56,10,9,39,73,45,31,13,8,6,6,5,4,3,3,2,2,2,2,0,0,0],[2,6,6,5,4,5,23,32,25,18,9,8,20,21,18,18,15,12,64,100,65,61,64,100,72,82,91,60,32,40,100,81,45,70,94,100,100,77,40,16,8,23,18,12,10,25,22,14,9,7,5,3,4,2,1,6,19,18,14,12,76,70,72,43,6,70,80,61,60,34,17,4,3,3,16,13,10,10,21,23,24,24,19,15,13,18,12,9,8,22,21,18,16,53,85,66,10,5,29,74,54,16,80,100,72,59,87,64,45,9,5,98,100,50,26,100,92,95,79,54,72,78,63,27,8,3,2,2,2,7,4,3,2,3,0,0],[0,1,1,2,1,2,4,4,8,50,69,51,37,24,23,21,21,17,16,16,12,9,11,21,18,15,13,12,17,90,94,81,77,86,56,9,25,84,81,41,10,52,68,78,85,58,40,47,88,96,65,6,18,55,67,77,70,51,27,16,13,11,9,9,9,7,4,4,3,3,2,2,3,4,6,71,67,68,76,41,72,65,40,18,52,95,69,59,53,58,55,39,23,83,72,86,23,93,87,75,49,36,13,5,5,5,5,4,4,4,4,3,3,2,2,1,0,0,0],[5,20,23,21,16,13,51,57,37,29,24,19,18,22,25,23,22,18,17,20,20,19,22,17,13,9,7,4,5,6,6,4,3,11,11,9,8,20,30,31,28,26,19,10,9,9,6,24,36,57,89,100,86,100,94,100,100,87,79,76,57,43,38,22,5,9,10,9,8,43,35,26,26,18,8,6,23,70,67,63,7,78,100,100,100,100,100,68,100,100,100,100,100,90,100,100,100,100,85,58,18,8,6,5,4,3,3,2,2,1,0,0,0],[8,17,14,13,11,9,7,38,49,44,26,21,23,22,48,86,60,10,9,86,100,80,48,55,56,65,52,42,35,15,7,13,25,63,64,75,56,13,8,82,94,100,90,68,90,87,28,27,61,69,58,55,42,29,11,6,5,3,4,10,10,9,10,17,21,18,16,16,14,12,9,21,71,90,56,12,88,100,96,45,17,79,65,54,24,20,43,79,60,73,71,73,73,100,98,66,31,6,4,4,18,22,19,16,12,8,7,5,4,3,2,0,0,0],[2,3,3,2,9,21,16,8,5,3,2,2,12,20,21,19,15,12,8,6,5,4,4,7,5,4,27,100,99,42,20,88,100,61,42,38,67,90,83,67,36,13,3,3,3,11,17,15,13,10,4,3,7,53,78,58,45,14,56,65,72,85,67,40,63,92,55,54,58,76,98,90,62,42,21,15,14,13,12,10,84,99,21,17,89,95,35,46,100,82,45,46,52,38,28,19,17,20,43,81,100,69,9,1,8,19,18,9,9,9,9,6,3,2,1,1,0,0,0,0],[0,0,0,0,0,1,10,11,10,10,20,37,37,36,24,21,16,12,11,10,9,7,7,7,5,4,20,96,98,45,35,100,100,100,67,7,5,7,49,89,92,97,79,23,13,11,8,7,7,6,5,4,4,3,4,4,3,3,3,4,3,44,79,70,44,7,29,73,28,18,61,85,59,11,81,94,100,100,72,52,7,7,100,100,37,40,100,100,100,49,84,72,58,44,25,20,19,18,15,14,11,13,15,15,14,13,10,4,2,1,0,0],[0,3,0,0,3,56,64,44,38,51,22,17,12,27,53,86,93,43,8,4,3,4,3,6,12,17,23,19,27,44,43,39,31,10,31,93,64,68,19,7,14,37,79,45,11,12,9,10,11,38,46,66,64,34,25,100,82,83,87,100,92,30,34,87,92,39,35,78,50,39,32,16,11,9,8,5,3,2,1,0,0,0,0,0],[5,17,22,20,18,14,10,11,17,13,11,10,9,7,90,84,59,20,87,59,49,58,61,63,65,66,43,23,5,3,30,49,55,57,51,45,34,23,17,14,9,7,5,4,3,18,38,35,59,82,74,93,100,41,17,60,62,11,62,93,81,43,72,94,100,84,50,55,53,35,18,7,4,3,3,10,42,41,36,24,10,5,4,20,28,21,15,14,25,21,16,11,6,4,3,4,3,48,100,100,65,21,17,65,35,12,75,81,100,55,47,88,100,100,93,64,29,5,0,0,0,0,0,0,0]]
function speak(){
 if(speaking)return stop()
 if(!energy[page].length)return fallbackSpeech()
 const recording=new Audio(`forest/${page}.mp3`)
 player=recording;speaking=true;volume(.012);pet.classList.add('talk');get('#line').textContent=phrasesSpoken[page];scatter(pet.offsetLeft,pet.offsetTop,75)
 recording.onended=()=>{if(player===recording)stop()}
 recording.onerror=()=>{if(player===recording){stop();fallbackSpeech()}}
 recording.play().catch(()=>{if(player===recording)recording.onerror()})
}
function fallbackSpeech(){
 if(speaking)return stop()
 speaking=true;volume(.012);pet.classList.add('talk');get('#line').textContent=phrasesSpoken[page];scatter(pet.offsetLeft,pet.offsetTop,75);timer=setTimeout(stop,6500)
 if(!window.speechSynthesis)return
 const rank=voice=>(/natural|neural|premium|自然|增强|enhanced/i.test(voice.name)?20:0)+(/xiaoxiao|xiaoyi|tingting|美嘉|婷婷|晓晓|meijia|lili/i.test(voice.name)?8:0)+Number(voice.localService)
 const voice=speechSynthesis.getVoices().filter(item=>/^zh[-_](CN|Hans)/i.test(item.lang)).sort((first,second)=>rank(second)-rank(first))[0]
 utterance=new SpeechSynthesisUtterance(phrasesSpoken[page]);utterance.lang='zh-CN';if(voice)utterance.voice=voice
 utterance.rate=.91;utterance.pitch=1.03;utterance.volume=.79;utterance.onboundary=()=>syllable=performance.now();utterance.onend=stop;utterance.onerror=()=>{clearTimeout(timer);timer=setTimeout(stop,3200)};speechSynthesis.speak(utterance)
}
pet.onclick=speak

const rig=get('#rig')
rig.insertAdjacentHTML('beforeend','<span class="tint"></span><svg viewBox="0 0 800 800" aria-hidden="true"></svg>')
const looks=[
 '<path d="M320 47 Q384 -32 459 37"/><circle cx="457" cy="36" r="9"/>',
 '<path d="M147 365 C120 58 673 54 650 365" stroke-width="29"/><rect x="119" y="317" width="74" height="144" rx="34"/><rect x="597" y="317" width="74" height="144" rx="34"/><g class="charm"><path d="M678 386V252l93 -22v132" stroke-width="14"/><ellipse cx="654" cy="391" rx="26" ry="18"/><ellipse cx="746" cy="363" rx="26" ry="18"/></g>',
 '<g class="charm"><circle cx="700" cy="318" r="88" fill="#76e9ff33" stroke-width="20"/><path d="M645 387l-53 94" stroke-width="29"/><path d="M651 314q12 -40 48 -49" stroke="white"/></g>',
 '<path d="M212 244h-73v72m0 83v73h73m350 0h78v-73m0 -83v-72h-78" stroke-width="17" fill="none"/><circle cx="568" cy="289" r="16" fill="#ff475c"/><g class="charm"><rect x="575" y="422" width="170" height="105" rx="20"/><circle cx="660" cy="474" r="42" fill="#1f1740"/><circle cx="650" cy="460" r="12" fill="white"/></g>',
 '<path d="M126 263 Q403 77 671 266 Q416 180 126 263Z"/><path d="M592 213 Q695 160 817 225 L716 231 L775 297 Q686 233 592 240" fill="#ee445a"/><g class="charm"><path d="M685 495 L746 126 L762 78 L774 139 L705 497Z"/><path d="M635 470l124 26" stroke-width="24"/></g>',
 '<g class="charm"><circle cx="686" cy="330" r="111" fill="#114844bb"/><ellipse cx="686" cy="330" rx="54" ry="110" fill="none"/><path d="M575 330h222M686 220v220"/>'+Array.from({length:9},(_,index)=>`<circle cx="${686+89*cos(index*tau/9)}" cy="${330+89*sin(index*tau/9)}" r="8" fill="#fff"/>`).join('')+'</g>',
 '<path d="M182 293l425 9 -21 110 -371 2Z" fill="#5c39fc38"/><g class="charm">'+[42,84,60,140,118].map((size,index)=>`<rect x="${606+34*index}" y="${429-size}" width="19" height="${size}" rx="8"/>`).join('')+'</g>',
 '<g class="charm"><path d="M665 521Q576 298 790 165Q821 358 665 521Z"/><path d="M644 551L763 240M702 401l57 -32M690 433l-23 -53" stroke="white"/></g><path d="M57 602Q136 559 208 625Q273 566 351 608V703Q267 661 208 717Q139 661 57 701Z"/>',
 '<g class="charm"><rect x="596" y="216" width="130" height="110" rx="27"/><rect x="657" y="310" width="130" height="110" rx="27"/><text x="660" y="297">文</text><text x="723" y="393">A</text></g>',
 '<path d="M612 485Q622 392 693 331" fill="none"/><path d="M650 393Q625 294 758 289Q745 384 650 393Z"/>'
]
function dress(index){get('#rig svg').innerHTML=`<defs><linearGradient id="glass" x2="1" y2="1"><stop stop-color="white"/><stop offset=".45" stop-color="var(--aqua)"/><stop offset="1" stop-color="var(--pink)"/></linearGradient></defs><g fill="url(#glass)" stroke="var(--aqua)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" style="font:bold 70px system-ui;text-anchor:middle">${looks[index]}</g>`;get('#rig svg').querySelectorAll('text').forEach(label=>{label.style.fill='#151934';label.style.stroke='none'})}
const buttons=Array.from({length:10},(_,index)=>{const button=document.createElement('button');button.ariaLabel=works[index-1]?.name||phrases[index];button.onclick=()=>show(index);get('#rail').append(button);return button})
function show(target){
 if(target===page||target<0||target>9)return
 stop();page=target;dress(page);arrival=performance.now();const item=works[page-1];colors=palettes[page].split(' ').map(code=>'#'+code);document.body.style.setProperty('--aqua',colors[0]);document.body.style.setProperty('--pink',colors[2]);document.body.className=item?'work':page?'end':''
 get('#label').textContent=item?`0${page}　/　${item.cat}`:page?'关于我　/　@lyinet':'独立开发者　/　AI 写作者';get('h1').textContent=page?'我是 xiumu。':'xiumu';if(item)get('h1').innerHTML=`<a style=\"pointer-events:auto;padding:0;color:white\" href=\"${item.id}/index.html\">${item.name}</a>`;get('h2').textContent=phrases[page];get('#lead').textContent=item?item.tagline:page?'我在 Mac 上用 Rust 写工具，也在公众号记录每天的 AI 实践。':'我把生活里的小麻烦，做成自己每天用的工具。';get('#enter').textContent=item?'探索作品　↗':page?'回到开头　↑':'跟木灵出发　↓';get('#more').hidden=!page;get('#more').textContent=item?'下一幕　↓':page?'我的 GitHub ↗':'';get('#prev').disabled=!page;get('#next').disabled=page===9;buttons.forEach((button,index)=>button.setAttribute('aria-current',index===page));document.title='xiumu · '+(item?.name||phrases[page]);if(item){visited.add(page);try{localStorage.setItem('mu.seeds',JSON.stringify([...visited]))}catch{}}
 get('#score').textContent=visited.size+' / 8';prepare();if(!reduced.matches){get('#copy').animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'});pet.animate([{scale:.45,opacity:.25,filter:'blur(12px)'},{scale:1,opacity:1,filter:'blur(0)'}],{duration:840,easing:'cubic-bezier(.2,.8,.2,1)'})}
}
function panel(content){stop();get('article').innerHTML=content;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;get('#close').focus()}
function release(index){location.href=new URL(works[index-1].id+'/index.html',document.baseURI).href}
get('article').onclick=event=>{const button=event.target.closest('[data-index]');if(button){dialog.close();release(+button.dataset.index)}};get('#close').onclick=()=>dialog.close();get('#brand').onclick=()=>show(0);get('#about').onclick=()=>show(9);get('#next').onclick=()=>show(page+1);get('#prev').onclick=()=>show(page-1);get('#enter').onclick=()=>page===9?show(0):page?release(page):show(1);get('#more').onclick=()=>page===9?window.open(XIUMU.site.github,'_blank','noopener'):show(page+1)
get('#garden').onclick=()=>{const picture=sky.toDataURL('image/png');panel(`<h2>我的星种</h2><p>每到访一件作品，这里就会留下一颗星种。</p>${[...visited].map(index=>`<button data-index="${index}" style="color:#${palettes[index].split(' ')[0]}">✧　${works[index-1].name}</button>`).join('')}<img src="${picture}" alt="此刻星空"><a href="${picture}" download="xiumu.png">保存此刻星空</a><a href="collection.jpg">九张封面</a>`)}
addEventListener('wheel',event=>{if(dialog.open||event.ctrlKey||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;event.preventDefault();const now=performance.now(),delta=event.deltaY*(event.deltaMode?32:1);if(now-lock>190||sum*delta<0&&Math.abs(delta)>15){sum=0;used=false}lock=now;sum+=delta;if(!used&&Math.abs(sum)>30){used=true;show(page+Math.sign(sum))}},{passive:false})
addEventListener('keydown',event=>{if(dialog.open||event.repeat||event.metaKey||event.ctrlKey)return;const target={Home:0,End:9,ArrowDown:page+1,ArrowUp:page-1,PageDown:page+1,PageUp:page-1}[event.key];if(target!=null){event.preventDefault();show(target)}})
get('main').onpointerdown=event=>{down=[event.clientY,performance.now()]};get('main').onpointercancel=()=>down=null;get('main').onpointerup=event=>{if(!down)return;const distance=down[0]-event.clientY;if(Math.abs(distance)>48&&event.pointerType!=='mouse'){event.preventDefault();show(page+Math.sign(distance));suppressUntil=performance.now()+350}else scatter(event.clientX,event.clientY,performance.now()-down[1]>600?155:25);down=null}
addEventListener('pointermove',event=>{if(dialog.open||reduced.matches)return;mouseX=event.clientX/width-.5;mouseY=event.clientY/height-.5;pet.style.setProperty('--mx',mouseX*22+'px');pet.style.setProperty('--my',mouseY*15+'px');pet.style.setProperty('--turn',mouseX*12+'deg');if(trail.length<230)scatter(event.clientX,event.clientY,2)})
addEventListener('resize',prepare);show(Number(location.hash.match(/^#scene-([0-9])$/)?.[1]||0));requestAnimationFrame(draw)
