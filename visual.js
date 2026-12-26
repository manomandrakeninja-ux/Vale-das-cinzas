// Estilo sombrio e equipamentos com modelo próprio.
let SOMBRIO=false; // definido no início, a partir do save
// Material com textura por ruído: suja, dessatura e escurece no estilo sombrio
// pacote 7: luzes que passam (poderes, brasas, lanterna), brilho de borda, metal, chão molhado e neve. Tudo no mesmo material, barato para celular.
const uG7={lz:{value:[0,1,2,3].map(()=>new T.Vector4(0,0,0,1))},lc:{value:[0,1,2,3].map(()=>new T.Color(0))},rim:{value:new T.Color(0)},cl:{value:{x:0,y:0,z:0,w:0}}},LUZ7=`
{vec3 V7=normalize(vViewPosition),U7=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;float c7=dot(normal,U7);
outgoingLight+=uRim7*pow(1.-clamp(dot(normal,V7),0.,1.),3.)*(.4+.6*max(0.,c7));
if(uCl7.w>.5){if(uCl7.z>.5)for(int i=0;i<4;i++){if(float(i)>=uCl7.z)break;vec3 d7=uLz7[i].xyz+vViewPosition;float a7=max(0.,1.-length(d7)/uLz7[i].w);outgoingLight+=diffuseColor.rgb*uLc7[i]*a7*a7*(.4+.6*max(0.,dot(normal,normalize(d7))));}
#if NUM_DIR_LIGHTS>0
if(METAL7+uCl7.x>.01){vec3 H7=normalize(V7+directionalLights[0].direction);float s7=max(0.,dot(normal,H7));
float mx7=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn7=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
outgoingLight+=directionalLights[0].color*(METAL7*(1.-smoothstep(.05,.24,mx7-mn7))*smoothstep(.26,.6,mx7)*pow(s7,24.)*.75+uCl7.x*max(0.,c7)*pow(s7,40.)*.5);}
#endif
if(uCl7.x+uCl7.y>.01){outgoingLight*=1.-uCl7.x*.2*max(0.,c7);outgoingLight=mix(outgoingLight,vec3(.8,.86,.95)*(.55+.45*max(0.,c7)),uCl7.y*smoothstep(.55,.95,c7)*.62);}}}
#include <output_fragment>`,GLSL7='uniform vec4 uLz7[4];uniform vec3 uLc7[4];uniform vec3 uRim7;uniform vec4 uCl7;\n';
function luz7S(s,metal){if(!/LAMBERT/.test(s.fragmentShader))return;s.uniforms.uLz7=uG7.lz;s.uniforms.uLc7=uG7.lc;s.uniforms.uRim7=uG7.rim;s.uniforms.uCl7=uG7.cl;s.fragmentShader=s.fragmentShader.replace('#include <common>',GLSL7+'#include <common>').replace('#include <output_fragment>',LUZ7.replace(/METAL7/g,metal.toFixed(1)))}
// pacote 9: texturas de verdade. Uma imagem com 8 camadas em cinza (folha, terra, pedra, madeira, tecido, metal, pelo, neve); a cor continua vindo do vértice.
const TX9={v:{value:null},b:{value:1},n:384};{const T9=THREE,d=new Uint8Array(4*4*32).fill(128),t=new T9.DataArrayTexture(d,4,4,8);t.needsUpdate=true;TX9.v.value=t;
 if(typeof document!=='undefined'){const im=new Image();im.onload=()=>{try{const n=TX9.n,c=document.createElement('canvas');c.width=n;c.height=n*8;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const s=x.getImageData(0,0,n,n*8).data,o=new Uint8Array(n*n*32),L=(k,x,y)=>s[(k*n*n+((y+n)%n)*n+(x+n)%n)*4],b=i=>i<0?0:i>255?255:i;for(let k=0,i=0;k<8;k++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,i+=4){o[i]=L(k,x,y);o[i+1]=b(128+(L(k,x+1,y)-L(k,x-1,y))*.5);o[i+2]=b(128+(L(k,x,y+1)-L(k,x,y-1))*.5);o[i+3]=255}const q=new T9.DataArrayTexture(o,n,n,8);q.wrapS=q.wrapT=T9.RepeatWrapping;q.minFilter=T9.LinearMipmapLinearFilter;q.magFilter=T9.LinearFilter;q.generateMipmaps=true;q.needsUpdate=true;const v=TX9.v.value;TX9.v.value=q;v.dispose()}catch(e){}};im.src='i/tex9.webp'}}
const GT9=`uniform mediump sampler2DArray uTx9;uniform float uTb9;uniform float uEs9;varying vec3 vPl;varying vec3 vNl9;float hg9=0.;vec3 gr9=vec3(0.);
float cam9(vec3 c){float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),d=mx-mn,s=d/max(mx,.001),l=(mx+mn)*.5;
if(s<.17)return l>.74?7.:2.;if(c.g>=c.r*.97&&c.g>c.b)return 0.;if(c.b>=mx-.001)return l>.55?7.:(TIPO9<1.5?4.:2.);
if(c.g>c.b*1.02&&c.g>c.r*.42)return TIPO9>1.5?1.:(TIPO9>.5?6.:(l>.6?1.:3.));return TIPO9>1.5?1.:4.;}
float tri9(float k,vec3 p,vec3 w){int e=w.y>w.x&&w.y>w.z?0:w.x>w.z?1:2;vec3 t=texture(uTx9,vec3(e==0?p.xz:e==1?p.zy:p.xy,k)).rgb;vec2 g=(t.gb-.502)*384.;gr9=e==0?vec3(g.x,0.,g.y):e==1?vec3(0.,g.y,g.x):vec3(g,0.);return t.r;}
`;
// tipo: 0 objetos, 1 bichos e heróis, 2 chão
function texturiza(m,forca=1,tipo=forca<.4?1:0){m.onBeforeCompile=(s,re)=>{luz7S(s,forca<.6?1:0);if(!SOMBRIO)return;if(re&&!re.capabilities.isWebGL2){s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*='+(1-forca*.3).toFixed(2)+';').replace('#include <common>','#include <common>\nvarying vec3 vPl;float n3(vec3 p){return .5;}');s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPl;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPl=position;');return}s.uniforms.uTx9=TX9.v;s.uniforms.uTb9=TX9.b;s.uniforms.uEs9={value:m.esc9||.9};
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPl;varying vec3 vNl9;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPl=position;vNl9=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+GT9.replace(/TIPO9/g,tipo.toFixed(1))+(tipo===2?`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`:''))
 .replace('#include <color_fragment>',`#include <color_fragment>
{float m9=dot(vNl9,vNl9);vec3 w9=abs(m9<.01?cross(dFdx(vPl),dFdy(vPl)):vNl9);float k9=${m.rou9?'':'m9>.01&&m9<.8?0.:'}cam9(diffuseColor.rgb),l=dot(diffuseColor.rgb,vec3(.35,.5,.15));
`+(tipo===2?`vec2 u9=vPl.xz;vec3 t9=texture(uTx9,vec3(u9*.36,k9)).rgb;gr9=vec3((t9.g-.502)*384.,0.,(t9.b-.502)*384.)*.36;float a9=t9.r,b9=texture(uTx9,vec3(u9.yx*.083+.3,1.)).r;if(vNl9.y<.86){vec3 g8=gr9;float q8=smoothstep(.55,.86,vNl9.y);a9=mix(tri9(2.,vPl*.3,w9),a9,q8);gr9=mix(gr9*.3,g8,q8);};hg9=a9*.78+b9*.22;`
 :tipo===1?`${m.rou9?'k9=k9>1.5&&k9<2.5?2.:k9>6.5?4.:k9>5.5?6.:4.;':''}hg9=tri9(k9<1.5?${m.pele9?'7.':'6.'}:k9>1.5&&k9<2.5?5.:${m.pele9?'k9>5.5?7.:k9':'k9'},vPl*uEs9,w9);gr9*=uEs9;`
 :`if(vNl9.y>.8&&vPl.y<.4){if(k9>2.5&&k9<3.5)k9=1.;else if(k9>3.5&&k9<4.5)k9=2.;}float z9=k9<.5?.62:k9>3.5?.8:.44;hg9=tri9(k9,vPl*z9,w9);gr9*=z9;if(k9>3.5&&k9<4.5)hg9=.5+(hg9-.5)*.55;`)+`
${m.pele9?'hg9=.5+(hg9-.5)*.35;gr9*=.35;':m.rou9?'if(m9>.01){hg9=.5;gr9=vec3(0.);}else{hg9=.52+(hg9-.5)*.32;gr9*=.14;}':''}
diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,${(1-.12*forca).toFixed(2)})*(${(1-forca*.66).toFixed(2)}+hg9*${(.72*forca).toFixed(2)});diffuseColor.rgb=pow(diffuseColor.rgb,vec3(${(1+.22*forca).toFixed(2)}))*vec3(1.0,.96,.92);
#ifdef USE_INSTANCING
diffuseColor.rgb*=.7+.3*smoothstep(-.1,1.,vPl.y);
#endif
}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(uTb9>.5){vec3 s9=dFdx(-vViewPosition),t9=dFdy(-vViewPosition),r1=cross(t9,normal),r2=cross(normal,s9);float d9=dot(s9,r1),e9=length(s9);vec3 g9=sign(d9)*(dot(gr9,dFdx(vPl))*r1+dot(gr9,dFdy(vPl))*r2);normal=normalize(abs(d9)*normal-g9*${(tipo===2?.1:tipo===1?.02:.06).toFixed(3)}*clamp(1.4-e9*9.,0.,1.));}`)};
 m.customProgramCacheKey=()=>'s'+SOMBRIO+forca+tipo+(m.pele9||'')+(m.rou9?'r':'');return m}
texturiza(matV);
// tempo compartilhado pelos materiais que se mexem
const uTempo={value:0};
function mexe(m,tipo){const a=m.onBeforeCompile;m.onBeforeCompile=(s,re)=>{a(s,re);s.uniforms.uTempo=uTempo;if(tipo==='vento')s.vertexShader='uniform float uTempo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat vt=max(0.,position.y);transformed.x+=sin(uTempo*1.9+instanceMatrix[3][0]*.6+instanceMatrix[3][2]*.35)*.16*vt;transformed.z+=cos(uTempo*1.4+instanceMatrix[3][2]*.5)*.09*vt;\n#endif');else if(SOMBRIO)s.fragmentShader='uniform float uTempo;\n'+s.fragmentShader.replace('#include <alphamap_fragment>','float ag7=0.;if(vPl.y<-.07){float w=n3(vec3(vPl.x*.8+uTempo*.35,uTempo*.25,vPl.z*.8-uTempo*.2)),w2=n3(vec3(vPl.x*2.3-uTempo*.5,uTempo*.4,vPl.z*2.3+uTempo*.3));diffuseColor.rgb*=.66+w*.8;ag7=(.35+.65*w)*step(.02,diffuseColor.b-diffuseColor.r*.8);float bo7=smoothstep(-.24,-.09,vPl.y+w2*.07);diffuseColor.rgb=mix(diffuseColor.rgb,min(diffuseColor.rgb*2.1+.05,vec3(.8,.9,.92)),bo7*step(.52,w2)*.6*step(.02,ag7));float br7=pow(clamp(w*w2*1.9,0.,1.),7.);diffuseColor.rgb+=vec3(.9,.95,1.)*br7*ag7*.55;}\n#include <alphamap_fragment>')};m.customProgramCacheKey=()=>tipo+SOMBRIO;return m}
const matVento=mexe(texturiza(new T.MeshLambertMaterial({vertexColors:true})),'vento'),matAgua=mexe(texturiza(new T.MeshLambertMaterial({vertexColors:true}),1,2),'agua');
// trilha: a terra segue o mundo, então as placas se juntam sem emenda; a beirada é roída
const matTri9=(()=>{const m=texturiza(new T.MeshLambertMaterial({vertexColors:true}),1,2),a=m.onBeforeCompile;m.onBeforeCompile=(s,re)=>{a(s,re);if(!/uTx9/.test(s.fragmentShader))return;s.vertexShader=s.vertexShader.replace('varying vec3 vPl;','varying vec3 vPl;varying float vRd9;').replace('vPl=position;','vPl=position;vRd9=length(position.xz);\n#ifdef USE_INSTANCING\nvPl=(instanceMatrix*vec4(position,1.)).xyz;\n#endif\n');s.fragmentShader=s.fragmentShader.replace('varying vec3 vPl;','varying vec3 vPl;varying float vRd9;').replace('#include <color_fragment>','if(vRd9>.66+texture(uTx9,vec3(vPl.xz*.21,1.)).r*.42)discard;\n#include <color_fragment>').replace('#ifdef USE_INSTANCING\ndiffuseColor.rgb*=.7','#ifdef NUNCA9\ndiffuseColor.rgb*=.7')};m.customProgramCacheKey=()=>'tri9'+SOMBRIO;return m})();
const novoMat=()=>texturiza(new T.MeshLambertMaterial({vertexColors:true}));
const matMetal=texturiza(new T.MeshStandardMaterial({vertexColors:true,metalness:.72,roughness:.36,envMapIntensity:1.1}),.5);
// No estilo sombrio as formas curvas ficam lisas em vez de facetadas
const _junta=junta;
junta=function(ps,vr=.05){if(!SOMBRIO)return _junta(ps,vr);const pos=[],nor=[],col=[],c=new T.Color(),nm=new T.Matrix3();
 for(const p of ps){let q=p.geo;if(q.type==='IcosahedronGeometry'&&q.parameters.detail>0&&q.parameters.detail<3)q=new T.IcosahedronGeometry(q.parameters.radius,q.parameters.detail+1);q=q.index?q.toNonIndexed():q.clone();q.applyMatrix4(p.m);const a=q.attributes.position.array,n=q.attributes.normal.array;c.set(p.cor);
  for(let i=0;i<a.length;i++){pos.push(a[i]);nor.push(p.fl?n[i]*.7:n[i])}for(let i=0;i<a.length;i+=9){const v=1+(rs()-.5)*vr;for(let j=0;j<3;j++)col.push(c.r*v,c.g*v,c.b*v)}}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(pos,3));o.setAttribute('normal',new T.Float32BufferAttribute(nor,3));o.setAttribute('color',new T.Float32BufferAttribute(col,3));return o};

// ---------- equipamentos ----------
const PALC={floresta:['#4f8f52','#2f5a3a','#c8f08a'],deserto:['#d9a24a','#8a5a2a','#fff0b8'],gelo:['#6fb0dc','#38648f','#e8fbff'],pantano:['#6a7a48','#3a4a30','#b8ff8a'],vulcao:['#a83a2a','#4a2024','#ffb04a'],ilhas:['#7f90e0','#4a50a0','#fff0a8'],ruinas:['#8a8f96','#4a4640','#ffd98a'],selva:['#2fa86a','#1f5a3a','#d8ff8a'],cemiterio:['#5a5068','#2a2834','#c9a0ff'],mar:['#2f8ab8','#1f4a6a','#8ff0ff']};
const ACO='#c4ccd2',FERRO='#7a8288',COURO='#6a4630',OSSO='#e8dcc0',LUZ={fogo:'#ff8b34',natureza:'#8aff9a',raio:'#ffe95a',gelo:'#8fe8ff'};
const corIt=i=>i?i.cj&&PALC[i.cj]?PALC[i.cj]:[RAR[i.r].c,'#4a4f58','#fff3b0']:null;
const tipoIt=i=>i?i.n.split(' ')[0]:'';
// Arma: devolve {b: peças foscas, m: peças de metal, l: peças que brilham}
function armaNova(cls,i){const r=i?i.r:0,[c1,c2,c3]=corIt(i)||['#8a7a68','#5a4a3c','#c4ccd2'],t=tipoIt(i),b=[],m=[],l=[],br=i&&i.el?LUZ[i.el]:c3,cabo=P(g.c(.04,.045,.42),COURO);
 if(cls==='guerreiro'){
  if(t==='Machado'){b.push(P(g.c(.045,.05,1.5),COURO,0,.45,0),P(g.c(.055,.055,.12),c1,0,-.1,0),P(g.c(.055,.055,.12),c1,0,.2,0));const lam=s=>[P(g.c(.42+r*.03,.42+r*.03,.05,14,1),ACO,s*.2,1,0,1.57,0,0,.75,1,1),P(g.b(.28,.3,.09),c1,s*.08,1,0)];m.push(...lam(1));if(r>=2)m.push(...lam(-1));else m.push(P(g.k(.09,.35,4),FERRO,-.22,1,0,0,0,1.57));m.push(P(g.k(.07,.3,4),ACO,0,1.38,0));if(r>=3)m.push(P(g.k(.06,.4,4),c1,.45,1.35,0,0,0,-.6),P(g.k(.06,.4,4),c1,-.45,1.35,0,0,0,.6));if(r>=2)l.push(P(g.s(.08,1),br,0,1,.07))}
  else if(t==='Montante'){b.push(P(g.c(.045,.045,.62),COURO,0,-.05,0));m.push(P(g.b(.24,1.65,.05),ACO,0,1.1,0),P(g.k(.17,.34,4),ACO,0,2.08,0,0,.785,0,1,1,.3),P(g.b(.07,1.5,.07),FERRO,0,1,0),P(g.b(.75,.1,.13),c1,0,.27,0),P(g.k(.07,.28,4),c1,.42,.36,0,0,0,-.7),P(g.k(.07,.28,4),c1,-.42,.36,0,0,0,.7),P(g.s(.09,1),c1,0,-.38,0));if(r>=2)m.push(P(g.k(.07,.3,4),ACO,.2,.55,0,0,0,-1.2),P(g.k(.07,.3,4),ACO,-.2,.55,0,0,0,1.2));if(r>=3)l.push(P(g.b(.04,1.35,.08),br,0,1.05,0));else if(r>=1)l.push(P(g.s(.06,1),br,0,.27,.08))}
  else{b.push(cabo);m.push(P(g.b(.15,1.05,.045),ACO,0,.78,0),P(g.k(.106,.25,4),ACO,0,1.42,0,0,.785,0,1,1,.3),P(g.b(.045,.95,.06),FERRO,0,.72,0),P(g.b(.44,.08,.12),c1,0,.24,0),P(g.s(.075,1),c1,0,-.24,0));if(r>=2)m.push(P(g.k(.06,.25,4),c1,.25,.32,0,0,0,-.5),P(g.k(.06,.25,4),c1,-.25,.32,0,0,0,.5));if(r>=3)l.push(P(g.b(.03,.85,.07),br,0,.72,0));if(r>=1)l.push(P(g.s(.05,1),br,0,.24,.07))}}
 else if(cls==='arqueiro'){
  if(t==='Besta'){b.push(P(g.b(.12,.12,1.05),COURO,0,.05,.15),P(g.b(.1,.28,.14),COURO,0,-.12,-.2));m.push(P(g.t(.5,.05,2.4),c1,0,.1,.32,1.57,0,.37),P(g.b(.16,.1,.3),FERRO,0,.13,.5),P(g.k(.05,.2,4),ACO,0,.14,.85,1.57));if(r>=2)m.push(P(g.k(.06,.3,4),c1,.46,.1,.45,0,0,-1.2),P(g.k(.06,.3,4),c1,-.46,.1,.45,0,0,1.2));l.push(P(g.c(.018,.018,.7,4),br,0,.17,.4,1.57))}
  else{const q=t==='Arco'?1:1.25;b.push(P(g.t(.62*q,.05,2.7),c1,-.35*q,.1,0,0,0,-1.35),P(g.c(.018,.018,1.2*q,4),OSSO,-.22*q,.1,0),P(g.c(.065,.065,.32),COURO,.26*q,.1,0));m.push(P(g.k(.07,.32,4),c2,-.1*q,.72*q+.05,0,0,0,.9),P(g.k(.07,.32,4),c2,-.1*q,-.62*q+.1,0,0,0,2.2));if(r>=2)m.push(P(g.k(.06,.3,4),c1,.2*q,.42*q,0,0,0,-.9),P(g.k(.06,.3,4),c1,.2*q,-.24*q,0,0,0,-2.2));if(r>=1)l.push(P(g.s(.06,1),br,.27*q,.32,0));if(r>=3)l.push(P(g.s(.08,1),br,-.02,.7*q,0),P(g.s(.08,1),br,-.02,-.5*q,0))}}
 else{
  if(t==='Orbe'){m.push(P(g.t(.24,.035),c1,0,.35,0,1.57),P(g.t(.24,.035),c1,0,.35,0),P(g.k(.06,.3,4),c1,0,.02,0,3.14));l.push(P(g.s(.17+r*.015,2),br,0,.35,0));if(r>=3)l.push(...[0,1,2].map(k=>P(g.s(.05,1),c3,Math.cos(k*2.1)*.42,.35,Math.sin(k*2.1)*.42)))}
  else if(t==='Varinha'){b.push(P(g.c(.025,.045,.95),COURO,0,.3,0));m.push(P(g.c(.05,.05,.08),c1,0,0,0),P(g.k(.07,.25,5),c1,0,.8,0,3.14));l.push(P(g.s(.09+r*.015,1),br,0,.95,0))}
  else{b.push(P(g.c(.04,.06,1.9),COURO,0,.3,0));m.push(P(g.c(.065,.065,.1),c1,0,.75,0),P(g.t(.22,.04,4.4),c1,0,1.42,0,0,0,-.6));if(r>=2)m.push(P(g.k(.06,.4,4),c1,.28,1.55,0,0,0,-.4),P(g.k(.06,.4,4),c1,-.28,1.55,0,0,0,.4));l.push(P(g.s(.12+r*.015,1),br,0,1.42,0));if(r>=3)l.push(P(g.s(.05,1),c3,0,1.8,0))}}
 return{b,m,l}}
const matLuz=new T.MeshBasicMaterial({vertexColors:true});
function parte(o,x=0,y=0,z=0){const G=new T.Group();G.position.set(x,y,z);if(o.b&&o.b.length)G.add(malha(o.b));if(o.m&&o.m.length)G.add(malha(o.m,SOMBRIO?matMetal:matV));if(o.l&&o.l.length){const q=new T.Mesh(junta(o.l,0),matLuz);G.add(q)}return G}
heroi=function(cls,eq={}){
 const[c1,c2,c3]=COR_CLS[cls],pele='#d8a888',cp=corIt(eq.peito),ce=corIt(eq.elmo),cb=corIt(eq.botas),ca=corIt(eq.amuleto),rp=eq.peito?eq.peito.r:-1,tp=tipoIt(eq.peito),te=tipoIt(eq.elmo),tb=tipoIt(eq.botas),re=eq.elmo?eq.elmo.r:-1;
 // tronco
 const o={b:[P(g.c(.24,.2,.3,10),c2,0,.98,0),P(g.c(.3,.24,.34,10),c1,0,1.26,0,0,0,0,1,1,.72),P(g.c(.1,.12,.14,8),pele,0,1.48,0),P(g.c(.245,.245,.07,10),COURO,0,.9,0),P(g.b(.1,.09,.05),c3,0,.9,.24)],m:[],l:[]};
 const saia=(cor,h)=>{for(let i=0;i<8;i++){const a=i*.785;o.b.push(P(g.b(.19,h,.04),cor,Math.sin(a)*.24,.86-h/2,Math.cos(a)*.24,-Math.cos(a)*.16,a,0))}};
 if(cls==='mago'||tp==='Túnica')saia(cp?cp[1]:c2,cls==='mago'?.62:.42);
 if(cp){const[a,b2,l]=cp;
  if(tp==='Túnica'){o.b.push(P(g.c(.33,.27,.42,10),a,0,1.24,0,0,0,0,1,1,.76),P(g.b(.1,.5,.03),l,0,1.18,.245),P(g.t(.2,.045),b2,0,1.42,0,1.57));if(rp>=2)o.m.push(P(g.b(.18,.05,.05),l,0,1.3,.25))}
  else{o.m.push(P(g.c(.35,.27,.4,10),a,0,1.25,0,0,0,0,1,1,.78),P(g.s(.17,1),a,-.13,1.32,.13,0,0,0,1,.8,.8),P(g.s(.17,1),a,.13,1.32,.13,0,0,0,1,.8,.8),P(g.b(.04,.36,.04),b2,0,1.24,.27),P(g.c(.27,.25,.14,10),b2,0,.99,0,0,0,0,1,1,.85));
   if(tp==='Peitoral')o.m.push(...[-1,0,1].map(s=>P(g.b(.17,.3,.05),b2,s*.17,.76,.2,-.15,s*.4)));else saia(b2,.26)}
  if(rp>=2)o.m.push(P(g.t(.15,.035),l,0,1.45,0,1.57));if(rp>=3)o.l.push(P(g.s(.055,1),l,0,1.33,.3));
  if(rp>=4)for(const s of[-1,1])o.m.push(P(g.k(.05,.6,4),a,s*.25,1.62,-.22,-.5,0,-s*.7),P(g.k(.045,.45,4),l,s*.36,1.45,-.2,-.5,0,-s*1.1))}
 if(ca){o.b.push(P(g.t(.13,.014),'#d9b04a',0,1.4,.12,.9));o.l.push(P(g.s(.04,0),ca[0],0,1.27,.31))}
 // cabeça
 const h={b:[P(g.s(.19,2),pele,0,.17,0,0,0,0,.88,1.08,.95),P(g.b(.05,.07,.05),'#c89474',0,.14,.18),...olhos(.07,.18,.165,.026),P(g.b(.13,.02,.03),'#5a3424',-.0,.235,.165)],m:[],l:[]};
 if(!ce||te==='Coroa'){h.b.push(P(g.s(.205,2),{guerreiro:'#4a2c1e',arqueiro:'#a8742f',mago:'#d8d4cc'}[cls],0,.22,-.04,0,0,0,.95,1,.98));if(cls!=='arqueiro')h.b.push(P(g.s(.12,1),{guerreiro:'#4a2c1e',mago:'#e6e2da'}[cls],0,.03,.13,0,0,0,1,cls==='mago'?1.6:.9,.7))}
 if(ce){const[a,b2,l]=ce;
  if(te==='Capuz'){h.b.push(P(g.s(.25,2),a,0,.2,-.05,0,0,0,.95,1.1,1),P(g.t(.17,.05),b2,0,.18,.1,.1),P(g.k(.13,.3,7),a,0,.36,-.2,-1.1),P(g.s(.14,1),'#1a1418',0,.17,.1,0,0,0,.95,1.05,.6));h.l.push(P(g.s(.022,1),re>=2?l:'#f0e0c0',-.06,.19,.19),P(g.s(.022,1),re>=2?l:'#f0e0c0',.06,.19,.19));if(re>=3)h.m.push(P(g.k(.04,.14,4),l,0,.4,.1))}
  else if(te==='Coroa'){h.m.push(P(g.c(.2,.19,.08,14,1),a,0,.3,0),...[0,1,2,3,4,5,6].map(i=>P(g.k(.035,.14+(i%2)*.06+re*.012,4),a,Math.cos(i*.898)*.19,.4,Math.sin(i*.898)*.19)));h.l.push(P(g.s(.035,1),l,0,.31,.2))}
  else{h.m.push(P(g.s(.225,2),a,0,.22,-.01,0,0,0,.95,1.08,1),P(g.b(.045,.3,.42),b2,0,.36,-.02),P(g.b(.35,.09,.1),b2,0,.29,.15),P(g.b(.05,.2,.06),b2,0,.17,.22),P(g.b(.1,.22,.08),a,-.13,.09,.14),P(g.b(.1,.22,.08),a,.13,.09,.14));h.b.push(P(g.b(.24,.07,.05),'#120e12',0,.2,.195));if(re>=1)h.l.push(P(g.s(.022,1),re>=3?l:'#ffe0a0',-.065,.2,.225),P(g.s(.022,1),re>=3?l:'#ffe0a0',.065,.2,.225));
   if(re>=2)for(const s of[-1,1])h.m.push(P(g.k(.06,.36+re*.06,6),OSSO,s*.24,.4,0,-.15,0,-s*.75),P(g.k(.045,.24,6),OSSO,s*.36,.58,-.03,-.1,0,-s*.1))}}
 else if(cls==='mago')h.b.push(P(g.c(.4,.42,.03,16),c2,0,.3,0,-.08),P(g.k(.2,.5,10),c1,0,.52,-.03,-.15),P(g.k(.08,.26,8),c1,0,.82,-.13,-.9),P(g.c(.205,.21,.06,12),c3,0,.33,0,-.08));
 // pernas e braços
 const bt=cb||[COURO,'#3a2a20',c3],per=x=>{const s=Math.sign(x),q={b:[P(g.c(.1,.08,.42,8),'#3c3430',0,-.2,0),P(g.c(.075,.065,.36,8),'#3c3430',0,-.56,0)],m:[],l:[]};const mt=tb==='Grevas'&&cb?q.m:q.b;if(tb==='Sandálias')q.b.push(P(g.b(.13,.05,.26),bt[0],0,-.78,.05),P(g.t(.075,.016),bt[1],0,-.62,0,1.57),P(g.t(.075,.016),bt[1],0,-.5,0,1.57),P(g.k(.04,.2,4),bt[2],s*.09,-.6,-.05,-.4,0,-s*.7));else{mt.push(P(g.c(.1,.085,.3,8),bt[0],0,-.6,0),P(g.b(.15,.11,.29),bt[0],0,-.76,.05),P(g.c(.11,.11,.05,8),bt[1],0,-.45,0));if(tb==='Grevas')q.m.push(P(g.s(.085,1),bt[2],0,-.4,.06),P(g.k(.05,.16,4),bt[1],0,-.32,.1,.3))}return parte(q,x,.86,0)};
 const ombro=(s)=>{const q=[];if(cp&&tp!=='Túnica'){q.push(P(g.s(.16+rp*.012,1),cp[0],s*.03,.03,0,0,0,0,1.05,.8,1),P(g.t(.13,.025),cp[1],s*.03,-.05,0,1.57));if(rp>=1)q.push(P(g.s(.12,1),cp[1],s*.06,-.1,0,0,0,0,1,.6,1));if(rp>=2)q.push(P(g.k(.045,.24+rp*.04,5),rp>=3?cp[2]:FERRO,s*.12,.16,0,0,0,-s*.55));if(rp>=3)q.push(P(g.k(.04,.22,5),cp[2],s*.18,.07,.05,.3,0,-s*1.1),P(g.k(.04,.22,5),cp[2],s*.17,.08,-.07,-.3,0,-s*1))}return q};
 const bra=x=>{const s=Math.sign(x),q={b:[P(g.c(.08,.07,.32,8),cp?cp[1]:c1,0,-.15,0),P(g.c(.065,.055,.28,8),cp&&tp!=='Túnica'?'#3c3430':pele,0,-.42,0),P(g.s(.065,1),pele,0,-.59,0),P(g.c(.08,.07,.16,8),cp?cp[1]:COURO,0,-.44,0)],m:ombro(s),l:[]};if(cp&&tp!=='Túnica')q.m.push(P(g.c(.085,.07,.2,8),cp[0],0,-.43,0));return parte(q,x,1.38,0)};
 const capa=[P(g.b(.5,.9,.035),cp?cp[1]:c2,0,-.44,-.02),P(g.b(.56,.12,.07),cp?cp[0]:c3,0,.0,.02),P(g.b(.5,.05,.045),cp?cp[2]:c3,0,-.87,-.02)];if(rp>=3)capa.push(P(g.s(.12,1),cp[2],0,-.35,-.04,0,0,0,1,1.2,.15));
 const H_=new T.Group();H_.userData={tipo:'gente'};const pos=(k,m)=>{H_.add(m);H_.userData[k]=m};
 pos('corpo',parte(o));pos('cabeca',parte(h,0,1.52,0));pos('capa',malha(capa,matV,0,1.42,-.24));pos('pe',per(-.12));pos('pd',per(.12));pos('be',bra(-.36));pos('bd',bra(.36));
 const w=parte(armaNova(cls,eq.arma),.0,-.6,.04),t=tipoIt(eq.arma);w.rotation.x=cls==='mago'?(t==='Cajado'||!t?.12:t==='Orbe'?0:.9):cls==='arqueiro'?0:1.2;if(cls==='arqueiro')w.rotation.y=t==='Besta'?0:-1.57;w.scale.setScalar(1.08);H_.userData.bd.add(w);H_.userData.arma=w;
 if(cls==='guerreiro'&&t!=='Montante'&&eq.arma&&eq.arma.r>=1){const c=corIt(eq.arma),e=parte({b:[P(g.c(.34,.3,.07,8),COURO,0,0,0,1.57)],m:[P(g.t(.33,.04),c[0],0,0,.03),P(g.s(.1,1),c[2],0,0,.05,0,0,0,1,1,.6),...(eq.arma.r>=3?[0,1,2,3].map(i=>P(g.k(.05,.22,4),c[0],Math.cos(i*1.57+.78)*.38,Math.sin(i*1.57+.78)*.38,.03,0,0,i*1.57-.78)):[])],l:[]},-.1,-.45,.1);e.rotation.y=-.9;H_.userData.be.add(e)}
 if(cls==='arqueiro')H_.userData.corpo.add(parte({b:[P(g.c(.09,.08,.55,8),COURO,.12,1.25,-.32,.15,0,-.35),...[-1,0,1].map(i=>P(g.c(.012,.012,.3,4),OSSO,.22+i*.04,1.62,-.36+i*.02,.15,0,-.35)),...[-1,0,1].map(i=>P(g.b(.05,.1,.02),'#c4502e',.27+i*.04,1.74,-.37+i*.02,.15,0,-.35))]}));
 return H_};

{const h0=heroi;heroi=(c,e)=>h0(BASEC[c]||c,e)}

let fxK=1; // quantidade de faíscas: cai quando o aparelho esquenta
// saídas de som separadas: m música, e golpes e efeitos, v vozes
const saiA={};function saidaA(k){if(!saiA[k]){const n=saiA[k]=ac.createGain();n.gain.value=volA(k);conA.call(n,ac.destination)}return saiA[k]}const volA=k=>{const v=cfgX().vol;return v&&v[k]!==undefined?v[k]:1},conA=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...r){if(ac&&d===ac.destination)d=saidaA('e');return conA.call(this,d,...r)};
