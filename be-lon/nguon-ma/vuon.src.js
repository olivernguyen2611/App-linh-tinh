/* Khu vườn 3D ở tab Nhà. Cây lớn theo TUỔI, hoa nở theo số ngày có ghi nhật ký. Không phụ thuộc số đo của bé. */
import {WebGLRenderer,Scene,PerspectiveCamera,HemisphereLight,DirectionalLight,Group,Mesh,MeshToonMaterial,MeshBasicMaterial,SphereGeometry,CylinderGeometry,ConeGeometry,CircleGeometry,CapsuleGeometry,TubeGeometry,CatmullRomCurve3,Vector3,Color,PCFShadowMap,DoubleSide} from 'three';
export function moVuon(hop,{thang,hoa,dem,giam}){
  let r;try{r=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch(e){return null}
  const S=new Scene(),cam=new PerspectiveCamera(30,1,.1,60);
  r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.shadowMap.enabled=true;r.shadowMap.type=PCFShadowMap;
  r.domElement.setAttribute('aria-hidden','true');hop.append(r.domElement);
  S.add(new HemisphereLight(dem?0x9db4e6:0xffffff,dem?0x3c5470:0xa9cf9a,dem?1.5:2.1));
  const nang=new DirectionalLight(dem?0xbfd0ff:0xfff0cf,dem?1.3:2.3);nang.position.set(-4,7,5);nang.castShadow=true;nang.shadow.mapSize.set(1024,1024);
  Object.assign(nang.shadow.camera,{left:-5,right:5,top:5,bottom:-5});nang.shadow.radius=5;S.add(nang);
  const mau={};const M=c=>mau[c]||(mau[c]=new MeshToonMaterial({color:c}));
  const cau=new SphereGeometry(1,32,24);
  const B=(cha,c,x,y,z,sx,sy=sx,sz=sx,bong=true)=>{const m=new Mesh(cau,M(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=bong;m.receiveShadow=true;cha.add(m);return m};
  /* đồi */
  B(S,0x8fca86,0,-6.05,0,6.6,6,5.4,false);B(S,0x79b97a,-4.6,-3.6,-4.5,4.2,4,3,false);B(S,0x86c487,4.9,-3.9,-4.5,4.4,4.4,3,false);
  const DAT=(x,z)=>-6.05+6*Math.sqrt(Math.max(0,1-x*x/43.56-z*z/29.16));
  /* bụi cỏ, đá */
  for(const[x,z,s]of[[-2.7,.6,.16],[-2.4,.9,.11],[2.9,.1,.17],[3.15,.45,.11],[.3,1.9,.1]])for(let i=-1;i<2;i++){const c=new Mesh(new ConeGeometry(s*.35,s*2.4,6),M(0x5ea568));c.position.set(x+i*s*.55,DAT(x,z)+s*.9,z);c.rotation.z=-i*.35;S.add(c)}
  B(S,0xd9d3c4,1.95,DAT(1.95,1.35)+.04,1.35,.24,.15,.19);B(S,0xc7c1b3,2.3,DAT(2.3,1.5)+.03,1.5,.14,.1,.12);
  /* cây, lớn theo tuổi */
  const t=Math.max(0,Math.min(60,thang)),cao=.75+1.75*(1-Math.exp(-t/20)),cay=new Group();cay.position.set(-.95,DAT(-.95,-.1),-.1);S.add(cay);
  const duong=new CatmullRomCurve3([new Vector3(0,0,0),new Vector3(.07,cao*.35,0),new Vector3(-.05,cao*.7,.02),new Vector3(.02,cao,0)]);
  const than=new Mesh(new TubeGeometry(duong,24,.045+t*.0011,10),M(t>18?0x9a7452:0x5a9e5c));than.castShadow=true;cay.add(than);
  const dat=new Mesh(new SphereGeometry(.42,24,12),M(0x9b7357));dat.scale.y=.24;dat.receiveShadow=true;cay.add(dat);
  const la=[],soLa=Math.round(4+Math.min(t,36)*.45);
  for(let i=0;i<soLa;i++){const u=.28+.72*(i+1)/soLa,p=duong.getPoint(u),g=new Group();g.position.copy(p);g.rotation.y=i*2.4;
    const s=(.2+.05*Math.sin(i*3))*(1.18-.42*u)*(1+t*.006),l=new Mesh(cau,M(i%3?0x67b56b:0x86cb74));l.scale.set(s*1.25,s*.2,s*.66);l.position.x=s*1.12;l.castShadow=true;
    const q=new Group();q.rotation.z=.35+.25*u;q.add(l);g.add(q);cay.add(g);la.push(q)}
  const nu=new Group();nu.position.copy(duong.getPoint(1));cay.add(nu);for(const s of[-1,1]){const l=new Mesh(cau,M(0x9ddb80));l.scale.set(.2,.05,.11);l.position.set(s*.15,.09,0);l.rotation.z=s*.6;l.castShadow=true;nu.add(l)}
  /* hoa quanh gốc */
  const mauHoa=[0xffa9b8,0xffd166,0xc9b6ff,0xffffff,0xffb38a,0xa9d8ff,0xffc2dd],hoaG=[];
  const cho=[[-2.05,.75],[-1.55,1.15],[-.45,1.2],[-2.45,.1],[-.15,.72],[.55,1.35],[2.45,.75]];
  for(let i=0;i<Math.min(7,hoa);i++){const g=new Group(),[x,z]=cho[i],h=.26+.07*(i%3);g.position.set(x,DAT(x,z)-.02,z);
    const c=new Mesh(new CylinderGeometry(.018,.022,h,6),M(0x5ea568));c.position.y=h/2;g.add(c);const d=new Group();d.position.y=h;d.rotation.x=.75;
    for(let k=0;k<5;k++){const a=k*Math.PI*2/5,m=new Mesh(cau,M(mauHoa[i]));m.scale.set(.075,.03,.075);m.position.set(Math.cos(a)*.085,0,Math.sin(a)*.085);m.castShadow=true;d.add(m)}
    B(d,mauHoa[i]==0xffd166?0xff9f68:0xffd166,0,.02,0,.055);g.add(d);S.add(g);hoaG.push(g)}
  /* chim Mầm: nhân vật tự vẽ */
  const chim=new Group();const san=DAT(.95,.75)+.55;chim.position.set(.95,san,.75);chim.rotation.y=-.34;S.add(chim);
  const than2=new Group();chim.add(than2);
  B(than2,0xffe08a,0,0,0,.56,.53,.53);B(than2,0xfff6dc,0,-.12,.19,.41,.36,.37);
  for(const s of[-1,1]){B(than2,0x2b3a4a,s*.185,.13,.462,.05,.062,.04);const a=new Mesh(cau,new MeshBasicMaterial({color:0xffffff}));a.scale.setScalar(.017);a.position.set(s*.185+.016,.155,.5);than2.add(a);B(than2,0xffb3a1,s*.305,-.01,.415,.072,.045,.03,false);
    const ch=new Mesh(new CapsuleGeometry(.05,.07,4,10),M(0xf2935c));ch.rotation.x=Math.PI/2;ch.position.set(s*.18,-.52,.14);ch.castShadow=true;chim.add(ch)}
  const mo=new Mesh(new ConeGeometry(.075,.15,16),M(0xf2935c));mo.rotation.x=Math.PI/2;mo.position.set(0,.05,.575);than2.add(mo);
  const canh=[-1,1].map(s=>{const g=new Group();g.position.set(s*.5,.06,0);const m=B(g,0xf7cb5f,s*.03,-.16,.02,.11,.25,.2);m.rotation.z=s*.25;than2.add(g);return g});
  const cong=new Mesh(new CylinderGeometry(.018,.022,.16,8),M(0x5a9e5c));cong.position.y=.58;than2.add(cong);
  for(const s of[-1,1]){const l=B(than2,0x7cc576,s*.11,.68,0,.13,.035,.075);l.rotation.z=s*.5}
  /* mây hoặc sao */
  const may=[];
  if(dem){for(let i=0;i<26;i++){const m=new Mesh(new CircleGeometry(.022+.02*(i%3),8),new MeshBasicMaterial({color:0xfff3c4,transparent:true,side:DoubleSide}));m.position.set(-5.5+((i*2.37)%11),2.5+((i*1.31)%2.4),-6);S.add(m);may.push(m)}}
  else for(const[x,y,s]of[[-.35,2.75,.3],[2.35,3.05,.42]]){const g=new Group(),m=new MeshBasicMaterial({color:0xffffff});for(const[a,b,c]of[[-.95,-.1,.62],[0,.15,.9],[.95,-.08,.66]]){const k=new Mesh(cau,m);k.position.set(a,b,0);k.scale.set(c,c*.72,c*.5);g.add(k)}g.position.set(x,y,-4);g.scale.setScalar(s);S.add(g);may.push(g)}
  const cỡ=()=>{const w=hop.clientWidth,h=hop.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;const hẹp=Math.max(.92,1.1/cam.aspect);cam.position.set(0,2.2,9.6*hẹp);cam.lookAt(0,1.02,0);cam.updateProjectionMatrix();if(!chay)ve(0)};
  let chay=false,id=0,nhay=-9,cuoi=0,het=false;
  const ve=ms=>{const s=ms/1000;
    if(!giam){la.forEach((q,i)=>q.rotation.x=.07*Math.sin(s*1.3+i*.8));cay.rotation.z=.018*Math.sin(s*.9);hoaG.forEach((g,i)=>g.rotation.z=.07*Math.sin(s*1.5+i));
      const n=s-nhay,k=n>=0&&n<1.1?Math.abs(Math.sin(n/1.1*Math.PI*2))*(1-n/1.4):0;chim.position.y=san+k*.55;than2.scale.set(1+.012*Math.sin(s*2.2)-k*.05,1-.012*Math.sin(s*2.2)+k*.08,1);than2.rotation.z=.05*Math.sin(s*.8);
      canh.forEach((c,i)=>c.rotation.z=(i?1:-1)*(.06+.05*Math.sin(s*2.2)+k*1.5));
      may.forEach((m,i)=>{if(dem)m.material.opacity=.55+.45*Math.sin(s*1.1+i*1.7);else m.position.x+=.0012*(i?-1:1)*Math.cos(s*.12)})}
    r.render(S,cam)};
  const lap=ms=>{if(!chay)return;id=requestAnimationFrame(lap);if(ms-cuoi<30)return;cuoi=ms;ve(ms)};
  const bat=()=>{if(het||giam||chay||document.hidden)return;chay=true;id=requestAnimationFrame(lap)},tat=()=>{chay=false;cancelAnimationFrame(id)};
  const an=()=>document.hidden?tat():bat();document.addEventListener('visibilitychange',an);
  const ro=new ResizeObserver(cỡ);ro.observe(hop);cỡ();ve(0);bat();
  const cham=()=>{nhay=performance.now()/1000};hop.addEventListener('click',cham);
  r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();huy();hop.dispatchEvent(new Event('mat3d'))});
  function huy(){if(het)return;het=true;tat();ro.disconnect();document.removeEventListener('visibilitychange',an);hop.removeEventListener('click',cham);S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});r.dispose();r.domElement.remove()}
  return{huy};
}
