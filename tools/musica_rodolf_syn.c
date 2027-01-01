// eventos: tipo t dur midi vel pan p1   ->  wav float estereo
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define SR 44100
typedef float F; static F *B[8]; static long N; // 0/1 seco, 2/3 reverb, 4/5 guitarra, 6/7 livre
static unsigned rs=1; static F rnd(){rs=rs*1664525u+1013904223u;return (rs>>8)/8388608.f-1;}
static F saw(F*p,F d){*p+=d;if(*p>=1)*p-=1;F x=*p,v=2*x-1;if(x<d){x/=d;v-=x+x-x*x-1;}else if(x>1-d){x=(x-1)/d;v-=x*x+x+x+1;}return v;}
typedef struct{F a,b;}V; // svf
static F svf(V*s,F x,F fc,F q,int m){F g=tanf(M_PI*fminf(fc,18000)/SR),k=1/q,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2,v3=x-s->b,v1=a1*s->a+a2*v3,v2=s->b+a2*s->a+a3*v3;s->a=2*v1-s->a;s->b=2*v2-s->b;return m==0?v2:m==1?v1*k:x-k*v1-v2;}
static void put(long i,F v,F pan,F wet){if(i<0||i>=N)return;F l=v*sqrtf(.5f*(1-pan)),r=v*sqrtf(.5f*(1+pan));B[0][i]+=l;B[1][i]+=r;B[2][i]+=l*wet;B[3][i]+=r*wet;}
static F env(F t,F d,F a,F r){F e=t<a?t/a:1;if(t>d)e*=fmaxf(0,1-(t-d)/r);return e;}
int main(int c,char**v){double dur=atof(v[3]);N=dur*SR;for(int i=0;i<8;i++)B[i]=calloc(N,4);FILE*f=fopen(v[1],"r");char k[16];double t0,du,m,ve,pan,p1;int id;
while(fscanf(f,"%15s %lf %lf %lf %lf %lf %lf %d",k,&t0,&du,&m,&ve,&pan,&p1,&id)==8){long s=t0*SR;F hz=440*pow(2,(m-69)/12);rs=id*7919u+(unsigned)(m*131)+1;
 if(!strcmp(k,"org")){F h[]={.5,1,2,3,4,6,8},a[]={.55,1,.7,.35,.4,.18,.14},ph[7];for(int j=0;j<7;j++)ph[j]=(rnd()+1)*3;long n=(du+.25)*SR;for(long i=0;i<n;i++){F t=i/(F)SR,x=0;for(int j=0;j<7;j++){ph[j]+=2*M_PI*hz*h[j]*(1+.0012*sin(5.6*t+j))/SR;x+=a[j]*sinf(ph[j]);}put(s+i,x*ve*.12*env(t,du,.03,.25),pan,.9);}}
 else if(!strcmp(k,"brs")||!strcmp(k,"str")||!strcmp(k,"cho")){int b=k[0]=='b',ch=k[0]=='c',U=b?4:6;F ph[6],dt[6],rel=b?.18:ch?.5:.12,at=b?.045:ch?.22:.02;V q={0},f1={0},f2={0},f3={0},hp={0};for(int j=0;j<U;j++){ph[j]=(rnd()+1)/2;dt[j]=pow(2,(j-(U-1)/2.)*(b?5:9)/1200/ (U/4.));}long n=(du+rel)*SR;
  for(long i=0;i<n;i++){F t=i/(F)SR,x=0,vb=1+(ch?.005:.0025)*sinf(2*M_PI*5.2*t)*fminf(1,t*2);for(int j=0;j<U;j++)x+=saw(ph+j,hz*dt[j]*vb/SR);x/=U;F e=env(t,du,at,rel);
   if(ch){F y=svf(&f1,x,680,5,1)*1.3+svf(&f2,x,1080,7,1)*.8+svf(&f3,x,2600,8,1)*.3+x*.04;x=y*1.7;}
   else{F fc=b?hz*1.5+ve*2600*(1-expf(-t*14))*(.55+.45*expf(-t*1.6)):p1+2200*expf(-t*9);x=svf(&q,x,fc,b?.9:.7,0);if(b)x=tanhf(x*1.8)*.7;}
   put(s+i,x*e*ve*(ch?.55:.42),pan,ch?1.1:.6);}}
 else if(!strcmp(k,"gtr")){ // p1: 1 abafada, 0 aberta; nas duas orelhas
  for(int o=0;o<2;o++){F iv[3]={0,7,12},ph[3];V q={0};for(int j=0;j<3;j++)ph[j]=(rnd()+1)/2;long n=(du+.03)*SR;F de=o?1.0022:.9985;for(long i=0;i<n;i++){long g=s+i+(o?300:0);if(g>=N)break;F t=i/(F)SR,x=0;for(int j=0;j<(p1>1?1:3);j++)x+=saw(ph+j,hz*de*powf(2,iv[j]/12)/SR)*(j?.6:1);F e=env(t,du,.002,.03)*(p1==1?expf(-t*13):expf(-t*.5));x=svf(&q,x,p1==1?900+2500*expf(-t*40):3800,.8,0);B[4+o][g]+=x*e*ve;}}}
 else if(!strcmp(k,"bas")){F p=0,p2=.3;V q={0};long n=(du+.03)*SR;for(long i=0;i<n;i++){F t=i/(F)SR,x=saw(&p,hz/SR)+.6*saw(&p2,hz*1.003/SR);x=svf(&q,x,500+1400*expf(-t*12),.8,0);x=tanhf(x*2)*.5+.5*sinf(2*M_PI*p);put(s+i,x*env(t,du,.004,.03)*ve*.4,0,.05);}}
 else if(!strcmp(k,"kck")){F p=0;long n=.35*SR;for(long i=0;i<n;i++){F t=i/(F)SR;p+=(46+130*expf(-t*45))/SR;put(s+i,(tanhf(1.8*sinf(2*M_PI*p))*expf(-t*11)+(t<.006?rnd()*.5*(1-t/.006):0))*ve*.75,0,.05);}}
 else if(!strcmp(k,"tim")||!strcmp(k,"tai")){int a=k[1]=='a';F p[5]={0},r[]={1,1.5,1.99,2.44,2.9},g[]={1,.5,.35,.2,.12};V q={0};long n=(a?1.6:2.2)*SR;for(long i=0;i<n;i++){F t=i/(F)SR,x=0;for(int j=0;j<5;j++){p[j]+=hz*r[j]*(1+(a?.6:.12)*expf(-t*28))/SR;x+=g[j]*sinf(2*M_PI*p[j])*expf(-t*(a?4.5:2.6)*(1+j*.7));}x+=svf(&q,rnd(),a?1400:900,1,0)*expf(-t*(a?45:60))*1.3;put(s+i,tanhf(x*1.2)*ve*.55,pan,.55);}}
 else if(!strcmp(k,"snr")){F p=0;V q={0};long n=.45*SR;for(long i=0;i<n;i++){F t=i/(F)SR;p+=(185+90*expf(-t*50))/SR;F z=svf(&q,rnd(),1300,.7,2);put(s+i,(sinf(2*M_PI*p)*expf(-t*24)*.8+z*expf(-t*p1)*.75)*ve*.6,pan,.35);}}
 else if(!strcmp(k,"hat")||!strcmp(k,"crs")){int cr=k[0]=='c';V q={0},q2={0};long n=(cr?2.8:.12)*SR;F fr[6]={2131,3179,4217,5333,6421,7873},p[6]={0};for(long i=0;i<n;i++){F t=i/(F)SR,x=rnd()*.8;for(int j=0;j<6;j++){p[j]+=fr[j]/SR;p[j]-=(int)p[j];x+=(p[j]>.5?.16:-.16);}x=svf(&q,x,cr?3200:7500,.7,2);x=svf(&q2,x,12500,.7,0);put(s+i,x*expf(-t*(cr?1.9:42))*ve*(cr?.3:.28),pan,.4);}}
 else if(!strcmp(k,"bel")){F r[]={.5,1,1.19,1.5,2,2.74,3.76},g[]={.5,1,.6,.35,.6,.3,.2},p[7]={0};long n=5*SR;for(long i=0;i<n;i++){F t=i/(F)SR,x=0;for(int j=0;j<7;j++){p[j]+=hz*r[j]/SR;x+=g[j]*sinf(2*M_PI*p[j])*expf(-t*(.7+j*.45));}put(s+i,x*ve*.2*fminf(1,t*500),pan,.9);}}
 else if(!strcmp(k,"swl")){V q={0};long n=du*SR;for(long i=0;i<n;i++){F u=i/(F)n;put(s+i,svf(&q,rnd(),600+7000*u*u,1.2,1)*u*u*ve*.35,0,.5);}}
 // instrumentos das músicas das escolhas e das rodadas (tools/musica_rodadas.py)
 else if(!strcmp(k,"plk")){ // corda dedilhada; p1: brilho, de 0 a 1
  double per=SR/hz-.5;int L=(int)per;F fr=per-L,*z=calloc(L+2,4),lp=0;for(int i=0;i<L+1;i++){lp+=(rnd()-lp)*(.15+.8*p1);z[i]=lp;}int w=0;F o1=0,ls=powf(.001,1/(hz*(5-2.5*fminf(1,hz/900))));V b={0};long n=(du+.12)*SR;
  for(long i=0;i<n;i++){F t=i/(F)SR,y0=z[w],y1=z[(w+1)%(L+1)],y=y1*(1-fr)+y0*fr;F q=(y+o1)*.5*ls;o1=y;z[w]=q;w=(w+1)%(L+1);F x=y+svf(&b,y,210,1,1)*.4;put(s+i,x*env(t,du,.001,.12)*ve*.9,pan,.5);}free(z);}
 else if(!strcmp(k,"epn")){F p=0;long n=(du+.25)*SR;for(long i=0;i<n;i++){F t=i/(F)SR;p+=hz/SR;F w=2*M_PI*p,x=sinf(w+ve*1.9*expf(-t*2.5)*sinf(w))+.12*sinf(14*w)*expf(-t*22);put(s+i,x*expf(-t*.9)*(1+.12*sinf(2*M_PI*4.5*t))*env(t,du,.004,.25)*ve*.3,pan,.45);}}
 else if(!strcmp(k,"mar")){F p=0;long n=.9*SR;for(long i=0;i<n;i++){F t=i/(F)SR;p+=hz/SR;F w=2*M_PI*p;put(s+i,(sinf(w)*expf(-t*6)+.4*sinf(3.93*w)*expf(-t*20)+.15*sinf(9.2*w)*expf(-t*45))*fminf(1,t*900)*ve*.5,pan,.5);}}
 else if(!strcmp(k,"blp")){F p=0,p2=.37;V q={0};long n=(du+.05)*SR;for(long i=0;i<n;i++){F t=i/(F)SR,d=hz*powf(2,(p1*expf(-t*22)+.18*sinf(2*M_PI*6*t)*fminf(1,t*4))/12)/SR,x=saw(&p,d)-saw(&p2,d);x=svf(&q,x,hz*1.3+2600*fabsf(sinf(2*M_PI*t*3.2+.4)),2.2,0);put(s+i,x*env(t,du,.006,.05)*ve*.3,pan,.35);}}
 else if(!strcmp(k,"bub")){F p=0;long n=du*SR;for(long i=0;i<n;i++){F u=i/(F)n;p+=hz*(1+p1*u*u)/SR;put(s+i,sinf(2*M_PI*p)*sinf(M_PI*u)*ve*.4,pan,.7);}}
 else if(!strcmp(k,"clp")){V q={0};long n=.3*SR;for(long i=0;i<n;i++){F t=i/(F)SR,e=t<.03?expf(-fmodf(t,.011)*260):expf(-(t-.03)*24);put(s+i,svf(&q,rnd(),1500,1.3,1)*e*ve*1.1,pan,.5);}}
 else if(!strcmp(k,"shk")){V q={0};long n=.11*SR;for(long i=0;i<n;i++){F t=i/(F)SR;put(s+i,svf(&q,rnd(),6500,.8,2)*(t<.025?t/.025:expf(-(t-.025)*55))*ve*.22,pan,.2);}}
 else if(!strcmp(k,"acc")){F ph[3]={.1,.5,.8},d[]={1,1.006,.5};V q={0},h={0};long n=(du+.06)*SR;for(long i=0;i<n;i++){F t=i/(F)SR,x=0;for(int j=0;j<3;j++)x+=saw(ph+j,hz*d[j]/SR)*(j==2?.5:1);x=svf(&q,x,2600,.8,0);x+=svf(&h,x,1100,1.5,1)*.6;put(s+i,x*env(t,du,.025,.06)*ve*.2,pan,.3);}} // sanfona
 else if(!strcmp(k,"the")){F p=0;V q={0};long n=(du+.12)*SR;for(long i=0;i<n;i++){F t=i/(F)SR;p+=hz*powf(2,(p1*expf(-t*11)+.35*sinf(2*M_PI*6.2*t)*fminf(1,t*3))/12)/SR;F w=2*M_PI*p,x=sinf(w)+.22*sinf(2*w)+.08*sinf(3*w);put(s+i,(x+svf(&q,rnd(),hz*2,3,1)*.02)*env(t,du,.07,.12)*ve*.3,pan,.9);}} // teremim; p1: de quantos semitons a nota vem escorregando
 else if(!strcmp(k,"flu")){F p=0;V q={0};long n=(du+.08)*SR;for(long i=0;i<n;i++){F t=i/(F)SR;p+=hz*powf(2,(p1*expf(-t*7)+.22*sinf(2*M_PI*5.3*t)*fminf(1,t*2.5))/12)/SR;F w=2*M_PI*p,x=sinf(w)+.3*sinf(2*w)+.1*sinf(3*w);put(s+i,(x+svf(&q,rnd(),hz*2,1.2,1)*(.1+.5*expf(-t*30)))*env(t,du,.035,.08)*ve*.3,pan,.5);}} // flauta; p1: desafino na entrada da nota
 else if(!strcmp(k,"vas")){V q={0};F p[14]={0},f[14],at[14];for(int j=0;j<14;j++){f[j]=hz*(1+(rnd()+1)*2.6);at[j]=j<5?0:(rnd()+1)*.22;}long n=.95*SR;for(long i=0;i<n;i++){F t=i/(F)SR,x=svf(&q,rnd(),2600,.8,2)*expf(-t*26)*1.1;for(int j=0;j<14;j++){F u=t-at[j];if(u<0)continue;p[j]+=f[j]/SR;x+=sinf(2*M_PI*p[j])*expf(-u*(j<5?16:30))*.28;}put(s+i,x*ve*.5,pan,.4);}} // vaso quebrando: o estouro e os cacos
 else if(!strcmp(k,"wah")){F p=0,p2=.3;V a={0},b={0},l={0};F f0=350+(rnd()+1)*130,f1=650+(rnd()+1)*220;long n=(du+.06)*SR;for(long i=0;i<n;i++){F t=i/(F)SR,u=fminf(1,t/du),o=sinf(M_PI*fminf(1,u*1.15));F d=hz*powf(2,p1*(1-u)/12)/SR,x=saw(&p,d)+.7*saw(&p2,d*1.004);F fc=f0+(f1-f0)*o;x=svf(&a,x,fc,4,1)*1.5+svf(&b,x,fc*2.1+300,5,1)*.7+svf(&l,x,300,.8,0)*.35;put(s+i,tanhf(x*1.4)*env(t,du,.02,.06)*ve*.5,pan,.3);}} // metal que fala; p1: a entonação, em semitons
 else fprintf(stderr,"? %s\n",k);}
 // guitarra: distorção e caixa
 for(int o=0;o<2;o++){V a={0},b={0},d={0},e={0};for(long i=0;i<N;i++){F x=svf(&a,B[4+o][i],110,.7,2);x=tanhf(x*5+.15)-.15;x=svf(&b,x,4300,.8,0);x+=svf(&d,x,140,1.2,1)*.5-svf(&e,x,800,1,1)*.35;x*=.27;B[o][i]+=x*.95;B[1-o][i]+=x*.1;B[2+o][i]+=x*.12;}}
 // reverb: 8 combs com abafador + 4 passa-tudo
 int cb[]={1557,1617,1491,1422,1277,1356,1188,1116},ap[]={225,556,441,341};F wt=atof(v[4]),fb=atof(v[5]);
 for(int o=0;o<2;o++){F*in=B[2+o];F*out=calloc(N,4);V hp={0};for(long i=0;i<N;i++)in[i]=svf(&hp,in[i],160,.7,2);for(int j=0;j<8;j++){int L=(cb[j]+o*23)*1.55;F*z=calloc(L,4),lp=0;int w=0;for(long i=0;i<N;i++){F y=z[w];lp=y*.7+lp*.3;z[w]=in[i]+lp*fb;w=(w+1)%L;out[i]+=y*.125;}free(z);}
  for(int j=0;j<4;j++){int L=ap[j]+o*23;F*z=calloc(L,4);int w=0;for(long i=0;i<N;i++){F y=z[w],x=out[i];out[i]=y-x;z[w]=x+y*.5;w=(w+1)%L;}free(z);}
  for(long i=0;i<N;i++)B[o][i]+=out[i]*wt;}
 // cola: compressor lento e limite suave
 V hp[2]={0},sh[2]={0};F g=1;F ga=atof(v[6]),br=atof(v[7]);FILE*w=fopen(v[2],"wb");for(long i=0;i<N;i++){F l=B[0][i]*ga,r=B[1][i]*ga;l=svf(hp,l,38,.7,2);r=svf(hp+1,r,38,.7,2);l+=svf(sh,l,2200,.7,2)*br;r+=svf(sh+1,r,2200,.7,2)*br;F p=fmaxf(fabsf(l),fabsf(r)),al=p>.6?powf(.6/p,.5):1;g+=(al-g)*(al<g?.01:.00012);l=tanhf(l*g*1.05);r=tanhf(r*g*1.05);F q[2]={l*.93,r*.93};fwrite(q,4,2,w);}
 fclose(w);return 0;}
