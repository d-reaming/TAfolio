// Baked sky for the portfolio cover. Coordinates increase downwards.
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3 += dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float fbm(vec2 p){
  float n=0.,amp=.53;
  for(int j=0;j<7;j++){
    n+=amp*noise(p);
    p=mat2(1.8,1.0,-1.0,1.8)*p+vec2(.37,5.5);
    amp*=.47;
  }
  return n;
}
float ridge(float x, float seed) {
  float f=0.,a=.49;
  for(int j=0;j<10;j++){
    f+=a*(1.-abs(noise(vec2(x,seed))*2.-1.));
    x=x*2.15+1.8;
    a*=.53;
  }
  return f;
}
float stars(vec2 p,float density,float size,float cutoff,float seed) {
  vec2 cell=floor(p*density);
  float strength=hash(cell+seed);
  vec2 d=fract(p*density)-.12-.76*vec2(hash(cell+seed+1.),hash(cell+seed+9.3));
  d/=density*size*(.38+.72*hash(cell+seed+3.));
  float r=dot(d,d);
  return (exp(-r*1.8)+.095*exp(-.18*r))*smoothstep(cutoff,1.,strength);
}
vec3 sky(vec2 uv) {
  const float horizon=.734;
  float h=max(horizon-uv.y,0.);
  float x=(uv.x-.5)*aspect;
  vec2 p=vec2(x,h);
  float center=exp(-x*x*1.9);
  float spread=abs(uv.x-.5)*2.;
  vec3 deep=vec3(.027,.048,.127);
  vec3 high=vec3(.074,.112,.238);
  vec3 mid=vec3(.19,.277,.456);
  vec3 col=mix(high,deep,smoothstep(.21,.86,h));
  col+=vec3(.018,.052,.105)*exp(-abs(x)*1.7)*smoothstep(.07,.65,h);
  col=mix(col,mid,exp(-h*6.35));
  col+=vec3(.11,.12,.14)*exp(-h*5.);
  col+=vec3(.12,.04,.035)*exp(-h*10.);
  col+=vec3(.50,.29,.06)*exp(-h*18.)*center;
  col+=vec3(.26,.225,.12)*exp(-h*51.)*center;
  col+=vec3(.16,.12,.07)*exp(-h*62.)*exp(-abs(x)*14.);

  // Large cloud shadows and distant star dust
  vec2 q=p*vec2(2.1,3.);
  float f=fbm(q+1.6*fbm(q*.95));
  float n=fbm(p*vec2(3.2,5.9)+vec2(7.13,.1)+1.2*f);
  float neb=exp(-2.7*abs((h-.58)-x*.45-.35*(f-.5)));
  float dust=fbm(p*vec2(11.2,20.)+n*2.8);
  float milky=smoothstep(.36,.75,n*.6+.25*f+.25*dust);
  col+=vec3(.078,.121,.168)*(milky*.95+dust*.22)*neb*(.43+.57*spread);
  col+=vec3(.034,.034,.066)*(f-.46);
  float sparkle=stars(p,29.,.00145,.85,1.)+
    .63*stars(p,54.,.00102,.81,12.)+
    .35*stars(p,91.,.00084,.75,7.)+
    .46*stars(p,185.,.00068,.64,5.)*(milky*neb+.15);
  col+=vec3(1.,.918,.755)*sparkle*smoothstep(.046,.29,h);
  float cluster=exp(-pow(abs(h-.33+.63*x+.13*(f-.5)),2.)*10.);
  col+=vec3(.23,.37,.54)*stars(p,172.,.00081,.61,24.)*cluster*smoothstep(.09,.3,h);
  // Wisps at the horizon
  vec2 c=vec2(x*2.8+3.5,h*24.);
  float cloud=fbm(c+vec2(1.,.5)*f);
  float cloud2=fbm(c*vec2(1.75,2.6)+cloud*.7);
  float clouds=smoothstep(.41,.78,.72*cloud+.41*cloud2);
  col=mix(col,vec3(.124,.172,.294)+vec3(.1,.066,.026)*center,clouds*exp(-7.8*h)*.83);
  col+=vec3(.20,.123,.085)*smoothstep(.55,.86,cloud2)*exp(-13.*h);
  col+=vec3(.206,.145,.078)*exp(-h*60.)*center;
  // Layered ridgelines fade into the bright inlet
  for(int j=0;j<6;j++) {
    float layer=float(j)/5.;
    float span=spread+.07*sin(x*4.)-.036*(1.-layer);
    float flank=pow(max(0.,(span-layer*.64)/(1.-layer*.64)),1.5);
    float grain=ridge(x*3.2+2.5*layer+5.,18.1+12.*layer);
    float peak=flank*(.094+grain*.19)*(1.18-.36*layer);
    float rough=.11*(grain-.45)+.014*(noise(p*14.)-.5);
    float level=peak+rough+.009-.036*layer;
    level*=.76+.22*smoothstep(.3,1.8,aspect);
    level+=layer*.023*(1.-spread);
    level*=smoothstep(.075+.055*layer,.32+.13*layer,spread);
    float contour=smoothstep(h-.00075,h+.00075,level);
    vec3 tone=mix(vec3(.305,.366,.50),vec3(.026,.047,.106),pow(layer,.72));
    tone+=vec3(.27,.123,.05)*center*pow(1.-layer,2.);
    tone+=vec3(.045,.065,.09)*exp(-h*20.)*(1.-layer);
    tone+=.017*(grain-.5);
    tone+=.17*vec3(.73,.73,.95)*exp(-37.*h)*(1.-.65*layer);
    tone+=vec3(.016,.022,.031)*(f+cloud*.78);
    col=mix(col,tone,contour*smoothstep(.00001,.0002,level));
  }
  col+=vec3(.08,.095,.135)*exp(-h*75.)*(1.-spread);
  col=mix(col,vec3(.976,.704,.458),.58*exp(-h*48.-abs(x)*5.));
  col+=vec3(.75,.46,.26)*exp(-h*148.-abs(x)*14.);
  col+=vec3(.32,.18,.13)*exp(-h*52.-abs(x)*5.);
  col*=1.-.21*smoothstep(.46,1.3,spread);
  col+=.016*(hash(uv*3712.)-.5);
  return max(vec3(.0),col);
}
