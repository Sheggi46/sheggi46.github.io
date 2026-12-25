const word=document.querySelector('#name').getContext('2d')
const glyphs={S:[15,16,16,14,1,1,30],H:[17,17,17,31,17,17,17],A:[14,17,17,31,17,17,17],G:[15,16,16,23,17,17,14],Y:[17,17,17,10,4,4,4]}
for(let [offset,color] of [[4,'#894669'],[2,'#ee946f'],[0,'#fff2dc']]){
 word.fillStyle=color
 ;[...'SHAGGY'].forEach((a,i)=>glyphs[a].forEach((row,j)=>{
  for(let k=0;k<5;k++)if(row&(16>>k))word.fillRect(i*37+k*6,j*5+offset,8,7)
 }))
}

function paint(canvas,id){
 const c=canvas.getContext('2d'),n='#171634',w='#fff2d6',p='#ff8e86',y='#ffca65',m='#74eed5',l='#a9bafb'
 let seed=414
 const r=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
 function b(x,t,d,h,color=n){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(t),d,h)}
 function disc(x,t,R,color){for(let j=-R;j<=R;j++){let d=Math.floor(Math.sqrt(R*R-j*j));b(x-d,t+j,2*d+1,1,color)}}
 function box(x,t,d,h,color){b(x,t+2,d,h-4);b(x+2,t,d-4,h);b(x+2,t+2,d-4,h-4,color)}
 function line(x,t,X,T,color,d=2){let k=Math.max(Math.abs(x-X),Math.abs(t-T));for(let i=0;i<=k;i++)b(x+(X-x)*i/k,t+(T-t)*i/k,d,d,color)}
 const [top,bottom,glint,back]={
 bookflow:['#a24561','#ffbf86',p,'#913956'],
 neurodesk:['#35287b','#b387ea','#ddaeff','#59419b'],
 datapulse:['#126270','#5cd2c2',m,'#175365'],
 leadforge:['#32468c','#85b6ff','#a2c6ff','#314a90'],
 pricehawk:['#b55830','#fbcf78',y,'#913933'],
 'aula-glass':['#343479','#66cfcd','#85efde','#303369'],
 lumen:['#292960','#638fdb','#98eaff','#232557'],
 servereye:['#2d4175','#459ada','#85deff','#173670'],
 watchpost:['#533885','#f989a2',p,'#553478'],
 sortkit:['#137371','#91dcba',m,'#24665e']}[id]
 let g=c.createLinearGradient(0,0,0,100);g.addColorStop(0,top);g.addColorStop(1,bottom);b(0,0,208,100,g)
 for(let i=0;i<60;i++){
  let x=r(208),t=r(75)
  b(x,t,1,1,'#ffffff8a')
  if(!(i%8)){b(x-2,t,5,1,w);b(x,t-2,1,5,w)}
 }
 function clouds(){
  for(let [x,t] of [[-8,43],[150,54],[20,68],[138,76]]){
    for(let i=0;i<22;i++){let q=x+r(57),height=r(9);b(q,t-height,3+r(20),height,'#ffffff20')}
    b(x-5,t,77,1,'#fff4d566')
  }
 }
 if(id==='bookflow'){
   // Barber studio with lit windows and a candy-striped pole.
   for(let j=0;j<12;j++)for(let i=0;i<14;i++)b(i*16-j%2*8,j*9,15,8,'#711e4522')
   for(let x of [-14,166]){box(x,29,55,66,back);b(x+5,34,45,50,'#ffb26f');b(x+6,35,43,33,'#ffdf97');b(x+24,33,4,55,back);b(x+5,48,46,3,back)}
   b(0,85,208,15,back)
   for(let j=0;j<4;j++)b(0,87+j*4,208,1,'#bc5e61')
   box(51,21,89,66,'#562d4d');box(57,27,42,55,'#ffba75');box(101,27,33,58,'#b75751')
   b(60,29,36,35,'#ffd285');b(105,30,25,31,'#ffcd7d')
   for(let x of [65,90]){b(x,29,1,9);disc(x,40,3,w)}
   b(69,54,17,11,back);b(73,50,10,4,back);b(69,66,18,4,back);b(76,70,4,9)
   b(104,65,4,2,w);b(48,85,94,4,n)
   box(46,12,99,15,n)
   for(let j=0;j<11;j++){let x=47+9*j;b(x,14,9,10,j%2?w:p);b(x+1,24,7,3,j%2?'#ffcd9b':'#e5605c')}
   box(143,31,15,48,w)
   for(let j=0;j<41;j++)b(145,34+j,11,1,[p,w,'#779be4',w][Math.floor(j/5)%4])
   for(let i=0;i<11;i++)for(let j=0;j<41;j++)b(145+i,34+j,1,1,[p,w,'#779be4',w][Math.floor((j+i*.7)/5)%4])
   box(141,27,19,7,l);box(141,75,19,7,l);b(147,34,2,41,'#ffffff64')
   for(let x of [35,165]){for(let i=0;i<9;i++)disc(x+r(10)-5,72-r(11),4,'#385457');box(x-6,75,13,12,'#ef825a')}
 }else if(id==='neurodesk'){
  clouds()
  for(let i=0;i<3;i++){let x=[37,168,26][i],t=[30,39,71][i];disc(x,t,7,l);b(x+5,t-14,2,15,l);b(x+5,t-14,6,3,l)}
  for(let j=0;j<27;j++){let h=2+Math.floor(Math.abs(Math.cos(j*.5))*13);b(1+j*8,75-h,4,h*2,'#fcbeff66')}
  b(103,14,3,11);disc(104,12,5,n);disc(104,12,3,p)
  box(76,65,56,30,n);box(82,68,44,23,l);box(94,71,20,7,'#be8bea')
  box(65,23,78,46,'#dfd9fd');b(68,27,72,8,w)
  box(73,32,62,29,'#282047')
  for(let x of [85,116]){b(x,39,6,11,m);b(x+1,38,4,13,m);b(x-4,51,7,2,p)}
  b(100,50,9,2,m);b(99,48,2,2,m);b(108,48,2,2,m)
  for(let x of [57,139]){box(x,35,12,24,'#9f82ef');b(x+2,40,3,12,w)}
  for(let x of [64,128])box(x,72,16,16,w)
 }else if(id==='datapulse'){
   for(let i=0;i<208;i+=13)b(i,0,1,100,'#b0f6f033')
   for(let i=0;i<100;i+=13)b(0,i,208,1,'#b0f6f033')
   b(0,83,208,18,back);b(0,84,208,2,m)
   box(57,12,94,62,'#a1f2d4');box(63,18,82,47,'#153e51')
   for(let [i,h] of [10,17,12,24,32].entries())box(69+i*14,60-h,12,h,[l,m,p,y,m][i])
   for(let [x,t,X,T] of [[70,38,88,29],[88,29,101,34],[101,34,129,20]])line(x,t,X,T,w)
   b(99,74,11,8);box(87,79,35,6,l);box(70,87,68,7,w)
   box(158,69,19,17,w);box(173,72,9,10,back);b(160,71,15,2,n)
   for(let j=0;j<11;j++)b(166+Math.sin(j*.6)*2,54+j,2,1,w)
   for(let j=0;j<7;j++)line(36,68,25+r(24),45+r(22),'#196451',4)
   box(25,65,23,20,'#fc9872')
 }else{
   clouds()
   disc(104,49,39,'#ffffff17')
   for(let x=0;x<208;){let h=r(21)+4;b(x,100-h,11,h,back);for(let i=0;i<3;i++)b(x+3+r(5),100-r(h),2,1,glint);x+=9}
   if(id==='leadforge'){
    box(62,18,76,53,l);disc(82,37,8);b(72,49,21,11);b(75,46,15,3)
    for(let j=0;j<3;j++)b(101,31+j*6,27-j*4,3,n)
    box(100,46,51,33,w);line(102,48,125,63,n,3);line(125,63,147,48,n,3);disc(147,46,10,n);disc(147,46,8,p)
    b(146,41,2,10,w);b(142,45,10,2,w)
   }else if(id==='pricehawk'){
    for(let [x,t,X,T] of [[0,27,27,51],[27,51,44,39],[44,39,76,67],[126,67,163,36],[163,36,178,42],[178,42,207,18]])line(x,t,X,T,w)
    for(let j=0;j<3;j++){disc(123,61-j*5,22,n);disc(123,61-j*5,19,y);disc(123,61-j*5,13,'#dc8332');disc(123,61-j*5,10,y)}
    box(64,20,47,56,w);box(81,14,13,12,p);line(76,60,98,36,n,4);disc(79,40,5,p);disc(98,59,5,p)
   }else if(id==='aula-glass'){
    box(42,22,124,58,n);box(42,19,124,58,l);box(45,22,118,52,n)
    for(let j=0;j<6;j++)for(let i=0;i<14;i++){
     if((i>=12&&j<3)||(j===5&&i>3&&i<9))continue
     const color=[p,y,w,m,l,'#c7a2ff'][Math.floor((i+j)/3.2)]
     b(48+i*8,25+j*8,i===3&&j===5?47:7,7,color)
     b(49+i*8,26+j*8,3,1,'#ffffffaa')
    }
    b(144,25,15,23,m);disc(151,36,6,n);disc(151,36,3,w)
   }else if(id==='lumen'){
    box(68,12,73,73,n)
    for(let i of [-31,31])for(let j of [-31,31])disc(104+i,48+j,2,l)
    for(let x=-32;x<=32;x++)for(let y=-32;y<=32;y++){
     const radius=Math.hypot(x,y),angle=Math.atan2(y,x)+Math.PI
     if(radius<=32 && radius>=26)b(104+x,48+y,1,1,'hsl('+Math.floor(angle*57)+' 94% 74%)')
     if(radius<23 && radius>7 && (angle*7+radius*.24)%6.283<4)b(104+x,48+y,1,1,l)
    }
    disc(104,48,6,w)
   }else if(id==='servereye'){
    for(let i=0;i<3;i++){box(63,16+21*i,72,20,l);b(69,24+21*i,23,4);b(122,23+21*i,6,6,m)}
    disc(128,58,22,n);disc(128,58,18,glint);disc(128,58,14,w);disc(128,58,9,n);b(128,51,5,5,w);line(142,73,152,83,n,6)
   }else if(id==='watchpost'){
    disc(138,29,18,w);disc(132,24,17,'#915699')
    disc(97,62,29,n);b(68,63,59,27);b(60,60,75,5,n);b(68,66,58,2,glint)
    for(let i=74;i<125;i+=9)b(i,72,4,7,y)
    for(let j=0;j<33;j++)b(99+j,42-j*.66,11,11,n)
    b(136,19,5,16);b(140,20,2,13,p)
   }else{
    for(let j=0;j<3;j++){let x=62+j*8,t=16+j*11;box(x,t,29,13,w);box(x,t+6,71,36,[p,y,m][j]);b(x+6,t+13,24,4);b(x+6,t+20,17,3)}
   }
 }
}
