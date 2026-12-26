import*as o from"three";export const disco={uBall:{value:new o.Vector3(345,188,-300)},uSpin:{value:0},uParty:{value:0},uBeat:{value:0},uMan:{value:new o.Vector3}},DISCO=`uniform vec3 uBall,uMan;uniform float uSpin,uParty,uBeat;
  float dh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 spots(vec3 p){vec3 d=p-uBall;float l=length(d);d/=l;float e=asin(clamp(d.y,-1.,1.))/.185,r=floor(e),rc=(r+.5)*.185,n=max(3.,floor(cos(rc)*30.)),u=(atan(d.z,d.x)+uSpin*(mod(r,2.)<.5?1.:.82)+r*.7)/6.2831853*n,i=mod(floor(u),n);float h=dh(vec2(i,r)),k=dh(vec2(r,i+9.));
    vec2 q=vec2((fract(u)-.5)*6.2831853/n*cos(rc),(fract(e)-.5)*.185)-(vec2(h,k)-.5)*.05;float s=smoothstep(.058,.03,length(q))*step(.22,h);vec3 c=.5+.5*cos(6.2831853*(k*1.0+vec3(0.,.33,.67)));c=mix(c,vec3(1.,.95,.85),step(.8,k));return c*s*(.75+.45*uBeat)*(1.25/(1.+l*l*.0000045));}
  vec3 night(vec3 c,vec3 p){if(uParty<.002)return c*(1.-uDim);vec3 lit=c;c*=(1.-uDim)*mix(vec3(1.),vec3(.86,.74,1.3)*(1.+.12*uBeat),uParty);return c+spots(p)*uParty*(.07+lit*1.15);}
  vec3 pool(vec3 p){vec2 q=p.xz-uMan.xz;return vec3(1.,.93,.82)*uParty*1.7*smoothstep(92.,52.,length(q));}`;export function discoLit(n){const r=new Set;n.traverse(c=>{for(const e of[c.material].flat()){if(e?.isShaderMaterial&&!e.userData.disco&&/varying vec3[^;]*\bvW\b/.test(e.fragmentShader)&&e.fragmentShader.includes("#include <colorspace_fragment>")){e.userData.disco=!0,Object.assign(e.uniforms,disco),e.fragmentShader=e.fragmentShader.replace("void main(){",`${DISCO}
void main(){`).replace("#include <colorspace_fragment>",`float face=1.;
#ifdef HEADM
face=.42;
#endif
if(uParty>.002)gl_FragColor.rgb+=face*spots(vW)*uParty*(.05+gl_FragColor.rgb*1.5)*(.45+.55*smoothstep(-.1,.5,dot(normalize(vN),normalize(uBall-vW))));
if(uParty>.002){vec3 dv=normalize(cameraPosition-vW),dn=normalize(vN);float e=pow(1.-clamp(abs(dot(dn,dv)),0.,1.),2.4),sd=dot(dn,normalize(cross(vec3(0.,1.,0.),dv)));gl_FragColor.rgb+=uParty*e*(.8+.35*uBeat)*(smoothstep(.15,.8,sd)*vec3(.05,.32,1.)+smoothstep(.15,.8,-sd)*vec3(1.,.06,.42));}
#include <colorspace_fragment>`),e.needsUpdate=!0;continue}if(!e||r.has(e)||e.userData.disco||!(e.isMeshStandardMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial))continue;r.add(e),e.userData.disco=!0;const i=e.onBeforeCompile?.bind(e),t=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(a,l)=>{i?.(a,l),Object.assign(a.uniforms,disco,{uDim:{value:0}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDw;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 dw=vec4(transformed,1.);
#ifdef USE_INSTANCING
dw=instanceMatrix*dw;
#endif
vDw=(modelMatrix*dw).xyz;}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDw;uniform float uDim;
${DISCO}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(uParty>.002){vec3 dl=normalize((viewMatrix*vec4(uBall,1.)).xyz+vViewPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*spots(vDw)*uParty*1.5*smoothstep(-.1,.5,dot(normal,dl));}`)},e.customProgramCacheKey=()=>(t?t():"")+"|disco",e.needsUpdate=!0}})}
