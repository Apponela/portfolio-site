import{t as e}from"./gl.CRzEQu8Z.js";var{sin:t,cos:n,hypot:r,PI:i}=Math,a=[[.235,.08,.29,.8,.82,1],[.45,.2,.64,1,.54,2],[.62,.6,-.6,1.16,.42,2]];function o(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function s([e,t,n]){let i=r(e,t,n);return[e/i,t/i,n/i]}function c([e,t,n],[r,i,a]){return[t*a-n*i,n*r-e*a,e*i-t*r]}function l(e,r){return e===1?[2.6*n(r),1.44*t(2*r),1.16*t(r)]:e===2?[2.25*n(r),2.25*t(r),.66*t(3*r)]:[t(r)+2*t(2*r),n(r)-2*n(2*r),-1.13*t(3*r)]}function u([e,r,i],a){return[e*n(a)-r*t(a),e*t(a)+r*n(a),i]}function d(e,r,d=!1){let[f,p,m,h,g,_]=a[e],v=d?144:r?192:320,y=d?40:r?64:96,b=v*y,x=new Float32Array(b*6),S=new Uint16Array(b*6),C=[],w=10,T=-10,E=-10,D=10;for(let r=0;r<v;r++){let a=r*2*i/v,d=l(e,a),b=s(o(l(e,a+.004),l(e,a-.004))),x=s(c(b,[0,0,1])),S=c(b,x),O=a*_+.45*t(3*a+.5);for(let e=0;e<y;e++){let r=e*2*i/y,o=h*(1+.09*n(3*a+1))*(1-.067*n(4*r)),s=o*(n(r)*n(O)-t(r)*g*t(O)),c=o*(n(r)*t(O)+t(r)*g*n(O)),l=e=>d[e]+x[e]*s+S[e]*c,[_,v,b]=u([l(0),l(1),l(2)],p),k=u([_,v*n(f)-b*t(f),b*n(f)+v*t(f)],m);w=Math.min(w,k[0]),T=Math.max(T,k[0]),E=Math.max(E,k[1]),D=Math.min(D,k[1]),C.push(k)}}let O=1.84/Math.max(T-w,E-D);for(let e=0;e<b;e++){let t=e%y,n=e-t+(t+1)%y,r=e-t+(t+y-1)%y,i=(e+y)%b,a=(e+b-y)%b,l=s(c(o(C[i],C[a]),o(C[n],C[r]))),[u,d,f]=C[e];x.set([(u-(T+w)/2)*O,(d-(E+D)/2)*O,f*O,...l],e*6),S.set([e,n,i,n,(n+y)%b,i],e*6)}return{vertices:x,indices:S}}var f=`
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
}`,p=`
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
}`;function m(t,n){let r=document.querySelector(`.depth`),i=document.querySelector(`.about-art`),a=document.createElement(`canvas`),o=matchMedia(`(pointer:coarse)`).matches,s=a.getContext(`webgl2`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!s)return;let c=s.getExtension(`WEBGL_debug_renderer_info`),l=!!c&&/swiftshader|llvmpipe|software/i.test(s.getParameter(c.UNMASKED_RENDERER_WEBGL)),u=t.lite||o||l,m=function(e){if(e.getParameter(e.SAMPLES)>1)return null;let t=Array.from(e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA8,e.SAMPLES)),n=Array.from(e.getInternalformatParameter(e.RENDERBUFFER,e.DEPTH_COMPONENT16,e.SAMPLES)),r=Math.max(0,...t.filter(e=>e>1&&e<=4&&n.includes(e)));if(!r)return null;let i=e.createFramebuffer(),a=e.createRenderbuffer(),o=e.createRenderbuffer(),s=0,c=0,l=!1;return{bind(t,n){if(e.bindFramebuffer(e.FRAMEBUFFER,i),s!==t||c!==n){s=t,c=n;for(let[i,s,c]of[[a,e.RGBA8,e.COLOR_ATTACHMENT0],[o,e.DEPTH_COMPONENT16,e.DEPTH_ATTACHMENT]])e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorageMultisample(e.RENDERBUFFER,r,s,t,n),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,i);e.bindRenderbuffer(e.RENDERBUFFER,null),l=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE}l||e.bindFramebuffer(e.FRAMEBUFFER,null)},resolve(){l&&(e.bindFramebuffer(e.READ_FRAMEBUFFER,i),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.blitFramebuffer(0,0,s,c,0,0,s,c,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null))},dispose(){e.deleteFramebuffer(i),e.deleteRenderbuffer(a),e.deleteRenderbuffer(o)}}}(s),h=Math.min(s.getParameter(s.MAX_RENDERBUFFER_SIZE),...s.getParameter(s.MAX_VIEWPORT_DIMS)),g=e(s,f,p),_=e=>s.getUniformLocation(g,e),v=_(`angles`),y=_(`aspect`),b=_(`camera`),x=_(`pointer`),S=_(`size`),C=_(`wave`);s.enable(s.DEPTH_TEST),s.enable(s.CULL_FACE);let w=new Map,T=null,E=0,D=0,O=0,k=0,A=0,j=0,M=0,N=t.index,P=0,F=!0,I=!1,L=0,R=u,z=new Set;function B(){!A&&T&&!document.hidden&&!n.aborted&&(A=requestAnimationFrame(V))}function V(e){if(A=0,!T||document.hidden||!s||s.isContextLost())return;let n=e-j;j=e,n>32&&n<130&&++P>=5&&(R=!0),R&&n<140&&(I||(I=!0,F=!0),clearTimeout(L),L=window.setTimeout(()=>{I=!1,F=!0,j=0,B()},165));let r=T===i,o=r?t.bio:t.hero,c=r?1.14+o*.17:1.26+o*.58,f=T.getBoundingClientRect();if(!f.width||!f.height)return;let[p,g]=function(e,t,n,r,i,a,o){let s=Math.min(Math.max(1,n),r?1.5:2,Math.sqrt((i?896**2:r?2*1024**2:4*1024**2)*(a?i?.25:.5:1)/(e*t)),Math.min(o,i?a?400:2048:4096)/Math.max(e,t));return[Math.max(1,Math.floor(e*s)),Math.max(1,Math.floor(t*s))]}(f.width*c,f.height*c,devicePixelRatio,u,l,I,h);if((Math.abs(a.width-p)>2||Math.abs(a.height-g)>2)&&(a.width=p,a.height=g,s.viewport(0,0,a.width,a.height),F=!0),F){F=!1;let e=T.clientWidth,t=T.clientHeight;s.uniform2f(y,Math.min(1,t/e),Math.min(1,e/t))}let _=1-Math.exp(-Math.min(n,50)/115);E+=(O-E)*_,D+=(k-D)*_;let z=M?Math.min(1,Math.max(0,(e-M)/480)):1,V=Math.sin(Math.PI*z);z>=.5&&(N=t.index),m?.bind(a.width,a.height),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT);let H=function(e){let t=w.get(e);if(!t){let{vertices:n,indices:r}=d(e,u,l),i=s.createVertexArray(),a=s.createBuffer(),o=s.createBuffer();s.bindVertexArray(i),s.bindBuffer(s.ARRAY_BUFFER,a),s.bufferData(s.ARRAY_BUFFER,n,s.STATIC_DRAW);for(let e=0;e<2;e++)s.enableVertexAttribArray(e),s.vertexAttribPointer(e,3,s.FLOAT,!1,24,e*12);s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,o),s.bufferData(s.ELEMENT_ARRAY_BUFFER,r,s.STATIC_DRAW),t={vao:i,points:a,faces:o,length:r.length},w.set(e,t)}return s.bindVertexArray(t.vao),t.length}(r?2:N);s.uniform3f(v,E*.27+(r?-1.1+o*2.15:o*2.65),D*.22+(r?o*1.2:o*.69),r?o*1.8-.9:o*1.7+V*.48),s.uniform2f(x,E,D),s.uniform1f(b,r?6.8-o*1.25:6-o*1.46),s.uniform1f(C,r?.2:V+o*.27),s.uniform1f(S,r?1:1-V*.18),a.style.transform=`translate3d(${E*1.5}%,${-D*1.5}%,0) scale(${c})`,s.drawElements(s.TRIANGLES,H,s.UNSIGNED_SHORT,0),m?.resolve(),s.bindVertexArray(null),a.style.opacity=String(1-V**6),T.classList.add(`live`),(Math.abs(O-E)+Math.abs(k-D)>.001||z<1)&&B()}let H=new IntersectionObserver(e=>{for(let t of e){let e=t.target;t.isIntersecting?z.add(e):z.delete(e)}let t=z.values().next().value??null;T!==t&&(T?.classList.remove(`live`),T=t,F=!0,T?(T.append(a),B()):a.remove())}),U=new ResizeObserver(()=>{F=!0,B()}),W=new MutationObserver(B);for(let e of[r,r.closest(`.stage`),i])W.observe(e,{attributes:!0,attributeFilter:[`style`]});for(let e of[r,i])H.observe(e),U.observe(e);t.render=B,t.swap=()=>{M=performance.now(),B()},document.addEventListener(`pointermove`,e=>{T&&e.pointerType===`mouse`&&(O=e.clientX/innerWidth*2-1,k=1-e.clientY/innerHeight*2,B())},{signal:n,passive:!0}),document.addEventListener(`pointerleave`,()=>{O=k=0,B()},{signal:n}),document.addEventListener(`visibilitychange`,B,{signal:n}),window.addEventListener(`resize`,B,{signal:n,passive:!0}),window.visualViewport?.addEventListener(`resize`,B,{signal:n,passive:!0}),r.closest(`.sculpture`)?.addEventListener(`animationend`,B,{signal:n});let G;function K(){G?.removeEventListener(`change`,q),G=matchMedia(`(resolution: ${devicePixelRatio}dppx)`),G.addEventListener(`change`,q,{once:!0})}function q(){K(),B()}function J(){clearTimeout(L),cancelAnimationFrame(A),H.disconnect(),U.disconnect(),W.disconnect(),G.removeEventListener(`change`,q),T?.classList.remove(`live`),T=null,a.remove(),w.forEach(({vao:e,points:t,faces:n})=>{s.deleteVertexArray(e),s.deleteBuffer(t),s.deleteBuffer(n)}),s.deleteProgram(g),m?.dispose(),t.render=t.swap=()=>{}}K(),a.addEventListener(`webglcontextlost`,J,{once:!0,signal:n}),n.addEventListener(`abort`,J,{once:!0})}export{m as sculpture};