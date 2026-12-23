"use strict";
/* Mỗi mô hình: c = nút điều khiển, d(v) trả về {svg, read, note, tone}. Công thức đơn giản hóa để minh họa. */
const M = {};
const num=(id,label,min,max,step,val,unit='')=>({k:'num',id,label,min,max,step,val,unit});
const opt=(id,label,opts,val)=>({k:'opt',id,label,opts,val:val??opts[0][0]});
const chk=(id,label,val=false)=>({k:'chk',id,label,val});
const S=(b,h=210)=>`<svg viewBox="0 0 360 ${h}" role="img" aria-label="Mô hình minh họa">${b}</svg>`;
const R=(x,y,w,h,f,s='none',r=0,e='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${f}" stroke="${s}" ${e}/>`;
const L=(x1,y1,x2,y2,s='var(--ink)',w=2,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" ${e}/>`;
const T=(x,y,t,a='middle',e='')=>`<text x="${x}" y="${y}" text-anchor="${a}" ${e}>${t}</text>`;
const P=(d,f='none',s='var(--ink)',w=2,e='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${e}/>`;
const AR=(x1,y1,x2,y2,c='var(--ink)',w=3)=>{const a=Math.atan2(y2-y1,x2-x1),h=9,p=q=>`${x2-h*Math.cos(a+q)},${y2-h*Math.sin(a+q)}`;
  return L(x1,y1,x2-5*Math.cos(a),y2-5*Math.sin(a),c,w)+`<polygon points="${x2},${y2} ${p(.5)} ${p(-.5)}" fill="${c}"/>`};
const B='var(--bone)',B2='var(--bone2)',ST='var(--steel)',ST2='var(--steel2)',TE='var(--ten)',CO='var(--com)';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), f1=x=>(+x).toFixed(1).replace('.',','), f0=x=>Math.round(x).toLocaleString('vi-VN'), f2=x=>(+x).toFixed(2).replace('.',',');
const screw=(x,y,len,c=ST)=>R(x-7,y-4,14,5,c,ST2,2)+R(x-2.5,y,5,len,c,ST2,1);
/* thang đo ngang có vùng màu */
const G=(v,min,max,z,label)=>{const X=n=>20+320*(clamp(n,min,max)-min)/(max-min);let o='',p=min;
  z.forEach(([to,c,t])=>{o+=R(X(p),34,X(to)-X(p)-1.5,20,c)+T((X(p)+X(to))/2,70,t);p=to});
  return S(o+`<polygon points="${X(v)},32 ${X(v)-7},20 ${X(v)+7},20" fill="var(--ink)"/>`+T(clamp(X(v),60,300),14,label,'middle','style="font-weight:700;font-size:13px"'),80)};
const Z={a:'var(--ok)',b:'#d9a233',c:'#dd7430',d:'var(--com)',n:'var(--line)'};

M.strain={c:[num('l','Chiều dài ban đầu L₀',10,100,5,40,' mm'),num('d','Thay đổi chiều dài ΔL',-8,10,.5,5,' mm')],
d(v){const e=v.d/v.l*100,w=v.l*2,w2=(v.l+v.d)*2,c=v.d>=0?TE:CO,k=Math.min(.85,Math.abs(e)/50);
 return{svg:S(T(30,30,'Ban đầu','start')+R(30,38,w,46,B,B2,4)+T(30,118,'Sau khi chịu lực','start')+R(30,126,w2,46,B,B2,4)+R(30,126,w2,46,c,'none',4,`opacity="${k}"`)+
 L(30+w,36,30+w,188,'var(--ink)',1.2,'stroke-dasharray="4 3"')+(v.d?AR(30+w,186,30+w2,186,c):'')+T(30+w+(v.d>=0?6:-6),203,'ΔL',v.d>=0?'start':'end')),
 read:[['Biến dạng ε',f1(e)+' %'],['Kiểu',v.d>0?'Kéo':v.d<0?'Nén':'Không']],
 note:`Cùng ΔL = ${f1(v.d)} mm, nếu L₀ chỉ còn 10 mm thì biến dạng là ${f0(v.d*10)} %. Khe càng ngắn, mô trong khe càng bị kéo giãn nhiều.`}}};

const MAT={b:['Xương vỏ',17,130],t:['Titan (hợp kim)',110,900],s:['Thép 316L',190,700]};
M.stress={c:[opt('m','Vật liệu',[['b','Xương vỏ'],['t','Titan'],['s','Thép 316L']]),num('f','Lực kéo F',0,10,.5,3,' kN'),num('a','Tiết diện A',20,200,10,100,' mm²')],
d(v){const[m,E,u]=MAT[v.m],s=v.f*1000/v.a,e=s/E/10,h=Math.sqrt(v.a)*5,k=clamp(s/u,0,1),x=e*12;const br=s>u;
 const g=br?14:0;return{svg:S((br?R(80,95-h/2,95,h,v.m=='b'?B:ST,B2)+R(175+g,95-h/2,95,h,v.m=='b'?B:ST,B2):R(80,95-h/2,190+Math.min(x,30),h,v.m=='b'?B:ST,B2)+R(80,95-h/2,190+Math.min(x,30),h,TE,'none',0,`opacity="${k*.8}"`))+
 (v.f?AR(74,95,30,95,TE,2+v.f*.6)+AR(276+g,95,325,95,TE,2+v.f*.6):'')+R(20,180,320,10,'var(--line)')+R(20,180,320*k,10,k>.7?CO:TE)+T(20,205,'Ứng suất so với giới hạn bền kéo','start')),
 read:[['Ứng suất σ = F/A',f0(s)+' MPa'],['Biến dạng ε = σ/E',f2(e)+' %'],['Mô đun E',E+' GPa']],tone:br?'bad':'',
 note:br?`Vượt giới hạn bền (khoảng ${u} MPa): vật liệu đứt.`:`${m}: E khoảng ${E} GPa. Cùng ứng suất, thép biến dạng ít hơn xương vỏ khoảng 11 lần, titan ít hơn khoảng 6,5 lần.`}}};

M.bend={c:[num('f','Lực ở giữa',0,10,1,5,''),num('h','Bề dày thanh h',2,10,.5,5,' mm')],
d(v){const I=12*v.h**3/12,I0=125,d=clamp(v.f*1.1*I0/I*5,0,95),t=v.h*4.5,n=9;let o='';
 for(let i=0;i<n;i++){const y=45+t*i/n,q=(i-(n-1)/2)/((n-1)/2),s=Math.min(.95,Math.abs(q)*v.f*30/(v.h**2)*.35);
  const pa=`M40 ${y}Q180 ${y+d*1.3} 320 ${y}l0 ${t/n+.6}Q180 ${y+t/n+.6+d*1.3} 40 ${y+t/n+.6}Z`;o+=P(pa,B,'none',0)+P(pa,q<0?CO:TE,'none',0,`opacity="${s}"`)}
 return{svg:S(o+`<polygon points="40,${47+t} 28,${66+t} 52,${66+t}" fill="${ST}"/><polygon points="320,${47+t} 308,${66+t} 332,${66+t}" fill="${ST}"/>`+(v.f?AR(180,8,180,43+d*.65,'var(--ink)',3):'')+T(60,30,'Mặt nén','middle',`style="fill:${CO}"`)+T(180,Math.min(205,75+t+d*.65),'Mặt kéo','middle',`style="fill:${TE}"`)),
 read:[['Độ cứng uốn (h³)',f2(I/I0)+' ×'],['Ứng suất mép (1/h²)',f2(v.f*5/(v.h**2)*1)+' ×']],
 note:'Tăng gấp đôi bề dày, độ cứng uốn tăng 8 lần. Trục giữa gần như không chịu ứng suất, nên xương dài rỗng ruột vẫn khỏe. (Số × so với h = 5 mm, lực 5.)'}}};

M.tors={c:[num('t','Mô men xoắn',0,10,1,5,''),num('r','Bán kính ngoài',8,18,.5,12,' mm'),num('i','Bán kính trong',0,14,.5,6,' mm')],
d(v){const ri=Math.min(v.i,v.r-1.5),J=Math.PI/2*(v.r**4-ri**4),J0=Math.PI/2*(12**4-6**4),a=v.t*4*J0/J,A=Math.PI*(v.r**2-ri**2),A0=Math.PI*(144-36);let o='';const h=v.r*3.6;
 const hh=h/2;o+=R(120,95-hh,215,h,B,B2);for(let i=-3;i<9;i++){const x=120+i*30,sk=clamp(a*2.2,0,130);const pts=[];for(let y=0;y<=10;y++)pts.push(`${x+sk*y/10},${95-hh+h*y/10}`);o+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${CO}" stroke-width="1.6" opacity=".7" clip-path="url(#ct)"/>`}
 return{svg:S(`<clipPath id="ct"><rect x="120" y="${95-hh}" width="215" height="${h}"/></clipPath>`+o+`<circle cx="60" cy="95" r="${v.r*2.6}" fill="${B}" stroke="${B2}"/><circle cx="60" cy="95" r="${ri*2.6}" fill="var(--sheet)" stroke="${B2}"/>`+T(60,175,'Mặt cắt ngang')+T(228,175,'Đường dọc bị vặn xéo khi xoắn')),
 read:[['Độ cứng xoắn J',f2(J/J0)+' ×'],['Góc xoắn',f1(a)+'°'],['Lượng xương',f2(A/A0)+' ×']],
 note:'J tỉ lệ với R⁴ − r⁴. Xương nằm càng xa trục càng có giá trị, nên cal ngoài màng xương tuy còn yếu vẫn tăng độ cứng nhiều. (Số × so với R 12, r 6.)'}}};

const FX={kéo:['Ngang','Kéo làm tách theo mặt vuông góc trục. Hay gặp ở gãy giật (mỏm khuỷu, bánh chè, mắt cá).'],nén:['Chéo ngắn','Nén dọc trục sinh lực cắt lớn nhất ở khoảng 45°. Ở hành xương, nén gây lún.'],uốn:['Ngang, có thể kèm mảnh cánh bướm','Gãy khởi đầu ở mặt kéo. Mặt nén tách thành mảnh chêm (cánh bướm).'],xoắn:['Xoắn vặn','Đường gãy theo mặt kéo chếch khoảng 45° quanh thân xương. Thường năng lượng thấp.'],đập:['Nhiều mảnh','Năng lượng cao giải phóng nhanh, vỡ vụn và tổn thương mô mềm nặng.']};
M.pattern={c:[opt('l','Lực tác động',[['kéo','Kéo'],['nén','Nén dọc trục'],['uốn','Uốn'],['xoắn','Xoắn'],['đập','Năng lượng cao']])],
d(v){const bone=R(140,12,80,186,B,B2,8)+R(163,12,34,186,'var(--sheet)','none',0,'opacity=".55"');let c='',a='';const s='var(--ink)';
 if(v.l=='kéo'){c=P('M138 105l14 -3 18 4 16 -3 18 4 18 -3',undefined,s,3.5);a=AR(100,80,100,25,TE)+AR(100,130,100,185,TE)}
 if(v.l=='nén'){c=P('M138 142L222 64',undefined,s,3.5);a=AR(100,20,100,75,CO)+AR(100,190,100,135,CO)}
 if(v.l=='uốn'){c=P('M138 105L180 105L222 70M180 105L222 140',undefined,s,3.5);a=AR(330,105,232,105)+AR(70,25,132,25)+AR(70,185,132,185)+T(126,100,'kéo','end',`style="fill:${TE}"`)+T(236,130,'nén','start',`style="fill:${CO}"`)}
 if(v.l=='xoắn'){c=P('M138 165C160 150 200 90 222 45',undefined,s,3.5)+P('M222 45C200 60 160 120 138 165',undefined,s,2,'stroke-dasharray="5 4"');a=P('M110 30c-30 -22 180 -22 146 0',undefined,CO,3)+AR(250,26,258,34,CO)+P('M250 190c30 18 -170 18 -146 -4',undefined,CO,3)+AR(110,192,102,182,CO)}
 if(v.l=='đập'){c=P('M138 60L172 78L222 58M172 78L160 110L138 104M160 110L190 122L222 100M190 122L180 150L138 146M180 150L222 158',undefined,s,3);a=AR(20,105,130,105,CO,8)}
 return{svg:S(bone+c+a),read:[['Dạng gãy',FX[v.l][0]]],note:FX[v.l][1]}}};

M.gap={c:[num('g','Khe gãy lúc nghỉ',.2,10,.2,1,' mm'),num('m','Di động khi chịu tải',0,1,.05,.2,' mm'),num('n','Số khe chia sẻ di động',1,6,1,1,'')],
d(v){const e=v.m/v.n/v.g*100;let o='',x=20;const gp=clamp(v.g*5,2,40),n=v.n,bw=(320-gp*n)/(n+1);const col=e<=2?'var(--ok)':e<=10?'#d9a233':e<=100?'#dd7430':CO;
 for(let i=0;i<=n;i++){o+=R(x,40,bw,80,B,B2,3);x+=bw;if(i<n){o+=R(x,40,gp,80,col,'none',0,'opacity=".85"');x+=gp}}
 const X=q=>20+320*clamp((Math.log10(Math.max(q,.1))+1)/4,0,1);
 o+=R(X(.1),160,X(2)-X(.1)-1,14,'var(--ok)')+R(X(2),160,X(10)-X(2)-1,14,'#d9a233')+R(X(10),160,X(100)-X(10)-1,14,'#dd7430')+R(X(100),160,X(1000)-X(100),14,CO)+T((X(.1)+X(2))/2,190,'≤2% xương')+T((X(2)+X(10))/2,190,'≤10% sụn')+T((X(10)+X(100))/2,190,'≤100% mô hạt')+`<polygon points="${X(e)},158 ${X(e)-6},147 ${X(e)+6},147" fill="var(--ink)"/>`;
 return{svg:S(o),read:[['Biến dạng mỗi khe',f1(e)+' %']],tone:e>100?'bad':e<=2?'ok':'',
 note:e<=2?'Đủ thấp cho xương lá: có thể liền trực tiếp nếu mặt gãy ép khít và cố định vững.':e<=10?'Sụn và cal mềm chịu được. Cal lớn dần, cứng dần, kéo biến dạng xuống dưới mức của xương.':e<=100?'Ban đầu chỉ mô hạt sống được. Cần cal và tiêu đầu xương làm khe rộng ra để giảm biến dạng.':'Vượt cả mức chịu đựng của mô hạt: khe hẹp mà còn di động là tình huống xấu.'}}};

const HE=[[0,'Tụ máu và viêm','Tụ máu, đại thực bào, cytokine; đầu xương hoại tử bị dọn.'],[2,'Cal mềm','Nguyên bào sợi và sụn bắc cầu; tân tạo mạch. Đã giảm ngắn chi nhưng còn gập góc được.'],[4,'Cal cứng','Cốt hóa nội sụn và nội màng thành xương lưới (woven bone). X quang thấy cal bắc cầu.'],[16,'Sửa chữa hình thể','Xương lưới đổi thành xương lá theo định luật Wolff, kéo dài nhiều tháng tới nhiều năm.']];
M.heal={c:[num('w','Tuần sau gãy',0,52,1,1,'')],
d(v){const s=HE.filter(h=>v.w>=h[0]).pop(),i=HE.indexOf(s),b=i==0?22:i==1?22+v.w*3:i==2?34:Math.max(6,34-(v.w-16)*.8),c=['#a8323a','#8fb7c9','#d9b96a','var(--bone)'][i],y1=75,y2=135,sp=i==3;
 return{svg:S(P(`M110 ${y1}Q180 ${y1-b*2} 250 ${y1}L250 ${y2}Q180 ${y2+b*2} 110 ${y2}Z`,c,B2,1.5,'opacity=".85"')+R(20,y1,152,60,B,B2)+R(188,y1,152,60,B,B2)+R(172,y1,16,60,c)+R(20,98,320,14,'var(--sheet)','none',0,`opacity="${sp&&v.w>30?.6:.35}"`)+T(180,200,s[1],'middle','style="font-size:14px;font-weight:700"')),
 read:[['Giai đoạn',s[1]]],note:s[2]+' Mốc tuần chỉ là ước lượng, các giai đoạn gối lên nhau và tùy vị trí, tuổi, mô mềm.'}}};

const FXD={bt:['Bó bột',12,'r'],ef:['Cố định ngoài',30,'r'],nl:['Đinh nội tủy có chốt',48,'r'],br:['Nẹp bắc cầu',55,'r'],nt:['Vít ép + nẹp trung hòa',88,'a'],dc:['Nẹp ép (DCP)',90,'a'],tb:['Néo ép',82,'a']};
M.stab={c:[opt('d','Phương tiện',Object.entries(FXD).map(([k,a])=>[k,a[0]]),'nl')],
d(v){const[n,p,t]=FXD[v.d],x=20+3.2*p,a=t=='a';return{svg:S(R(20,50,221,26,'#d9a233','none',4)+R(243,50,97,26,'var(--ok)','none',4)+T(130,95,'Vững tương đối: liền xương qua cal')+T(291,95,'Vững tuyệt đối')+`<polygon points="${x},48 ${x-8},32 ${x+8},32" fill="var(--ink)"/>`+T(clamp(x,75,285),22,n,'middle','style="font-weight:700;font-size:13px"')+
 R(90,130,82,40,B,B2)+R(a?173:188,130,82,40,B,B2)+(a?'':P('M150 130Q180 92 210 130M150 170Q180 208 210 170','#d9b96a',B2,1.5)),215),
 read:[['Kiểu vững',a?'Tuyệt đối':'Tương đối'],['Liền xương',a?'Trực tiếp, không cal':'Gián tiếp, có cal']],
 note:a?'Không còn di động ở ổ gãy dưới tải sinh lý. Hợp với gãy nội khớp và gãy đơn giản cần nắn giải phẫu, đổi lại phải nắn hoàn hảo và giữ mạch nuôi.':'Còn di động có kiểm soát, kích thích tạo cal. Hợp với thân xương và gãy nhiều mảnh: chỉ cần phục hồi chiều dài, trục, xoay.'}}};

M.lag={c:[chk('g','Khoan lỗ trượt ở vỏ gần (bằng đường kính ren)',true),num('a','Lệch khỏi phương vuông góc mặt gãy',0,60,5,0,'°')],
d(v){const cp=v.g?Math.max(0,Math.cos(v.a*Math.PI/180))*100:0,sh=v.g?v.a*.18:0,gap=v.g?0:9;const y=95;
 return{svg:S(`<g transform="translate(${sh},0)">`+R(50,y-52-gap,250,50,B,B2,4)+R(50,y-52-gap,250,14,B2,'none',4,'opacity=".45"')+`</g>`+R(50,y,250,50,B,B2,4)+R(50,y+36,250,14,B2,'none',4,'opacity=".45"')+L(50,y-1-gap/2,300,y-1-gap/2,gap?CO:'var(--ink)',gap?gap:1.5,gap?'opacity=".5"':'')+
 `<g transform="rotate(${v.a} 175 ${y})">`+(v.g?R(167,y-58-gap,16,58,'var(--sheet)',B2):'')+R(162,y-66-gap,26,8,ST,ST2,3)+R(171,y-58-gap,8,120+gap,ST,ST2)+Array.from({length:v.g?9:18},(_,i)=>L(168,y+(v.g?2:-52)+i*6.4,182,y+(v.g?5:-49)+i*6.4,ST2,1.6)).join('')+`</g>`+(v.g&&cp>40?AR(80,20,80,y-56,'var(--ok)')+AR(80,190,80,y+56,'var(--ok)'):'')),
 read:[['Lực ép còn lại',f0(cp)+' %'],['Lực trượt',v.g?f0(Math.sin(v.a*Math.PI/180)*100)+' %':'0 %']],tone:!v.g?'bad':v.a>25?'':'ok',
 note:!v.g?'Ren bám cả hai vỏ: siết vít chỉ giữ nguyên khe, không ép. Đây là vít vị trí (position screw).':v.a>25?'Vít nghiêng nhiều so với mặt gãy: lực siết chuyển thành lực trượt làm mất nắn.':'Đầu vít tì vỏ gần, ren chỉ bám vỏ xa: siết vít là hai mảnh ép vào nhau. Vít ép đơn độc vẫn yếu với uốn và xoắn, cần nẹp trung hòa bảo vệ.'}}};

M.dcp={c:[num('e','Vặn vít lệch tâm',0,100,10,0,' %'),chk('p','Uốn nẹp quá mức nhẹ (prebend)')],
d(v){const e=v.e/100,near=8*(1-e),far=v.p?8*(1-e):8*(1-e)+e*7,y=80;const x1=170-near/2,x2=170+near/2,b1=170-far/2,b2=170+far/2;
 const bow=v.p?12*(1-e):0;
 return{svg:S(P(`M30 ${y}L${x1} ${y}L${b1} ${y+70}L30 ${y+70}Z`,B,B2,1.5)+P(`M${x2} ${y}L320 ${y}L320 ${y+70}L${b2} ${y+70}Z`,B,B2,1.5)+
 P(`M60 ${y-12}Q170 ${y-12-bow*2} 280 ${y-12}l0 11Q170 ${y-1-bow*2} 60 ${y-1}Z`,ST,ST2,1.5)+screw(85,y-11,78)+screw(125,y-11-bow*.6,78+bow*.6)+screw(222-e*8,y-11-(1-e)*14-bow*.5,64+e*14)+screw(260,y-11,e>.9?78:0)+
 (e?AR(300,y+35,300-e*30,y+35,'var(--ok)'):'')+T(170,y+92,far>5?'vỏ xa còn hở':'vỏ xa khép','middle',`style="fill:${far>5?CO:'var(--ink)'}"`)),
 read:[['Ép vỏ gần',v.e+' %'],['Ép vỏ xa',(v.p?v.e:0)+' %']],tone:v.e>=90?(v.p?'ok':'bad'):'',
 note:v.e<90?'Kéo thanh trượt: đầu vít lăn xuống dốc của lỗ nẹp, đẩy xương về phía ổ gãy.':v.p?'Nẹp uốn nhẹ quá mức duỗi ra khi siết, ép cả vỏ đối diện. Đây là ép dọc trục đúng cho gãy ngang.':'Nẹp thẳng chỉ ép vỏ sát nẹp, vỏ đối diện hở ra. Bật prebend để so sánh.'}}};

M.bridge={c:[num('w','Số lỗ bỏ trống qua ổ gãy',0,6,1,2,''),opt('f','Ổ gãy',[['c','Nhiều mảnh'],['s','Đơn giản, khe hẹp']])],
d(v){const w=v.w,L0=(w+1)*26,mo=.08*(1+w)**1.6,g=v.f=='c'?12:1,e=mo/g*100;let o=v.f=='c'?R(20,70,125,62,B,B2)+R(215,70,125,62,B,B2)+P('M147 72l22 -1 8 20 -28 14zM180 71l32 1 -4 26 -24 -6zM148 110l24 -10 12 28 -36 3zM182 100l28 6 2 24 -22 1z',B,B2,1.2):R(20,70,158,62,B,B2)+R(182,70,158,62,B,B2);
 o+=R(18,57,324,12,ST,ST2,4);for(let i=0;i<12;i++){const x=37+i*26,mid=Math.abs(i-5.5)-.5;mid>=w/2?o+=screw(x,58,70):o+=`<ellipse cx="${x}" cy="63" rx="7" ry="3.4" fill="var(--sheet)" stroke="${ST2}"/>`}
 const xl=180-L0/2,xr=180+L0/2;o+=L(xl,160,xr,160,TE,3)+L(xl,153,xl,167,TE,2)+L(xr,153,xr,167,TE,2)+T(180,182,'Chiều dài làm việc (working length)');
 const good=v.f=='c'?(e>1.2&&e<16):false;
 return{svg:S(o),read:[['Độ cứng',f0(100/(1+w)**1.1)+' %'],['Di động tại ổ gãy',f2(mo)+' mm'],['Biến dạng khe',f0(e)+' %']],tone:v.f=='s'?'bad':good?'ok':'',
 note:v.f=='s'?'Gãy đơn giản khe hẹp mà bắc cầu: di động nhỏ cũng thành biến dạng lớn, dễ chậm liền. Nên nắn khít và ép.':w<2?'Vít sát ổ gãy: rất cứng, ít cal, ứng suất dồn vào đoạn nẹp ngắn, dễ gãy nẹp do mỏi.':w>4?'Quá dài: mềm, di động nhiều, phụ thuộc vào chất lượng xương và nẹp.':'Bỏ trống 2 đến 3 lỗ qua vùng gãy nhiều mảnh: đủ mềm để tạo cal, ứng suất trải đều trên nẹp.'}}};
M.bridge.c[0].step=2;

M.lock={c:[opt('t','Loại vít',[['n','Vít thường'],['l','Vít khóa']]),opt('b','Chất lượng xương',[['g','Tốt'],['p','Loãng xương']]),num('f','Tải',0,100,5,40,' %')],
d(v){const lim=v.t=='n'?(v.b=='g'?80:35):(v.b=='g'?95:70),fail=v.f>lim,ga=v.t=='l'?9:0,tilt=fail&&v.t=='n'?10:0,mv=fail?10:0;let s='';
 [70,120,240,290].forEach(x=>{s+=`<g transform="translate(0,${fail?-mv:0}) rotate(${tilt} ${x} 65)">`+screw(x,60-ga,76)+(v.t=='l'?R(x-5,55-ga,10,9,ST2):'')+`</g>`});
 return{svg:S(R(25,70,140,70,B,B2)+R(195,70,140,70,B,B2)+(v.b=='p'?Array.from({length:40},(_,i)=>`<circle cx="${(i*47%300)+30}" cy="${78+(i*29%54)}" r="2.6" fill="var(--sheet)" opacity="${((i*47%300)+30>165&&(i*47%300)+30<195)?0:.9}"/>`).join(''):'')+`<g transform="translate(0,${-mv})">`+R(45,58-ga,270,11,ST,ST2,4)+'</g>'+s+(v.t=='n'?T(180,165,'Nẹp ép sát xương, vững nhờ ma sát'):T(180,165,'Nẹp cách màng xương, vững nhờ góc vít và nẹp cố định'))),
 read:[['Trạng thái',fail?'Hỏng cố định':'Còn vững']],tone:fail?'bad':'ok',
 note:v.t=='n'?(fail?'Vít thường tuột và nghiêng từng cái một khi hết ma sát.':'Vít thường kéo xương sát nẹp nên dùng để nắn được. Ma sát phụ thuộc lực siết, tức là chất lượng xương.'):(fail?'Vít khóa hỏng cả khối: các vít cùng cắt qua xương.':'Nẹp vít khóa hoạt động như cố định ngoài đặt bên trong. Vít khóa không kéo xương vào nẹp: phải nắn xong rồi mới khóa.')}}};

M.nail={c:[num('d','Đường kính đinh',8,14,1,10,' mm'),num('w','Đoạn đinh không tì vào xương',20,160,10,60,' mm'),opt('l','Chốt',[['s','Tĩnh'],['d','Động'],['n','Không chốt']])],
d(v){const st=(v.d/10)**4*(60/v.w)**1,h=v.d*2,g=v.l=='s'?16:v.l=='d'?7:3,x=180;let o=R(15,60,x-15-g/2,80,B,B2,6)+R(x+g/2,60,345-x-g/2,80,B,B2,6)+R(20,84,320,32,'var(--sheet)')+R(28,100-h/2,304,h,ST,ST2,h/2);
 const sc=(X,dy)=>(dy?`<ellipse cx="${X}" cy="100" rx="13" ry="4" fill="var(--sheet)" stroke="${ST2}"/>`:'')+R(X-3,52,6,96,ST2);
 if(v.l!='n')o+=sc(55,v.l=='d')+sc(80,0).replace('undefined','')+sc(290,0)+sc(315,0);if(v.l=='d')o=o.replace(R(77,52,6,96,ST2),'');
 const w=v.w*1.3;o+=L(x-w/2,172,x+w/2,172,TE,3)+T(x,192,'Chiều dài làm việc');
 return{svg:S(o),read:[['Độ cứng uốn',f2(st)+' ×'],['Chống xoay',v.l=='n'?'Kém':'Có'],['Chống ngắn chi',v.l=='s'?'Có':'Không']],tone:v.l=='n'?'bad':'',
 note:(v.l=='s'?'Chốt tĩnh giữ chiều dài và xoay, dùng cho gãy nhiều mảnh, chéo, không vững dọc trục.':v.l=='d'?'Chốt động cho ép dọc trục khi chịu lực, chỉ dùng khi hai đầu xương tì được vào nhau.':'Không chốt: chỉ dựa vào ma sát ống tủy, dễ xoay và ngắn chi.')+' Độ cứng uốn của đinh đặc tăng theo lũy thừa 4 của đường kính.'}}};

M.tband={c:[num('f','Lực gấp / kéo gân',0,100,5,50,' %'),chk('b','Đặt néo ép ở mặt kéo'),chk('o','Vỏ đối diện vỡ vụn')],
d(v){const op=v.b?(v.o?v.f*.16:0):v.f*.22,y=70;return{svg:S(R(30,y,140,70,B,B2,6)+`<g transform="rotate(${op} 170 ${y+70})">`+R(171,y,140,70,B,B2,6)+(v.f?AR(300,y-28-v.f*.3,300,y-3,"var(--ink)"):'')+`</g>`+(v.o?P(`M150 ${y+70}l12 -22 16 8 14 -10 8 24z`,'var(--sheet)',CO,2):'')+(v.b?P(`M70 ${y-3}Q170 ${y-14-op*.7} 262 ${y-3+op*1.7}`,'none',ST2,5):'')+(v.b&&!v.o&&v.f?AR(120,y+90,162,y+90,'var(--ok)')+AR(222,y+90,180,y+90,'var(--ok)'):'')+T(40,y-12,'Mặt kéo','start',`style="fill:${TE}"`)+T(40,y+88,'Mặt nén','start',`style="fill:${CO}"`)),
 read:[['Hở mặt kéo',f1(op/4)+' mm'],['Ép vỏ đối diện',(v.b&&!v.o?v.f:0)+' %']],tone:v.b?(v.o?'bad':'ok'):v.f>20?'bad':'',
 note:!v.b?'Chưa néo: lực kéo của gân làm mặt trước toác ra.':v.o?'Vỏ đối diện vỡ vụn, không còn điểm tựa: néo ép thất bại, cần nẹp.':'Dây néo giữ mặt kéo, nên lực gấp biến thành lực ép ở vỏ đối diện. Càng vận động, càng ép.'}}};

M.exfix={c:[num('p','Đường kính đinh',3,6,.5,5,' mm'),num('h','Khoảng cách thanh đến xương',30,100,5,60,' mm'),num('s','Khoảng cách hai đinh trong mỗi mảnh',20,90,5,60,' mm'),chk('r','Hai thanh')],
d(v){const k=(v.p/5)**4*(60/v.h)**3*(v.s/60)*(v.r?1.6:1),b=150,y=b-v.h*1.15,s=v.s*1.1;let o=R(15,b,155,36,B,B2,6)+R(190,b,155,36,B,B2,6);
 [150-s,150,210,210+s].forEach(x=>o+=L(x,y-12-(v.r?16:0),x,b+34,ST2,v.p*1.1));o+=L(25,y,335,y,ST,9)+(v.r?L(25,y-17,335,y-17,ST,9):'');
 return{svg:S(o),read:[['Độ cứng khung',f2(k)+' ×']],tone:k<.4?'bad':k>1?'ok':'',
 note:'Tăng độ vững: đinh to hơn (mạnh nhất, lũy thừa 4), thanh gần xương hơn, hai đinh trong cùng mảnh xa nhau, thêm thanh hoặc thêm mặt phẳng. Đường kính đinh nên dưới 1/3 đường kính xương. (Số × so với 5 mm, 60 mm, 60 mm, một thanh.)'}}};

M.comp={c:[num('d','Huyết áp tâm trương',30,110,5,70,' mmHg'),num('p','Áp lực khoang đo được',0,80,2,20,' mmHg')],
d(v){const q=v.d-v.p,b=q<30,r=clamp(22-(v.p-10)*.22,3,22);return{svg:S(`<ellipse cx="180" cy="100" rx="125" ry="82" fill="${CO}" opacity="${.12+v.p/130}" stroke="var(--ink)" stroke-width="4"/><circle cx="215" cy="85" r="26" fill="${B}" stroke="${B2}" stroke-width="3"/><circle cx="215" cy="85" r="11" fill="var(--sheet)"/><circle cx="125" cy="105" r="${r}" fill="${CO}" stroke="var(--ink)"/><circle cx="165" cy="140" r="${r*.7}" fill="${TE}" stroke="var(--ink)"/>`+T(180,203,'Cân mạc không giãn: áp lực tăng, tưới máu mao mạch giảm')),
 read:[['ΔP = tâm trương − khoang',q+' mmHg']],tone:b?'bad':'ok',note:b?'ΔP dưới 30 mmHg: phù hợp chèn ép khoang cấp. Lâm sàng rõ thì mở cân cấp cứu, không chờ đo.':'ΔP từ 30 mmHg trở lên: theo dõi sát, khám lặp lại. Một con số bình thường không loại trừ diễn tiến về sau.'}}};

const GU={1:['I','Vết thương < 1 cm, sạch, năng lượng thấp.'],2:['II','Vết thương 1 đến 10 cm, mô mềm tổn thương vừa, không vạt da lớn.'],a:['IIIA','Năng lượng cao hoặc > 10 cm, nhưng còn đủ mô mềm che xương.'],b:['IIIB','Lộ xương, lột màng xương, cần vạt che phủ.'],c:['IIIC','Kèm tổn thương động mạch cần sửa chữa để cứu chi.']};
M.open={c:[num('l','Chiều dài vết thương',.5,20,.5,1,' cm'),chk('h','Năng lượng cao, dập nát hoặc nhiễm bẩn nặng'),chk('c','Không đủ mô mềm che xương'),chk('v','Tổn thương mạch cần sửa')],
d(v){const g=v.v?'c':v.c?'b':(v.h||v.l>10)?'a':v.l>=1?2:1,w=clamp(v.l*8,6,160);return{svg:S(P('M20 60Q180 40 340 60L340 160Q180 180 20 160Z','#dca98a','#a56a4c',2)+R(20,92,140,34,B,B2)+R(178,92,162,34,B,B2)+`<ellipse cx="175" cy="105" rx="${w/2}" ry="${v.c?34:14}" fill="${CO}" opacity=".75"/>`+(v.c?R(130,95,34,26,B,B2)+R(178,95,34,26,B,B2):'')+(v.v?L(20,140,150,140,'#8d1010',7)+L(205,140,340,140,'#8d1010',7):'')),
 read:[['Gustilo–Anderson',GU[g][0]]],tone:g==1?'ok':g=='c'||g=='b'?'bad':'',note:GU[g][1]+' Phân độ cuối cùng chỉ chốt trong mổ, sau cắt lọc.'}}};

/* ---------- Nội khoa ---------- */
M.abg={c:[num('ph','pH',6.8,7.7,.01,7.2,''),num('co','PaCO₂',10,100,1,25,' mmHg'),num('na','Na⁺',115,160,1,138,' mmol/L'),num('cl','Cl⁻',75,125,1,100,' mmol/L'),num('al','Albumin',10,50,1,40,' g/L')],
d(v){const hc=.0301*v.co*10**(v.ph-6.1),ag=v.na-v.cl-hc,agc=ag+.25*(40-v.al),r=[];let main;
 const acid=v.ph<7.35,alk=v.ph>7.45;
 if(acid){ if(hc<22){main='Toan chuyển hóa';const e=1.5*hc+8;r.push(`Winter: PaCO₂ kỳ vọng ${f0(e-2)}–${f0(e+2)}.`);r.push(v.co>e+2?'PaCO₂ cao hơn: kèm toan hô hấp.':v.co<e-2?'PaCO₂ thấp hơn: kèm kiềm hô hấp.':'Bù hô hấp phù hợp.')}
  else{main='Toan hô hấp';const a=24+(v.co-40)*.1,c=24+(v.co-40)*.4;r.push(`HCO₃⁻ kỳ vọng: cấp ${f0(a)}, mạn ${f0(c)}.`);r.push(hc<a-2.5?'Thấp hơn: kèm toan chuyển hóa.':hc>c+2.5?'Cao hơn: kèm kiềm chuyển hóa.':'Nằm trong khoảng bù, cần bệnh sử để phân biệt cấp hay mạn.')}}
 else if(alk){ if(hc>26){main='Kiềm chuyển hóa';const e=.7*(hc-24)+40;r.push(`PaCO₂ kỳ vọng ${f0(e-2)}–${f0(e+2)} (tối đa khoảng 55).`);r.push(v.co<e-2?'Thấp hơn: kèm kiềm hô hấp.':v.co>Math.min(e+2,57)?'Cao hơn: kèm toan hô hấp.':'Bù hô hấp phù hợp.')}
  else{main='Kiềm hô hấp';const a=24-(40-v.co)*.2,c=24-(40-v.co)*.45;r.push(`HCO₃⁻ kỳ vọng: cấp ${f0(a)}, mạn ${f0(c)}.`);r.push(hc<c-2.5?'Thấp hơn: kèm toan chuyển hóa.':hc>a+2.5?'Cao hơn: kèm kiềm chuyển hóa.':'Nằm trong khoảng bù.')}}
 else main=(v.co>=35&&v.co<=45&&agc<=12)?'Trong giới hạn':(v.co<35||v.co>45||hc<22||hc>26||agc>12)?'pH bình thường, nghĩ rối loạn hỗn hợp':'Trong giới hạn';
 if(agc>12){r.push(`AG hiệu chỉnh ${f0(agc)}: có toan tăng khoảng trống anion.`);if(hc<24){const q=(agc-12)/(24-hc);r.push(`Delta/delta ${f1(q)}: ${q<1?'kèm toan AG bình thường.':q>2?'kèm kiềm chuyển hóa hoặc toan hô hấp mạn trước đó.':'toan tăng AG đơn thuần.'}`)}}
 return{svg:G(v.ph,6.8,7.7,[[7.35,Z.c,'Toan'],[7.45,Z.a,'7,35–7,45'],[7.7,'var(--ten)','Kiềm']],'pH '+f2(v.ph)),read:[['HCO₃⁻ tính ra',f1(hc)],['AG',f0(ag)],['AG hiệu chỉnh',f0(agc)]],note:`<b>${main}.</b> ${r.join(' ')}`}}};

M.hypona={c:[num('n','Na⁺ máu',105,140,1,118,' mmol/L'),opt('s','Triệu chứng',[['v','Nặng: co giật, hôn mê, nôn vọt'],['m','Nhẹ hoặc không']]),num('o','Áp lực thẩm thấu máu',240,310,5,250,' mOsm/kg'),num('u','Áp lực thẩm thấu niệu',50,800,25,450,' mOsm/kg'),num('un','Na⁺ niệu',5,120,5,60,' mmol/L'),opt('e','Thể tích',[['h','Giảm'],['e','Bình thường'],['r','Tăng (phù)']],'e')],
d(v){let t,to='';if(v.n>=135)t='Na⁺ bình thường.';else if(v.s=='v'){to='bad';t='<b>Cấp cứu trước, tìm nguyên nhân sau:</b> NaCl 3% 150 mL trong 20 phút, có thể lặp lại, mục tiêu tăng khoảng 5 mmol/L rồi ngừng.'}
 else if(v.o>=275)t='Không nhược trương: nghĩ tăng đường huyết, mannitol, hoặc giả hạ natri do lipid, protein.';
 else if(v.u<=100)t='Nước tiểu loãng tối đa: uống quá nhiều nước, ăn ít chất tan (beer potomania).';
 else if(v.un<=30)t=v.e=='r'?'Thể tích hiệu dụng thấp kèm phù: suy tim, xơ gan, thận hư.':'Na⁺ niệu ≤ 30: giảm thể tích (mất qua tiêu hóa, da, khoang thứ ba).';
 else t=v.e=='h'?'Mất muối qua thận: lợi tiểu, suy thượng thận, mất muối do não.':v.e=='r'?'Bệnh thận, hoặc suy tim, xơ gan đang dùng lợi tiểu.':'Đẳng thể tích, niệu cô đặc: SIADH. Chỉ kết luận sau khi loại suy thượng thận, suy giáp và thuốc lợi tiểu.';
 return{svg:G(v.n,105,140,[[125,Z.d,'Nặng <125'],[130,Z.c,'125–129'],[135,Z.b,'130–134'],[140,Z.a,'≥135']],v.n+' mmol/L'),read:[['Giới hạn tăng 24 giờ đầu','≤ 10'],['Nguy cơ hủy myelin cao','≤ 8']],tone:to,note:t}}};

M.hyperk={c:[num('k','K⁺ máu',2.5,9,.1,4.2,' mmol/L')],
d(v){const k=v.k,t=k<3.5?6+(k-2.5)*8:clamp(16+(k-4)*15,10,58),p=k<5.5?7:clamp(7-(k-5.5)*4.5,0,7),q=k<6?5:clamp(5+(k-6)*9,5,34),tw=k>5.5?9:14,u=k<3.5?(3.5-k)*14:0;let d='M10 110';
 for(let i=0;i<3;i++){const x=10+i*113;d+=k>=8.3?`C${x+28} 110 ${x+28} 40 ${x+56} 40S${x+80} 170 ${x+96} 150S${x+108} 110 ${x+113} 110`:
 `L${x+8} 110Q${x+15} ${110-p*2} ${x+22} 110L${x+34} 110L${x+34+q*.3} 117L${x+34+q} ${50+q*.6}L${x+34+q*1.7} ${128}L${x+34+q*2.1} 110L${Math.max(x+58,x+36+q*2.1)} 110Q${Math.max(x+66,x+44+q*2)} ${110-t*.2} ${x+80} ${110-t}Q${x+80+tw} ${110-t*.2} ${x+97} 110`+(u?`Q${x+103} ${110-u*2} ${x+109} 110`:'')+`L${x+113} 110`}
 const g=Array.from({length:17},(_,i)=>L(i*22,10,i*22,190,'var(--line)',.7)).join('')+Array.from({length:9},(_,i)=>L(0,14+i*22,360,14+i*22,'var(--line)',.7)).join('');
 const n=k<3.5?['','Hạ kali: T dẹt, sóng U, ST chênh xuống. Kiểm tra và bù cả Mg²⁺.']:k<5.5?['ok','Bình thường tới giới hạn cao. T bất đối xứng, P rõ.']:k<6.5?['','T cao nhọn, đáy hẹp thường xuất hiện sớm. Ngừng thuốc giữ kali, tìm nguyên nhân.']:k<8.3?['bad','P dẹt rồi mất, PR dài, QRS giãn. Calci tĩnh mạch ngay để ổn định màng, rồi insulin + glucose, salbutamol.']:['bad','Dạng sóng hình sin, sắp rung thất hoặc vô tâm thu.'];
 return{svg:S(g+P(d,'none','var(--ink)',2.2)),read:[['Mức độ',k<3.5?'Hạ kali':k<5.5?'Không tăng':k<6?'Nhẹ':k<6.5?'Vừa':'Nặng']],tone:n[0],note:n[1]+' ECG có thể bình thường dù kali rất cao, đừng dựa vào ECG để loại trừ.'}}};

const EC={tr:['Trước vách','V1–V4','Liên thất trước (LAD)','II, III, aVF có thể chênh xuống'],be:['Bên','I, aVL, V5–V6','Mũ (LCx) hoặc nhánh chéo','III, aVF chênh xuống'],du:['Dưới','II, III, aVF','Vành phải (RCA) khoảng 80%, còn lại LCx','I, aVL chênh xuống. Ghi thêm V4R tìm nhồi máu thất phải, tránh nitrat nếu có'],sa:['Sau','V7–V9','LCx hoặc RCA','V1–V3 chênh xuống, R cao, T dương: đừng nhầm với NSTEMI']};
M.ecg={c:[opt('z','Vùng nhồi máu',Object.entries(EC).map(([k,a])=>[k,a[0]]))],
d(v){const l=['I','aVR','V1','V4','II','aVL','V2','V5','III','aVF','V3','V6'],up={tr:['V1','V2','V3','V4'],be:['I','aVL','V5','V6'],du:['II','III','aVF'],sa:[]}[v.z],dn={tr:[],be:['III','aVF'],du:['I','aVL'],sa:['V1','V2','V3']}[v.z];
 const o=l.map((n,i)=>{const x=6+i%4*88,y=8+(i/4|0)*66,u=up.includes(n),w=dn.includes(n),s=n=='aVR'?-1:1,b=y+42,e=b-(u?15:w?-10:0);return R(x,y,84,60,u?CO:w?TE:'none','var(--line)',3,'fill-opacity=".16"')+T(x+5,y+13,n,'start')+P(`M${x+6} ${b}h12l4 ${-4*s} 4 ${4*s}h6l4 ${-26*s} 5 ${32*s} 3 ${u||w?-(b-e)-6*s:-6*s}${u?`q14 -12 24 0L${x+72} ${b}`:w?`h10q4 -2 8 2L${x+66} ${b}`:`h6q8 ${-14*s} 16 0`}L${x+79} ${b}`,'none','var(--ink)',1.6)}).join('');
 const a=EC[v.z];return{svg:S(o),read:[['ST chênh lên',a[1]],['Mạch thủ phạm',a[2]]],note:'<b>Soi gương và lưu ý:</b> '+a[3]+'. Ô đỏ: ST chênh lên, ô xanh: ST chênh xuống.'}}};

M.hf={c:[num('e','LVEF',15,70,1,35,' %'),chk('w','Ứ huyết (khó thở nằm, ran, phù, TM cổ nổi)',true),chk('c','Tưới máu kém (chi lạnh, HA kẹp, lơ mơ, thiểu niệu)')],
d(v){const t=v.e<=40?['HFrEF','Bốn trụ cột sớm: ARNI/ACEi/ARB, chẹn beta, kháng aldosteron (MRA), SGLT2i.']:v.e<50?['HFmrEF','SGLT2i, lợi tiểu khi ứ huyết; cân nhắc các thuốc của HFrEF.']:['HFpEF','SGLT2i, lợi tiểu khi ứ huyết, điều trị bệnh nền; cân nhắc finerenone, GLP-1 RA nếu béo phì.'];
 const p=v.c?(v.w?['Ướt và lạnh','Xem xét sốc tim: hồi sức, thuốc tăng co hoặc vận mạch, tìm nguyên nhân đảo ngược được.']:['Khô và lạnh','Cẩn thận thiếu dịch: có thể thử bù dịch lượng nhỏ, rồi tăng co nếu vẫn lạnh.']):(v.w?['Ướt và ấm','Hay gặp nhất: lợi tiểu quai tĩnh mạch, thêm giãn mạch nếu huyết áp cao.']:['Khô và ấm','Còn bù: tối ưu thuốc uống.']);
 return{svg:G(v.e,15,70,[[40,Z.d,'≤40 HFrEF'],[50,Z.b,'41–49 HFmrEF'],[70,Z.a,'≥50 HFpEF']],'LVEF '+v.e+' %'),read:[['Phân loại',t[0]],['Huyết động',p[0]]],tone:v.c?'bad':'',note:`<b>Đợt cấp:</b> ${p[1]} <b>Lâu dài:</b> ${t[1]}`}}};

const sumc=(v,o)=>Object.entries(o).reduce((s,[k,p])=>s+(v[k]?p:0),0);
M.af={c:[opt('a','Tuổi',[[0,'< 65'],[1,'65–74'],[2,'≥ 75']]),chk('c','Suy tim'),chk('h','Tăng huyết áp'),chk('d','Đái tháo đường'),chk('s','Tiền sử đột quỵ, TIA, thuyên tắc (2 điểm)'),chk('v','Bệnh mạch máu (NMCT, bệnh động mạch chi dưới, mảng xơ vữa động mạch chủ)')],
d(v){const s=+v.a+sumc(v,{c:1,h:1,d:1,s:2,v:1});return{svg:G(s,0,8,[[1,Z.a,'0'],[2,Z.b,'1'],[8,Z.d,'≥ 2']],s+' điểm'),read:[['CHA₂DS₂-VA',s]],tone:s>=2?'bad':s?'':'ok',note:s>=2?'Khuyến cáo kháng đông đường uống, ưu tiên DOAC.':s?'Nên cân nhắc kháng đông.':'Chưa cần kháng đông theo điểm số, đánh giá lại định kỳ.'}}};
M.af.fix='Van cơ học hoặc hẹp van hai lá vừa đến nặng: dùng kháng vitamin K, không dùng DOAC, không cần tính điểm.';

M.bp={c:[num('s','Tâm thu',90,220,1,134,' mmHg'),num('d','Tâm trương',50,130,1,84,' mmHg')],
d(v){const a=v.s>=140||v.d>=90?'Độ 2':v.s>=130||v.d>=80?'Độ 1':v.s>=120?'Cao (elevated)':'Bình thường',e=v.s>=140||v.d>=90?'Tăng huyết áp':v.s>=120||v.d>=70?'HA cao (elevated)':'Không cao',c=v.s>180||v.d>120;
 return{svg:G(v.s,90,220,[[120,Z.a,'<120'],[130,Z.b,'120+'],[140,Z.c,'130+'],[180,Z.d,'≥140'],[220,'#7d1010','>180']],v.s+'/'+v.d),read:[['ACC/AHA 2025',a],['ESC 2024',e]],tone:c?'bad':'',
 note:c?'Trên 180/120: tìm tổn thương cơ quan đích cấp (não, tim, thận, động mạch chủ, võng mạc). Có thì hạ áp tĩnh mạch; không có thì chỉnh thuốc uống, đừng hạ nhanh.':a!='Bình thường'&&e!='Tăng huyết áp'?'Cùng một con số, hai hệ thống gọi tên khác nhau. Khi làm bài, luôn ghi rõ đang theo khuyến cáo nào.':'Cần xác nhận bằng đo nhiều lần, tốt nhất có đo tại nhà hoặc Holter huyết áp.'}}};

M.copd={c:[num('x','Số đợt cấp vừa trong 12 tháng',0,4,1,0,''),num('h','Số đợt cấp nặng (nhập viện)',0,3,1,0,''),opt('s','Triệu chứng',[['l','mMRC 0–1 và CAT < 10'],['m','mMRC ≥ 2 hoặc CAT ≥ 10']]),num('e','Bạch cầu ái toan máu',0,600,20,180,' /µL')],
d(v){const E=v.x+v.h>=1,g=E?'E':v.s=='m'?'B':'A',c=(x,y,w,n,t,on)=>R(x,y,w,82,on?'var(--acc)':'var(--bg)','var(--line)',6)+T(x+w/2,y+38,n,'middle',`style="font-size:26px;font-weight:800;fill:${on?'var(--on)':'var(--ink)'}"`)+T(x+w/2,y+62,t,'middle',`style="fill:${on?'var(--on)':'var(--ink)'}"`);
 return{svg:S(c(15,10,330,'E','≥ 1 đợt cấp vừa hoặc nặng',g=='E')+c(15,102,161,'A','Ít triệu chứng',g=='A')+c(184,102,161,'B','Nhiều triệu chứng',g=='B'),195),read:[['Nhóm GOLD 2026',g]],
 note:g=='A'?'Một thuốc giãn phế quản.':g=='B'?'LABA + LAMA.':v.e>=300?'LABA + LAMA, cân nhắc thêm ICS ngay từ đầu vì ái toan ≥ 300.':'LABA + LAMA. '+(v.e<100?'Ái toan < 100: tránh ICS, ít lợi mà tăng nguy cơ viêm phổi.':'Theo dõi ái toan và đợt cấp để quyết định thêm ICS.')}}};

M.curb={c:[chk('c','Lú lẫn mới (Confusion)'),chk('u','Urê > 7 mmol/L'),chk('r','Nhịp thở ≥ 30 l/ph'),chk('b','HA tâm thu < 90 hoặc tâm trương ≤ 60'),chk('a','Tuổi ≥ 65')],
d(v){const s=sumc(v,{c:1,u:1,r:1,b:1,a:1});return{svg:G(s+.5,0,6,[[2,Z.a,'0–1'],[3,Z.b,'2'],[6,Z.d,'3–5']],s+' điểm'),read:[['CURB-65',s]],tone:s>=3?'bad':s<2?'ok':'',note:s<2?'Nguy cơ thấp: cân nhắc điều trị ngoại trú nếu SpO₂, bệnh nền và hoàn cảnh cho phép.':s==2?'Nguy cơ trung bình: cân nhắc nhập viện.':'Viêm phổi nặng: nhập viện, đánh giá chỉ định ICU, nhất là 4–5 điểm.'}}};

M.sepsis={c:[num('s','HA tâm thu',50,150,2,84,' mmHg'),num('d','HA tâm trương',25,100,1,46,' mmHg'),num('l','Lactate',.5,12,.5,4,' mmol/L'),chk('f','Đã bù dịch đủ'),chk('v','Đang cần vận mạch để giữ MAP')],
d(v){const m=(v.s+2*v.d)/3,sh=v.f&&v.v&&v.l>2;return{svg:G(m,30,110,[[60,Z.d,'<60'],[65,Z.c,'60+'],[90,Z.a,'≥65'],[110,Z.n,'']],'MAP '+f0(m)+' mmHg'),read:[['MAP',f0(m)+' mmHg'],['Sốc nhiễm khuẩn (Sepsis-3)',sh?'Đủ tiêu chuẩn':'Chưa đủ']],tone:sh||m<65?'bad':'ok',note:sh?'Cần vận mạch để giữ MAP ≥ 65 và lactate > 2 dù đã bù dịch đủ. Noradrenalin là lựa chọn đầu tay.':m<65?'MAP dưới 65: dịch tinh thể, và đừng trì hoãn vận mạch nếu tụt áp nặng. Cấy máu, kháng sinh ngay.':v.l>2?'Huyết áp giữ được nhưng lactate cao: vẫn có thể giảm tưới máu, theo dõi lactate và thời gian đổ đầy mao mạch.':'Tiếp tục theo dõi, đánh giá lại thường xuyên.'}}};

M.dka={c:[num('g','Đường huyết',5,70,1,24,' mmol/L'),num('k','β-hydroxybutyrate',0,12,.5,5,' mmol/L'),num('p','pH',6.8,7.45,.01,7.12,''),num('h','HCO₃⁻',2,28,1,9,' mmol/L'),num('n','Na⁺ đo được',120,165,1,134,' mmol/L'),num('q','K⁺ máu',2.5,7,.1,4.2,' mmol/L')],
d(v){const os=2*v.n+v.g,D=v.g>=11.1&&v.k>=3&&(v.p<7.3||v.h<18),H=v.g>=33.3&&os>300&&v.k<3&&v.p>=7.3&&v.h>=15,sv=v.p<7||v.h<10?'nặng':v.p<7.25||v.h<15?'vừa':'nhẹ';
 const k=v.q<3.5?'K⁺ < 3,5: bù kali trước, <b>chưa cho insulin</b>.':v.q<=5?'K⁺ 3,5–5,0: cho insulin và pha kali vào dịch truyền.':'K⁺ > 5: cho insulin, chưa bù kali, kiểm tra lại mỗi 2 giờ.';
 return{svg:G(v.p,6.8,7.45,[[7,Z.d,'<7,0'],[7.25,Z.c,'7,0–7,25'],[7.3,Z.b,'<7,3'],[7.45,Z.a,'≥7,3']],'pH '+f2(v.p)),read:[['Kết luận',D?'DKA '+sv:H?'HHS':'Chưa đủ tiêu chuẩn'],['ALTT hiệu dụng',f0(os)]],tone:D||H?'bad':'',note:(D||H?k:'DKA cần đủ ba yếu tố: D (đường ≥ 11,1 hoặc có tiền sử ĐTĐ), K (ceton ≥ 3), A (pH < 7,3 hoặc HCO₃⁻ < 18).')+(D&&os>300?' ALTT > 300: nghĩ thể phối hợp DKA/HHS.':'')}}};

M.aki={c:[num('b','Creatinin nền',40,300,5,80,' µmol/L'),num('c','Creatinin hiện tại',40,800,5,150,' µmol/L'),chk('t','Tăng trong vòng 48 giờ',true),opt('u','Nước tiểu',[[0,'≥ 0,5 mL/kg/giờ'],[1,'< 0,5 trong 6–12 giờ'],[2,'< 0,5 từ 12 giờ'],[3,'< 0,3 từ 24 giờ hoặc vô niệu 12 giờ']])],
d(v){const r=v.c/v.b,ak=r>=1.5||(v.t&&v.c-v.b>=26.5),s=!ak?0:(r>=3||v.c>=353.6)?3:r>=2?2:1,g=Math.max(s,+v.u);return{svg:G(r,.5,5,[[1.5,Z.a,'<1,5'],[2,Z.b,'1,5–1,9'],[3,Z.c,'2–2,9'],[5,Z.d,'≥3 lần']],f1(r)+' lần nền'),read:[['KDIGO',g?'Độ '+g:'Chưa đủ AKI'],['Theo creatinin',s||'–'],['Theo nước tiểu',+v.u||'–']],tone:g>=2?'bad':g?'':'ok',note:'Lấy độ cao hơn giữa creatinin và nước tiểu. '+(g?'Xếp nguyên nhân: trước thận, tại thận, sau thận. Siêu âm nếu nghi tắc nghẽn, ngừng thuốc độc thận, chỉnh liều thuốc.':'Creatinin tăng chậm hơn tổn thương thật 24–48 giờ.')}}};

M.gbs={c:[num('u','Urê máu',2,35,.5,9,' mmol/L'),num('h','Hemoglobin',40,160,1,96,' g/L'),opt('x','Giới',[['m','Nam'],['f','Nữ']]),num('s','HA tâm thu',60,160,1,104,' mmHg'),chk('p','Mạch ≥ 100'),chk('m','Tiêu phân đen',true),chk('n','Ngất'),chk('l','Bệnh gan'),chk('c','Suy tim')],
d(v){const u=v.u>=25?6:v.u>=10?4:v.u>=8?3:v.u>=6.5?2:0,h=v.x=='m'?(v.h<100?6:v.h<120?3:v.h<130?1:0):(v.h<100?6:v.h<120?1:0),b=v.s<90?3:v.s<100?2:v.s<110?1:0,s=u+h+b+sumc(v,{p:1,m:1,n:2,l:2,c:2});
 return{svg:G(s,0,23,[[2,Z.a,'0–1'],[7,Z.b,'2–6'],[23,Z.d,'≥ 7: thường cần can thiệp']],s+' điểm'),read:[['Glasgow–Blatchford',s],['Truyền máu',v.h<70?'Có chỉ định':'Hb ≥ 70']],tone:s<=1?'ok':s>=7?'bad':'',note:s<=1?'Nguy cơ rất thấp: có thể cho về và hẹn nội soi ngoại trú.':'Nhập viện, hồi sức, nội soi trong 24 giờ sau khi ổn định huyết động.'+(v.l?' Có bệnh gan: nghĩ vỡ giãn tĩnh mạch, cho thuốc co mạch tạng và kháng sinh trước nội soi.':'')}}};

M.child={c:[opt('b','Bilirubin (µmol/L)',[[1,'< 34'],[2,'34–51'],[3,'> 51']]),opt('a','Albumin (g/L)',[[1,'> 35'],[2,'28–35'],[3,'< 28']]),opt('i','INR',[[1,'< 1,7'],[2,'1,7–2,3'],[3,'> 2,3']]),opt('t','Báng bụng',[[1,'Không'],[2,'Nhẹ'],[3,'Vừa, nhiều']]),opt('e','Bệnh não gan',[[1,'Không'],[2,'Độ 1–2'],[3,'Độ 3–4']])],
d(v){const s=+v.b+ +v.a+ +v.i+ +v.t+ +v.e,c=s<=6?'A':s<=9?'B':'C';return{svg:G(s+.5,5,16,[[7,Z.a,'A 5–6'],[10,Z.b,'B 7–9'],[16,Z.d,'C 10–15']],s+' điểm'),read:[['Child–Pugh',c+' ('+s+')']],tone:c=='A'?'ok':c=='C'?'bad':'',note:c=='A'?'Còn bù. Tầm soát ung thư gan mỗi 6 tháng, đánh giá tăng áp cửa.':c=='B'?'Mất chức năng đáng kể. Nguy cơ phẫu thuật tăng rõ, cân nhắc kỹ mổ chương trình.':'Mất bù nặng. Đánh giá ghép gan, thường tránh mổ chương trình.'}}};
