// Original 640 x 280 pixel landscape. All coordinates are in logical pixels.
const sky=document.querySelector('#sky'), ctx=sky.getContext('2d')
let seed=46
const random=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
const rect=(x,y,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)}
function disc(x,y,r,f){
  for(let i=-r;i<=r;i++){
    const width=Math.floor(Math.sqrt(r*r-i*i))
    rect(x-width,y+i,width*2+1,1,f)
  }
}
function gradient(y,h,colors){
 const g=ctx.createLinearGradient(0,y,0,y+h)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 rect(0,y,640,h,g)
}
const ink='#100f23',dark='#211938',peach='#ff9f87',cream='#ffefb5'
const lights=[]
function draw(){
 seed=46
 gradient(0,200,['#11132c','#252059','#774596','#ec708a','#ffb277'])
 const glow=ctx.createRadialGradient(463,150,24,463,150,163)
 ;['#ffb366eb','#ff8a6277','#fd477100'].forEach((v,i)=>glow.addColorStop(i/2,v))
 rect(300,0,338,206,glow)
 for(let i=0;i<220;i++){
   let x=random(640),y=random(121)
   rect(x,y,1,1,'#ffefe59a')
   if(i%14===0){rect(x-1,y,3,1,cream);rect(x,y-1,1,3,cream)}
 }
 // Cloud banks, lit from below
 function cloud(x,y,w,h,col,edge){
   for(let i=0;i<48;i++){
     let t=random(w),z=Math.floor(h*(.5+.45*Math.sin(t/w*5))*(.2+random(80)/100))
     rect(x+t,y-z,4+random(16),z+1,col)
   }
   for(let i=0;i<22;i++) rect(x-12+random(w),y+random(4),random(32),1,i%3?col:edge)
 }
 for(let [x,y,w,h] of [[255,104,97,31],[555,83,98,36],[506,109,101,17],[342,68,54,10],[210,67,62,18],[36,89,101,19]]){
   cloud(x,y,w,h,'#79468a','#e47ba0')
   cloud(x+3,y+3,w,Math.floor(h*.55),'#ad548d','#ff8c91')
 }
 disc(462,146,34,'#fff2b1')
 for(let j=0;j<7;j++)rect(419,151+j*5,88,1+Math.floor(j/3),'#ffac72')
 for(let [x,y,w] of [[324,140,106],[499,133,100],[290,121,96],[380,154,54],[466,164,92],[540,119,63]]){
   cloud(x,y,w,9,'#ff917d','#ffca82')
 }
 for(let i=0;i<3;i++){
   for(let x=0;x<640;x++){
     const y=159+i*12+Math.floor(10*Math.cos(x/37)+3*Math.cos(x/9)+2*Math.cos(x/6)+random(3))
     rect(x,y,1,202-y,['#c96783','#995483','#6c427e'][i])
   }
 }
 gradient(196,84,['#fd947f','#804477','#342852','#1c1939'])
 for(let i=0;i<850;i++){
   let x=random(640),y=196+random(70)
   rect(x,y,1+random(18),1,random(2)?'#40296380':'#f78a9666')
 }
 for(let i=0;i<150;i++){
   let y=196+random(67),x=462+random(44)-24
   rect(x,y,1+random(16),1,random(2)?'#ffa377':'#ffce87')
 }
 function tower(x,y,h,col){
   for(let j=0;j<h;j++){
     let d=Math.floor(1+j*j/(h*6))
     rect(x-d,y+j,2,1,col);rect(x+d,y+j,2,1,col)
     if(j%6===0)rect(x-d,y+j,d*2,1,col)
   }
   rect(x,y-19,1,24,col);rect(x-1,y-17,3,2,peach)
   for(let k of [14,33]){
     rect(x-6,y+k,14,5,col);rect(x-5,y+k+1,12,1,peach)
   }
 }
 tower(551,98,84,'#633668')
 function city(start,end,base,level,col,edge){
   for(let x=start;x<end;){
     let w=6+random(7+level*5),h=8+random(14+level*7)+Math.floor(Math.abs(458-x)*.065)
     let y=base-h
     rect(x,y,w,h,col);rect(x,y,2,h,edge)
     if(!random(3)){rect(x+3,y-3,w-5,3,col);rect(x+4,y-8,1,8,col)}
     if(!random(7)){rect(x+3,y-17,1,17,col);rect(x+3,y-17,1,1,peach)}
     for(let j=x+3;j<x+w-1;j+=4)for(let k=y+3;k<base-1;k+=4)
     if(!random(3)){
       let color=['#ff9086','#ffc984','#a187ce','#e47c91'][random(4)]
       rect(j,k,2,random(2)+1,color)
       if(!random(14))lights.push([j,k,color])
     }
     x+=w+random(3)
   }
   rect(start,base,end-start,3,col)
 }
 city(0,640,193,0,'#724076','#a95381')
 city(0,424,201,1,'#462e64','#66366e')
 city(503,640,201,1,'#462e64','#66366e')
 city(0,377,219,2,'#282047','#43295a')
 city(566,640,217,2,'#282047','#43295a')
 // Rail viaduct
 rect(0,216,640,4,dark);rect(0,215,640,1,peach)
 for(let x=321;x<640;x+=44){rect(x,219,5,45,dark);rect(x-2,219,9,3,dark)}
 for(let x=340;x<580;x+=6)rect(x,214,1,1,cream)
 // Wires and poles
 for(let [x,y] of [[603,31],[352,153]]){
   rect(x,y,4,236-y,ink)
   for(let j of [6,14]){
     rect(x-12,y+j,28,2,ink)
     for(let a of [-9,-5,7,12])rect(x+a,y+j-3,2,4,ink)
   }
 }
 for(let i=0;i<288;i++)for(let j of [0,8,11]){
   let t=i/251
   rect(353+i,159+j-122*t+109*t*(1-t),1,i>=245?2:1,ink)
 }
 for(let x=0;x<41;x++)rect(604+x,38+x*.45,1,2,ink)
 // Rooftop, fence and cat
 rect(0,252,640,28,ink);rect(0,251,640,1,'#a85b7b')
 for(let x=0;x<640;x+=32)rect(x,235,2,18,ink)
 rect(0,233,640,3,ink);rect(0,232,640,1,'#95517a')
 rect(450,240,97,15,ink);rect(450,239,97,1,'#ff9b83')
 const cat=['#        #','##      ##','##########','##########','##########',' ######## ','  ######  ','  ######  ','  ######  ',' ######## ',' ######## ','##########','##########','##########','##########']
 cat.forEach((s,j)=>[...s].forEach((a,i)=>{if(a==='#')rect(483+i*2,210+j*2,2,2,ink)}))
 for(let i=0;i<27;i++)rect(501+i,237+Math.sin(i/4)*1.5-i*i*.014,3,3,ink)
 for(let i=0;i<820;i++){
   let x=random(640)
   if(x>404&&x<557)continue
   let y=253-random(18+Math.max(0,x-563))
   if(y<240&&x<575)y+=10
   rect(x,y,2,254-y,ink)
   for(let j=0;j<4;j++)rect(x+random(10)-4,y+random(12),random(7)+1,random(5)+1,ink)
 }
 const shade=ctx.createLinearGradient(0,0,435,0)
 ;['#101126f9','#13132ceb','#1a173ac9','#1e153958','#1e153900'].forEach((c,i)=>shade.addColorStop(i/4,c))
 rect(0,0,435,252,shade)
 const fade=ctx.createLinearGradient(0,228,0,278)
 fade.addColorStop(0,'#100f2300');fade.addColorStop(1,'#100f23')
 rect(0,228,640,52,fade)
}
draw()
const base=document.createElement('canvas')
base.width=640;base.height=280;base.getContext('2d').drawImage(sky,0,0)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let tick=0
function animate(){
 ctx.drawImage(base,0,0)
 if(reduce.matches)return
 tick++
 for(let i=0;i<lights.length;i++){
   let [x,y]=lights[i]
   if(x>379&&x<570&&((tick+i*13)%93)<17&&y<199)rect(x,y,2,1,'#352346')
 }
 for(let i=0;i<12;i++){
   let x=288+i*29,y=16+(i*61)%80
   if((tick+i*8)%42<7){rect(x-1,y,3,1,cream);rect(x,y-1,1,3,cream)}
 }
 let t=tick%155
 if(t<26)for(let j=0;j<18;j++)rect(554-5*t+j,29+t*2-j*.4,2,1,'rgba(255,230,200,'+(1-j/18)+')')
}
setInterval(()=>{if(!document.hidden&&!reduce.matches)animate()},110)
reduce.addEventListener('change',animate)
