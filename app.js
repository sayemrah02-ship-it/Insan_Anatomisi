import * as THREE from 'three';
import {SoftwareRenderer} from './software.js';
import {notes,systemSources,heartPhotos} from './anatomy-notes.js';
import {quick,turkishNames} from './quick-notes.js';
import {extended} from './extended-notes.js';
import {clinicalNotes} from './clinical-notes.js';
import {innervation} from './innervation.js';
import {OrbitControls} from './vendor/OrbitControls.min.js';
import {GLTFLoader} from './vendor/GLTFLoader.min.js';
import {MeshoptDecoder} from './vendor/meshopt_decoder.module.js';
const host=document.querySelector('#viewport'), loading=document.querySelector('#loading'), selected=document.querySelector('#details');
const scene=new THREE.Scene();scene.background=null;
const camera=new THREE.PerspectiveCamera(33,1,.01,30);
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});}catch(e){renderer=new SoftwareRenderer({transparent:true});}
renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer: coarse)').matches?1.25:2)); renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;host.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.1;controls.minDistance=.035;controls.maxDistance=9;controls.target.set(0,.85,0);
scene.add(new THREE.HemisphereLight(0xffffff,0xb9b2a9,2.0));
const key=new THREE.DirectionalLight(0xfff6ed,2.25);key.position.set(3,4,5);scene.add(key);
const fill=new THREE.DirectionalLight(0xe6efff,1.2);fill.position.set(-4,2,2);scene.add(fill);
const rim=new THREE.DirectionalLight(0xffffff,1.1);rim.position.set(0,3,-4);scene.add(rim);
const root=new THREE.Group();scene.add(root);
const layers={}, extras=new THREE.Group();root.add(extras);
const checks=[...document.querySelectorAll('[data-layer]')];
const names={skin:'Deri',muscular:'Kas sistemi',skeletal:'İskelet sistemi',organs:'İç organlar',vascular:'Dolaşım sistemi',nervous:'Sinir sistemi'};
const tr={heart:'Kalp',lungs:'Akciğerler',liver:'Karaciğer',kidney:'Böbrek',stomach:'Mide',colon:'Kalın bağırsak','small-intestine':'İnce bağırsak',pancreas:'Pankreas',trachea:'Soluk borusu',bronchi:'Bronşlar',oesophagus:'Yemek borusu',gallbladder:'Safra kesesi',spleen:'Dalak','urinary-bladder':'Mesane',thyroid:'Tiroid','thyroid-gland':'Tiroid bezi',skull:'Kafatası',mandible:'Alt çene',femur:'Uyluk kemiği',humerus:'Üst kol kemiği',radius:'Radius',ulna:'Ulna',tibia:'Kaval kemiği',fibula:'Fibula',patella:'Diz kapağı',sternum:'Göğüs kemiği',clavicle:'Köprücük kemiği',scapula:'Kürek kemiği',sacrum:'Sakrum',coccyx:'Kuyruk sokumu',pelvis:'Pelvis',aorta:'Aort',skin:'Deri',cerebellum:'Beyincik','frontal-lobe':'Frontal lob','temporal-lobe':'Temporal lob','parietal-lobe':'Parietal lob','occipital-lobe':'Oksipital lob','spinal-cord':'Omurilik',eye:'Göz'};
const base=n=>n.replace(/\.[lr]$/,'');
function color(layer,n){
if(layer==='skin')return 0xc49477;if(layer==='skeletal')return /cartilage/.test(n)?0xbcc4bb:0xe0d0b4;
if(layer==='muscular')return /tendon|aponeurosis/.test(n)?0xd2c7b2:0x9b453e;
if(layer==='vascular')return /vein|vena|venous/.test(n)?0x47678c:0xa73138;
if(layer==='nervous')return /lobe|cerebell|amygdala|thalamus|white-matter|brain|hippocampus|pons|midbrain|medulla|hypothalamus|basal-ganglia|insula/.test(n)?0xc5a49a:/eye/.test(n)?0xe7e5df:0xd4b156;
if(/lung/.test(n))return 0xc98991;if(/liver/.test(n))return 0x794137;if(/kidney/.test(n))return 0x944b43;if(/stomach|oesophagus/.test(n))return 0xc18c82;if(/colon/.test(n))return 0xa87360;if(/intestine|duodenum/.test(n))return 0xc59c82;if(/gallbladder/.test(n))return 0x6a8756;if(/pancreas|adrenal/.test(n))return 0xdeb482;if(/trachea|bronchi/.test(n))return 0xc7b9a4;if(/spleen/.test(n))return 0x774c70;return 0xbd8d82;
}
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const colorDots={skin:'#cd9e80',muscular:'#a15146',skeletal:'#d0b98f',organs:'#be777d',vascular:'#af3e46',nervous:'#c6a14e'};
const catalog=new Map(),highCache=new Map(),hidden=new Set();
const layerPromises=new Map();
let photos={},wiki={},highIndex={},picked=null,activeKey=null,isolated=null,selectionSeq=0;
let needsRender=true,motion=false,pointerActive=false,settleTimer;
let wheelPreview=false,wheelTimer,wheelScale=1,wheelX=0,wheelY=0,wheelDistance=0;
const tip=document.querySelector('#hover-tip'),tipName=document.querySelector('#hover-name'),tipSystem=document.querySelector('#hover-system');
let hovered=null,hoverRestoration=null,hoverPoint=null,hoverFrame=0,hoverLast=0;
const hoverRay=new THREE.Raycaster();
const hoverNdc=new THREE.Vector2();
renderer.domElement.style.cursor='grab';
function clearHover(){
 if(software)renderer.setHover(null);
 if(hoverRestoration&&hovered){hovered.material.emissive.copy(hoverRestoration.color);hovered.material.emissiveIntensity=hoverRestoration.intensity;redraw()}
 hovered=null;hoverRestoration=null;hoverPoint=null;tip.classList.remove('visible');tip.setAttribute('aria-hidden','true');renderer.domElement.style.cursor=pointerActive?'grabbing':'grab';
}
function placeTip(x,y){
 const r=host.getBoundingClientRect(),w=tip.offsetWidth||190,h=tip.offsetHeight||45;
 let left=x-r.left+15,top=y-r.top+15;
 if(left+w>r.width-7)left=x-r.left-w-13;
 if(top+h>r.height-7)top=y-r.top-h-13;
 tip.style.transform='translate3d('+Math.max(5,left)+'px,'+Math.max(5,top)+'px,0)';
}
function checkHover(now){
 hoverFrame=0;
 if(!hoverPoint||pointerActive||motion)return;
 if(now-hoverLast<32){hoverFrame=requestAnimationFrame(checkHover);return}
 hoverLast=now;
 const {x,y}=hoverPoint,r=renderer.domElement.getBoundingClientRect();
 hoverNdc.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);
 hoverRay.setFromCamera(hoverNdc,camera);
 let m=null;
 if(software)m=renderer.pick(x,y);
 else{const meshes=[];root.traverseVisible(o=>{if(o.isMesh)meshes.push(o)});m=hoverRay.intersectObjects(meshes,false)[0]?.object||null}
 if(m!==hovered){
  if(hoverRestoration&&hovered){hovered.material.emissive.copy(hoverRestoration.color);hovered.material.emissiveIntensity=hoverRestoration.intensity;redraw()}
  hovered=m;hoverRestoration=null;if(software)renderer.setHover(m===picked?null:m);
  if(m){if(!software&&m!==picked){hoverRestoration={color:m.material.emissive.clone(),intensity:m.material.emissiveIntensity};m.material.emissive.setHex(0x43b8d1);m.material.emissiveIntensity=.50;redraw()}
   tipName.textContent=labelName(m.userData.name);tipSystem.textContent=names[m.userData.originalLayer||m.userData.layer]+' · Tıkla ve incele';tip.classList.add('visible');tip.setAttribute('aria-hidden','false');renderer.domElement.style.cursor='pointer';
  }else{tip.classList.remove('visible');tip.setAttribute('aria-hidden','true');renderer.domElement.style.cursor='grab'}
 }
 if(m)placeTip(x,y)
}
renderer.domElement.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||pointerActive||motion)return;hoverPoint={x:e.clientX,y:e.clientY};if(hovered)placeTip(e.clientX,e.clientY);if(!hoverFrame)hoverFrame=requestAnimationFrame(checkHover)},{passive:true});
renderer.domElement.addEventListener('pointerleave',clearHover,{passive:true});
window.addEventListener('blur',clearHover);
const software=renderer instanceof SoftwareRenderer;controls.enableDamping=!software;controls.dampingFactor=.18;
function redraw(){needsRender=true;if(software)renderer.dirty=true}
function quality(moving){if(motion===moving)return;motion=moving;if(software)renderer.setInteractive(moving);else{renderer.setPixelRatio(moving?1:Math.min(devicePixelRatio,1.7));renderer.setSize(host.clientWidth,host.clientHeight)}redraw()}
function settle(){clearTimeout(settleTimer);settleTimer=setTimeout(()=>quality(false),160)}
controls.addEventListener('start',()=>{pointerActive=true;clearHover();clearTimeout(settleTimer)});
controls.addEventListener('end',()=>{pointerActive=false;renderer.domElement.style.cursor='grab';if(motion)settle()});
controls.addEventListener('change',()=>{if(pointerActive&&!motion)quality(true);needsRender=true;if(motion&&!pointerActive&&!wheelPreview)settle()});
// Wheel zoom: preserve the point beneath the cursor. In the CPU fallback,
 // the existing canvas is composited immediately and the 3D mesh is redrawn just once at rest.
 const canvas=renderer.domElement;
 const zoomStatus=document.querySelector('#zoom-status');
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function showZoom(){const d=camera.position.distanceTo(controls.target);zoomStatus.textContent=Math.round(100*3.55/d)+'%';}
 function finishWheel(){
  clearTimeout(wheelTimer);
  if(!wheelPreview)return;
  wheelPreview=false;motion=false;canvas.style.transform='';canvas.style.transformOrigin='';canvas.style.willChange='';
  wheelScale=1;wheelX=wheelY=0;needsRender=true;
  if(software){renderer.setInteractive(false);renderer.dirty=true;renderer.render(scene,camera);needsRender=false}
  showZoom();
 }
 function wheelZoom(factor,clientX,clientY){
  const r=host.getBoundingClientRect(),x=clamp(clientX-r.left,0,r.width),y=clamp(clientY-r.top,0,r.height);
  const distance=camera.position.distanceTo(controls.target),min=isolated?.035:.12;
  const next=clamp(distance*factor,min,controls.maxDistance),ratio=next/distance;
  if(Math.abs(1-ratio)<.00001)return;
  if(!wheelPreview){clearHover();clearTimeout(settleTimer);wheelPreview=true;motion=true;wheelDistance=distance;
   if(software){canvas.style.transformOrigin='0 0';canvas.style.willChange='transform';wheelScale=1;wheelX=wheelY=0}
  }
  camera.updateMatrixWorld(true);const right=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1);
  const half=Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*distance;
  const shift=right.multiplyScalar((x/r.width*2-1)*half*camera.aspect*(1-ratio)).add(up.multiplyScalar((1-y/r.height*2)*half*(1-ratio)));
  const dir=camera.position.clone().sub(controls.target).normalize();controls.target.add(shift);camera.position.copy(controls.target).addScaledVector(dir,next);controls.update();
  if(software){let k=1/ratio;wheelX=x*(1-k)+wheelX*k;wheelY=y*(1-k)+wheelY*k;wheelScale*=k;canvas.style.transform='translate3d('+wheelX+'px,'+wheelY+'px,0) scale('+wheelScale+')';}
  else needsRender=true;
  clearTimeout(wheelTimer);wheelTimer=setTimeout(finishWheel,190);showZoom();
 }
 canvas.addEventListener('wheel',e=>{e.preventDefault();e.stopImmediatePropagation();let delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?600:1);wheelZoom(Math.exp(clamp(delta,-240,240)*.0022),e.clientX,e.clientY)},{capture:true,passive:false});
 canvas.addEventListener('pointerdown',finishWheel,{capture:true});
 function centeredZoom(f){const r=host.getBoundingClientRect();wheelZoom(f,r.left+r.width/2,r.top+r.height/2)}
 document.querySelector('#zoom-in').onclick=()=>centeredZoom(.78);
 document.querySelector('#zoom-out').onclick=()=>centeredZoom(1.28);
 window.addEventListener('blur',finishWheel);
function applyGeometry(m,g,p,q,sc){m.geometry=g;m.position.copy(p);m.quaternion.copy(q);m.scale.copy(sc);m.updateMatrixWorld(true);for(const c of extras.children){if(c.userData.name===m.userData.name&&c.userData.originalLayer===m.userData.layer){c.geometry=g;m.matrixWorld.decompose(c.position,c.quaternion,c.scale)}}redraw()}
function restoreLow(m){if(!m?.userData.enhanced)return;const low=m.userData.low;applyGeometry(m,low.geometry,low.p,low.q,low.s);m.userData.enhanced=false}
function activeList(){for(const b of parts.children)b.classList.toggle('active',b.dataset.key===activeKey)}
const search=document.querySelector('#search'),filter=document.querySelector('#filter'),parts=document.querySelector('#parts');
const toKey=(layer,n)=>layer+'|'+n;
const readable=n=>n.replace(/\.[lr]$/,'').replaceAll('-',' ');
const side=n=>n.endsWith('.l')?' · Sol':n.endsWith('.r')?' · Sağ':'';
function labelName(n){let id=base(n);return (notes[id]?.title||quick[id]?.title||extended[id]?.title||turkishNames[id]||tr[id]||wiki[id]?.trTitle||readable(n).replace(/^./,c=>c.toUpperCase()))+side(n)}
function clearSelection(){clearHover();if(picked){picked.material.emissive.setHex(0);picked=null}if(activeKey)restoreLow(catalog.get(activeKey));activeKey=null;selectionSeq++;redraw()}
function state(){return Object.fromEntries(checks.map(c=>[c.dataset.layer,c.checked]))}
function update(){
 clearHover();const st=state();
 for(const [k,group] of Object.entries(layers))group.visible=!!isolated||st[k];
 extras.visible=!!isolated||st.organs;
 for(const [key,m] of catalog){const should=isolated?key===isolated:!hidden.has(key);m.visible=should}
 // The heart/brain clones make the organs layer useful without showing all nerves/vessels.
 for(const m of extras.children){const original=toKey(m.userData.originalLayer,m.userData.name);m.visible=!isolated && st.organs&&!st[m.userData.originalLayer]&&!hidden.has(original)}
 redraw();
}
function refreshCatalog(){
 const normal=x=>x.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
 const q=normal(search.value.trim());let list=[...catalog.entries()].filter(([k,m])=>{
 let id=base(m.userData.name);return (filter.value==='all'||m.userData.layer===filter.value||(filter.value==='organs'&&(id==='heart'||brainPattern.test(id))))&&(!q||normal(labelName(m.userData.name)+' '+readable(m.userData.name)+' '+(notes[id]?.latin||'')+' '+names[m.userData.layer]).includes(q))
 });
 list.sort((a,b)=>labelName(a[1].userData.name).localeCompare(labelName(b[1].userData.name),'tr'));
 document.querySelector('#count').textContent=list.length+' yapı';
 parts.replaceChildren();let frag=document.createDocumentFragment();
 for(const [key,m] of list){let b=document.createElement('button');b.className='part'+(key===activeKey?' active':'');b.type='button';b.dataset.key=key;const dot=document.createElement('span');dot.className='dot';dot.style.background=colorDots[m.userData.layer];const txt=document.createElement('span');txt.textContent=labelName(m.userData.name);const sub=document.createElement('small');sub.textContent=readable(m.userData.name)+' · '+names[m.userData.layer];txt.append(sub);b.append(dot,txt);b.onclick=()=>selectStructure(key,true);frag.append(b)}parts.append(frag)
 if(!list.length){let p=document.createElement('p');p.className='empty';p.textContent='Eşleşen anatomik yapı bulunamadı.';parts.append(p)}
}
let searchTimer;search.oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(refreshCatalog,70)};filter.onchange=refreshCatalog;
checks.forEach(c=>c.addEventListener('change',()=>{isolated=null;if(c.checked)ensureLayer(c.dataset.layer);update()}));
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{const p={body:['skin'],muscle:['muscular','skeletal'],bone:['skeletal'],organ:['organs'],nerve:['nervous']}[b.dataset.preset];checks.forEach(c=>c.checked=p.includes(c.dataset.layer));filter.value='all';for(const k of p)ensureLayer(k);isolated=null;update();refreshCatalog()});
function reset(){finishWheel();clearHover();controls.target.set(0,.85,0);let aspect=host.clientWidth/Math.max(1,host.clientHeight);camera.position.set(0,.85,Math.max(3.55,2.6/Math.max(aspect,.45)));controls.update()}
document.querySelector('#reset').onclick=()=>{isolated=null;update();reset()};
document.querySelector('#restore').onclick=()=>{hidden.clear();isolated=null;update()};
function resize(){camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);redraw()}
window.addEventListener('resize',resize);resize();reset();
function zoomTo(m){finishWheel();const box=new THREE.Box3().setFromObject(m),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()),dist=Math.max(.08,Math.max(size.y,size.x/Math.max(camera.aspect,.35),size.z)*2.2);const direction=camera.position.clone().sub(controls.target).normalize();controls.target.copy(center);camera.position.copy(center).addScaledVector(direction,dist);controls.update()}
function el(tag,cls,text){let e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function section(title,body){if(!body)return;let sect=el('section','detail-section');sect.append(el('h3','',title),el('p','',body));selected.append(sect);return sect}
function link(url,text){let a=el('a','',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function btn(text,action,primary=false){let b=el('button','small-btn'+(primary?' primary':''),text);b.onclick=action;return b}
function photoCard(photo){let f=el('figure');let a=link(photo.url,'');let img=el('img');img.src=photo.src;img.alt=photo.title;img.loading='lazy';img.decoding='async';img.onerror=()=>{img.remove();a.append(el('span','image-unavailable','Fotoğrafı kaynakta aç'))};a.append(img);f.append(a);let cap=el('figcaption','',photo.title);cap.append(link(photo.url,photo.credit));f.append(cap);return f}
function studyContext(layer,id){
 if(layer==='skeletal'){
 if(/cartilage/.test(id))return {structure:'Kıkırdak, hücreler ve su bakımından zengin hücre dışı matriksten oluşur; damar içermez. Tipine göre kollajen ve elastik lifler değişir.',clinical:'Kıkırdağın komşu kemikler ve yumuşak dokularla ilişkisini incele; iyileşme kapasitesi kanlanan kemikten farklıdır.'};
 if(id==='teeth')return {structure:'Mine, dentin, sement ve damarlı-sinirli pulpa içerir.',clinical:'Dişin kökü, alveoler kemiği ve pulpa boşluğunun komşuluğu klinik değerlendirmede önemlidir.'};
 return {structure:'Kemik dokusunda kompakt ve trabeküler bölümler bulunabilir. Eklem yüzleri dışında periostla örtülür; kemik matriksi mineralize kollajen içerir.',clinical:'Kemik yüzey işaretlerini, eklemleştiği komşu yapıları ve olası kırıklarda yakın sinir-damarları atlas üzerinden karşılaştır.'}
 }
 if(layer==='muscular'){
 if(/tendon|ligament|tract/.test(id))return {structure:'Yoğun kollajen lifli bağ dokusu; gerilme kuvvetini iletir ve mekanik destek oluşturur.',clinical:'Bağlantı noktaları ve çevredeki kemik, tendon ve kaslarla komşuluğu yaralanma anatomisinde önemlidir.'};
 return {structure:'İskelet kası lifleri fasiküller hâlinde düzenlenir; aktin ve miyozin içeren sarkomerler kasılmayı sağlar. Bağ dokusu kılıfları ve tendonlar kuvvet iletimine katılır.',clinical:'Kasın tutunma yerlerini, geçtiği eklemi ve sinir innervasyonunu değerlendir. İşlev kaybının etkisi kasın yaptığı harekete göre değişir.'}
 }
 if(layer==='vascular'){
 if(/minor-vessels|arches|renal-vessels/.test(id))return {structure:'Bu atlas bölgesi birden fazla damarı birlikte gösterebilir. Damar duvarı endotel ve damar tipine göre kas/bağ dokusundan oluşur.',clinical:'Dallanma, komşu organlar ve bölgesel kanlanma ilişkilerini incele; atlas bireysel damar varyasyonlarını göstermeyebilir.'};
 if(/vein|vena|sinuses/.test(id))return {structure:'Venöz yapılar kanı kalbe veya bölgesel venöz toplayıcılara taşır. Venlerin duvar yapısı arterlerden farklıdır; bazı venlerde kapaklar bulunur.',clinical:'Venöz akış yönü, derin-yüzeyel ilişkiler ve bağlantılar bölgesel anatomi açısından önemlidir.'};
 if(id==='heart-valves')return {structure:'Kapak yaprakları bağ dokusu çekirdeği ve endotelle örtülüdür; kalp döngüsü boyunca basınç farkına göre açılıp kapanır.',clinical:'Kapak darlığı ve yetersizliği kan akışını ve kalp yükünü etkileyebilir.'};
 return {structure:'Arterlerin duvarında endotel, düz kas veya elastik doku ve dış bağ dokusu bulunur. Yapı damar çapına ve tipine göre değişir.',clinical:'Damarın beslediği bölgeyi ve anastomozlarını atlas üzerinden izle; anatomik varyasyonlar olabilir.'}
 }
 if(layer==='nervous'){
 if(/lobe|amygdala|thalamus|white-matter|hippocampus|pons|midbrain|medulla|hypothalamus|basal-ganglia|insula/.test(id))return {structure:'Merkezi sinir sistemi nöronlar, glia hücreleri, gri ve beyaz cevher bölgelerinden oluşur. Bölgenin bağlantıları işlevini belirler.',clinical:'Bu bölgeyi komşu beyin alanları, yollar ve işlevsel ağlarla birlikte incele. Belirtiler hasarın konumu ve kapsamına göre değişir.'};
 if(/eye|lacrimal/.test(id))return {structure:'Görme ve gözyaşı sistemi farklı epitel, sinir, kas ve bağ dokusu yapılarından oluşur.',clinical:'Orbita, göz kapakları ve gözyaşı yollarının ilişkilerini incele.'};
 return {structure:'Periferik sinirlerde aksonlar bağ dokusu katmanları içinde demetler oluşturur. Motor, duysal ve otonom lif dağılımı sinire göre değişir.',clinical:'Sinirin seyri ve dallarını takip et; motor veya duysal bulgular, hangi liflerin etkilendiğine göre değişebilir.'}
 }
 return {structure:'Organın makroskopik yapısı 3B atlas üzerinde gösterilir. Mikroskobik doku yapısı organın işlevine göre değişir.',clinical:'Organın komşuluklarını, damar ve sinir bağlantılarını incele; özgün klinik bilgiler için aşağıdaki anatomi kaynaklarına başvur.'}
}
let atlasRenderer;
function atlasStill(m,img){
 try{
 const sc=new THREE.Scene();sc.background=new THREE.Color(0xffffff);
 const clone=new THREE.Mesh(m.geometry,new THREE.MeshStandardMaterial({color:color(m.userData.layer,m.userData.name),side:THREE.DoubleSide}));m.updateWorldMatrix(true,false);m.matrixWorld.decompose(clone.position,clone.quaternion,clone.scale);sc.add(clone);
 const box=new THREE.Box3().setFromObject(clone),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());const span=Math.max(size.x,size.y,size.z,.0001);
 clone.position.sub(center).divideScalar(span);clone.scale.divideScalar(span);const c=new THREE.PerspectiveCamera(34,1,.01,20);c.position.copy(new THREE.Vector3(.34,.16,1).normalize()).multiplyScalar(2.05);c.lookAt(0,0,0);
 // A small cached renderer avoids another WebGL context and never redraws with pointer motion.
 atlasRenderer ||= new SoftwareRenderer();atlasRenderer.setSize(220,220);atlasRenderer.render(sc,c);img.src=atlasRenderer.domElement.toDataURL('image/png');clone.material.dispose();
 }catch(e){img.alt='3B atlas görseli hazırlanamadı';}
}
function showDetails(key){
 const m=catalog.get(key),n=m.userData.name,id=base(n),layer=m.userData.layer, data=notes[id],short=quick[id]||extended[id],w=wiki[id];
 selected.replaceChildren();
 let top=el('div','detail-top');top.append(el('span','',names[layer]),el('span','flag',side(n).replace(' · ','')||'Anatomik yapı'));selected.append(top,el('h2','detail-title',labelName(n)),el('p','latin',data?.latin||w?.enTitle||readable(n)));
 let buttons=el('div','actions');buttons.append(btn('İzole et',()=>{isolated=key;hidden.delete(key);update();zoomTo(m);enhance(key,selectionSeq)},true),btn('Yakınlaştır',()=>zoomTo(m)),btn('Gizle',()=>{hidden.add(key);isolated=null;clearSelection();update();refreshCatalog();selected.replaceChildren(el('p','empty','Yapı gizlendi. Gizlenenleri göster düğmesiyle geri getirebilirsin.'))}),btn('Bağlamı göster',()=>{isolated=null;update();reset()}));selected.append(buttons);
 let status=el('p','mesh-status',highIndex[key]?'Yüksek ayrıntılı 3B geometri hazırlanıyor…':'3B atlas geometrisi');status.id='mesh-status';selected.append(status);
 const direct=id==='heart'?heartPhotos:(photos[id]||[]);
 const region=(highIndex[key]||'').match(/-(head|neck|thorax|abdomen|back|pelvis|upper-limb|lower-limb)\.hi/)?.[1];
 let context=layer==='skeletal'?(region==='head'?'@skull':'@skeleton'):layer==='nervous'&&region==='head'&&brainPattern.test(id)?'@brain':'@'+region;
 const regional=id==='heart'?[]:!direct.length?(photos[context]||[]):[];
 if(direct.length||regional.length){
  const s=el('section','detail-section');s.append(el('h3','',direct.length?'Gerçek anatomik fotoğraflar':'Bölgesel anatomi fotoğrafları'));
  const g=el('div','images');(direct.length?direct:regional).forEach(p=>g.append(photoCard(p)));
  s.append(g,el('p','notice',direct.length?'Anatomi eğitimi için gerçek preparat/kadavra görüntüleri. Fotoğraf farklı bir açı veya tarafı gösterebilir.':'Bu fotoğraflar seçili yapının anatomik bölgesine aittir; yapının kendisini ayrı olarak göstermeyebilir.'));selected.append(s)
 }
 if(id!=='heart'){
 const visualSection=el('section','detail-section');visualSection.append(el('h3','','Seçili yapının atlas görseli'));const g=el('div','images');
 const own=el('figure');const snap=el('img');snap.alt=labelName(n)+' — 3B atlas görünümü';own.append(snap,el('figcaption','','Seçili yapı · 3B atlas (fotoğraf değildir)'));g.append(own);
 if(w?.localImage&&w.credit)g.append(photoCard({src:'./'+w.localImage,title:labelName(n)+' · kaynak görseli',credit:w.credit,url:w.imageSource}));
 visualSection.append(g);const photoLinks=el('div','source-links');if(w?.imageSource&&!w.localImage)photoLinks.append(link(w.imageSource,'Bu yapının kaynak görselini aç'));
 photoLinks.append(link('https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(readable(n)+' human anatomy dissection')+'&title=Special:MediaSearch&type=image','Bu yapıya özel gerçek fotoğraf ara'));
 photoLinks.append(link('https://sites.google.com/a/umich.edu/bluelink/resources/bluelink/resource-images-landing','Michigan Üniversitesi · fotoğraflı kadavra atlası'));
 visualSection.append(photoLinks);if(!direct.length)visualSection.append(el('p','notice','Bu yapıya özel doğrulanmış fotoğraf henüz yok. 3B atlas görünümü gerçek fotoğraf olarak sunulmaz.'));
 selected.append(visualSection);
 const schedule=window.requestIdleCallback||((f)=>setTimeout(f,45));schedule(()=>{if(activeKey===key&&snap.isConnected){if(wheelPreview)setTimeout(()=>{if(activeKey===key&&snap.isConnected)atlasStill(m,snap)},350);else atlasStill(m,snap)}});
 }
 if(data){section('Konum ve komşuluk',data.location);section('Anatomik yapı',data.structure);section('İşlev ve fizyoloji',data.func);section('Klinik bağlantı',data.clinical)}
 else if(short){
 section('Konum ve komşuluk',short.location);section('İşlev ve fizyoloji',short.func);
 const specific=clinicalNotes[id],general=studyContext(layer,id);section(specific?'Anatomik yapı ve bağlantılar':'Doku yapısı · genel bilgi',specific?.structure||general.structure);section(specific?'Klinik bağlantı':'Klinik anatomi · çalışma notu',specific?.clinical||general.clinical);
 }else if(w?.tr){section('Anatomik açıklama',w.tr)}
 else if(w?.en){section('Anatomik açıklama · İngilizce kaynak özeti',w.en)}
 else {section('Sistem ve yapı',names[layer]+' içinde modellenen '+readable(n)+'. Bu yapı için ayrıntılı açıklama henüz hazırlanmamıştır.');}
 if(innervation[id])section('Sinir innervasyonu',innervation[id]+'.');
 if(w?.enUrl&&!data) {const details=el('section','detail-section');details.append(el('h3','','İleri okuma'),link(w.enUrl,'Yapıya özel ayrıntılı anatomi makalesi (İngilizce)'));selected.append(details)}
 let src=el('section','detail-section');src.append(el('h3','','Kaynaklar'));let ls=el('div','source-links');ls.append(link(data?.source||systemSources[layer],'OpenStax · Anatomy & Physiology 2e'));
 if(w?.enUrl)ls.append(link(w.enUrl,'Anatomi makalesi (İngilizce)'));else ls.append(link('https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(readable(n)+' anatomy'),'Anatomik kaynaklarda ara'));
 if(w?.imageSource&&id!=='heart')ls.append(link(w.imageSource,'Wikimedia Commons · görsel ve lisans')); if(!w?.imageSource&&id!=='heart')ls.append(link('https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(readable(n)+' anatomy')+'&title=Special:MediaSearch&type=image','Anatomik görselleri ara'));
 src.append(ls);selected.append(src,el('p','notice','Eğitim amaçlıdır. Model tüm bireysel varyasyonları göstermez; klinik değerlendirme yerine geçmez.'));
 selected.scrollTop=0;
}
async function enhance(key,seq){
 let m=catalog.get(key),file=highIndex[key]; if(!file)return;
 try{
  if(!highCache.has(file)){highCache.set(file,loader.loadAsync('./'+file));if(highCache.size>4)highCache.delete(highCache.keys().next().value)}let gltf=await highCache.get(file);
  if(seq!==selectionSeq||activeKey!==key)return;
  if(wheelPreview){setTimeout(()=>{if(seq===selectionSeq&&activeKey===key)enhance(key,seq)},240);return;}
  if(!m.userData.enhanced){let target;gltf.scene.traverse(o=>{if(o.isMesh&&(o.userData.name||o.name)===m.userData.name)target=o});if(target){target.updateWorldMatrix(true,false);m.parent.updateWorldMatrix(true,false);const inv=new THREE.Matrix4().copy(m.parent.matrixWorld).invert();const transform=inv.multiply(target.matrixWorld);const p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();transform.decompose(p,q,sc);applyGeometry(m,target.geometry,p,q,sc);m.userData.enhanced=true;}}
  let status=document.querySelector('#mesh-status');if(status)status.textContent=m.userData.enhanced?'Yüksek ayrıntılı 3B geometri aktif':'Atlas geometrisi aktif';
 }catch(e){let status=document.querySelector('#mesh-status');if(status&&seq===selectionSeq)status.textContent='Temel atlas geometrisi aktif'}
}
async function selectStructure(key,fromList=false,visual=null){
 const m=catalog.get(key);if(!m)return;clearSelection();activeKey=key;picked=visual||m;picked.material.emissive.setHex(0x157e90);picked.material.emissiveIntensity=.55;
 if(fromList){hidden.delete(key);isolated=key;update();zoomTo(m)}
 showDetails(key);activeList();redraw();if(!software||fromList||isolated===key){await enhance(key,selectionSeq);if(fromList&&activeKey===key&&!wheelPreview)zoomTo(m)}else{const status=document.querySelector('#mesh-status');if(status)status.textContent='Akıcı atlas görünümü · İzole et ile ayrıntı';}
}
const brainPattern=/lobe|cerebell|amygdala|thalamus|white-matter|hippocampus|pons|midbrain|medulla|hypothalamus|basal-ganglia|insula/;
async function preloadMotion(k){
 if(!software)return;
 try{const res=await fetch('./motion/'+k+'.bin');if(!res.ok)return;const buf=await res.arrayBuffer();const len=new DataView(buf).getUint32(0,true),table=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,len)).trim());for(const [name,[off,pn,ic]] of Object.entries(table)){const m=catalog.get(toKey(k,name));if(!m)continue;const at=4+len+off;const data={p:new Float32Array(buf,at,pn),n:new Float32Array(buf,at+pn*4,pn),idx:new Uint32Array(buf,at+pn*8,ic)};m.userData.low.geometry.userData.motionData=data}redraw()}catch(e){console.warn('Hareket geometrisi yüklenemedi',k,e)}
}
async function load(k){
 const gltf=await loader.loadAsync('./models/'+k+'.glb');layers[k]=gltf.scene;root.add(gltf.scene);
 gltf.scene.traverse(m=>{if(!m.isMesh)return;const n=m.userData.name||m.name||m.parent.name;m.userData={name:n,layer:k,low:{geometry:m.geometry,p:m.position.clone(),q:m.quaternion.clone(),s:m.scale.clone()}};m.material=new THREE.MeshStandardMaterial({color:color(k,n),roughness:.76,metalness:0,side:THREE.DoubleSide});catalog.set(toKey(k,n),m);
 if((k==='vascular'&&base(n)==='heart')||(k==='nervous'&&brainPattern.test(n))){const cp=new THREE.Mesh(m.geometry,m.material.clone());cp.name=m.name;cp.userData={name:n,originalLayer:k,layer:'organs'};m.updateWorldMatrix(true,false);m.matrixWorld.decompose(cp.position,cp.quaternion,cp.scale);extras.add(cp)}
 });gltf.scene.visible=checks.find(c=>c.dataset.layer===k).checked;
 preloadMotion(k);
}
async function ensureLayer(k){
 if(layers[k])return layers[k];
 if(!layerPromises.has(k))layerPromises.set(k,load(k).catch(e=>{
  layerPromises.delete(k);
  throw e;
 }));
 await layerPromises.get(k);
 update();
 refreshCatalog();
 return layers[k];
}
const ray=new THREE.Raycaster();let down;
renderer.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);let m;if(software)m=renderer.pick(e.clientX,e.clientY);else{const visible=[];root.traverseVisible(o=>{if(o.isMesh)visible.push(o)});m=ray.intersectObjects(visible,false)[0]?.object}if(!m)return;selectStructure(toKey(m.userData.originalLayer||m.userData.layer,m.userData.name),false,m)});
renderer.setAnimationLoop(()=>{const changed=controls.update();if(software&&wheelPreview)return;if(changed||needsRender){needsRender=false;renderer.render(scene,camera);showZoom()}});
Promise.all([Promise.all(checks.filter(c=>c.checked).map(c=>ensureLayer(c.dataset.layer))),fetch('./anatomy-wiki.json').then(r=>r.json()).then(x=>wiki=x).catch(()=>{}),fetch('./high-index.json').then(r=>r.json()).then(x=>highIndex=x).catch(()=>{}),fetch('./photo-catalog.json').then(r=>r.json()).then(x=>photos=x).catch(()=>{})]).then(()=>{update();refreshCatalog();loading.hidden=true;document.body.dataset.ready='true';const key='vascular|heart';if(catalog.has(key)){const clone=extras.children.find(m=>m.userData.name==='heart');selectStructure(key,false,clone)}}).catch(e=>{console.error(e);loading.textContent='Model yüklenemedi. Lütfen sayfayı yenileyin.'});
