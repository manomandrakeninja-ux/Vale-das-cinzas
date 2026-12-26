// Terreno de verdade fora da trilha: uma grade de alturas por região, usada no desenho (textura no shader) e nas regras.
// Também guarda o que barra o caminho (troncos, pedras, marcos) e os pontos especiais: paredões, lagoas, ruínas e passagens.
const T7={X0:-172,Z0:-92,D:2.4,NX:126,NZ:140},ALT7={},OB7={};
const tex7=(()=>{const n=(T7.NX+1)*(T7.NZ+1),d=new Float32Array(n*4),t=new T.DataTexture(d,T7.NX+1,T7.NZ+1,T.RGBAFormat,T.FloatType);t.isTexture=false;t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t})();
let texZ7='';
// pontos especiais de cada região, sempre os mesmos: longe da trilha e longe entre si
function pontos7(b,l,bb){const W=T7.NX+1,c=[],q=[];let s=b.length*31+b.charCodeAt(0)*7+b.charCodeAt(1);const r=()=>((s=Math.imul(s^s>>>15,2246822519)+0x6D2B79F5|0)>>>0)/4294967296;
 if(bb==='ilhas'||b==='capital')return[];
 for(let j=8;j<T7.NZ-8;j+=1)for(let i=8;i<T7.NX-8;i+=1){const x=T7.X0+i*T7.D,z=T7.Z0+j*T7.D,d=b==='salina'?distRota(x,z)-5.5:l[j*W+i];if(d<7.5||d>13||Math.hypot(x,z+27)<34||z<-16)continue;let ok=1;for(let k=0;k<8&&ok;k++){const a=Math.round(i+Math.cos(k*.785)*6),e=Math.round(j+Math.sin(k*.785)*6);if(a<0||e<0||a>T7.NX||e>T7.NZ||l[e*W+a]>14)ok=0}if(!ok)continue;c.push([d+r()*1.5,x,z])}
 c.sort((a,b)=>b[0]-a[0]);const tp=['mesa','mesa','lago','mesa','ruina','lago','mesa','ruina'];for(const[,x,z]of c){if(q.length>=tp.length)break;if(q.some(p=>Math.hypot(p.x-x,p.z-z)<30))continue;const t=tp[q.length];q.push({t:t==='lago'&&(bb==='vulcao'||bb==='mar')?'mesa':t,x,z,i:q.length})}return q}
function terra7(b,h,l,bb=b){const W=T7.NX+1,sp=pontos7(b,l,bb),p=new Float32Array(h.length);
 const L7=typeof MAPA!=='undefined'&&MAPA[b]?MAPA[b].lug:[];
 for(let j=0;j<=T7.NZ;j++)for(let i=0;i<=T7.NX;i++){const k=j*W+i,x=T7.X0+i*T7.D,z=T7.Z0+j*T7.D;for(const q of sp){const d=Math.hypot(q.x-x,q.z-z);if(q.t==='mesa'&&d<8.4)h[k]=Math.max(h[k],5.4*clamp((8.4-d)/2.4,0,1)+.3*Math.sin(x*2.1+z));else if(q.t==='lago'&&d<9)h[k]=h[k]+(-1.1-h[k])*clamp((9-d)/3,0,1);else if(q.t==='ruina'&&d<9)h[k]=h[k]+(.6-h[k])*clamp((9-d)/3,0,1)}p[k]=Math.max(0,h[k])}
 // passagens para as regiões vizinhas: na ponta esquerda e na ponta direita do mapa
 if(L7.length){let a=L7[0],c=L7[0];for(const q of L7){if(q[0]<a[0])a=q;if(q[0]>c[0])c=q}for(const[q,s,v]of[[a,-1,-1],[c,1,1]])sp.push({t:'passa',x:q[0]+s*7.5,z:q[1],v,i:sp.length})}
 ALT7[b]={h,p,l,sp};return p}
const zona7=()=>typeof masm!=='undefined'&&masm?masm.area7?masm.area7:masm.port&&!masm.lab&&!masm.inv?masm.z:'':S&&S.zona;
const bil7=(a,x,z)=>{const u=clamp((x-T7.X0)/T7.D,0,T7.NX-.001),v=clamp((z-T7.Z0)/T7.D,0,T7.NZ-.001),i=u|0,j=v|0,f=u-i,g=v-j,W=T7.NX+1,k=j*W+i;return(a[k]*(1-f)+a[k+1]*f)*(1-g)+(a[k+W]*(1-f)+a[k+W+1]*f)*g};
const altG7=(x,z,b=zona7())=>{const A=ALT7[b];return A?bil7(A.p,x,z):0};
// distância até a trilha, para a grama não nascer no caminho
function distT7(b){const W=T7.NX+1,o=new Float32Array((T7.NX+1)*(T7.NZ+1)).fill(12),R=MAPA[b]&&MAPA[b].rota||[];for(const p of R){const ci=Math.round((p[0]-T7.X0)/T7.D),cj=Math.round((p[1]-T7.Z0)/T7.D);for(let j=Math.max(0,cj-4);j<=Math.min(T7.NZ,cj+4);j++)for(let i=Math.max(0,ci-4);i<=Math.min(T7.NX,ci+4);i++){const d=Math.hypot(T7.X0+i*T7.D-p[0],T7.Z0+j*T7.D-p[1]),k=j*W+i;if(d<o[k])o[k]=d}}return o}
function trocaTex7(b){if(texZ7===b)return;texZ7=b;const A=ALT7[b],d=tex7.image.data;const tr=A&&(A.tr||(A.tr=distT7(b)));for(let i=0,n=d.length/4;i<n;i++){d[i*4]=A?A.p[i]:0;d[i*4+1]=A?A.l[i]>0?A.l[i]+9:tr[i]:-99;d[i*4+2]=A?A.h[i]:0}tex7.needsUpdate=true}
// 0 livre, 1 água, 2 lava, 3 vazio, 9 fim do mapa
function chao7(x,z,b=zona7()){const A=ALT7[b];if(!A)return 0;if(x<T7.X0+4||z<T7.Z0+4||x>T7.X0+T7.NX*T7.D-4||z>T7.Z0+T7.NZ*T7.D-4)return 9;const l=bil7(A.l,x,z);b=bz(b);if(b==='ilhas')return l>.9?3:0;if(l>17)return 9;const h=bil7(A.h,x,z);return h<-.24?b==='vulcao'?2:1:0}
// ---------- o que barra ----------
const barra7=(b,x,z,r)=>{const o=OB7[b]||(OB7[b]=new Map()),k=Math.floor(x/5)+','+Math.floor(z/5);let l=o.get(k);if(!l)o.set(k,l=[]);l.push([x,z,r])};
function livra7(x,z,r=.35,b=zona7()){const o=OB7[b];if(!o)return[x,z];const a=Math.floor(x/5),c=Math.floor(z/5);for(let i=a-1;i<=a+1;i++)for(let j=c-1;j<=c+1;j++){const l=o.get(i+','+j);if(l)for(const q of l){const dx=x-q[0],dz=z-q[1],d=Math.hypot(dx,dz),m=q[2]+r;if(d<m){if(d<.01)x+=m;else{x=q[0]+dx/d*m+(Math.abs(dx)<.08?.07:0);z=q[1]+dz/d*m+(Math.abs(dz)<.08?.07:0)}}}}return[x,z]}
