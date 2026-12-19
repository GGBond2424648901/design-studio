// Each frame is a pure function of normalized time. Coordinate system: 400 × 220.
function paintCase(canvas,g,j,t){
 const c=canvas.getContext('2d',{alpha:false}),{sin:S,cos:C,PI,abs:A,pow,sqrt,round:R,min,max,floor:F}=Math,T=PI*2,a=t*T
 c.setTransform(canvas.width/400,0,0,canvas.height/220,0,0)
 c.lineCap=c.lineJoin='round'
 const white='#ffffff',ink='#15213e',blue='#285bff',light='#e9effb',gray='#8292ad',violet='#8755f3',mint='#13b584',red='#fa5374',gold='#ffb54b',sky='#43c8fa'
 const hues=[blue,violet,mint,red,'#087eba','#ef762d','#5561e7','#107d7d']
 const accent=hues[(g+j)%8],palette=[blue,sky,violet,gold,mint,red]
 const sat=x=>max(0,min(1,x)),mix=(l,r,u)=>l+(r-l)*u,ease=x=>sat(x)**2*(3-2*sat(x)),rise=(l,r)=>ease((t-l)/(r-l)),pulse=(l=.08,r=.41,m=.65,n=.96)=>rise(l,r)-rise(m,n)
 const u=pulse(),w=.5-.5*C(a),v=pulse(.06,.27,.72,.96),progress=rise(.03,.79)-rise(.88,1)
 const seq=(n,fn)=>{for(let i=0;i<n;i++)fn(i)},each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
 const gradient=(gradient,colors)=>{colors.forEach((k,i)=>gradient.addColorStop(i/(colors.length-1),k));return gradient}
 const grad=(x,y,h,b,...cols)=>gradient(c.createLinearGradient(x,y,h,b),cols)
 const rad=(x,y,r,...cols)=>gradient(c.createRadialGradient(x,y,0,x,y,r),cols)
 function box(x,y,b,h,k=white,r=8){c.fillStyle=k;c.beginPath();c.roundRect(x,y,b,h,max(0,min(r,A(h/2),A(b/2))));c.fill()}
 function bg(k){box(0,0,400,220,k,0)}
 function dot(x,y,r,k=blue){c.fillStyle=k;c.beginPath();c.arc(x,y,max(0,r),0,T);c.fill()}
 function arc(x,y,r,l,b,k,d=3){c.beginPath();c.arc(x,y,r,l,b);c.strokeStyle=k;c.lineWidth=d;c.stroke()}
 function path(pts,k,d=2,fill=false){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.fillStyle=k;c.fill()}else{c.strokeStyle=k;c.lineWidth=d;c.stroke()}}
 const line=(x,y,h,b,k,d)=>path([[x,y],[h,b]],k,d)
 function text(s,x,y,size=14,k=ink,weight=600,align='center'){c.fillStyle=k;c.font=weight+' '+size+'px "Segoe UI","Microsoft YaHei",sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
 function layer(fn,opacity=1,x=0,y=0,rot=0,scale=1){c.save();c.globalAlpha*=sat(opacity);c.translate(x,y);c.rotate(rot);c.scale(scale,scale);fn();c.restore()}
 function crop(x,y,b,h,fn,r=0){c.save();c.beginPath();c.roundRect(x,y,max(0,b),max(0,h),r);c.clip();fn();c.restore()}
 function panel(x=55,y=34,b=290,h=152,k=white,r=16){c.save();c.shadowColor='#293e7725';c.shadowBlur=14;c.shadowOffsetY=7;box(x,y,b,h,k,r);c.restore()}
 function check(x,y,k=white,d=1){path([[x-8*d,y],[x-2*d,y+6*d],[x+9*d,y-6*d]],k,3*d)}
 function cursor(x,y){layer(()=>{const p=[[0,0],[21,14],[12,15],[18,26],[13,29],[7,18],[0,24],[0,0]];path(p,white,4);path(p,ink,0,true)},1,x,y,-.15)}
 function chip(s,x,y,b,k=blue,fg=white){box(x-b/2,y-16,b,32,k,16);text(s,x,y,14,fg)}
 function stripes(x,y,b,n=3,k=light,space=15){seq(n,i=>box(x,y+i*space,b*(1-i*.13),7,k))}
 function avatar(x,y,i,r=15){dot(x,y,r,palette[i%6]);text('ALYMFX'[i%6],x,y,r,white)}
 function windowCard(x,y,b,h,k=blue){panel(x,y,b,h,grad(x,y,x+b,y+h,k,ink),13);seq(3,i=>dot(x+16+i*11,y+15,3,'#ffffff99'));box(x+13,y+33,b*.28,h-46,'#ffffff36');stripes(x+b*.41,y+36,b*.49,3,'#ffffff52')}
 function photo(x,y,b,h,i=0,offset=0){crop(x,y,b,h,()=>{
  const k=[['#ef9b77','#ffeac4','#ba5951','#743c55'],['#79ceff','#fff7cf','#427cb4','#1c365b'],['#80dbc9','#ffefbb','#168079','#105460'],['#9885ff','#ffd4e6','#785293','#312f68']][i%4]
  box(x,y,b,h,grad(x,y,x,y+h,k[0],k[1]),0);dot(x+b*.69,y+h*.34,b*.077,'#fff8da')
  seq(2,z=>path([[x,y+h],...each(38,l=>[x+l*b/37,y+h*(.59+z*.2+.09*S(l*.2+z*2+offset*(z+1))+.052*C(l*.51+i+z))]),[x+b,y+h]],k[2+z],0,true))
 },9)}
 function plot(x,y,b,h,n,k=blue,shift=0){
  const pts=each(81,i=>[x+i*b/80,y+h*(.81-.58*i/80+.1*C(i*.24+shift)+.058*S(i*.14+shift))])
  crop(x-3,y-5,b*sat(n)+5,h+10,()=>{path([[x,y+h],...pts,[x+b,y+h]],grad(0,y,0,y+h,k+'69',k+'00'),0,true);path(pts,k,3)})
 }
 function meter(x,y,b,p,k=blue,h=9){box(x,y,b,h,light);box(x,y,b*sat(p),h,k)}
 function plus(x,y,k,d=8){line(x-d,y,x+d,y,k,3);line(x,y-d,x,y+d,k,3)}
 bg(grad(0,0,400,220,['#e3e5ff','#dcf9ee','#d6e9ff','#eadffc','#dcf8e8','#e3eeff','#ffefd6','#e2e8ff'][(g+j*3)%8],'#f5f8ff'))
 if(g===0)switch(j){
 case 0:{
  bg(rad(195,105,218,'#9c9afa','#dedaff','#efe9ff'))
  const r=73+S(a*2)*4+S(5*a)*2
  dot(200,110,r+12,rad(200,110,r+13,'#875ff9','#b0b1ff00'))
  dot(200,110,r,rad(183+S(a)*20,105,r+15,'#3920c8','#4964ff','#9f79fd','#cbfaff','#fff'))
  seq(21,k=>seq(28,l=>{const f=l/28*T+a+k*.05,b=(k-10)*.14;dot(200+r*C(b)*S(f),110+r*S(b)+7*C(f)*C(b),.8,C(f)>0?'#ffffff8c':'#ffffff25')}))
  seq(35,k=>{const h=1.7+Math.exp(-A(k-17)*.19)*(6+36*pow(S(a*4+k*2.4),2));box(45+k*9,110-h,3.6,2*h,white)})
  break}
 case 1:{
  panel(42,42,316,136);dot(72,70,12,violet);text('✦',72,69,15,white);text('Assistant',95,70,15,ink,650,'left')
  const s='我整理了本周的设计灵感，|一起来看看这三个交互细节。',count=F(progress*s.length)
  const rows=s.slice(0,count).split('|');rows.forEach((row,i)=>text(row,65,111+25*i,16,ink,450,'left'))
  box(66+c.measureText(rows.at(-1)).width,101+(rows.length-1)*25,2,20,blue)
  break}
 case 2:panel();seq(3,i=>{const y=69+41*i,p=progress*3-i;dot(93,y,12,p>=.94?mint:light);if(p>=.94)check(93,y,white,.7);else if(p>=0)arc(93,y,10,a*4,a*4+4,blue);text(['分析需求','查找设计参考','汇总关键细节'][i],119,y,16,p>=0?ink:gray,600,'left');if(i<2)line(93,y+16,93,y+25,light,2)});break
 case 3:avatar(98,129,2,22);panel(132,73,152,74,white,32);dot(139,141,9,white);seq(3,i=>dot(175+i*32,110-12*max(0,S(a*2-i*.9)),8,accent));break
 case 4:{const h=v*54;panel(48,76-h/2,304,68+h);text('⌘',81,110-h/2,24,blue);text('search_files',168,110-h/2,18);chip(u>.7?'完成':'查找中',292,110-h/2,75,u>.7?mint:blue);layer(()=>{box(70,118,257,32,light);text('motion.ts      +  3  个匹配',198,134,14)},u);break}
 case 5:{panel(46,52,308,116);let n=R(24+69*w);text('上下文',72,87,16,ink,600,'left');text(n+'%',325,87,21,n>80?red:blue,700,'right');seq(34,i=>box(70+i*7.7,117,5,24,i<n*.34?n>80?red:blue:light));break}
 case 6:panel(43,86,314,85);text('来自研究报告',131,128,17);seq(3,i=>{let m=sat(1-A(progress*2-i));dot(219+i*39,128,13+m*3,m>.5?blue:light);text(i+1,219+i*39,128,13,m>.5?white:ink)});chip(['原始数据','趋势图表','参考文献'][R(progress*2)],218+78*progress,69,102,ink);break
 case 7:panel();seq(4,i=>{const y=61+i*31,del=rise(.12+i*.12,.3+i*.12)-rise(.85,1);box(80,y,225-i*19,13,grad(380*t-80,0,380*t+80,0,light,'#fafcff',light));layer(()=>{box(78,y-4,250,23,white);text(['周报已整理完成','01   新增 12 条参考','02   更新了演示素材','03   输出最终版本'][i],80,y+6,15,ink,550,'left')},del)});break
 case 8:bg('#09292e');seq(4,i=>arc(200,110,22*i+20,0,T,'#235353',1));seq(22,i=>{const f=i*2.4,r=22+i*3,x=200+C(f)*r,y=110+S(f)*r;dot(x,y,2+4*pow(max(0,C(f-a)),12),'#55efbe')});seq(35,i=>line(200,110,200+C(a-i*.025)*87,110+S(a-i*.025)*87,'rgba(66,255,194,'+(.45-i*.012)+')',3));break
 case 9:box(48,123,304,57,white,18);seq(3,i=>{const m=i===1?u:0;chip(['改写','生成摘要','翻译'][i],mix(98+i*101,116,m),mix(74,151,m)-14*S(m*PI),90,m>.4?blue:white,m>.4?white:ink)});dot(319,151,17,ink);text('↑',319,150,21,white);break
 case 10:line(78,102,322,102,'#c2cdef',5);seq(3,i=>{let x=78+i*122;dot(x,102,29,white);avatar(x,102,i,21);text(['Planner','Writer','Editor'][i],x,153)});arc(78+244*progress,102,30,0,T,blue,3);break
 case 11:panel(75,19,250,182);photo(86,30,228,160,3);seq(12,i=>seq(8,k=>layer(()=>box(86+19*i,30+20*k,20,21,'#e4eafd',0),sat(1+(i+k+S(i*k)*4)/4-progress*7))));break
 case 12:windowCard(44,25,312,170);box(52,54,296,134,ink);['const data = [12, 28, 36]','const max = Math.max(...data)','return data.map(value =>','    value / max',')'].forEach((s,k)=>{text(k+1,77,72+23*k,12,gray);text(s.slice(0,R(s.length*sat(5*progress-k))),96,72+23*k,14,[sky,'#ffca9b','#e1a5ff',white,white][k],500,'left')});break
 case 13:panel(33,70,334,80);text('设计一个',56,110,17,ink,600,'left');text('动态仪表板',124,110,17,u>.72?ink:gray,500,'left');box(121+89*u,99,2,22,blue);chip('Tab',315,110,58,light,gray);break
 case 14:panel();text('允许修改此文档？',200,78,19);chip('取消',140,136,90,light,gray);chip(u>.8?'已允许':'允许',254,136,105,u>.8?mint:blue);cursor(311-u*50,177-u*39);break
 case 15:{let k=min(2,F(progress*3));panel(83,79,234,62);dot(120,110,14,[red,light,mint][k]);if(k===0)text('!',120,110,18,white);if(k===1)arc(120,110,12,a*6,a*6+4,blue);if(k===2)check(120,110);text(['连接失败 · 重试','正在重新连接','连接已恢复'][k],217,110,17);break}
 }
 if(g===1)switch(j){
 case 0:{bg(grad(0,0,385,214,'#baf4e5','#e1fff4'));panel(97,65,206,90,white,45);box(104,72,192,76,grad(119,0,292,0,'#d4e6ff','#3c74ff','#103aff'),38);layer(()=>box(104,72,192,76,'#e5ecf9',38),1-u);const x=142+116*u,d=20*S(u*PI);panel(x-32-d,78+d*.32,64+2*d,64-d*.64,grad(x,78,x+15,143,white,'#e4edff'),35);break}
 case 1:panel(145,55,110,110,white,35);seq(12,i=>{const q=(t+.9)%1,f=i*T/12;dot(200+C(f)*q*155,112+S(f)*q*155+q*q*110,6*sat(1-1.7*q),palette[i%6])});layer(()=>{c.fillStyle=u>.3?red:'#b6c3dd';c.fill(new Path2D('M0 23 C-67 -14 -13 -42 0 -18 C13 -42 67 -14 0 23'))},1,200,113,0,.89+.3*S(PI*u)+.14*u);break
 case 2:panel(51,81,298,58,white,19);box(57+95*(rise(.1,.26)+rise(.42,.55)-2*rise(.79,.96)),87,96,46,blue,13);['日','周','月'].forEach((s,i)=>text(s,105+i*95,110,17,(t<.18||t>.93?0:t<.49||t>.835?1:2)===i?white:ink));break
 case 3:panel(61,78,278,64,white,34);text('滑动以确认',213,110,15,gray);box(66,83,54+214*u,54,u>.92?mint:ink,27);if(u>.92)check(307,110);else text('→',93+214*u,109,28,white);break
 case 4:seq(6,i=>{const q=sat(progress*6-i);box(54+50*i,80,43,61,q>.1?white:'#e6edf9');if(q>.01)text('583219'[i],75+50*i,110+10*(1-q),23,ink);else if(!i||progress*6>i-1)box(75+50*i,98,2,24,blue)});break
 case 5:panel(98,78,204,64);if(u>.6)check(143,110,mint);else{box(125,95,23,25,ink,5);box(127,97,19,21,white,3);box(132+6*u,101,23,25,ink,5);box(134+6*u,103,19,21,white,3)}text(u>.6?'已复制':'复制链接',218,110,18);break
 case 6:panel(31,84,338,67,'#ffffffdd',24);seq(6,i=>{let d=Math.exp(-((i-w*5)**2)*1.6);layer(()=>{box(-21,-21,42,42,palette[i],12);text(['⌘','♪','✦','✎','☏','✉'][i],0,0,24,white)},1,65+i*54,118-27*d,0,1+.55*d)});cursor(66+w*270,141);break
 case 7:panel(46,75,308,70);seq(5,i=>{const q=sat(progress*5-i);text('★',91+i*54,109-S(q*PI)*9,36+S(q*PI)*8,q>.35?gold:light)});break
 case 8:panel(72,76,256,68);box(95,96,28,28,u>.1?mint:light);crop(96,94,26*u,31,()=>check(109,110));text('完成设计评审',144,110,18,u>.8?gray:ink,500,'left');line(142,110,142+116*u,110,gray,2);break
 case 9:seq(5,i=>{const x=200+(i-2)*(34+24*u),y=112-(i===3?18*u:0);dot(x,y,26,white);avatar(x,y,i,23)});layer(()=>chip('Mina',257,45,66,ink),u);break
 case 10:panel();seq(3,i=>stripes(83,60+i*32+32*w,216,1));arc(200,35+w*39,12,a*3,a*3+5*w,blue,3);break
 case 11:panel(36,75,328,70,white,36);seq(5,i=>{const q=max(0,1-A(4*w-i));text(['👍','❤️','😄','✨','👏'][i],77+62*i,112-12*q,31+15*q)});chip(['赞','喜欢','开心','精彩','鼓掌'][R(4*w)],77+248*w,45,72,ink);break
 case 12:{let x=63+15*S(a*9)*S(v*PI);box(x,71,274,58,u>.3?red:gray,12);box(x+2,73,270,54,white,10);text('name@example',x+21,100,17,ink,500,'left');layer(()=>text('请输入完整的邮箱地址',65,150,14,red,500,'left'),v);break}
 case 13:panel(108,79,184,62,ink,31);text('探索更多',200-v*17,110,18,white);crop(228,80,50*v,60,()=>text('↗',248,109,26,white));cursor(304-52*u,173-54*u);break
 case 14:panel(47,80,306,60);seq(3,i=>arc(64,110,10+i*6,-.65,.65,w*3>i?ink:light,2.5));meter(103,106,167,w);dot(103+w*167,110,10,blue);text(R(w*100),312,110,16);break
 case 15:layer(()=>{dot(0,30,8,gold);box(-27,-24,54,54,gold,26);box(-33,15,66,15,gold);dot(0,-24,5,gold)},1,200,110,.4*S(a*7)*S(u*PI));dot(228,81,16+3*S(u*PI),red);text(3+R(u),228,81,16,white);break
 }

 if(g===2)switch(j){
 case 0:bg(grad(0,0,400,220,'#cce6ff','#e0f5ff'));windowCard(67+60*u,47-21*u,222-10*u,130-18*u,'#5281d8');layer(()=>windowCard(-111,-65,222,130,'#2250ba'),1,231-73*u,104+24*u,.05-.11*u);break
 case 1:windowCard(51,26,298,168);box(0,0,400,220,'rgba(20,28,72,'+.4*v+')',0);layer(()=>{panel(-104,-58,208,116);text('保留此次修改？',0,-21,18);chip('保存',0,21,158)},v,200,110,0,.72+.28*v);break
 case 2:panel(42,22,316,176);stripes(69,53,224,5,light,25);crop(42,22,316,176,()=>{let x=368-168*u;panel(x,22,168,176,ink);text('图层',x+43,55,16,white);stripes(x+24,91,103,4,'#7185ad',22)},16);break
 case 3:panel(41,76,318,68);let bar=rise(.04,.27)+rise(.4,.61)-2*rise(.77,.99);box(62+98*bar,133,60+19*S(PI*bar)**2,4,blue);['概览','设计资源','历史'].forEach((s,i)=>text(s,93+105*i,105,16,A(i-bar)<.6?blue:gray));break
 case 4:panel(44,20,312,180);seq(6,i=>photo(57+i%3*98,33+F(i/3)*80,91,74,i));photo(155-98*u,33,91+195*u,74+80*u,1);break
 case 5:chip('项目选项  ﹀',200,43+60*(1-v),174,ink);crop(90,65,220,146*v,()=>{panel(113,65,174,139);['重命名','创建副本','移动到…'].forEach((s,i)=>text(s,139,91+i*41+(1-v)*20,16,ink,500,'left'))});break
 case 6:panel(55,50-25*u,290,120+50*u);seq(3,i=>{const y=70+40*i+(i?25:-25)*u;text(['设计原则','交互细节','开发交付'][i],79,y,16,ink,600,'left');layer(()=>plus(0,0,gray,6),1,318,y,i?0:u*.78)});layer(()=>stripes(80,69,181,2),u);break
 case 7:seq(3,i=>{const q=i===2?u:0;layer(()=>photo(-92,-60,184,120,2-i),1,190+(i-1)*16+q*81,97+i*11-13*q,(i-1)*.13+q*.19)});break
 case 8:seq(4,i=>{let q=ease(v*1.6-.2*i),f=-PI*.85+i*.73;dot(199+99*C(f)*q,151+99*S(f)*q,23,palette[i]);text(['✦','✎','↗','✉'][i],199+99*C(f)*q,151+99*S(f)*q,20,white)});dot(199,151,29,ink);layer(()=>plus(0,0,white,12),1,199,151,v*.785);break
 case 9:photo(0,0,400,220,1);c.save();c.beginPath();c.arc(122,138,w*320,0,T);c.clip();photo(0,0,400,220,3);c.restore();dot(122,138,8,white);break
 case 10:seq(3,i=>{let q=i?rise(.03+i*.16,.25+i*.16)-rise(.84,.99):1;layer(()=>{panel(-121,-26,242,52);dot(-94,0,12,palette[i]);check(-94,0,white,.6);text(['已完成同步','已发送邀请','发布成功'][i],-69,1,15,ink,600,'left')},q,200,83+29*i+68*(1-q),0,.85+i*.08)});break
 case 11:c.save();c.translate(200,110);c.scale(max(.015,A(C(w*PI))),1);if(w<.5)photo(-113,-70,226,140,0);else{panel(-113,-70,226,140);text('日落时分',0,-38,19);stripes(-87,-8,171)}c.restore();break
 case 12:crop(64,25,272,176,()=>seq(3,i=>{const y=34+i*54-(i===2?50*rise(.5,.67)*(1-rise(.8,1)):0);if(i===1)layer(()=>{box(64,y,272,45,red);text('删除',298,y+22,14,white)},1-pulse(.42,.52,.76,.88));layer(()=>{box(64,y,272,45,white);avatar(91,y+22,i,13);stripes(121,y+18,135,1)},i===1?1-pulse(.4,.52,.76,.86):1,i===1?-85*u:0)}));break
 case 13:photo(0,0,400,220,2);seq(10,i=>crop(i*40,0,41*ease(2*w-i*.1),220,()=>photo(0,0,400,220,0)));break
 case 14:panel(55,82,290,80);seq(4,i=>dot(101+i*66,122,16,i===2&&u>.5?blue:light));layer(()=>{chip('导出图片',233,63,105,ink);path([[225,77],[241,77],[233,87]],ink,0,true)},v,0,9*(1-v));cursor(319-86*v,166-43*v);break
 case 15:panel();text('项目  /  品牌',79,65,16,gray,550,'left');layer(()=>text('/  素材',183,65,16,blue,550,'left'),v,25*(1-u));crop(68,84,264,84,()=>seq(6,i=>photo(71+89*i-u*267,87,82,78,i)));break
 }
 if(g===3)switch(j){
 case 0:{
  bg(grad(0,0,300,210,'#7bb8ff','#c5abff','#ffbffd'))
  seq(9,i=>{let y=-140+i*48;const pts=each(71,k=>[k*6,y+31*S(k*.09+a+i*.41)+13*S(k*.155-a+i*.5)])
  path([...pts,[420,290],[0,290]],grad(100+S(a+i)*48,y-8,159+S(a+i)*48,y+109,'#b4faff','#8b86ff','#f9ceff','#b77afb','#ffe1fb','#91e8ff'),0,true)
  path(pts,'#ffffff70',2)})
  break}
 case 1:bg(grad(0,0,0,220,'#030c28','#123459'));seq(101,i=>{let y=65+28*C(i*.09+a)+20*S(i*.05-a);box(i*4,y-99,5,175,grad(0,y-99,0,y+76,'#827aff00','#5192f14b','#67ffcdad','#29b8e600'),0)});seq(54,i=>dot(i*17%400,i*i*31%220,.85,white));break
 case 2:bg('#111423');seq(25,i=>{let r=1-i*.039;path(each(99,k=>{let f=T*k/98,d=1+.19*S(f*3+a+r*3)+.07*C(f*5-a);return [200+174*r*C(f)*d,110+105*r*S(f)*d]}),grad(36,0,370,230,'#1f243e','#7b86af',white,'#131728','#777e94',white,'#222434'),4+i%3)});break
 case 3:bg('#10183b');seq(31,i=>seq(18,k=>{let x=i*14,y=k*14,d=Math.hypot(x-200-100*C(a),y-110-60*S(a));dot(x,y,1.1+4.6*Math.exp(-d*d/6300),'hsl('+(174+d*.5)+' 95% 75%)')}));break
 case 4:bg(rad(190,100,225,'#a5ffff','#4fb7eb','#2651b2'));seq(8,i=>{let p=(t+i/8)%1;layer(()=>{arc(180,105,p*241,0,T,'#166fcb',8);arc(179,102,p*241,0,T,white,3)},(1-p)*.73)});break
 case 5:bg('#e6dfff');seq(24,i=>{let x=i*17;crop(x,0,17,220,()=>{dot(209+100*C(a)+15*S(i),104+40*S(a),107,blue);dot(162-92*C(a),53,76,'#fa884d');box(x,0,17,220,grad(x,0,x+17,0,'#17284548','#ffffff14','#ffffff97'),0)})});break
 case 6:{
  // Smooth field contours join and split as the sources approach each other.
  bg('#1f1244')
  const sources=each(3,i=>[200+110*C(a+i*T/3),110+45*S(2*a+i*1.7)])
  const field=(x,y)=>{let d=0;for(const [sx,sy] of sources)d+=1300/(12+(x-sx)**2+(y-sy)**2);return d}
  const shades=grad(80,0,280,220,'#ffc597','#ff6679','#d154ea','#5a4bff')
  for(let y=1;y<220;y+=1){
   let start=-1
   for(let x=0;x<=402;x+=2){
    const inside=field(x,y)>1
    if(inside&&start<0)start=x
    if(!inside&&start>=0){c.fillStyle=shades;c.fillRect(start,y,x-start,1.4);start=-1}
   }
  }
  for(const [x,y] of sources)dot(x-8,y-9,27,rad(x-8,y-9,27,'#fff8de90','#ffffff00'))
  break}
 case 7:bg('#1a0d42');seq(9,i=>path(each(121,k=>{let b=k*.047+i*T/9+a;return [200+k*2.1*C(b),110+k*2.1*S(b)]}),grad(0,0,400,220,'#ffb2e1','#ae70fc','#80efff'),6+3*C(i*3+a)));break
 case 8:bg(grad(0,0,0,220,'#884f61','#f39464','#ffd782'));seq(23,i=>{let x=150+80*C(a);path([[x,-55],[i*41-300,240],[i*41-255,240]],'rgba(255,244,181,'+(.11+.1*S(i*4+a))+')',0,true)});break
 case 9:bg('#8f68ff');seq(5,i=>{let x=200+167*C(a+i*1.25),y=110+98*S(2*a+i*3);dot(x,y,222,rad(x,y,222,['#ffada4','#fff8ad','#47fbdd','#6a85ff','#ffbce4'][i],'#ffffff00'))});break
 case 10:bg('#ffeba2');seq(42,i=>seq(24,k=>dot(i*10,k*10,2.9+2.7*S(i*.19+a+C(k*.39-a)*2),'#30245c')));break
 case 11:bg('#100f31');seq(200,i=>{const f=a*(i%3+1)+i*43,r=42+i%109;dot(200+r*C(f),110+r*.44*S(f)+r*.21*C(f),1.6+1.2*S(f),S(f)<0?'#7665b8':'#ffdea6')});dot(200,110,40,rad(194,106,40,white,'#e08bff','#943cff00'));break
 case 12:bg('#101427');panel(67,63,266,94,gradient(c.createConicGradient(a,200,110),['#343254','#3a3f75','#7255fa','#b1f6ff','#4269fd','#343254']),25);box(71,67,258,86,'#14172b',21);text('✦   Generate',200,110,24,white);break
 case 13:{bg('#142449');function xyz(i){const x=(i&1?1:-1),y=(i&2?1:-1),z=(i&4?1:-1),b=z*C(a)-x*S(a),r=50/(1+.14*(b*.9+y*.4));return [200+(x*C(a)+z*S(a))*r,110+(y*.9-b*.4)*r]}seq(8,i=>{for(const k of [1,2,4])if(!(i&k))path([xyz(i),xyz(i+k)],'#6cdfff',2);dot(...xyz(i),4,white)});break}
 case 14:bg(grad(0,0,0,220,'#15123b','#56255e'));dot(201,82,46,grad(0,35,0,118,'#ffe480','#ff4194'));seq(17,i=>{let d=(i+t)/17;const pts=each(85,k=>[k*5,93+d*d*152-26*S(k*.11+d*4+a)*(1-d)-15*S(k*.18+d*7)]);path([...pts,[420,245],[0,245]],'#211843',0,true);path(pts,'#ab80ff',1.1)});break
 case 15:{bg('#191a37');let faces=each(9,i=>{const f=a+i*T/9;return{z:C(f),pts:[-1,1].flatMap(k=>[-k,k].map(l=>[200+79*S(f+l*PI/9),110+15*C(f+l*PI/9)+57*k]))}});faces.sort((b,d)=>b.z-d.z).forEach(({pts,z})=>path(pts,grad(0,40,0,180,'hsl(185 96% '+(57+z*30)+'%)','hsl(245 77% '+(42+z*14)+'%)'),0,true));path(each(9,i=>[200+79*S(a+(i+.5)*T/9),53+15*C(a+(i+.5)*T/9)]),'#d4ffff',0,true);break}
 }

 if(g===4){
 const center=200
 function polar(i,n,r){return [center+r*S(T*i/n),110-r*C(T*i/n)]}
 const val=i=>.52+.27*S(i*2.63+a)+.16*C(i+a*2)
 switch(j){
 case 0:{bg(grad(0,0,0,220,'#ecfcf0','#d4ffe9'));seq(9,i=>line(0,20+24*i,400,20+24*i,'#99dabc48',1))
 const h=x=>164-109*x/400+17*C(x*.04)+5*S(a+x*.025),x=36+w*328
 const pts=each(101,i=>[i*4,h(i*4)])
 path([[0,225],...pts,[400,225]],grad(0,26,0,216,'#10cf7cbf','#1bd67b00'),0,true);path(pts,'#00a768',3.2)
 line(x,h(x),x,220,'#12bf75',1);dot(x,h(x),7,mint);dot(x,h(x),4,white);chip(R((195-h(x))*14).toLocaleString(),x,max(20,h(x)-33),68,ink);break}
 case 1:panel(29,22,342,176);seq(7,i=>{seq(2,k=>{let h=20+112*val(i+k);box(52+i*44+k*16,166-h,13,h,k?'#a6c6ff':blue,4)});text('一二三四五六日'[i],65+i*44,181,11,gray)});break
 case 2:{let q=.28+.49*w;arc(200,110,70,0,T,white,24);arc(200,110,70,-PI/2,-PI/2+T*q,blue,24);arc(200,110,70,-PI/2+T*q+.34,PI*1.5-.38,violet,24);text(R(100*q)+'%',200,110,30);break}
 case 3:seq(4,i=>path(each(7,k=>polar(k,6,22*(i+1))),'#bdcbe3',1));seq(6,i=>path([[200,110],polar(i,6,88)],'#bdcbe3',1));let pts=each(7,i=>polar(i,6,28+66*val(i%6)));path(pts,'#617fff55',0,true);path(pts,blue,2);pts.forEach(q=>dot(...q,4,blue));break
 case 4:bg('#052e32');seq(21,i=>line(i*20,0,i*20,220,'#154040',1));seq(11,i=>line(0,i*20,400,i*20,'#154040',1));path(each(301,i=>{let x=(i*4/3-400*t+500)%100;return[i*4/3,111+S(x*.28)*4-77*Math.exp(-(((x-50)/3)**2))+35*Math.exp(-(((x-57)/4)**2))]}),'#57fabc',2.7);break
 case 5:panel(25,29,350,162,ink);seq(18,i=>seq(7,k=>box(47+i*17,51+k*17,14,14,'hsl(157 79% '+(14+58*val(i+k*7))+ '%)',3)));break
 case 6:seq(8,i=>{let y=185;seq(3,k=>{let h=17+37*val(k+i);y-=h;box(44+i*40,y,29,h-2,[blue,sky,'#a7deff'][k],5)})});break
 case 7:arc(200,151,99,PI,2*PI,white,19);arc(200,151,99,PI,PI*(1+w),blue,19);seq(21,i=>path([80,69].map(r=>[200-r*C(i*PI/20),151-r*S(i*PI/20)]),gray,1.5));line(200,151,200-68*C(w*PI),151-68*S(w*PI),ink,4);dot(200,151,8,ink);text(R(w*120)+' km/h',200,184,18);break
 case 8:panel(32,21,336,178);seq(18,i=>dot(68+i%6*49+16*C(i*11+a),61+F(i/6)*50+21*S(i*9+a),6+23*val(i),palette[i%6]+'bd'));break
 case 9:panel();plot(72,49,250,116,1,blue,0);plot(72,61,250,116,1,violet,2.6);line(72+250*w,45,72+250*w,173,gray,1);break
 case 10:seq(3,i=>{let y=51+i*57;const flow=k=>[58+284*k,88+i*22+(y-88-i*22)*ease(k)]
 path(each(41,k=>flow(k/40)),palette[i]+'70',19);seq(7,k=>dot(...flow((t+k/7)%1),3,palette[i]));box(337,y-17,12,34,palette[i])});box(47,72,13,75,ink);break
 case 11:bg(ink);seq(19,i=>{let y=145-i*4.8+17*S(i*1.1),k=i%3?mint:red;layer(()=>{line(0,-27,0,26,k,1);box(-5,-14,10,28,k,1)},1,33+i*18,y,0,.12+.88*ease(20*progress-i))});break
 case 12:seq(4,i=>{let n=i<2?mix(i,1-i,u):i;let b=(i<2?mix(225-34*i,180+65*i,u):162-i*18);text('ABCD'[i],62,58+n*36);box(85,46+n*36,b,23,palette[i],5);text(R(b),104+b,58+n*36,13)});break
 case 13:seq(18,i=>{const r=40+58*val(i);path([[200,110],...each(10,k=>polar(i+k/10,18,r))],'hsl('+(190+i*6)+' 80% 64%)',0,true)});dot(200,110,21,white);break
 case 14:panel();['浏览','收藏','转发'].forEach((s,i)=>{let y=69+i*41;text(s,104,y);text(R(23200/(i+1)+386*w).toLocaleString(),210,y,21);text('↑ '+(2+3*val(i)).toFixed(1)+'%',284,y,13,mint)});break
 case 15:{let f=x=>110+58*S((x-200)*.021),x=72+256*w,m=1.218*C((x-200)*.021);line(22,110,378,110,gray,1);line(200,18,200,203,gray,1);path(each(351,i=>[25+i,f(25+i)]),blue,3);line(x-61,f(x)-61*m,x+61,f(x)+61*m,red,2);dot(x,f(x),6,red);break}
 }}
 if(g===5){
 panel(40,21,320,178,white,14)
 const label=(s,k=ink)=>text(s,64,50,16,k,650,'left')
 const row=(i,y,x=64,b=264)=>{avatar(x+10,y,i,10);stripes(x+30,y-3,b*.4,1,'#d3dff3');box(x+b-51,y-7,48,14,i%2?'#c1f6e2':'#dae3ff')}
 switch(j){
 case 0:{const b=42+52*u;box(50,32,b,156,ink,9);seq(5,i=>{box(64,51+i*27,13,13,i?gray:sky,4);if(u>.1)box(83,54+i*27,44*u,6,i?gray:white)});const x=b+65,d=340-x;seq(3,i=>{box(x+i*d/3,33,d/3-6,45,light);box(x+9+i*d/3,47,23,7,blue);box(x+9+i*d/3,62,15,5,gray)});plot(x,87,d-4,93,1,blue,a);break}
 case 1:label('本月收入');text('¥ '+R(84300+4200*w).toLocaleString(),61,102,30,ink,700,'left');chip('↑ '+(4+w*8).toFixed(1)+'%',285,101,91,'#defaf0',mint);plot(61,126,279,57,1,mint,a);break
 case 2:label('成员列表');chip(u>.62?'已筛选':'全部',289,51,78,u>.62?blue:light,u>.62?white:ink);seq(4,i=>layer(()=>row(i,85+i*30-(i>1?30*v:0)),i===1?1-v:1));break
 case 3:seq(3,i=>{box(53+i*99,38,94,142,light);text(['待办','进行中','完成'][i],100+99*i,57,13);box(62+i*99,115,76,43,white);stripes(72+i*99,128,58,2)});panel(61+198*w,72-15*S(w*PI),78,39,violet,7);text('UI 评审',100+198*w,92-15*S(w*PI),13,white);break
 case 4:plot(62,42,275,80,1,violet,a);plot(62,133,275,44,1,gray);box(62+w*161,131,114,47,'#245fff22',5);[61,171].forEach(x=>box(x+w*161,131,5,47,blue));break
 case 5:seq(4,i=>{let b=progress*4>i;box(63,44+i*33,17,17,b?blue:light,4);if(b)check(71,52+i*33,white,.55);stripes(96,48+i*33,185,1)});layer(()=>chip('已选择  '+Math.ceil(progress*4)+'  项     ·     归档',200,169,197,ink),v);break
 case 6:label('消息');stripes(64,86,231,5);crop(40,21,320,178,()=>{let x=304-144*v;panel(x,21,208,178,ink);seq(3,i=>{avatar(x+29,62+47*i,i);stripes(x+52,51+47*i,106,2,gray);dot(x+174,57+i*47,4,progress*3>i?mint:blue)})},14);break
 case 7:label('项目名称');text(u>.5?'↑  时间':'↓  时间',301,49,14,blue);seq(4,i=>row(i,84+29*mix(i,3-i,u)));break
 case 8:label('云端存储');text((45+w*25).toFixed(1)+' GB',65,91,26,ink,700,'left');let start=65;[79+45*w,53-20*w,34+21*w,104-46*w].forEach((b,i)=>{box(start,119,b-3,20,i===3?light:palette[i],4);start+=b});seq(3,i=>{dot(72+89*i,164,5,palette[i]);text(['照片','视频','文档'][i],99+89*i,164,13)});break
 case 9:label('最近浏览');crop(51,68,297,87,()=>seq(6,i=>photo(56+98*i-294*u,70,91,78,i)));chip('‹     '+(1+R(u))+' / 2     ›',200,173,103,light,ink);break
 case 10:seq(3,i=>{const y=56+i*49,z=sat(progress*1.7-.34*i);text(['Artwork.png','Notes.pdf','Film.mp4'][i],64,y,14,ink,600,'left');text(R(z*100)+'%',309,y,13);meter(64,y+15,267,z,z===1?mint:blue,6)});break
 case 11:stripes(67,51,250,6,light,23);layer(()=>{panel(76,39,248,136,ink);text('⌕   '+'设计系统'.slice(0,Math.ceil(u*4)),95,63,16,white,550,'left');stripes(98,96,190,3,gray,23)},v);break
 case 12:label('服务监控');seq(24,i=>{let b=1-A(i-23*w)/3;box(64+i%8*34,79+F(i/8)*32,27,24,b>0?mint:'#d5f5ed',5);dot(77+i%8*34,91+F(i/8)*32,3,b>0?white:mint)});break
 case 13:avatar(85,60,u>.5?2:0,18);text(u>.5?'Motion Lab':'Alpha Lab',119,60,18,ink,600,'left');stripes(69,108,213,3);layer(()=>{panel(146,75,183,105);['Alpha Lab','Motion Lab'].forEach((s,i)=>{text(s,227,105+i*42);if(i===R(u))check(301,104+i*42,blue,.7)})},pulse(.04,.14,.82,1));break
 case 14:seq(7,i=>{text(i+14,87+38*i,47,13,gray);line(87+38*i,64,87+38*i,176,light,1)});seq(3,i=>box(71+i*52+38*v,73+i*36,75+i*9,25,palette[i],7));break
 case 15:seq(6,i=>{let x=mix(i%3*94,i%2*141,u),y=mix(F(i/3)*76,F(i/2)*50,u);box(61+x,38+y,88+45*u,68-24*u,palette[i]+'28');box(72+x,49+y,22,7,palette[i]);stripes(72+x,64+y,51,1,'#ffffff')});break
 }}

 if(g===6)switch(j){
 case 0:panel(51,42,298,136,ink,22);layer(()=>{dot(0,0,48,grad(-28,-28,32,32,'#8ed3ff',violet,'#ffa2b3'));arc(0,0,37,0,T,'#ffffff70',1);dot(0,0,14,ink);dot(0,-27,4,white)},1,123,110,a);text('Night Walk',189,83,18,white,600,'left');text('01:'+String(F(t*60)).padStart(2,'0'),190,113,13,gray,500,'left');meter(189,135,127,t,violet,5);dot(189+t*127,137,5,white);break
 case 1:photo(34,18,332,184,1);crop(34,18,332*w,184,()=>photo(34,18,332,184,0));line(34+w*332,18,34+w*332,202,white,3);dot(34+w*332,110,16,white);text('↔',34+w*332,109,18);break
 case 2:seq(5,i=>{let x=i-2+u,b=1-.22*A(x);layer(()=>photo(-74,-72,148,144,i),1,200+149*x,106,0,b)});seq(3,i=>dot(185+i*15,199,4,i===1-R(u)?blue:gray));break
 case 3:panel(46,44,308,132);c.setLineDash([600*progress,720]);c.strokeStyle=ink;c.lineWidth=3;c.stroke(new Path2D('M85 134Q165 10 130 115Q120 150 166 82Q199 40 165 112T196 99Q215 132 241 87Q232 148 286 78M95 149Q170 126 309 129'));c.setLineDash([]);break
 case 4:seq(6,i=>layer(()=>{panel(-23,-137,46,163,white,8);box(-18,-132,36,94,palette[i],5);dot(0,0,5,ink)},1,200,175,(i-2.5)*(.07+.36*w)));break
 case 5:panel(62,15,276,190);text('June',102,39,16);seq(28,i=>{const x=91+i%7*36,y=75+33*F(i/7);let s=i>=3&&i<=3+F(w*21);if(s)box(x-18,y-14,36,28,light,0);if(i===3||i===3+F(w*21))dot(x,y,14,blue);text(i+1,x,y,13,i===3||i===3+F(w*21)?white:ink)});break
 case 6:panel();text('欢迎回来',200,67,18);box(83,91,234,36,light);text('● '.repeat(F(progress*8)),101,109,13,ink,600,'left');chip(progress>.9?'已登录':'登录',200,151,233,progress>.9?mint:blue);break
 case 7:box(57,77,286,66,v>.2?blue:gray,10);box(59,79,282,62,white,9);box(71,98-v*29,72,18,white);text('项目名称',107,110-v*33,16-v*3,v>.2?blue:gray);text('Studio 24'.slice(0,F(u*9)),79,113,18,ink,500,'left');break
 case 8:panel(26,23,348,174);photo(207,34,155,152,2,1-w);crop(41,49,155,88,()=>{text('Into the',51,78+45*(1-v),29,ink,750,'left');text('Woods.',51,109+45*(1-v),29,ink,750,'left')});layer(()=>chip('Explore   ↗',104,155,104,ink),v);break
 case 9:panel();box(114,53,172,34,light,17);box(116+85*u,55,82,30,blue,15);text('月付',157,70,14,u<.5?white:ink);text('年付',242,70,14,u>.5?white:ink);text('¥ '+R(89-u*30),176,133,38);text('/ 月',251,139,16,gray);break
 case 10:bg(ink);text('一起',121,110,34,white);crop(168,87,183,47,()=>['设计','创造','探索','设计'].forEach((s,i)=>text(s,170,111+54*(i-ease((t-.12)/.14)-ease((t-.46)/.14)-ease((t-.8)/.14)),35,palette[i%3+1],700,'left')));break
 case 11:panel(110,32,180,55+96*u,white,7);text('RECEIPT',200,57,18);crop(113,78,174,95*u,()=>{stripes(131,82,137,2);line(133,118,267,118,light);text('¥ 128.00',201,149,22)});break
 case 12:{let x=36;seq(4,i=>{let b=44+148*max(0,1-A(3*w-i));photo(x,37,b,146,i);x+=b+6});break}
 case 13:panel(29,52,342,120,ink);seq(10,i=>photo(50+30*i,105,28,42,i));let x=51+298*w;line(x,83,x,157,white);photo(max(4,min(282,x-57)),20,114,68,F(w*10));break
 case 14:seq(180,i=>arc(153,110,63,i*T/180,(i+1)*T/180,'hsl('+i*2+' 90% 58%)',25));dot(153+63*C(a),110+63*S(a),11,white);box(244,74,79,72,'hsl('+360*t+' 90% 58%)',16);text(R(t*360)+'°',153,110,20);break
 case 15:seq(3,i=>{let q=i?rise(.05+.22*i,.22+i*.22)-rise(.86,.99):1;layer(()=>{box(i===1?181:48,33+i*54,168,44,i===1?blue:white,17);text(['有空看看这版吗？','可以，发给我吧','已发送设计稿'][i],i===1?265:132,55+i*54,15,i===1?white:ink)},q,0,18*(1-q))});break
 }
 if(g===7)switch(j){
 case 0:{const f=x=>1-Math.exp(-x*6)*C(x*17);line(42,110,358,110,'#a6b7ee',2);line(270,64,270,158,gray,1);seq(13,i=>{let z=max(0,t-.01*(12-i)),x=60+210*f(z);dot(x,110,7+1.4*i,i===12?blue:'#3664ff25')});break}
 case 1:{const p=[[52,169],[106,14],[296,206],[348,51]],at=z=>each(2,k=>p[0][k]*(1-z)**3+3*p[1][k]*z*(1-z)**2+3*p[2][k]*z*z*(1-z)+p[3][k]*z**3)
 path(p,'#abbdec',1);path(each(81,i=>at(i/80)),blue,4);p.forEach(d=>dot(...d,5,violet));dot(...at(w),12,ink);break}
 case 2:line(43,110,357,110,gray,1);seq(10,i=>dot(51+298*(1-(1-i/10)**3),110,3,gray));dot(51+298*(1-(1-t)**3),110,21,mint);break
 case 3:seq(8,i=>seq(4,k=>dot(60+i*40,50+k*40,3,'#adbce1')));box(218,68,44,44,'#9cbeff',8);let x=80+160*u,y=145-55*u-26*S(u*PI);box(x-18,y-18,36,36,blue,8);cursor(x+8,y+7);break
 case 4:[w,w*w,1-(1-w)**2].forEach((q,i)=>{let y=60+i*50;line(124,y,340,y,'#b7c7e4',3);dot(124+q*216,y,12,palette[i]);text(['Linear','Ease in','Ease out'][i],68,y,14)});break
 case 5:seq(17,i=>box(40+i*19,86+42*S(a-i*.45),13,49,'hsl('+(185+i*6)+' 82% 62%)'));break
 case 6:{const q=A(S(a)),b=14*Math.exp(-q*12);line(62,179,338,179,gray,2);layer(()=>{c.scale(1+b/22,1-b/28);dot(0,0,28,red)},1,200,151-106*q+b);break}
 case 7:seq(24,i=>{let f=a-i*.08;dot(200+139*S(f),110+63*S(f*2),16-i*.58,'hsl('+(210+i*3)+' 90% '+(52+i*1.4)+'%)')});break
 case 8:{let pts=each(181,i=>{let b=T*i/180;return[200+85*S(b*3)*C(b),110+85*S(b*3)*S(b)]});path(pts,'#d1d9f5',2);path(pts.slice(0,1+F(180*t)),violet,4);dot(...pts[F(180*t)],7,red);break}
 case 9:path(each(10,i=>{let r=i%2?80-w*48:80,b=i*T/10+a*.2;return[200+r*S(b),110-r*C(b)]}),grad(98,20,298,200,violet,sky),0,true);break
 case 10:dot(200,110,61,ink);path([[181-3*u,82],[203-11*u,96-14*u],[203-11*u,124+14*u],[181-3*u,138]],white,0,true);path([[202+6*u,96-14*u],[225-3*u,110-28*u],[225-3*u,110+28*u],[202+6*u,124+14*u]],white,0,true);break
 case 11:panel();line(73,154,327,154,gray,2);seq(5,i=>layer(()=>box(-5,-5,10,10,blue,1),1,73+i*63.5,154,PI/4));dot(73+w*254,85-21*S(w*PI*4),17,violet);line(73+w*254,110,73+w*254,169,red,2);break
 case 12:seq(6,i=>{let b=i===min(5,F(t*6));box(29+i*58,82,52,56,b?blue:white,9);layer(()=>box(-13,-13,26,26,b?white:blue,5),1,55+i*58,110,i*.7)});text('FRAME  0'+(1+min(5,F(t*6)))+'  /  06',200,167,15,gray);break
 case 13:crop(28,16,344,188,()=>layer(()=>{photo(-200,-110,400,220,1);seq(6,i=>path([[-202+78*i,128],[-157+78*i,64-i*3],[-107+78*i,128]],'#122551',0,true))},1,200,110-16*w,0,1+.65*w),14);break
 case 14:photo(0,0,400,220,2,a);seq(12,i=>{let x=i*55-(t*220)%55;path([[x-34,221],[x,131+14*C((i+F(t*4))*PI/2)],[x+34,221]],'#0d3a4e',0,true)});break
 case 15:{const f=.92*C(a);arc(200,25,143,.65,2.49,'#bbccec',1);dot(200,25,6,ink);line(200,25,200+143*S(f),25+143*C(f),ink,3);dot(200+143*S(f),25+143*C(f),19,blue);break}
 }
}

