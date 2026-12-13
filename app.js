const $=id=>document.getElementById(id)
const video=$('film'),toggle=$('toggle'),nav=$('links')
function play(){video.play().catch(()=>{})}
function state(){
 toggle.textContent=video.paused?'▶':'❚❚'
 toggle.setAttribute('aria-label',video.paused?'영상 재생':'영상 일시정지')
}
video.onpause=video.onplay=state
video.ontimeupdate=()=>{$('bar').style.width=video.currentTime/15*100+'%'}
toggle.onclick=()=>video.paused?play():video.pause()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
function menu(open){nav.classList.toggle('open',open);$('menu').setAttribute('aria-expanded',open)}
$('menu').onclick=()=>menu(!nav.classList.contains('open'))
nav.onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
let angle=-.51,start
function render(){
 const cos=Math.cos(angle),sin=Math.sin(angle)
 const project=([x,y,z])=>[480+(x*cos-z*sin)*2,378+(x*sin+z*cos)*.8-y*1.78]
 function face(points,col){
  ctx.beginPath()
  points.map(project).forEach(([x,y])=>ctx.lineTo(x,y))
  ctx.closePath();ctx.fillStyle=col;ctx.fill()
 }
 function block(w,d,y,h,colors,windows=false){
  const corners=[[-w,d],[w,d],[w,-d],[-w,-d]]
  for(let i=0;i<4;i++){
   const [x,z]=corners[i],[X,Z]=corners[(i+1)%4]
   if((x+X)*sin+(z+Z)*cos<=0)continue
   const at=(u,v)=>[x+(X-x)*u,y+v,z+(Z-z)*u]
   function rect(a,b,c,d,color){face([at(a,b),at(c,b),at(c,d),at(a,d)],color)}
   rect(0,0,1,h,colors[i%2])
   if(windows){
    const n=i%2?4:9
    for(let j=0;j<n;j++){
     let a=(j+.18)/n,b=(j+.82)/n
     const door=i===0&&j===4&&y===0
     rect(a,door?0:7,b,26,'#fffef4')
     rect(a+.006,door?0:9,b-.006,24,door?'#285451':'#638687')
     rect(a+.006,door?0:9,(a+b)/2,23,'#a5c9c7')
    }
   }
  }
  face(corners.map(([x,z])=>[x,y+h,z]),colors[2])
 }
 ctx.clearRect(0,0,960,530)
 block(143,89,-6,6,['#94af89','#8da380','#c2d7b0'])
 for(let i=0;i<4;i++){
  block(110,48,i*34,32,['#f2dfc3','#d3ba9d','#fffcf4'],true)
  block(113,51,i*34+31,3,['#fffdf8','#ecede0','#fffff4'])
 }
 block(114,52,136,5,['#356c5b','#285648','#528473'])
 block(27,16,141,10,['#efe8d8','#d6c5ad','#fdfbf4'])
}
$('left').onclick=()=>{angle-=Math.PI/6;render()}
$('right').onclick=()=>{angle+=Math.PI/6;render()}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=e.clientX}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle-=(e.clientX-start)*.012;start=e.clientX;render()}}
render()
