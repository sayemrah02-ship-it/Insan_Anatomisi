import * as T from 'three';
/* Software Z-buffer renderer for browsers where WebGL is disabled. */
export class SoftwareRenderer {
 constructor({transparent=false}={}){this.transparent=transparent;this.domElement=document.createElement('canvas');this.ctx=this.domElement.getContext('2d',{alpha:transparent});this.width=1;this.height=1;this.cache=new WeakMap();this.last='';this.dirty=true;this.interactive=false;this.frame=null;this.depth=null;this.ids=null;this.displayFrame=null;this.meshes=[];this.hoverMesh=null}
 setPixelRatio(){}
 setInteractive(flag){if(this.interactive===flag)return;this.interactive=flag;this.setSize(this.width,this.height)}
 setSize(w,h){this.width=w;this.height=h;const s=Math.min(1,(this.interactive?440:1050)/Math.max(w,h));const bw=Math.max(1,Math.round(w*s)),bh=Math.max(1,Math.round(h*s));if(this.domElement.width!==bw||this.domElement.height!==bh){this.domElement.width=bw;this.domElement.height=bh;this.frame=null;this.depth=null;this.ids=null;this.displayFrame=null;this.meshes=[];this.hoverMesh=null}this.dirty=true}
 pick(clientX,clientY){
  if(!this.ids||!this.frame)return null;const r=this.domElement.getBoundingClientRect(),w=this.domElement.width,h=this.domElement.height;const x=Math.round((clientX-r.left)/r.width*w),y=Math.round((clientY-r.top)/r.height*h);if(x<0||y<0||x>=w||y>=h)return null;let id=this.ids[y*w+x];if(!id){for(let dy=-1;dy<=1&&!id;dy++)for(let dx=-1;dx<=1&&!id;dx++)if(x+dx>=0&&x+dx<w&&y+dy>=0&&y+dy<h)id=this.ids[(y+dy)*w+x+dx]}return this.meshes[id-1]||null
 }
 setHover(mesh){if(mesh===this.hoverMesh)return;this.hoverMesh=mesh;this.present()}
 present(){
  if(!this.frame)return;const index=this.hoverMesh?this.meshes.indexOf(this.hoverMesh)+1:0;
  if(!index){this.ctx.putImageData(this.frame,0,0);return}
  const frame=this.displayFrame||(this.displayFrame=this.ctx.createImageData(this.frame.width,this.frame.height));frame.data.set(this.frame.data);
  const p=frame.data;for(let i=0;i<this.ids.length;i++){if(this.ids[i]!==index)continue;const j=i*4;p[j]=Math.round(p[j]*.72+47*.28);p[j+1]=Math.round(p[j+1]*.72+188*.28);p[j+2]=Math.round(p[j+2]*.72+211*.28)}
  this.ctx.putImageData(frame,0,0)
 }
 setAnimationLoop(f){const tick=()=>{f();requestAnimationFrame(tick)};requestAnimationFrame(tick)}
 render(scene,camera){
 scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
 let meshes=[];scene.traverseVisible(o=>{if(o.isMesh)meshes.push(o)});
 const signature=camera.matrixWorld.elements.map(n=>n.toFixed(4)).join(',')+meshes.map(m=>m.id+':'+m.geometry.id+':'+m.material.emissive.getHex()).join(',');
 if(!this.dirty&&signature===this.last)return;this.dirty=false;this.last=signature;
 const w=this.domElement.width,h=this.domElement.height,frame=this.frame||(this.frame=this.ctx.createImageData(w,h)),pixels=frame.data;pixels.fill(this.transparent?0:255);const depth=this.depth||(this.depth=new Float32Array(w*h));depth.fill(Infinity);const ids=this.ids||(this.ids=new Uint16Array(w*h));ids.fill(0);this.meshes=meshes;
 const vp=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);const matrix=new T.Matrix4(),point=new T.Vector3(),normal=new T.Vector3(),normalMatrix=new T.Matrix3(),light=new T.Vector3(.35,.7,1).normalize();
 for(let meshIndex=0;meshIndex<meshes.length;meshIndex++){const mesh=meshes[meshIndex],objectId=meshIndex+1;
 const g=mesh.geometry;const pos=g.attributes.position;const norm=g.attributes.normal;const idx=g.index;if(!pos)continue;
 let data=g.userData.motionData||this.cache.get(g);
 if(!data){let p=new Float32Array(pos.count*3),n=new Float32Array(pos.count*3);for(let i=0;i<pos.count;i++){let k=i*3;p[k]=pos.getX(i);p[k+1]=pos.getY(i);p[k+2]=pos.getZ(i);if(norm){n[k]=norm.getX(i);n[k+1]=norm.getY(i);n[k+2]=norm.getZ(i)}}data={p,n,idx:idx?idx.array:null};this.cache.set(g,data)}
 const vertices=data.p.length/3;
 matrix.multiplyMatrices(vp,mesh.matrixWorld);normalMatrix.getNormalMatrix(mesh.matrixWorld);
 const projected=data.projected||(data.projected=new Float32Array(vertices*4)),shades=data.shades||(data.shades=new Float32Array(vertices));const needShade=!data.shaded;
 const e=matrix.elements, c=mesh.material.color.clone().convertLinearToSRGB(),em=mesh.material.emissive.clone().convertLinearToSRGB();
 for(let i=0;i<vertices;i++){let k=i*3,j=i*4,x=data.p[k],y=data.p[k+1],z=data.p[k+2];let q=e[3]*x+e[7]*y+e[11]*z+e[15];projected[j]=( (e[0]*x+e[4]*y+e[8]*z+e[12])/q*.5+.5)*w;projected[j+1]=( .5-(e[1]*x+e[5]*y+e[9]*z+e[13])/q*.5)*h;projected[j+2]=q;projected[j+3]=1/q;if(needShade){normal.set(data.n[k],data.n[k+1],data.n[k+2]).applyMatrix3(normalMatrix).normalize();shades[i]=.63+.37*Math.abs(normal.dot(light))}}data.shaded=true;
 const indices=data.idx, count=indices?indices.length:vertices;
 for(let i=0;i<count;i+=3){
 const ai=indices?indices[i]:i,bi=indices?indices[i+1]:i+1,ci=indices?indices[i+2]:i+2,a=ai*4,b=bi*4,d=ci*4;
 const ax=projected[a],ay=projected[a+1],bx=projected[b],by=projected[b+1],cx=projected[d],cy=projected[d+1];const za=projected[a+2],zb=projected[b+2],zc=projected[d+2];if(Math.min(za,zb,zc)<=.015)continue;
 let minx=Math.max(0,Math.floor(Math.min(ax,bx,cx))),maxx=Math.min(w-1,Math.ceil(Math.max(ax,bx,cx))),miny=Math.max(0,Math.floor(Math.min(ay,by,cy))),maxy=Math.min(h-1,Math.ceil(Math.max(ay,by,cy)));if(minx>maxx||miny>maxy)continue;
 const denom=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(denom)<.08)continue;const inv=1/denom;
 for(let y=miny;y<=maxy;y++){for(let x=minx;x<=maxx;x++){const u=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))*inv,v=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))*inv,t=1-u-v;if(u<0||v<0||t<0)continue;const z=u*za+v*zb+t*zc,at=y*w+x;if(z>=depth[at])continue;depth[at]=z;ids[at]=objectId;const s=u*shades[ai]+v*shades[bi]+t*shades[ci],p=at*4;pixels[p]=Math.min(255,c.r*s*255+em.r*50);pixels[p+1]=Math.min(255,c.g*s*255+em.g*50);pixels[p+2]=Math.min(255,c.b*s*255+em.b*50);pixels[p+3]=255}}
 }
 }
 this.present();
 }
}
