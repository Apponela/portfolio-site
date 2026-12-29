import{t as e}from"./gl.CRzEQu8Z.js";var{sin:t,cos:n,hypot:r,PI:i}=Math,a=[[.235,.08,.29,.8,.82,1],[.45,.2,.64,1,.54,2],[.62,.6,-.6,1.16,.42,2]];function o(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function s([e,t,n]){let i=r(e,t,n);return[e/i,t/i,n/i]}function c([e,t,n],[r,i,a]){return[t*a-n*i,n*r-e*a,e*i-t*r]}function l(e,r){return e===1?[2.6*n(r),1.44*t(2*r),1.16*t(r)]:e===2?[2.25*n(r),2.25*t(r),.66*t(3*r)]:[t(r)+2*t(2*r),n(r)-2*n(2*r),-1.13*t(3*r)]}function u([e,r,i],a){return[e*n(a)-r*t(a),e*t(a)+r*n(a),i]}var d=`
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform vec3 angles;
uniform vec2 aspect;
uniform float camera;
uniform float wave;
uniform float size;
out vec3 N;
out vec3 eye;
out float ao;
mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
vec3 rotate(vec3 v){v.xz=turn(angles.x)*v.xz;v.yz=turn(angles.y)*v.yz;v.xy=turn(angles.z)*v.xy;return v;}
void main(){
  vec3 phase=position.yzx*7.+angles.z*3.;
  vec3 p=rotate(position+normal*(wave*.045*sin(phase.x+phase.z)))*size;
  N=rotate(normal+wave*.11*cos(phase));
  eye=p-vec3(0.,0.,camera);
  ao=smoothstep(.08,.81,length(position.xy));
  // Keep the projected silhouette inside the render target; zoom the plane in CSS.
  gl_Position=vec4(p.xy*aspect*camera*.79,-p.z,-eye.z);
}`,f=`
in vec3 N;
in vec3 eye;
in float ao;
uniform vec2 pointer;
out vec4 color;
float strip(vec3 r,vec3 n,vec3 direction,float w,float edge,float fade){
  float p=dot(normalize(n),r)/w;
  float q=dot(normalize(direction),r);
  return clamp((q-edge)*3.,0.,1.)*(.92*exp(-p*p)+fade*exp(-p*p*.0441));
}
void main(){
 vec3 view=normalize(eye),n=normalize(N);
 vec3 r=normalize(reflect(view,n)+vec3(pointer*.12,0.));
 float l=.018+.046*(r.y+1.)+.06*exp(-4.*(r.x-.55)*(r.x-.55));
 l+=1.38*strip(r,vec3(.22,1,.48),vec3(-.35,.7,-1),.055,.16,.32);
 l+=.92*strip(r,vec3(.22,1,.66),vec3(-.35,.7,-1),.012,.16,.15);
 l+=.86*strip(r,vec3(1,.4,-.38),vec3(-.8,.55,-1),.044,.23,.33);
 l+=1.35*strip(r,vec3(1,-.45,.87),vec3(1,.24,-.8),.084,.22,.34);
 l+=.7*strip(r,vec3(1,-.45,.56),vec3(1,.24,-.8),.012,.22,.05);
 l+=1.32*strip(r,vec3(-.5,1,-1.15),vec3(0,.9,.72),.145,.42,.18);
 l+=.78*strip(r,vec3(1,.4,.94),vec3(-1,-.23,1),.042,.38,.15);
 l+=.87*strip(r,vec3(-.4,1,-.55),vec3(.42,-.7,-1),.034,.31,.21);
 l+=.53*strip(r,vec3(.2,1,.68),vec3(-.33,-.9,1),.11,.41,.23);
 float rim=pow(1.-abs(dot(n,view)),4.);
 float light=pow(max(0.,l*mix(.43,.79,ao)+.011+.25*rim),1.38);
 color=vec4(vec3(light),1.);
}`,p=`
uniform vec2 mouse;
uniform vec2 aspect;
uniform float progress;
uniform float density;
out float brightness;
void main(){
  float i=float(gl_VertexID);
  float z=fract(i*.61803);
  float a=i*2.39+progress*(.6+z);
  vec2 p=vec2(cos(a),sin(a))*(.55+.39*fract(i*.341));
  p+=mouse*(z-.5)*.16;
  brightness=(.16+.55*z)*(1.-smoothstep(.84,1.,length(p)));
  gl_Position=vec4(p*aspect,.85,1.);
  gl_PointSize=max(1.,density*(.8+z*1.45));
}`,m=`
in float brightness;
out vec4 color;
void main(){
  float falloff=1.-smoothstep(.12,.5,length(gl_PointCoord-.5));
  color=vec4(vec3(1.),brightness*falloff);
}`;function h(r,h){let g=document.querySelector(`.depth`),_=document.querySelector(`.about-art`),v=document.createElement(`canvas`),y=matchMedia(`(pointer:coarse)`).matches,b=v.getContext(`webgl2`,{alpha:!0,antialias:!1,powerPreference:`low-power`});if(!b)return;let x=b.getExtension(`WEBGL_debug_renderer_info`),S=!!x&&/swiftshader|llvmpipe|software/i.test(b.getParameter(x.UNMASKED_RENDERER_WEBGL)),C=r.lite||y||S,w=e(b,p,m),T=b.getUniformLocation(w,`mouse`),E=b.getUniformLocation(w,`progress`),D=b.getUniformLocation(w,`aspect`),O=b.getUniformLocation(w,`density`),k=e(b,d,f),A=e=>b.getUniformLocation(k,e),j=A(`angles`),M=A(`aspect`),ee=A(`camera`),te=A(`pointer`),N=A(`size`),P=A(`wave`);b.enable(b.DEPTH_TEST),b.enable(b.CULL_FACE);let F=new Map,I=null,L=0,R=0,z=0,B=0,V=0,H=0,U=0,W=r.index,ne=Math.min(Math.max(1.45,devicePixelRatio),C?1.4:1.85),re=0,G=!0,K=!1,q=0,J=C,Y=new Set;function X(){!V&&I&&!document.hidden&&!h.aborted&&(V=requestAnimationFrame(ie))}function ie(e){if(V=0,!I||document.hidden||!b||b.isContextLost())return;let d=e-H;H=e,d>32&&d<130&&++re>=5&&(J=!0),J&&d<140&&(K||(K=!0,G=!0),clearTimeout(q),q=window.setTimeout(()=>{K=!1,G=!0,H=0,X()},165));let f=I===_;if(G){G=!1;let e=I.clientWidth,t=I.clientHeight;if(!e||!t)return;let n=Math.min(K?1:ne,(K?S?400:680:1440)/Math.max(e,t));v.width=Math.round(e*n),v.height=Math.round(t*n),b.viewport(0,0,v.width,v.height),b.useProgram(w),b.uniform1f(O,n),b.uniform2f(D,Math.min(1,t/e),Math.min(1,e/t)),b.useProgram(k),b.uniform2f(M,Math.min(1,t/e),Math.min(1,e/t))}let p=1-Math.exp(-Math.min(d,50)/115);L+=(z-L)*p,R+=(B-R)*p;let m=f?r.bio:r.hero,h=U?Math.min(1,Math.max(0,(e-U)/480)):1,g=Math.sin(Math.PI*h);h>=.5&&(W=r.index),b.clear(b.COLOR_BUFFER_BIT|b.DEPTH_BUFFER_BIT);let y=function(e){let r=F.get(e);if(!r){let{vertices:d,indices:f}=function(e,r){let[d,f,p,m,h,g]=a[e],_=r?144:272,v=r?40:72,y=_*v,b=new Float32Array(y*6),x=new Uint16Array(y*6),S=[],C=10,w=-10,T=-10,E=10;for(let r=0;r<_;r++){let a=r*2*i/_,y=l(e,a),b=s(o(l(e,a+.004),l(e,a-.004))),x=s(c(b,[0,0,1])),D=c(b,x),O=a*g+.45*t(3*a+.5);for(let e=0;e<v;e++){let r=e*2*i/v,o=m*(1+.09*n(3*a+1))*(1-.067*n(4*r)),s=o*(n(r)*n(O)-t(r)*h*t(O)),c=o*(n(r)*t(O)+t(r)*h*n(O)),l=e=>y[e]+x[e]*s+D[e]*c,[g,_,b]=u([l(0),l(1),l(2)],f),k=u([g,_*n(d)-b*t(d),b*n(d)+_*t(d)],p);C=Math.min(C,k[0]),w=Math.max(w,k[0]),T=Math.max(T,k[1]),E=Math.min(E,k[1]),S.push(k)}}let D=1.84/Math.max(w-C,T-E);for(let e=0;e<y;e++){let t=e%v,n=e-t+(t+1)%v,r=e-t+(t+v-1)%v,i=(e+v)%y,a=(e+y-v)%y,l=s(c(o(S[i],S[a]),o(S[n],S[r]))),[u,d,f]=S[e];b.set([(u-(w+C)/2)*D,(d-(T+E)/2)*D,f*D,...l],e*6),x.set([e,n,i,n,(n+v)%y,i],e*6)}return{vertices:b,indices:x}}(e,C),p=b.createVertexArray(),m=b.createBuffer(),h=b.createBuffer();b.bindVertexArray(p),b.bindBuffer(b.ARRAY_BUFFER,m),b.bufferData(b.ARRAY_BUFFER,d,b.STATIC_DRAW);for(let e=0;e<2;e++)b.enableVertexAttribArray(e),b.vertexAttribPointer(e,3,b.FLOAT,!1,24,e*12);b.bindBuffer(b.ELEMENT_ARRAY_BUFFER,h),b.bufferData(b.ELEMENT_ARRAY_BUFFER,f,b.STATIC_DRAW),r={vao:p,points:m,faces:h,length:f.length},F.set(e,r)}return b.bindVertexArray(r.vao),r.length}(f?2:W);b.uniform3f(j,L*.27+(f?-1.1+m*2.15:m*2.65),R*.22+(f?m*1.2:m*.69),f?m*1.8-.9:m*1.7+g*.48),b.uniform2f(te,L,R),b.uniform1f(ee,f?6.8-m*1.25:6-m*1.46),b.uniform1f(P,f?.2:g+m*.27),b.uniform1f(N,f?1:1-g*.18),v.style.transform=`translate3d(${L*1.5}%,${-R*1.5}%,0) scale(${f?1.14+m*.17:1.26+m*.58})`,b.drawElements(b.TRIANGLES,y,b.UNSIGNED_SHORT,0),b.bindVertexArray(null),b.useProgram(w),b.uniform2f(T,L,R),b.uniform1f(E,m),b.enable(b.BLEND),b.blendFuncSeparate(b.SRC_ALPHA,b.ONE_MINUS_SRC_ALPHA,b.ONE,b.ONE_MINUS_SRC_ALPHA),b.drawArrays(b.POINTS,0,C?36:84),b.disable(b.BLEND),b.useProgram(k),v.style.opacity=String(1-g**6),I.classList.add(`live`),(Math.abs(z-L)+Math.abs(B-R)>.001||h<1)&&X()}let Z=new IntersectionObserver(e=>{for(let t of e){let e=t.target;t.isIntersecting?Y.add(e):Y.delete(e)}let t=Y.values().next().value??null;I!==t&&(I?.classList.remove(`live`),I=t,G=!0,I?(I.append(v),X()):v.remove())}),Q=new ResizeObserver(()=>{G=!0,X()});for(let e of[g,_])Z.observe(e),Q.observe(e);function $(){clearTimeout(q),cancelAnimationFrame(V),Z.disconnect(),Q.disconnect(),I?.classList.remove(`live`),I=null,v.remove(),F.forEach(({vao:e,points:t,faces:n})=>{b.deleteVertexArray(e),b.deleteBuffer(t),b.deleteBuffer(n)}),b.deleteProgram(k),b.deleteProgram(w),r.render=r.swap=()=>{}}r.render=X,r.swap=()=>{U=performance.now(),X()},document.addEventListener(`pointermove`,e=>{I&&e.pointerType===`mouse`&&(z=e.clientX/innerWidth*2-1,B=1-e.clientY/innerHeight*2,X())},{signal:h,passive:!0}),document.addEventListener(`pointerleave`,()=>{z=B=0,X()},{signal:h}),document.addEventListener(`visibilitychange`,X,{signal:h}),v.addEventListener(`webglcontextlost`,$,{once:!0,signal:h}),h.addEventListener(`abort`,$,{once:!0})}export{h as sculpture};