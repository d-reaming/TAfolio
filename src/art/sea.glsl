// Perspective water. The horizon and shoreline are fixed in the cover texture.
float waveHash(vec2 p) {
  vec3 v=fract(p.xyx * vec3(.1031,.103,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float ripple(vec2 p) {
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(waveHash(i),waveHash(i+vec2(1,0)),f.x),
    mix(waveHash(i+vec2(0,1)),waveHash(i+1.),f.x),f.y)-.5;
}
vec3 sea(vec2 uv, float time) {
  float depth=clamp((uv.y-.734)/.266,0.,1.);
  float x=(uv.x-.5)*aspect;
  float d=depth+.125;
  vec2 pos=vec2(x*5.,5.5)/d;
  vec2 wind=vec2(.27,-.26)*time;
  float swell=ripple(pos*.57+wind*.42);
  float r=ripple(pos*vec2(1.5,2.75)+wind+swell*1.6);
  float s=ripple(pos*vec2(3.3,6.5)-wind*1.33+r*1.3);
  float t=ripple(pos*vec2(7.4,13.4)+wind*1.48+s*1.5);
  float normal=swell*.17+r*.46+s*.23+t*.14;
  float slope=normal*2.55;
  float radial=abs(x+(r*.25+s*.16+t*.14)*d);
  float lift=max(0.,depth-.43*slope);
  vec3 water=mix(vec3(.068,.095,.179),vec3(.15,.217,.355),exp(-lift*3.7));
  water+=vec3(.047,.075,.105)*slope;
  water+=vec3(.19,.109,.061)*exp(-lift*4.5-abs(x)*4.8);
  water+=vec3(.11,.085,.075)*exp(-depth*8.3-abs(x)*2.1);
  water+=vec3(.50,.284,.097)*exp(-radial*12.5-depth*3.1)*max(0.,.91+slope);
  float shine=exp(-radial*41./(d+.59))*smoothstep(-.03,.67,slope);
  water+=vec3(1.94,1.33,.68)*shine*exp(-depth*1.54);
  water+=vec3(.34,.39,.5)*max(0.,slope-.52)*max(0.,t+.45);
  water*=1.-.48*smoothstep(.0,.98,abs(x))*(1.-depth);
  water*=1.-.41*smoothstep(.15,1.1,depth);
  water=mix(water,vec3(.28,.327,.42)+vec3(.66,.345,.18)*exp(-abs(x)*12.),exp(-depth*55.)*(1.-smoothstep(.05,.73,abs(x))));
  water+=vec3(.23,.11,.045)*exp(-abs(x)*6.7-depth*26.);
  water+=vec3(.79,.54,.16)*exp(-abs(x)*42.-depth*3.5)*smoothstep(-.09,.32,slope);
  water+=.011*waveHash(uv*1200.);
  return max(water,vec3(.016,.033,.065));
}
