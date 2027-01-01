# Músicas provisórias das escolhas e dos chefes, por código. Uso, numa pasta vazia:
#   gcc -O3 -ffast-math -o syn <repo>/tools/musica_rodolf_syn.c -lm && python3 <repo>/tools/musica_rodadas.py [nomes]
# Cada uma imprime a duração do laço: ela vai em LACO, em src/ui/som.js.
import array,random,re,subprocess,sys
NT={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def n(s): m=re.match(r'([A-G])([#b]?)(\d)$',s); return NT[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def mel(s,comp=4):
    for bar in s.split('|'):
        v=[x.split(':') for x in bar.split()]; assert abs(sum(float(d) for _,d in v)-comp)<1e-6,bar
        for a,b in v: yield (None if a=='-' else n(a)),float(b)
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'m9':(0,3,7,10,14),'9':(0,4,7,10,14),'M7':(0,4,7,11),'m7b5':(0,3,6,10),'5':(0,7,12)}
def ch(c): m=re.match(r'([A-G][#b]?)(.*)$',c); return n(m[1]+'0')%12,Q[m[2]]
def at(pc,lo): return lo+(pc-lo)%12
def voz(c,lo,sem_baixo=False): r,q=ch(c); return sorted(at((r+i)%12,lo) for i in (q[1:] if sem_baixo else q))
class M:
    def __init__(s,bpm,bars,swing=0,comp=4): s.b=60/bpm; s.c=comp; s.L=bars*comp*s.b; s.e=[]; s.sw=swing; s.R=random.Random(7)
    def a(s,k,beat,d,m,v,pan=0,p=0,solto=.006):
        f=beat%1
        if s.sw and abs(f-.5)<.01: beat+=s.sw
        s.e.append((k,max(0,beat*s.b+s.R.uniform(0,solto)),d*s.b,m,v*s.R.uniform(.92,1.05),pan,p))
    def line(s,k,bar,txt,v,oct=0,pan=0,leg=.95,p=0,det=0,eco=0):
        t=bar*s.c
        for m,d in mel(txt,s.c):
            if m is not None:
                x=m+12*oct+(s.R.uniform(-det,det) if det else 0); s.a(k,t,d*leg,x,v,pan,p)
                if eco: s.a(k,t+.75,d*leg,x,v*eco,-pan or .5,p); s.a(k,t+1.5,d*leg,x,v*eco*eco,pan,p)
            t+=d
    def out(s,name,wet,fb,gain,br,tras=()): # tras: trechos (compasso inicial, final) tocados de trás para frente
        with open(name+'.txt','w') as f:
            for c in range(3):
                for z,e in enumerate(s.e):
                    t=e[1]+c*s.L
                    if t<2*s.L+2: f.write('%s %.5f %.5f %g %g %g %g %d\n'%(e[0],t,*e[2:],z))
        subprocess.run(['./syn',name+'.txt',name+'.raw',str(2*s.L+2),str(wet),str(fb),str(gain),str(br)],check=True)
        if tras:
            d=array.array('f',open(name+'.raw','rb').read()); w=s.c*s.b
            for a,b in tras:
                i,j=(round((s.L+z*w)*44100) for z in (a,b)); N=j-i; q=d[2*i:2*j]; e=array.array('f',bytes(len(q)*4)); e[0::2]=q[0::2][::-1]; e[1::2]=q[1::2][::-1]
                for k in range(260): # emenda sem estalo
                    for c in (0,1): e[2*k+c]*=k/260; e[2*(N-1-k)+c]*=k/260; d[2*(i-1-k)+c]*=k/260; d[2*(j+k)+c]*=k/260
                d[2*i:2*j]=e
            open(name+'.raw','wb').write(d.tobytes())
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','2','-ss',str(s.L),'-i',name+'.raw','-t',str(s.L+.6),'-af','afade=t=in:d=0.004','-c:a','libmp3lame','-b:a','112k',name+'.mp3'],check=True)
        print(name,round(s.L,6))

def escolhas(): # Planejando a próxima missão: piano elétrico, baixo dedilhado e marimba, com balanço.
    x=M(92,32,.13); A='Dm9 G9 Dm9 G9 BbM7 A7 Dm9 A7'; B='Gm9 C9 FM7 BbM7 Em7b5 A7 Dm9 A7'
    for i,c in enumerate(f'{A} {A} {B} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],38)
        for j,m in enumerate(voz(c,53,True)):
            for q,d,v in ((0,1.3,.5),(1.5,.9,.36))+(((3.5,.4,.3),) if i%2 else ()): x.a('epn',t+q,d,m,v,(j-1.5)*.22)
        for q,m,v in ((0,r,.85),(1.5,r+7 if r<43 else r-5,.6),(2,r,.7),(3,at(ch(c)[0]+7,38),.6),(3.5,r+(1 if i%2 else -1),.45)): x.a('plk',t+q,.85 if q!=3.5 else .4,m-12 if m>47 else m,v,0,.25)
        x.a('kck',t,1,0,.42); x.a('kck',t+2.5,1,0,.3)
        if s: x.a('snr',t+1,1,0,.16,.1,30); x.a('snr',t+3,1,0,.2,.1,30)
        for q in range(8): x.a('shk',t+q/2,1,0,.8 if q%2 else .5,.35)
        if i%8==7: [x.a('mar',t+2+q/2,1,at(ch('A7')[0]+k,62),.35,.3) for q,k in enumerate((0,4,7,10))]
    TA='-:.5 A4:.5 C5:.5 D5:1 C5:.5 A4:1 | B4:1.5 A4:.5 G4:1 -:1 | -:.5 F4:.5 G4:.5 A4:1 G4:.5 F4:1 | E4:1.5 D4:.5 E4:1 -:1 | D4:.5 F4:.5 A4:1 Bb4:1 A4:1 | G4:1 E4:.5 C#4:.5 E4:1 G4:1 | F4:1.5 E4:.5 D4:2 | -:4'
    TB='D5:1.5 C5:.5 Bb4:1 A4:1 | G4:1 Bb4:1 E5:1.5 D5:.5 | C5:3 A4:1 | D5:1.5 C5:.5 A4:1 F4:1 | G4:1 Bb4:1 D5:1.5 C5:.5 | C#5:1 A4:1 E4:1 G4:1 | F4:2 A4:2 | -:4'
    x.line('mar',8,TA,.62,0,-.2,eco=.28); x.line('epn',16,TB,.62,0,.15,eco=.25); x.line('mar',16,TB,.3,1,-.3)
    x.line('mar',24,TA,.6,0,-.2,eco=.28); x.line('plk',24,TA,.45,0,.3,1,.5)
    x.out('musica_escolhas',.3,.78,.9,.35)

def ratos(): # Marcha real de porão: metais que não concordam na afinação, tuba e um trecho na ponta dos pés.
    x=M(108,32); A='C C G7 C F C G7 C'; B='Cm Cm G7 G7 Ab Fm G7 G7'
    T='C5:1.5 C5:.5 C5:1 G4:1 | E5:1.5 E5:.5 E5:1 C5:1 | D5:1 F5:.5 D5:.5 B4:1 G4:1 | C5:2 E5:1 -:1 | A5:1.5 G5:.5 F5:1 A5:1 | G5:1 E5:1 C5:1 E5:1 | D5:.5 E5:.5 F5:.5 D5:.5 B4:1 F#4:1 | C5:2 -:2'
    P='C4:.5 -:.5 Eb4:.5 -:.5 G4:.5 F#4:.5 G4:.5 -:.5 | C5:.5 B4:.5 C5:.5 -:.5 G4:.5 -:.5 Eb4:.5 -:.5 | B3:.5 -:.5 D4:.5 -:.5 G4:.5 F4:.5 D4:.5 -:.5 | G3:.5 B3:.5 D4:.5 F4:.5 G4:1 -:1 | Ab4:.5 -:.5 C5:.5 -:.5 Eb5:.5 D5:.5 C5:.5 -:.5 | F4:.5 Ab4:.5 C5:.5 Ab4:.5 F4:1 -:1 | G4:.5 F4:.5 D4:.5 B3:.5 G3:.5 B3:.5 D4:.5 F4:.5 | G4:1 -:3'
    for i,c in enumerate(f'{A} {A} {B} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],34); q5=at(ch(c)[0]+7,31)
        if s==2:
            x.a('plk',t,.5,r,.7,0,.3); x.a('plk',t+2,.5,q5,.6,0,.3)
            for q in (1,3): x.a('shk',t+q,1,0,.8,.3)
            if i%2: [x.a('bub',t+3+q*.25,.16,91+3*q,.28,.6-q*.5,.5) for q in range(3)]   # guinchos
            if i%8==7: [x.a('snr',t+2+q/4,1,0,.15+q*.05,.1,20) for q in range(8)]
            continue
        x.a('brs',t,.7,r+.12,.8); x.a('brs',t+2,.7,q5-.1,.75)                            # tuba
        for q in (1,3):
            for j,m in enumerate(voz(c,55)): x.a('brs',t+q,.35,m+x.R.uniform(-.18,.18),.32,(j-1)*.35)
        x.a('kck',t,1,0,.6); x.a('kck',t+2,1,0,.55)
        for q,v in ((1,.4),(1.5,.16),(1.75,.16),(3,.42),(3.25,.15),(3.5,.2),(3.75,.24)): x.a('snr',t+q,1,0,v*(1 if s else .6),.1,20)
        if i%8==0: x.a('crs',t,1,0,.6,.3); x.a('tim',t,1,36,.5)
        if s==3:
            for m in voz(c,60): x.a('cho',t,3.8,m,.3,(m%5-2)*.2)
            x.a('tai',t,1,33,.5); x.a('tai',t+2,1,33,.4)
        if i%8==7: [x.a('tim',t+2+q/4,1,43 if q%2 else 36,.25+q*.04,.1) for q in range(8)]
    x.line('brs',0,T,.7,-1,.2,.8,det=.16); x.line('brs',0,T,.4,0,-.25,.8,det=.2)
    x.line('brs',8,T,.75,0,.2,.8,det=.16); x.line('brs',8,T,.6,-1,-.25,.8,det=.2); x.line('blp',8,T,.15,1,.5,.7,1.5,.1)
    x.line('mar',16,P,.7,0,.1); x.line('plk',16,P,.7,-1,-.25,.9,.5)
    x.line('brs',24,T,.8,0,.2,.8,det=.16); x.line('brs',24,T,.65,-1,-.25,.8,det=.22); x.line('org',24,T,.22,0,0,.9,det=.1)
    x.out('musica_ratos',.34,.8,.85,.5)

def lobo(): # Emo: dedilhado triste, a banda entra, o refrão grita e tudo volta a ficar sozinho.
    x=M(140,48); V='Em Em CM7 CM7 G G D D'; C='Em C G D Em C G B'
    TV='B4:3 A4:1 | G4:2 E4:2 | E4:1 G4:1 B4:2 | A4:1 G4:3 | D5:3 B4:1 | A4:1 G4:1 D4:2 | F#4:3 G4:1 | A4:4'
    TC='E5:1.5 D5:.5 B4:2 | G4:1 B4:1 C5:1 D5:1 | D5:1.5 B4:.5 G4:2 | A4:1 B4:1 A4:2 | E5:1.5 D5:.5 B4:2 | C5:1 E5:1 G5:2 | G5:1 F#5:1 D5:2 | D#5:2 F#5:2'
    for i,c in enumerate(f'{V} {V} {V} {C} {C} {V}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],40); v=voz(c,55); arp=[r,v[0],v[1],v[2],v[1]+12 if i%2 else v[0]+12,v[2],v[1],v[0]]
        if s in(3,4):
            g=at(ch(c)[0],38)
            for q in range(8): x.a('gtr',t+q/2,.47,g,.6,0,0 if q in(0,3,6) else 1); x.a('bas',t+q/2,.45,g-12 if g>40 else g,1.3)
            for q in (0,1.5,2.5): x.a('kck',t+q,1,0,.85)
            for q in (1,3): x.a('snr',t+q,1,0,.85,0,13)
            for q in range(4): x.a('crs',t+q,1,0,.2,.35)
            for j,m in enumerate(voz(c,59)): x.a('cho',t,3.9,m,.24,(j-1)*.5)
        else:
            for q,m in enumerate(arp): x.a('plk',t+q/2,1.6,m,.62 if q%4==0 else .46,-.3 if q%2 else .25,.55,.012)
            if s in(1,2):
                x.a('hat',t+1,1,0,.4,.3); x.a('hat',t+3,1,0,.4,.3); x.a('kck',t,1,0,.5)
                if i%2: x.a('snr',t,1,0,.3,0,16)
            if s==2:
                for q in range(8): x.a('bas',t+q/2,.45,r-12 if r>40 else r,.4+(i%8)*.03); x.a('tai',t+q/2,1,33,.1+(i%8)*.05,-.2)
                if i%8==7: [x.a('snr',t+q/4,1,0,.15+q*.045,0,18) for q in range(16)]
            if s==5: [x.a('cho',t,3.9,m,.16,(j-1)*.5) for j,m in enumerate(voz(c,59))]
    for b in (24,32,40): x.a('crs',b*4,1,0,.8,-.3)
    x.line('plk',8,TV,.75,0,.1,1.3,.8,eco=.35); x.line('epn',16,TV,.5,0,.1,1,eco=.3); x.line('plk',16,TV,.6,0,-.1,1.3,.8)
    for b in (24,32): x.line('gtr',b,TC,.8,0,0,.97,2); x.line('str',b,TC,.75,0,.25,1,2600)
    x.line('str',32,TC,.5,1,-.3,1,2200)
    x.line('plk',40,TV,.55,0,.1,1.3,.6,eco=.4)
    x.out('musica_lobo',.36,.84,.75,.4)

def slime(): # Funk de esgoto: baixo que escorrega, bolhas e um sintetizador que só sabe dizer blub.
    x=M(104,32); E='Em7 Em7 Em7 A7 Em7 Em7 Em7 A7'; B='Am7 D9 Am7 D9 C7 C7 B7 B7'
    # (passo de semicolcheia, intervalo, duração em passos)
    RF=((0,0,2),(3,0,1),(4,12,1),(6,10,1),(7,7,1),(10,0,2),(12,3,1),(13,4,1),(14,7,1)); RG=((0,0,2),(3,0,1),(6,12,1),(8,0,1),(10,7,1),(11,10,1),(12,12,2),(15,-1,1))
    L='E4:.5 -:.25 G4:.25 -:.5 E4:.5 -:2 | -:2 A4:.25 Bb4:.25 A4:.25 G4:.25 E4:.5 -:.5 | E4:.5 -:.25 G4:.25 -:.5 B4:.5 -:.5 A4:.5 G4:.5 -:.5 | C#5:.5 B4:.25 A4:.25 G4:.5 A4:.5 -:2'
    LB='C5:1 A4:.5 C5:.5 E5:1 -:1 | D5:.5 C5:.5 A4:.5 F#4:.5 -:2 | C5:1 A4:.5 C5:.5 G5:1 E5:1 | F#5:.5 E5:.5 D5:.5 A4:.5 -:2 | G4:.5 Bb4:.5 C5:.5 E5:.5 G5:1 -:1 | E5:.5 C5:.5 Bb4:.5 G4:.5 -:2 | F#4:.5 A4:.5 B4:.5 D#5:.5 F#5:1 -:1 | B4:.5 -:.5 B4:.5 -:.5 B4:1 -:1'
    for i,c in enumerate(f'{E} {E} {B} {E}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],28)
        for q,iv,d in (RG if i%2 else RF): x.a('bas',t+q/4,d/4*.85,r+(iv if not(iv==4 and c=='Em7') else 5),2.3 if q%4==0 else 1.8)
        if s!=3 or i%8>3:
            for q in (0,1.75,2.5): x.a('kck',t+q,1,0,1 if q==0 else .8)
            for q in (1,3): x.a('snr',t+q,1,0,.55,0,20); x.a('clp',t+q,1,0,.4,.1)
            x.a('snr',t+2.25,1,0,.12,0,28)
        else:
            x.a('kck',t,1,0,.7); x.a('clp',t+3,1,0,.5,.1)
        for q in range(16): x.a('hat',t+q/4,1,0,.45 if q%4==2 else .22,.3)
        for q in (1.5,2.25,3.5) if s else (1.5,3.5):
            for j,m in enumerate(voz(c,59,True)): x.a('plk',t+q,.13,m,.42,-.4+j*.1,.9)
        for q in range(5 if s==3 else 2): x.a('bub',t+x.R.randrange(16)/4,x.R.uniform(.1,.22),x.R.choice((52,55,59,64,67,71)),.5,x.R.uniform(-.8,.8),x.R.uniform(.8,1.8))
        if i%8==7: [x.a('bub',t+2+q/4,.2,(40,43,45,47,52,55,57,59)[q],.6,-.7+q*.2,1.2) for q in range(8)]
        if i%8==0: x.a('crs',t,1,0,.4,.3)
    for b in (8,12,24,28): x.line('blp',b,L,.48,0,.1,.9,-5)
    x.line('blp',16,LB,.42,0,.1,.9,-4); x.line('mar',16,LB,.3,1,-.35)
    x.line('blp',24,L,.28,-1,-.3,.9,-7)
    x.out('musica_slime',.22,.72,.8,.4)

def goblins(): # Polca de trambiqueiro: sanfona, tuba e moedas. No fim sobe meio tom, como o preço.
    x=M(126,40); A='Am Am E7 Am Dm Am E7 Am'; B='C G7 G7 C F C E7 E7'
    TA='E5:.5 D#5:.5 E5:.5 C5:.5 A4:1 E4:1 | A4:.5 B4:.5 C5:.5 B4:.5 A4:2 | G#4:.5 B4:.5 D5:.5 F5:.5 E5:1 D5:1 | C5:.5 B4:.5 A4:1 -:2 | F5:.5 E5:.5 F5:.5 D5:.5 A4:1 D5:1 | E5:.5 D#5:.5 E5:.5 C5:.5 A4:1 C5:1 | B4:.5 C5:.5 B4:.5 G#4:.5 E4:1 G#4:1 | A4:1 E5:.5 E5:.5 A4:1 -:1'
    TB='G4:.5 C5:.5 E5:.5 G5:.5 E5:1 C5:1 | D5:.5 F5:.5 D5:.5 B4:.5 G4:2 | D5:.5 E5:.5 F5:.5 D5:.5 B4:1 D5:1 | E5:1 C5:1 G4:1 -:1 | A5:.5 G5:.5 F5:.5 G5:.5 A5:1 F5:1 | G5:.5 F5:.5 E5:.5 F5:.5 G5:1 E5:1 | D5:.5 E5:.5 D5:.5 B4:.5 G#4:1 B4:1 | E5:1 B4:.5 B4:.5 E5:1 -:1'
    for i,c in enumerate(f'{A} {B} {A} {B} {A}'.split()):
        t=i*4; s=i//8; u=s==4; r=at(ch(c)[0],33)+u; q5=at(ch(c)[0]+7,31)+u
        if s==2: # na ponta dos pés, contando o dinheiro dos outros
            x.a('plk',t,.4,r,.8,0,.3); x.a('plk',t+2,.4,q5,.7,0,.3)
            for q in (1,3): x.a('shk',t+q,1,0,.9,.3)
            for q in (1.5,3.5): x.a('epn',t+q,.5,96 if q<2 else 100,.36,.5)
            if i%2: x.a('epn',t+3.75,.5,103,.34,-.5)
            continue
        x.a('brs',t,.6,r,1.5); x.a('brs',t+2,.6,q5,1.4)
        for q in (1,3):
            for m in voz(c,55): x.a('acc',t+q,.3,m+u,.4,-.3)
        for q in (.5,1.5,2.5,3.5) if s in(1,3,4) else (1.5,3.5):
            for m in voz(c,55): x.a('plk',t+q,.15,m+u,.3,.4,.7)
        x.a('kck',t,1,0,.6); x.a('kck',t+2,1,0,.55)
        for q,v in ((1,.34),(3,.36),(3.5,.14)): x.a('snr',t+q,1,0,v,.1,24)
        for q in range(8): x.a('hat',t+q/2,1,0,.5 if q%2 else .3,.3)
        if i%8==0: x.a('crs',t,1,0,.5,.3)
        if i%8==7: [x.a('epn',t+2+q/4,.4,(88,91,95,100,95,100,103,107)[q],.25,-.6+q*.17) for q in range(8)]
    x.line('acc',0,TA,.9,0,.15,.85); x.line('acc',8,TB,.9,0,.15,.85); x.line('mar',8,TB,.35,1,-.3)
    x.line('plk',16,TA,.75,-1,-.15,.6,.6); x.line('mar',16,TA,.4,0,.3)
    x.line('acc',24,TB,.9,0,.15,.85); x.line('brs',24,TB,.45,-1,-.25,.8)
    x.line('acc',32,TA,.95,1/12,.15,.85); x.line('brs',32,TA,.5,-1+1/12,-.25,.8); x.line('mar',32,TA,.35,1+1/12,-.4)
    x.out('musica_goblins',.22,.74,.9,.45)

def esqueletos(): # Festa no cemitério: xilofone de costelas, baixo andante e ossos batendo no lugar da bateria.
    x=M(168,48,.1); A='Dm Dm A7 Dm Gm Dm A7 Dm'; B='F C7 F A7 Bb F A7 A7'
    TA='D5:.5 F5:.5 A5:.5 F5:.5 D5:1 -:1 | D5:.5 F5:.5 A5:.5 Bb5:.5 A5:1 -:1 | G5:.5 E5:.5 C#5:.5 E5:.5 A4:1 C#5:1 | D5:.5 -:.5 D5:.5 -:.5 D5:1 -:1 | G5:.5 Bb5:.5 G5:.5 D5:.5 Bb4:1 -:1 | F5:.5 A5:.5 F5:.5 D5:.5 A4:1 -:1 | C#5:.5 D5:.5 E5:.5 F5:.5 G5:.5 F5:.5 E5:.5 C#5:.5 | D5:1 A4:.5 A4:.5 D5:1 -:1'
    TB='C5:1.5 A4:.5 C5:1 F5:1 | E5:1.5 C5:.5 Bb4:2 | A4:1 C5:1 F5:1.5 G5:.5 | A5:2 E5:2 | D5:1.5 F5:.5 Bb5:2 | A5:1.5 F5:.5 C5:2 | C#5:1 E5:1 G5:1 E5:1 | A4:1 -:3'
    for i,c in enumerate(f'{A} {A} {B} {A} {B} {A}'.split()):
        t=i*4; s=i//8; rr,q=ch(c); r=at(rr,33)
        if s!=3:
            for k,m in enumerate((r,r+q[1],r+7,r+(9 if q[1]==4 else 10) if i%2 else r+q[1])): x.a('plk',t+k,.8,m,.95,0,.35)
        else: x.a('plk',t,.8,r,.9,0,.35)
        for k in (1,3): x.a('clp',t+k,1,0,.45 if s else .25,.1)
        x.a('kck',t,1,0,.65)
        if s: x.a('kck',t+2,1,0,.6); x.a('kck',t+3.5,1,0,.35)
        for k in range(12 if s==3 else 4): x.a('mar',t+x.R.randrange(16)/4,.1,x.R.choice((93,96,98,101)),x.R.uniform(.15,.4),x.R.uniform(-.8,.8))  # ossos
        if s in(1,2,4,5):
            for k in range(8): x.a('hat',t+k/2,1,0,.5 if k%2==0 else .3,.3)
            for k in ((.5,1.5,3.5) if i%2 else (.5,2.5)):
                for m in voz(c,57): x.a('brs' if s in(2,4) else 'org',t+k,.25,m,.34 if s in(2,4) else .5,-.35)
        if s==3 and i%2: [x.a('tai',t+2+k/2,1,(41,38,36,33)[k],.4,-.4+k*.25) for k in range(4)]
        if s==3 and i%4==0: x.a('cho',t,7.5,62,.2,-.3); x.a('cho',t,7.5,69,.2,.3)
        if i%8==0 and s: x.a('crs',t,1,0,.55,.3)
        if i%8==7: [x.a('mar',t+2+k/4,.1,(86,84,81,79,77,74,72,69)[k],.45,.7-k*.2) for k in range(8)]
    for b in (0,8,24,40): x.line('mar',b,TA,.85,0,-.1); x.line('mar',b,TA,.4,1,.2)
    x.line('org',8,TA,.35,0,.3,.6); x.line('brs',40,TA,.5,-1,.25,.7)
    for b in (16,32): x.line('brs',b,TB,.8,0,.15,.85); x.line('brs',b,TB,.5,-1,-.2,.85); x.line('mar',b,TB,.4,1,-.3)
    x.out('musica_esqueletos',.3,.8,.62,.5)

def cogumelo(): # Psicodélico: zumbido parado, cítara com eco, tudo um pouco derretido e fora do lugar.
    x=M(84,32); A='D C D C G Bb C D'
    TA='D4:1.5 E4:.5 F#4:1 A4:1 | G4:.5 F#4:.5 E4:1 C4:2 | D4:1 A4:1.5 C5:.5 B4:1 | A4:.5 G4:.5 E4:1 G4:2 | B4:1.5 A4:.5 G4:1 D5:1 | D5:.5 C5:.5 Bb4:1 F4:2 | E4:1 G4:1 C5:1 B4:.5 C5:.5 | A4:3 -:1'
    TB='A5:2 F#5:1 E5:1 | G5:2 E5:2 | F#5:1 A5:1 D5:2 | C5:1 E5:1 G5:2 | B5:2 A5:1 G5:1 | F5:1 D5:1 Bb4:2 | C5:1 E5:1 G5:1 B5:1 | A5:4'
    for i,c in enumerate(f'{A} {A} {A} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],33)
        for m,pn in ((38,-.3),(45,.3)): x.a('plk',t,3.6,m,.5,pn,1); x.a('plk',t+2.5,1.4,m+12,.26,-pn,1)            # zumbido
        for j,m in enumerate(voz(c,54)): # acorde que entorta: cada metade numa afinação
            for h in (0,2): x.a('org',t+h,2.1,m+(.14 if (h//2+j)%2 else -.12),.3,(-.7,.7,0)[j] if h else (.7,-.7,0)[j])
        if s:
            x.a('bas',t,1.3,r,1.1); x.a('bas',t+1.5,.4,r+12 if r<36 else r,.8); x.a('bas',t+2.5,1.3,r,1)
            x.a('kck',t,1,0,.7); x.a('kck',t+2.5,1,0,.55); x.a('snr',t+2,1,0,.3,.1,11)
            for q,m,v in ((.5,45,.22),(1,50,.34),(1.75,45,.2),(2.75,50,.25),(3,45,.3),(3.25,52,.2),(3.5,50,.34)): x.a('tai',t+q,1,m,v,-.35 if m==45 else .35)
            for q in range(8): x.a('shk',t+q/2,1,0,.7 if q%2 else .4,.5)
        if i%4==3: x.a('swl',t,4,0,.7)
        for q in range(2): x.a('bub',t+x.R.randrange(16)/4,x.R.uniform(.25,.6),x.R.choice((62,66,69,72,74,78)),.25,x.R.uniform(-.9,.9),x.R.choice((-.4,.7,1)))
        if s>1:
            for j,m in enumerate(voz(c,62)): x.a('cho',t,3.9,m+x.R.uniform(-.1,.1),.28,(j-1)*.7)
    x.line('plk',0,TA,1,0,0,1.2,1,eco=.45); x.line('plk',8,TA,1,0,0,1.2,1,eco=.45)
    x.line('epn',16,TB,.75,0,.2,1,eco=.45); x.line('blp',16,TB,.2,-1,-.3,.95,-2)
    x.line('plk',24,TA,1,0,0,1.2,1,eco=.45); x.line('blp',24,TB,.22,0,.3,.95,2,.06)
    x.out('musica_cogumelo',.5,.87,.75,.4)

def bruxa(): # Valsa torta de brejo: caixinha desafinada, caldeirão borbulhando e um compasso que tropeça.
    x=M(150,64,0,3); A='Em C F#m7b5 B7 Em Am B7 Em'; B='G D Am Em C Am B7 B7'
    TA='E5:1 G5:1 B5:1 | C6:2 B5:1 | A5:1 C5:1 F#5:1 | D#5:2 -:1 | B4:1 E5:1 G5:1 | A5:1.5 G5:.5 E5:1 | F#5:1 D#5:1 B4:1 | E5:2 -:1'
    TB='D5:2 G5:1 | F#5:1 A5:1 D5:1 | C5:2 E5:1 | B4:2 G4:1 | C5:1 E5:1 G5:1 | A5:2 E5:1 | D#5:1 F#5:1 A5:1 | B5:2 -:1'
    for i,c in enumerate(f'{A} {A} {B} {A} {B} {B} {A} {A}'.split()):
        t=i*3; s=i//8; r=at(ch(c)[0],33); torto=.22 if i%8==3 else 0
        x.a('plk',t,1.6,r,1,0,.3)
        if s>1 and s!=3: x.a('brs',t,.8,r,.9)
        for q in (1+torto,2+torto/2):
            for j,m in enumerate(voz(c,55)): x.a('acc' if s in(2,4,5,7) else 'plk',t+q,.4,m+x.R.uniform(-.07,.07),.42,(j-1)*.35,.5)
        if s and s!=3:
            x.a('kck',t,1,0,.45)
            for q in (1,2): x.a('snr',t+q+torto,1,0,.13,.1,26)
        for _ in range(2): x.a('bub',t+x.R.randrange(12)/4,x.R.uniform(.12,.3),x.R.choice((40,43,47,52,55)),.45,x.R.uniform(-.8,.8),x.R.uniform(.6,1.4))
        if s in(3,5,7):
            for j,m in enumerate(voz(c,60)): x.a('cho',t,2.9,m,.3,(j-1)*.5)
        if i%16==15: x.a('swl',t,3,0,.5)
        if i%16==0: x.a('bel',t,1,52,.5,-.2)
    x.line('mar',0,TA,.7,0,-.1,det=.1); x.line('epn',0,TA,.35,0,.2,det=.15)
    x.line('mar',8,TA,.75,0,-.1,det=.1); x.line('epn',8,TA,.4,1,.25,det=.15)
    x.line('acc',16,TB,.9,0,.15,.9); x.line('mar',16,TB,.35,1,-.3)
    x.line('epn',24,TA,.75,0,0,1,det=.18,eco=.35)
    x.line('acc',32,TB,.9,0,.15,.9); x.line('str',32,TB,.35,0,-.3,1,1800)
    x.line('str',40,TB,.6,0,.1,1,2200); x.line('cho',40,TB,.5,0,0,1); x.line('mar',40,TB,.4,1,-.3)
    x.line('mar',48,TA,.75,0,-.1,det=.1); x.line('brs',48,TA,.45,-1,.25,.8)
    x.line('acc',56,TA,.9,0,.15,.9); x.line('mar',56,TA,.5,1,-.25,det=.1); x.line('str',56,TA,.4,0,-.3,1,2000)
    x.out('musica_bruxa',.36,.83,.85,.5)

def troll(): # Pedágio: passos de pedra, metais graves, coro de ogro e o caixa registrando a moeda.
    x=M(96,32); A='D5 D5 D5 D5 D5 D5 D5 D5'; B='D5 F5 G5 A5 D5 Bb5 Cm D5'
    R1='D3:1 D3:.5 F3:.5 G3:1 Ab3:.5 G3:.5 | F3:1 D3:1 C3:1 D3:1 | D3:1 D3:.5 F3:.5 G3:1 Bb3:.5 Ab3:.5 | G3:.5 F3:.5 Eb3:1 D3:2'; RF=R1+' | '+R1
    TB='A3:2 D4:2 | C4:1.5 Bb3:.5 A3:2 | G3:2 Bb3:2 | A3:4 | A3:2 D4:2 | F4:1.5 Eb4:.5 D4:2 | Eb4:1 C4:1 A3:1 G3:1 | D4:4'
    for i,c in enumerate(f'{A} {A} {B} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],33)
        x.a('tai',t,1,29,1.7); x.a('tai',t+2,1,29,1.6); x.a('kck',t,1,0,1); x.a('kck',t+2,1,0,.9)
        for q,m,v in ((.5,36,.35),(1,33,.7),(1.5,36,.4),(2.75,36,.35),(3,33,.75),(3.5,38,.45),(3.75,38,.35)): x.a('tai',t+q,1,m,v*1.7,-.3 if m==36 else .3)
        if s: x.a('snr',t+1,1,0,.5,.1,12); x.a('snr',t+3,1,0,.55,.1,12)
        if s==2:
            for q in range(8): x.a('str',t+q/2,.4,r+12,.55 if q%2==0 else .4,.3 if q%2 else -.3,1000)
            x.a('bas',t,1.9,r,1.3); x.a('bas',t+2,1.9,r,1.2)
            for j,m in enumerate(voz(c,50)): x.a('cho',t,3.9,m,.35,(j-1)*.5)
        elif s in(1,3) and i%2: # ho! ho!
            for m in (38,45,50): x.a('cho',t+2,.45,m,.9,(m-44)*.05); x.a('cho',t+3,.45,m,.9,(m-44)*.05)
        if i%4==3: x.a('epn',t+3,.3,95,.28,.4); x.a('epn',t+3.25,1,100,.34,.4)   # plim, pago
        if i%8==0: x.a('crs',t,1,0,.7,.3); x.a('bel',t,1,38,.5,-.2)
        if i%8==7: [x.a('tai',t+2+q/4,1,40-q,.4+q*.05,-.5+q*.14) for q in range(8)]
    for b in (0,8,24): x.line('brs',b,RF,.95,-1,.1,.8); x.line('bas',b,RF,1.1,-1,0,.85); x.line('brs',b,RF,.5 if not b else .7,0,-.2,.8)
    x.line('gtr',24,RF,.32,-1,0,.9,0)
    x.line('brs',16,TB,1,0,.1); x.line('brs',16,TB,.8,-1,-.2); x.line('str',16,TB,.45,1,.3,1,1800)
    x.out('musica_troll',.42,.84,.75,.4)

def alfa(): # Eletrônico de academia: bumbo reto, subida de caixa e a virada para mais uma série.
    x=M(128,40); P='Am F C G'; DA='A4:.5 A4:.25 C5:.25 E5:.5 C5:.5 D5:.5 C5:.5 A4:.5 G4:.5 | A4:.5 A4:.25 C5:.25 F5:.5 C5:.5 E5:.5 D5:.5 C5:.5 D5:.5 | E5:.5 E5:.25 G5:.25 C5:.5 E5:.5 G5:.5 E5:.5 D5:.5 C5:.5 | D5:.5 D5:.25 B4:.25 G4:.5 B4:.5 D5:.5 E5:.5 D5:.5 B4:.5'; D=DA+' | '+DA
    for i,c in enumerate(P.split()*10):
        t=i*4; s=i//8; sobe=s==2; r=at(ch(c)[0],33)
        if not sobe or i%8<4:
            for q in range(4): x.a('kck',t+q,1,0,1.7)
        if not sobe:
            for q in (1,3): x.a('clp',t+q,1,0,1.5,.1); x.a('snr',t+q,1,0,.3,0,18)
            for q in range(4): x.a('hat',t+q+.5,1,0,.9,.3); x.a('bas',t+q+.25,.2,r,1.7); x.a('bas',t+q+.5,.22,r,2.4); x.a('bas',t+q+.75,.2,r+12 if q==3 else r,1.9)
            if s: [x.a('shk',t+q/4,1,0,.6 if q%4==2 else .35,-.4) for q in range(16)]
        else:
            k=i%8; x.a('bas',t,3.8,r,.9); passo=(1,1,.5,.5,.5,.25,.25,.25)[k]; q=0
            while q<(3 if k==7 else 4): x.a('snr',t+q,1,0,.18+k*.05+q*.015,0,20); x.a('clp',t+q,1,0,.15+k*.05,.1); q+=passo
            if k==4: x.a('swl',t,15,0,.75)
            if k==7: [x.a('cho',t+3,.5,m,1,(m-62)*.05) for m in (57,64,69)]   # ê!
        V=voz(c,57)
        if s in(1,2):
            for q in range(16): x.a('str',t+q/4,.18,V[q%3]+12*(q//3%2),.5+.1*(q%4==0),.4 if q%2 else -.4,700+(i-8)*180)
        if s>2: # acordes que respiram com o bumbo
            for q in range(4):
                for j,m in enumerate(V): x.a('str',t+q+.25,.68,m,.75,(j-1)*.6,2600); x.a('str',t+q+.25,.68,m+12,.4,(1-j)*.6,3000)
            if i%4==3: [x.a('cho',t+q,.3,m,.8,(m-62)*.05) for q in (2,3) for m in (55,62,67)]
        if i%8==0: x.a('crs',t,1,0,.8,.3); x.a('tai',t,1,29,.8)
    x.line('blp',8,D,.25,-1,0,.7,1); x.line('blp',24,D,.42,0,.1,.8,1.5); x.line('blp',32,D,.42,0,.1,.8,1.5); x.line('str',32,D,.7,1,-.3,.8,3000)
    x.out('musica_alfa',.24,.76,.62,.5)

def mimico(): # Masmorra: zumbido de pedra, goteira, correntes, alaúde e coro. Um baú range no escuro e imita o alaúde.
    x=M(76,24); A='Dm Dm Gm Dm Bb Gm A A'
    TA='D4:1.5 E4:.5 F4:2 | E4:1 D4:1 A3:2 | Bb3:1.5 C4:.5 D4:1 G4:1 | F4:1 E4:1 D4:2 | F4:1.5 G4:.5 A4:1 F4:1 | D4:1 Bb3:1 G3:2 | C#4:1.5 D4:.5 E4:1 G4:1 | A3:4'
    for i,c in enumerate(f'{A} {A} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],33); k=i%8; V=voz(c,50)
        x.a('brs',t,3.9,r,.5,-.2); x.a('org',t,3.9,r,.4,.2); x.a('cho',t,3.9,r+12,.3)                      # pedra
        for q,m in enumerate((r+12,V[1],V[2],V[1],V[0]+12,V[2],V[1],V[2])): x.a('plk',t+q/2,1.1,m,.95 if q%4==0 else .65,-.3 if q%2 else .3,.45)
        x.a('tai',t,1,29,1.9); x.a('tai',t+2.5,1,31,1,-.2); x.a('tai',t+3,1,29,1.3,.2)                     # passos
        if s: x.a('kck',t,1,0,.8); x.a('snr',t+2,1,0,.45,.1,8); x.a('tim',t,1,r+12 if r<38 else r,.45)
        g=t+x.R.choice((.75,1.25,1.75,2.75)); y=x.R.choice((86,89,93)); w=x.R.uniform(-.7,.7)              # goteira
        for e in range(3): x.a('bub',g+e*.75,.07,y,.5*.5**e,w*(-1)**e,.8)
        if k in(1,5): [x.a('mar',t+3+q*.11,.1,x.R.choice((97,100,102,105)),.13,.6-q*.1) for q in range(6)]  # correntes
        if s:
            for n_,m in enumerate(V): x.a('cho',t,3.9,m+(12 if s==2 else 0),.24,(n_-1)*.5)
        if s==2:
            for q in range(8): x.a('str',t+q/2,.4,r+12+(0,0,1,0,0,0,3,1)[q],.5,.35 if q%2 else -.35,800)
        if k==3: x.a('blp',t+2,1.8,38,.5,.4,-8)                                                          # tampa range
        if k==7: x.a('swl',t,3,0,.8); x.a('tai',t+3,1,27,1.5); x.a('crs',t+3,1,0,.5); [x.a('brs',t+3,.6,m,.8,(m-44)*.03) for m in (33,40,46,51)]  # bote
        if k==0: x.a('bel',t,1,38,.6,-.2)
    x.line('plk',0,TA,1.4,1,0,1.2,.6,eco=.4)
    x.line('brs',8,TA,.8,0,-.15); x.line('brs',8.5,TA,.3,-1,.4,det=.15); x.line('plk',8,TA,1.1,1,.2,1.2,.6)
    x.line('cho',16,TA,.5,1,0,1); x.line('brs',16,TA,.85,0,-.15); x.line('str',16,TA,.5,1,.3,1,1700)
    x.out('musica_mimico',.6,.89,.62,.3)

def disco(): # Ficção científica antiga: teremim escorregando, bongôs, bipes de painel e o raio puxando a vaca.
    x=M(110,32); A='Am F Bb E7 Am F Bb E7'
    TA='A4:3 E5:1 | F5:3 E5:.5 C5:.5 | D5:2 F5:2 | E5:2 G#4:2 | A4:2 C5:2 | A5:3 G5:.5 F5:.5 | F5:1 D5:1 Bb4:2 | G#4:1 B4:1 E5:2'
    def ter(b,v,o=0,pan=0):
        t=b*4; ant=None
        for m,d in mel(TA): x.a('the',t,d*.98,m+12*o,v*.6,pan,0 if ant is None else max(-9,min(9,ant-m))); ant=m; t+=d
    for i,c in enumerate(f'{A} {A} {A} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],33); V=voz(c,57)
        for q,m,v in ((0,45,.7),(.75,50,.5),(1.5,50,.6),(2,45,.65),(2.5,52,.45),(3,50,.6),(3.5,52,.55),(3.75,52,.4)): x.a('tai',t+q,1,m,v,-.35 if m==45 else .35)
        for q in (0,1.5,2,3.5): x.a('bas',t+q,.4,r+(7 if q==3.5 else 0),2)
        for q in range(8): x.a('shk',t+q/2,1,0,.8 if q%2 else .45,.4)
        if s: x.a('kck',t,1,0,.6); x.a('kck',t+2,1,0,.55); x.a('snr',t+1,1,0,.25,.1,18); x.a('snr',t+3,1,0,.28,.1,18)
        if s!=2:
            for q in range(8): x.a('str',t+q/2,.3,V[q%3],.36,.5 if q%2 else -.5,1500)
        else: # painel enlouquecido
            for q in range(16): x.a('blp',t+q/4,.1,x.R.choice((69,72,76,81,84,88)),.3,x.R.uniform(-.9,.9),0)
            for j,m in enumerate(V): x.a('cho',t,3.9,m,.35,(j-1)*.5)
        for q in range(2): x.a('epn',t+x.R.randrange(16)/4,.15,x.R.choice((88,91,93,98)),.35,x.R.uniform(-.8,.8))
        if i%8==7: # raio trator sobe, a vaca reclama
            for q in range(12): x.a('bub',t+1+q/4,.24,52+q*2.5,.55,-.6+q*.1,.5)
            x.a('brs',t+2.5,1.1,43,.8,.4); x.a('blp',t+2.5,1.1,43,.35,.4,-4)
        if i%8==0: x.a('crs',t,1,0,.5,.3)
    ter(0,.9); ter(8,.95); x.line('org',8,TA,.25,-1,.3); ter(16,.5,-1,.2); ter(24,1); x.line('str',24,TA,.5,0,-.3,1,2200); x.line('brs',24,TA,.5,-1,.3)
    x.out('musica_disco',.42,.84,.72,.45)

def vampiro(): # Surf rock com um pé na cripta: guitarra tremida, bateria de praia e órgão de castelo.
    x=M(160,48); A='Am Am G G F F E7 E7'; B='Dm Dm Am Am E7 E7 Am E7'
    TA='A4:1.5 B4:.5 C5:1 B4:.5 A4:.5 | E5:3 D#5:.5 E5:.5 | D5:1.5 C5:.5 B4:1 G4:1 | D5:4 | C5:1.5 B4:.5 A4:1 F4:1 | C5:2 A4:1 C5:1 | B4:1 G#4:1 E4:1 G#4:1 | B4:2 E5:2'
    TB='D5:1 F5:1 A5:1.5 F5:.5 | E5:1 D5:1 F5:2 | C5:1 E5:1 A5:1.5 E5:.5 | D5:.5 C5:.5 B4:.5 C5:.5 A4:2 | G#4:1 B4:1 E5:1.5 D5:.5 | F5:1 E5:1 D5:1 B4:1 | A4:1 C5:1 E5:1 C5:1 | B4:1 G#4:1 E4:2'
    def treme(b,T,v,o=0,pan=0):
        t=b*4
        for m,d in mel(T):
            for q in range(int(d*4)): x.a('plk',t+q/4,.3,m+12*o,v*.72*(1 if q%2==0 else .8),pan,1)
            t+=d
    for i,c in enumerate(f'{A} {A} {B} {A} {B} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],33); V=voz(c,55)
        if s==3: # a cripta: só órgão, coro e sino
            for m in V: x.a('org',t,3.9,m,.45,(m%5-2)*.1)
            x.a('org',t,3.9,r,.5)
            for j,m in enumerate(V): x.a('cho',t,3.9,m+12,.25,(j-1)*.5)
            if i%2==0: x.a('bel',t,1,at(ch(c)[0],50),.5,-.2); x.a('tim',t,1,at(ch(c)[0],36),.6)
            if i%8>3: [x.a('tai',t+q/2,1,33,.2+(i%8-4)*.12,-.2) for q in range(8)]
            if i%8==7: [x.a('snr',t+2+q/4,1,0,.3+q*.05,0,18) for q in range(8)]
            continue
        for q,k in enumerate((0,0,7,0,12 if r<41 else 0,7,0,7)): x.a('bas',t+q/2,.42,r+k,1.35 if q%2==0 else 1)
        x.a('kck',t,1,0,.85); x.a('kck',t+2,1,0,.8); x.a('kck',t+2.5,1,0,.5)
        for q,v in ((1,.95),(1.5,.55),(3,1)): x.a('snr',t+q,1,0,v,.1,16)
        for q in range(8): x.a('hat',t+q/2,1,0,1 if q%2==0 else .6,.3)
        for q in (.5,1.5,2.5,3.5):
            for m in V: x.a('plk',t+q,.18,m,.5,.45,.9)
        if s in(2,4):
            for m in V: x.a('org',t,3.8,m,.26,-.3)
        if i%8==0: x.a('crs',t,1,0,.8,.3)
        if i%8==7: [x.a('tai',t+2+q/4,1,(45,45,41,41,38,38,33,33)[q],.8,-.5+q*.14) for q in range(8)]; x.a('swl',t+1,3,0,.5)
    treme(0,TA,.8); treme(8,TA,.85); treme(8,TA,.5,-1,-.3); treme(16,TB,.85); treme(32,TB,.85); treme(32,TB,.5,-1,-.3); treme(40,TA,.9); treme(40,TA,.45,1,.3)
    x.line('org',24,TA,.55,0,0,1); x.line('cho',24,TA,.45,0,0,1); x.line('org',40,TA,.3,0,-.3)
    x.out('musica_vampiro',.42,.82,.58,.5)

def medusa(): # Ressaca: balada cansada e, do outro lado da parede, a festa. No meio alguém abre a porta.
    x=M(96,32); A='Cm9 AbM7 Fm9 G7 Cm9 AbM7 Fm9 G7'
    TA='G4:2 Eb5:2 | D5:1.5 C5:.5 G4:2 | Ab4:2 C5:1 G4:1 | F4:1 D4:1 B3:2 | G4:2 Eb5:2 | F5:1.5 Eb5:.5 C5:2 | Ab4:1 C5:1 Eb5:1 D5:1 | B4:4'
    RF=((0,72),(.5,75),(1,79),(1.5,75),(2,77),(2.5,75),(3,72))
    for i,c in enumerate(f'{A} {A} {A} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],33); k=i%8; porta=s==2 and k>=4; V=voz(c,53,True)
        for q in range(4):
            x.a('kck',t+q,1,0,1.1 if porta else .85); x.a('bas',t+q+.5,.3,r,2.4 if porta else 2)
        for q,m in RF: x.a('str',t+q,.35,m-(0 if porta else 12),.9 if porta else 1.2,.4,3200 if porta else 60)         # a festa, abafada
        if porta:
            for q in range(8): x.a('hat',t+q/2,1,0,1.1 if q%2 else .5,.3)
            for q in (1,3): x.a('clp',t+q,1,0,1.3,.1)
            for q in (0,1.5,3): [x.a('brs',t+q,.3,m+12,.5,-.3) for m in V[:3]]
            if k==4: x.a('crs',t,1,0,.9,.3); x.a('tai',t,1,31,.8)
            continue
        if k==7 and s==2: pass
        for q,d in ((0,1.9),(2,1.9)):
            for j,m in enumerate(V): x.a('epn',t+q+j*.04,d,m,.48,(j-1.5)*.25)
        if s: x.a('snr',t+2,1,0,.2,.1,9); [x.a('shk',t+q,1,0,.7,-.4) for q in (.5,1.5,2.5,3.5)]
        if k==3: x.a('the',t+1,2.8,91,.14,.5,0)                                                                       # zumbido no ouvido
        if s==3: [x.a('cho',t,3.9,m,.26,(j-1.5)*.4) for j,m in enumerate(V)]
        if s==3 and k==0: x.a('tai',t,1,29,1)                                                                         # porta bate
    TC=' | '.join(TA.split(' | ')[:4])
    x.line('epn',0,TA,.9,0,-.1,1,eco=.3); x.line('flu',8,TA,.7,0,.1,.95,-.5); x.line('epn',8,TA,.4,0,-.2)
    x.line('epn',16,TC,.9,0,-.1,1,eco=.3); x.line('cho',24,TA,.7,0,0,1); x.line('epn',24,TA,.8,0,-.1,1,eco=.25)
    x.out('musica_medusa',.36,.83,.72,.25)

def flautista(): # A banda toca certinho. A flauta, não.
    x=M(116,32); A='G D Em C G C D G'; B='Em Bm C G Am Em D D'
    TA='G5:1 A5:.5 B5:.5 D6:1 B5:1 | A5:1 F#5:.5 A5:.5 D5:2 | G5:.5 F#5:.5 E5:1 B5:1 G5:1 | E5:1 G5:.5 A5:.5 C6:2 | B5:1 D6:.5 B5:.5 G5:1 B5:1 | C6:.5 B5:.5 A5:.5 G5:.5 E5:2 | F#5:1 A5:1 C6:1 F#5:1 | G5:2 -:2'
    TB='E5:1.5 G5:.5 B5:2 | D6:1.5 B5:.5 F#5:2 | E5:1 G5:1 C6:2 | B5:1 D5:1 G5:2 | C6:1.5 B5:.5 A5:2 | G5:1 E5:1 B5:2 | A5:.5 B5:.5 C6:.5 B5:.5 A5:1 F#5:1 | D6:3 -:1'
    def flauta(b,T,v,ruim):
        t=b*4
        for m,d in mel(T):
            if m is not None:
                e=x.R.random(); des=x.R.uniform(-.3,.3)*ruim
                if e<.09*ruim and d>=1: x.a('flu',t,d*.45,m,v,.05,0); x.a('flu',t+d*.45,d*.5,m+x.R.choice((1,-1,13)),v*.9,.05,1)   # a nota escapa
                else: x.a('flu',t,d*.92,m+des,v,.05,x.R.choice((0,-1.5,1))*ruim)
            t+=d
    for i,c in enumerate(f'{A} {A} {B} {A}'.split()):
        t=i*4; s=i//8; r=at(ch(c)[0],38); V=voz(c,55); k=i%8
        x.a('plk',t,1,r,1,0,.35); x.a('plk',t+2,1,at(ch(c)[0]+7,36),.85,0,.35)
        for q in (1,3,3.5): [x.a('plk',t+q,.3,m,.45,(j-1)*.4,.6) for j,m in enumerate(V)]
        for q,v in ((0,.5),(1,.35),(2,.45),(3,.35),(3.5,.3)): x.a('tai',t+q,1,40 if q in(0,2) else 47,v,-.25)
        if s: [x.a('shk',t+q/2,1,0,.8 if q%2 else .5,.4) for q in range(8)]; [x.a('mar',t+q/2,.3,V[q%3]+12,.3,-.45) for q in range(8)]
        if s in(2,3): [x.a('str',t,3.8,m,.26,(j-1)*.5,1100) for j,m in enumerate(V)]
        if k==7 and s in(1,3): [x.a('mar',t+2.5+q/4,.2,(79,76,72,67)[q],.5,-.2) for q in range(4)]; x.a('flu',t+2,.7,97,.3,.2,-9)  # guincho
    flauta(0,TA,.85,.9); flauta(8,TA,.9,1); flauta(16,TB,.9,.9); flauta(24,TA,.9,1.15); x.line('acc',24,TA,.5,-1,-.3,.9)
    x.out('musica_flautista',.3,.79,.74,.4)

def semcabeca(): # Galope no escuro: cascos, trompas de caça, sino e coro.
    x=M(150,48); A='Dm Bb Gm A Dm C Bb A'; B='F C Gm Dm Bb F Eb A'
    TA='D4:2 A4:2 | F4:1.5 G4:.5 F4:1 D4:1 | Bb4:2 G4:1 A4:1 | C#5:3 A4:1 | D5:2 A4:2 | E5:1.5 D5:.5 C5:1 G4:1 | F4:1 Bb4:1 D5:1 F5:1 | E5:4'
    TB='A4:2 C5:1 F5:1 | E5:1.5 D5:.5 C5:2 | Bb4:2 D5:1 G5:1 | F5:3 E5:.5 D5:.5 | D5:2 Bb4:1 F5:1 | A5:2 F5:1 C5:1 | G5:1.5 F5:.5 Eb5:2 | C#5:1 E5:1 A5:2'
    for i,c in enumerate(f'{A} {A} {B} {A} {B} {A}'.split()):
        t=i*4; s=i//8; k=i%8; r=at(ch(c)[0],33); V=voz(c,50); calmo=s==3
        for q in range(4):
            for e,v in ((0,.8),(.5,.45),(.75,.6)):
                x.a('mar',t+q+e,.1,(55,50,52)[int(e*4)%3],(.6 if calmo else .55)*v,-.25+.17*q)                       # cascos
                if not calmo: x.a('str',t+q+e,.2,V[(q+int(e*4))%3],1.1*v,.35 if q%2 else -.35,1300); x.a('bas',t+q+e,.2,r,3*v)
        if not calmo:
            x.a('kck',t,1,0,.9); x.a('kck',t+2,1,0,.85); [x.a('kck',t+q,1,0,.5) for q in (1.5,3.5)]
            for q in (1,3): x.a('snr',t+q,1,0,.6,.1,15)
            [x.a('snr',t+q,1,0,.2,.1,24) for q in (1.75,2.5,3.75)]; x.a('tim',t,1,r+12 if r<38 else r,.6)
        else: # só cascos, vento e a cabeça que não aparece
            x.a('swl',t,4,0,.5 if i%2 else .2); x.a('tim',t,1,r+12 if r<38 else r,.4); [x.a('cho',t,3.9,m+12,.28,(j-1)*.5) for j,m in enumerate(V)]
        if s in(2,4,5): [x.a('cho',t,3.9,m+12,.42,(j-1)*.5) for j,m in enumerate(V)]
        if s in(1,5): [x.a('org',t,3.8,m,.3,(j-1)*.3) for j,m in enumerate(V)]
        if k==0: x.a('bel',t,1,50,.7,-.2); x.a('crs',t,1,0,.3 if calmo else .8,.3)
        if k==7: [x.a('tai',t+2+q/4,1,45-q*1.5,.3+q*.03,-.6+q*.17) for q in range(8)]                               # cabeça rolando
    x.line('brs',8,TA,1,0,.1); x.line('brs',8,TA,.7,-1,-.2); x.line('brs',0,TA,.8,0,.15)
    x.line('epn',24,TA,.6,0,.2,1,eco=.35); x.line('the',24,TA,.2,0,-.2,1)
    for b in (16,32): x.line('brs',b,TB,1,0,.1); x.line('str',b,TB,.6,0,.3,1,2400); x.line('brs',b,TB,.7,-1,-.2)
    x.line('brs',40,TA,1,0,.1); x.line('brs',40,TA,.75,-1,-.2); x.line('cho',40,TA,.6,0,0,1); x.line('str',40,TA,.55,1,.3,1,2400)
    x.out('musica_semcabeca',.4,.83,.58,.45)

def paladino(): # Fanfarra para si mesmo. No fim de cada frase tudo para: ele está se olhando no espelho.
    x=M(112,32); A='C G Am F C F G G'; B='F C Dm Am F C D7 G'
    TA='G4:.75 G4:.25 C5:1 E5:1 G5:1 | B5:1.5 A5:.5 G5:2 | A5:1 E5:1 C5:1.5 D5:.5 | F5:3 -:1 | G5:.75 G5:.25 C6:1.5 G5:.5 E5:1 | A5:1 C6:1 A5:1 F5:1 | G5:1 A5:.5 B5:.5 D6:2 | -:4'
    TB='A4:1.5 C5:.5 F5:2 | E5:1.5 D5:.5 C5:2 | D5:1 F5:1 A5:2 | G5:1 E5:1 C5:2 | F5:1 A5:1 C6:1.5 A5:.5 | G5:2 E5:2 | F#5:1 A5:1 D6:1 C6:1 | B5:3 -:1'
    for i,c in enumerate(f'{A} {A} {B} {A}'.split()):
        t=i*4; s=i//8; k=i%8; r=at(ch(c)[0],33); V=voz(c,55)
        if s!=2 and k==7: # espelho: brilho subindo, um suspiro, e a caixa chama de volta
            for q,m in enumerate((79,84,88,91,96,100,103,108)): x.a('epn',t+q*.12,1.5,m,.28,-.7+q*.2)
            for j,m in enumerate((67,71,74)): x.a('cho',t+.8,1.3,m,.6,(j-1)*.5)
            x.a('epn',t+2,1,112,.35,.6); [x.a('snr',t+3+q/6,1,0,.3+q*.08,.1,20) for q in range(6)]
            continue
        if s==2: # serenata para ele mesmo: harpa e cordas
            for q,m in enumerate((r+12,V[0],V[1],V[2],V[0]+12,V[2],V[1],V[0])): x.a('plk',t+q/2,1.4,m,.85 if q==0 else .6,-.4+q*.1,.6)
            [x.a('str',t,3.9,m,.5,(j-1)*.5,1500) for j,m in enumerate(V)]; x.a('bas',t,3.5,r,1)
            if k>3: [x.a('cho',t,3.9,m+12,.35,(j-1)*.5) for j,m in enumerate(V)]; x.a('tim',t,1,r+12 if r<38 else r,.5)
            if k==7: [x.a('tim',t+2+q/4,1,43,.3+q*.07,.1) for q in range(8)]
            continue
        x.a('tim',t,1,r+12 if r<38 else r,1); x.a('tim',t+2,1,at(ch(c)[0]+7,36),.8); x.a('bas',t,1.8,r,1.6); x.a('bas',t+2,1.8,r,1.4); x.a('kck',t,1,0,.6)
        for q in (0,1.5,2,3): [x.a('brs',t+q,.4,m,.42,(j-1)*.5) for j,m in enumerate(V)]
        for q,v in ((0,.3),(1,.5),(1.5,.25),(1.75,.25),(2,.3),(3,.55),(3.25,.22),(3.5,.28),(3.75,.3)): x.a('snr',t+q,1,0,v,.1,18)
        if s: [x.a('str',t+q/2,.4,V[(0,1,2,1)[q%4]]+12,.5,.35 if q%2 else -.35,1900) for q in range(8)]
        if s==3: [x.a('cho',t,3.9,m+12,.5,(j-1)*.5) for j,m in enumerate(V)]; x.a('bel',t,1,r+24,.3,-.3)
        if k in(0,4): x.a('crs',t,1,0,.8,.3)
    for b in (0,8,24): x.line('brs',b,TA,1,0,.1); x.line('brs',b,TA,.75,-1,-.2)
    x.line('str',24,TA,.6,1,.3,1,2600); x.line('flu',16,TB,.75,0,.15); x.line('str',16,TB,.7,0,-.15,1,2000)
    x.out('musica_paladino',.4,.83,.62,.5)

def feiticeira(): # A mesma melodia, e um estilo novo a cada quatro compassos. Depois ela troca a cada compasso; no fim, usa todos.
    x=M(120,32); H='Am Dm E7 Am'.split(); T1='A4:1 C5:1 E5:1.5 D5:.5 | F5:1 D5:1 A4:2 | G#4:1 B4:1 D5:1.5 C5:.5 | A4:1 E5:1 A5:1 -:1'; T2='E5:1 A5:1 C6:1.5 B5:.5 | A5:1 F5:1 D5:2 | E5:1 D5:1 B4:1 G#4:1 | A4:2 -:2'
    def barroco(t,r,V,T,b):
        [x.a('plk',t+q/4,.25,V[(0,1,2,1)[q%4]]+(12 if q%8>3 else 0),.6 if q%4==0 else .45,-.3,1) for q in range(16)]; [x.a('plk',t+q,.9,r+12,.8,.2,.8) for q in (0,2)]
        x.line('plk',b,T,1.2,0,.2,.9,1); x.line('org',b,T,.3,0,0)
    def reggae(t,r,V,T,b):
        [[x.a('org',t+q,.16,m,1,-.3) for m in V] for q in (.5,1.5,2.5,3.5)]; [x.a('bas',t+q,d,r+k,2.6) for q,d,k in ((0,.7,0),(1.5,.4,0),(2,.7,7),(3.5,.4,0))]
        x.a('kck',t+2,1,0,1); x.a('snr',t+2,1,0,.6,0,20); [x.a('hat',t+q/2,1,0,.9 if q%2 else .5,.3) for q in range(8)]; x.line('acc',b,T,.9,0,.2,.8)
    def metal(t,r,V,T,b):
        g=at(r%12,38); [x.a('gtr',t+q/2,.45,g,.5,0,0 if q in(0,3,6) else 1) for q in range(8)]; [x.a('bas',t+q/2,.45,r,1.8) for q in range(8)]
        [x.a('kck',t+q/4,1,0,.8) for q in (0,1,2,4,6,8,9,10,12,14)]; [x.a('snr',t+q,1,0,1,0,14) for q in (1,3)]; [x.a('crs',t+q,1,0,.35,.3) for q in range(4)]; x.line('gtr',b,T,.65,0,0,.97,2)
    def jazz(t,r,V,T,b):
        [x.a('plk',t+q,.9,r+k,1.1,0,.3) for q,k in enumerate((0,7,9 if V[1]-V[0]==4 else 10,7))]; [[x.a('epn',t+q,.4,m+12*(j==0),.5,-.3) for j,m in enumerate(V)] for q in (.66,2.66)]
        [x.a('hat',t+q,1,0,v,.3) for q,v in ((0,.7),(1,1),(1.66,.6),(2,.7),(3,1),(3.66,.6))]; x.a('snr',t+3,1,0,.15,0,24); x.line('flu',b,T,.85,0,.2)
    def caixinha(t,r,V,T,b):
        [x.a('epn',t+q/2,.6,V[(0,1,2,1)[q%4]]+24,.6,-.4+q*.1) for q in range(8)]; x.a('mar',t,1,r+24,.5); x.line('mar',b,T,1.2,1,.1)
    def tecno(t,r,V,T,b):
        [x.a('kck',t+q,1,0,1.3) for q in range(4)]; [x.a('bas',t+q+.5,.25,r,2.4) for q in range(4)]; [x.a('clp',t+q,1,0,1,.1) for q in (1,3)]; [x.a('hat',t+q+.5,1,0,1,.3) for q in range(4)]
        [x.a('str',t+q/4,.18,V[q%3]+12,.7,.4 if q%2 else -.4,1800) for q in range(16)]; x.line('blp',b,T,.5,0,.1,.8,1)
    def um(E,b,T,k): c=H[k]; E(b*4,at(ch(c)[0],33),voz(c,55),T.split(' | ')[k],b)
    for n_,(E,T) in enumerate(((barroco,T1),(reggae,T2),(metal,T1),(jazz,T2),(caixinha,T1),(tecno,T2))): [um(E,n_*4+k,T,k) for k in range(4)]
    for k,E in enumerate((metal,caixinha,reggae,tecno)): um(E,24+k,T1,k)   # não, essa; não, a outra
    for k in range(4): um(tecno,28+k,T2,k); um(barroco,28+k,T2,k); x.line('brs',28+k,T2.split(' | ')[k],.9,-1,-.2); [x.a('cho',(28+k)*4,3.9,m+12,.45,(j-1)*.5) for j,m in enumerate(voz(H[k],55))]
    for b in (4,8,12,16,20,24,25,26,27,28,32): # puf: a varinha troca
        t=b*4-.5; x.a('swl',t,.5,0,.9); [x.a('epn',t+q*.07,.5,91+q*4,.35,-.6+q*.25) for q in range(6)]
    x.out('musica_feiticeira',.28,.78,.56,.45)

def arqueira(): # Aventura de mira ruim: a flecha sai bonita, acerta o lado errado e a melodia às vezes pega a nota vizinha.
    x=M(126,40); A='Dm C Dm G Dm F C Dm'; B='Bb F C Dm Bb F A A'
    TA='D5:1 A4:.5 D5:.5 F5:1 E5:.5 D5:.5 | C5:1 G4:.5 C5:.5 E5:2 | D5:.5 E5:.5 F5:.5 G5:.5 A5:1 F5:1 | G5:1 B5:.5 A5:.5 G5:1 D5:1 | F5:1 D5:.5 F5:.5 A5:1 D6:1 | C6:1 A5:.5 G5:.5 F5:2 | E5:.5 F5:.5 G5:.5 E5:.5 C5:1 E5:1 | D5:2 -:2'
    TB='D5:2 F5:1 Bb5:1 | A5:1.5 G5:.5 F5:2 | E5:1 G5:1 C6:2 | A5:1 F5:1 D5:2 | Bb5:1 A5:.5 G5:.5 F5:1 D5:1 | C5:1 F5:1 A5:2 | C#5:1 E5:1 G5:1 E5:1 | A5:3 -:1'
    def mira(k_,b,T,v,o=0,pan=0,p=0): # às vezes erra por uma nota e corrige
        t=b*4
        for m,d in mel(T):
            if m is not None:
                if d>=1 and x.R.random()<.16: x.a(k_,t,.22,m+12*o+1,v,pan,p); x.a(k_,t+.25,d-.3,m+12*o,v,pan,p)
                else: x.a(k_,t,d*.93,m+12*o,v,pan,p)
            t+=d
    for i,c in enumerate(f'{A} {A} {B} {A} {B}'.split()):
        t=i*4; s=i//8; k=i%8; r=at(ch(c)[0],33); V=voz(c,55)
        if k==7 and s in(0,1,3): # tropeço: flecha, silêncio, e acerta alguma coisa que não era o alvo
            x.a('bas',t,.5,r,2); x.a('kck',t,1,0,.9); x.a('swl',t+1,1,0,1.3); x.a('mar',t+2,1,57,1,.7); x.a('snr',t+2,1,0,.5,.7,22)
            x.a('bub',t+2.1,.5,64,.7,.7,-.5); [x.a('tai',t+2.75+q*.19,1,40-q*2,.6,-.5+q*.2) for q in range(6)]
            continue
        for q,kk in ((0,0),(1,0),(1.5,7),(2,0),(3,7),(3.5,0)): x.a('bas',t+q,.42,r+kk,1.9)
        for q in range(8): x.a('plk',t+q/2,.35,V[(0,1,2,1)[q%4]]+(12 if q==4 else 0),.75 if q%2==0 else .5,-.35 if q%2 else .35,.8)
        for q,v in ((0,.8),(.75,.4),(2,.7),(2.75,.4)): x.a('kck',t+q,1,0,v)
        for q,v in ((1,.5),(3,.55),(3.5,.25)): x.a('snr',t+q,1,0,v,.1,18)
        for q,m in ((0,38),(1.5,45),(2.5,45),(3.25,42)): x.a('tai',t+q,1,m,.45,-.3 if m<40 else .3)
        [x.a('shk',t+q/2,1,0,.9 if q%2 else .5,.4) for q in range(8)]
        if s in(2,4): [x.a('str',t+q/2,.4,V[q%3],.6,.4 if q%2 else -.4,1700) for q in range(8)]; [x.a('cho',t,3.9,m+12,.3,(j-1)*.5) for j,m in enumerate(V)]
        if k==0: x.a('crs',t,1,0,.7,.3)
        if k in(1,4): p_=x.R.uniform(-.8,.8); x.a('swl',t+2.5,.5,0,.8); x.a('mar',t+3,.5,x.R.choice((52,57,62)),.6,p_)
    mira('flu',0,TA,.75); mira('flu',8,TA,.75); x.line('str',8,TA,.55,0,.3,.9,2200)
    for b in (16,32): mira('brs',b,TB,1); x.line('str',b,TB,.65,0,.3,1,2400)
    mira('flu',24,TA,.8); x.line('brs',24,TA,.6,-1,-.2,.85); x.line('mar',24,TA,.4,0,.3); x.line('brs',32,TB,.65,-1,-.25)
    x.out('musica_arqueira',.32,.8,.68,.45)

def lince(): # Perseguição numa loja de vasos. No meio ele anda na ponta dos pés entre os que sobraram. Não adianta.
    x=M(172,48); A='Em Em C D Em Em Am B7'; B='G D Am Em C G F#m7b5 B7'
    TA='E5:.5 G5:.5 B5:.5 G5:.5 A5:.5 G5:.5 E5:1 | D5:.5 E5:.5 G5:.5 E5:.5 B4:2 | C5:.5 E5:.5 G5:.5 E5:.5 C6:1 B5:1 | A5:1 F#5:.5 A5:.5 D5:2 | E5:.5 G5:.5 B5:.5 G5:.5 A5:.5 B5:.5 D6:1 | B5:1 G5:.5 B5:.5 E5:2 | C6:.5 B5:.5 A5:.5 G5:.5 A5:1 C6:1 | B5:1 D#5:1 F#5:1 B4:1'
    TB='B5:2 D6:1 G5:1 | A5:1.5 F#5:.5 D5:2 | C5:1 E5:1 A5:1.5 B5:.5 | G5:3 -:1 | E5:1 G5:1 C6:2 | B5:1.5 A5:.5 G5:2 | A5:1 C6:1 E6:1 C6:1 | B5:2 D#6:2'
    for i,c in enumerate(f'{A} {A} {B} {A} {B} {A}'.split()):
        t=i*4; s=i//8; k=i%8; r=at(ch(c)[0],33); V=voz(c,55)
        if s==3: # na ponta dos pés
            x.a('plk',t,.4,r+12,1,0,.3); x.a('plk',t+2,.4,at(ch(c)[0]+7,40),.85,0,.3); [x.a('shk',t+q,1,0,.8,.3) for q in (1,3)]
            [x.a('mar',t+q,.1,98 if q%2 else 93,.2,.4) for q in range(4)]
            if k in(2,5): [x.a('epn',t+2+q*(.16+.02*q),.1,90-(q%2),.3*(1-q*.09),.5) for q in range(8)]                 # um vaso balança
            if k==6: x.a('swl',t,4,0,.6); [x.a('snr',t+2+q/4,1,0,.12+q*.05,0,20) for q in range(8)]
            if k==7: x.a('vas',t+1,1,84,1.25,.4); [x.a('vas',t+1.5+q*.5,1,80+q*3,.8,-.6+q*.3) for q in range(5)]; x.a('tai',t+1,1,29,1.2)
            continue
        for q,kk in enumerate((0,0,12,0,7,0,10 if ch(c)[1][1]==3 or len(ch(c)[1])>3 else 9,7)): x.a('bas',t+q/2,.4,r+(kk if r+kk<50 else 0),2 if q%2==0 else 1.5)
        for q,v in ((0,1),(.75,.6),(2.5,.9),(3.25,.5)) if i%2 else ((0,1),(1.5,.7),(2.5,.9)): x.a('kck',t+q,1,0,v)
        for q,v in ((1,.9),(3,.95),(1.75,.3),(2.25,.3),(3.75,.35)): x.a('snr',t+q,1,0,v,.1,17)
        [x.a('hat',t+q/2,1,0,1 if q%2==0 else .6,.3) for q in range(8)]
        for q in range(16): x.a('plk',t+q/4,.18,V[(0,1,2,1,0,2,1,2)[q%8]]+12*(q%8==5),.7 if q%4==0 else .45,-.45 if q%2 else .45,.9)
        if s in(1,2,4,5): [[x.a('brs',t+q,.28,m,.65,(j-1)*.5) for j,m in enumerate(V)] for q in ((0,1.5) if i%2 else (0,2.5))]
        if s in(2,4): [x.a('str',t,3.9,m+12,.4,(j-1)*.5,1600) for j,m in enumerate(V)]
        if s==5: [x.a('cho',t,3.9,m+12,.4,(j-1)*.5) for j,m in enumerate(V)]
        if k in(3,7): x.a('vas',t+3,1,82+x.R.randrange(8),.75,x.R.uniform(-.8,.8))                                       # mais um
        if k==0: x.a('crs',t,1,0,.8,.3)
    x.line('mar',0,TA,1,0,.1); x.line('plk',0,TA,.8,0,-.2,.9,1)
    for b in (8,40): x.line('brs',b,TA,.95,0,.1,.85); x.line('str',b,TA,.6,0,.3,.9,2400); x.line('mar',b,TA,.6,0,-.3)
    for b in (16,32): x.line('brs',b,TB,1,0,.1); x.line('brs',b,TB,.7,-1,-.25); x.line('str',b,TB,.5,0,.35,1,2600)
    x.line('plk',24,TA,.7,-1,.1,.5,.5)
    x.out('musica_lince',.28,.78,.56,.5)

def cobra(): # Espião dentro de um barril: guitarra grave, bongôs, chocalho e rádio. No meio ele fica bem quietinho.
    x=M(132,40); A='Em Em Em Em Am Em F#m7b5 B7'; B='Am Am Em Em C C B7 B7'
    TA='E3:1 G3:.5 B3:.5 Bb3:1 A3:.5 G3:.5 | E3:1.5 F#3:.5 G3:2 | E3:1 G3:.5 B3:.5 D4:1 C#4:.5 B3:.5 | Bb3:4 | A3:1 C4:.5 E4:.5 Eb4:1 D4:.5 C4:.5 | B3:1.5 G3:.5 E3:2 | F#3:1 A3:1 C4:1 B3:.5 A3:.5 | B3:3 -:1'
    TB='E5:3 D5:.5 C5:.5 | A4:4 | B4:1.5 G4:.5 E5:2 | D#5:1 E5:1 B4:2 | C5:1 E5:1 G5:1.5 F#5:.5 | E5:3 C5:1 | D#5:1 F#5:1 A5:1.5 G5:.5 | F#5:4'
    LI=(59,60,61,60)                                                                                                 # a linha que sobe e desce por dentro
    for i,c in enumerate(f'{A} {A} {B} {A} {B}'.split()):
        t=i*4; s=i//8; k=i%8; r=at(ch(c)[0],33); V=voz(c,55)
        if s==3: # é só um barril
            x.a('bas',t,.5,r,1.6); x.a('bas',t+1.5,.4,r,1.1); [x.a('shk',t+q,1,0,.7,.3) for q in (1,3)]
            if k%2==0: [x.a('mar',t+2+q,.1,45,.9,-.2) for q in ((0,.5) if k%4 else (0,.33,.66))]                       # toc, toc
            if k in(1,5): [x.a('epn',t+2+q*.25,.12,93+(q%2)*4,.3,.6) for q in range(4)]; x.a('swl',t+3,.8,0,.4)        # rádio
            if k in(3,7): [x.a('shk',t+2+q/8,1,0,.5+q*.05,.4) for q in range(12)]                                     # chocalho
            if k>3: x.a('str',t,3.9,r+24,.3+(k-4)*.1,.3,600+k*100)
            if k==7: x.a('swl',t,3.5,0,.9); [x.a('tai',t+3+q/4,1,(45,41,36,31)[q],.9,-.5+q*.3) for q in range(4)]
            continue
        for q,kk in ((0,0),(1,0),(1.5,0),(2,7),(3,7),(3.5,10)): x.a('bas',t+q,.42,r+(kk if r+kk<47 else 0),2.1)
        for q,m,v in ((0,45,.6),(.75,52,.4),(1.5,52,.55),(2.25,45,.4),(2.5,52,.5),(3,45,.55),(3.5,52,.5),(3.75,52,.35)): x.a('tai',t+q,1,m,v,-.35 if m==45 else .35)
        [x.a('hat',t+q,1,0,v,.3) for q,v in ((0,.7),(1,1),(1.66,.6),(2,.7),(3,1),(3.66,.6))]
        x.a('kck',t,1,0,.8); x.a('kck',t+2.5,1,0,.6); [x.a('snr',t+q,1,0,.4,.1,20) for q in (1,3)]
        if c=='Em': # acorde com a linha cromática
            for m in (52,LI[i%4],64,67): x.a('str',t,3.8,m,.36,(m%5-2)*.2,900)
        else: [x.a('str',t,3.8,m,.36,(j-1)*.5,900) for j,m in enumerate(V)]
        if s in(1,2,4) and i%2: [[x.a('brs',t+q,.18,m+12,.7,(j-1)*.5) for j,m in enumerate(V)] for q in (2.5,3.5)]
        if k==3 and s<2: [x.a('mar',t+2+q/2,.5,(76,79,82,83)[q],.55,.4) for q in range(4)]
        if k==7: [x.a('shk',t+2+q/8,1,0,.6+q*.05,.4) for q in range(14)]                                             # chocalho avisa
        if s==4 and k==7: x.a('swl',t,3,0,.8); x.a('tai',t+3,1,29,1.2); [x.a('brs',t+3,.3,m,.8,(m-50)*.03) for m in (35,47,54,57,63)]  # bote
        if k==0: x.a('crs',t,1,0,.6,.3)
    for b in (0,8): x.line('plk',b,TA,1.15,0,0,1.1,1); x.line('plk',b,TA,.42,1,.3,1,1)
    x.line('mar',8,TA,.6,1,-.3)
    for b in (16,32): x.line('brs',b,TB,1,0,.1); x.line('str',b,TB,.6,0,.3,1,2200)
    x.line('brs',32,TB,.7,-1,-.25); x.line('epn',24,TA,.5,1,.1,.8,eco=.35)
    x.out('musica_cobra',.34,.81,.72,.45)

def contrario(): # Faroeste. De repente a fita vira, e o galope vai de ré.
    x=M(138,40); A='Am F C G Am F E7 Am'; B='C G F C Am Em F E7'
    TA='E5:1.5 A5:.5 G5:.5 E5:.5 C5:1 | D5:.5 C5:.5 A4:1 C5:2 | E5:1.5 G5:.5 C6:.5 B5:.5 G5:1 | A5:1 G5:.5 E5:.5 D5:2 | E5:1.5 A5:.5 G5:.5 E5:.5 C5:1 | D5:.5 C5:.5 A4:1 F4:1 A4:1 | G#4:1 B4:1 E5:1 D5:.5 B4:.5 | A4:3 -:1'
    TB='G5:2 E5:1 G5:1 | B5:1.5 A5:.5 G5:2 | A5:1 C6:1 A5:1 F5:1 | E5:4 | C5:1 E5:1 A5:2 | G5:1 B4:1 E5:2 | F5:1 A5:1 C6:1 A5:1 | G#5:2 B5:2'
    for i,c in enumerate(f'{A} {A} {B} {A} {B}'.split()):
        t=i*4; s=i//8; k=i%8; r=at(ch(c)[0],33); V=voz(c,55)
        for q,m,v in ((0,57,.55),(.5,52,.3),(.75,54,.4),(1,57,.5),(1.5,52,.3),(1.75,54,.4),(2,57,.55),(2.5,52,.3),(2.75,54,.4),(3,57,.5),(3.5,52,.3),(3.75,54,.4)): x.a('mar',t+q,.1,m,v*.8,-.25 if m==57 else .25)   # trote
        x.a('bas',t,.9,r,2); x.a('bas',t+2,.9,at(ch(c)[0]+7,31),1.8)
        for q in (1,3): [x.a('plk',t+q+j*.02,.35,m,.7,-.35,.85) for j,m in enumerate(V)]
        if s:
            x.a('kck',t,1,0,.8); x.a('kck',t+2,1,0,.7)
            for q in range(8): x.a('snr',t+q/2,1,0,(.16,.2,.5,.22)[q%4],.1,24)
            [x.a('plk',t+q/2,.5,V[(0,1,2,1)[q%4]]+12,.5,.45,.7) for q in range(8)]
        if s in(2,4): [x.a('cho',t,3.9,m+12,.38,(j-1)*.5) for j,m in enumerate(V)]; [x.a('str',t,3.9,m,.4,(j-1)*.5,1500) for j,m in enumerate(V)]
        if k==0: x.a('bel',t,1,45,.6,-.2); x.a('crs',t,1,0,.6 if s else .3,.3)
        if k==7: [x.a('tai',t+2+q/4,1,45-q*1.5,.4+q*.04,-.5+q*.14) for q in range(8)]
    x.line('flu',0,TA,.8,0,0,1,0,eco=.25); x.line('plk',8,TA,1.2,-1,-.1,1.1,1,eco=.25); x.line('acc',8,TA,.7,0,.25,.9)
    for b in (16,32): x.line('brs',b,TB,.9,0,.1); x.line('plk',b,TB,.9,0,-.3,1,1)
    x.line('flu',24,TA,.75,0,0,1,0); x.line('brs',24,TA,.8,-1,.15); x.line('flu',32,TB,.5,1,.3); x.line('brs',32,TB,.65,-1,-.2)
    x.out('musica_contrario',.34,.81,.57,.45,((11,12),(24,32),(35,36)))

def blabla(): # Tema de heroína: metal épico com orquestra. Galope, hino, um respiro antes da carga e o hino de novo, um tom acima.
    x=M(160,48); A='D A Bm G D A G A'; B='Bm G D A Bm G Em A'; C='G A F#m Bm G A D A'
    TA='A4:1 D5:1 F#5:1.5 E5:.5 | E5:1.5 D5:.5 C#5:1 A4:1 | D5:1 F#5:1 B5:1.5 A5:.5 | G5:3 F#5:.5 G5:.5 | A5:2 F#5:1 D5:1 | C#6:1.5 B5:.5 A5:2 | B5:1 A5:.5 G5:.5 D5:1 G5:1 | A5:4'
    TB='F#5:1.5 G5:.5 F#5:1 D5:1 | B4:1 D5:1 G5:2 | F#5:1 A5:1 D6:1.5 C#6:.5 | C#6:1 B5:.5 A5:.5 E5:2 | D5:1 F#5:1 B5:1 C#6:1 | D6:2 B5:1 G5:1 | E5:1 G5:1 B5:1 D6:1 | C#6:4'
    TC='B4:2 D5:1 G5:1 | E5:3 C#5:1 | A4:1 C#5:1 F#5:2 | D5:4 | B4:1 D5:1 G5:1 A5:1 | C#6:2 A5:1 E5:1 | F#5:2 A5:1 D6:1 | C#6:4'
    for i,c in enumerate(f'{B} {A} {B} {C} {A} {B}'.split()):
        t=i*4; s=i//8; k=i%8; u=2*(s>3); r=at((ch(c)[0]+u)%12,33); g=at((ch(c)[0]+u)%12,38); V=[m+u for m in voz(c,55)]
        if s==3 and k<6: # respiro: harpa, cordas e uma caixa distante
            for q,m in enumerate((r+12,V[0],V[1],V[2],V[0]+12,V[2],V[1],V[0])): x.a('plk',t+q/2,1.3,m,.85 if q==0 else .6,-.4+q*.1,.6)
            [x.a('str',t,3.9,m,.5,(j-1)*.5,1300+k*150) for j,m in enumerate(V)]; x.a('bas',t,3.7,r,1)
            [x.a('snr',t+q,1,0,.06+k*.03,.1,22) for q in (0,.5,.75,1,2,2.5,2.75,3,3.5)]; x.a('tim',t,1,r+12 if r<38 else r,.4)
            if k>3: [x.a('cho',t,3.9,m+12,.4,(j-1)*.5) for j,m in enumerate(V)]
            continue
        if s==3: # a carga
            for q in range(8): x.a('tai',t+q/2,1,(33,36)[q%2],.5+q*.05+(k-6)*.3,-.3+q*.08); x.a('gtr',t+q/2,.45,g,.5,0,1); x.a('bas',t+q/2,.42,r,1.6)
            [x.a('snr',t+q/4,1,0,.2+q*.02+(k-6)*.25,.1,20) for q in range(16)]; [x.a('cho',t,3.9,m+12,.5,(j-1)*.5) for j,m in enumerate(V)]
            if k==6: x.a('swl',t,8,0,1)
            continue
        for q in range(4): # galope
            for e,v in ((0,1),(.5,.7),(.75,.75)):
                x.a('gtr',t+q+e,.24 if e else .46,g,.5*v,0,0 if (q==0 and e==0) else 1); x.a('bas',t+q+e,.22 if e else .42,r,2*v)
                x.a('kck',t+q+e,1,0,.95*v)
        for q in (1,3): x.a('snr',t+q,1,0,1,.0,14)
        [x.a('hat',t+q/2,1,0,1 if q%2==0 else .6,.3) for q in range(8)]
        for q in range(16): x.a('str',t+q/4,.2,V[(0,1,2,1)[q%4]]+12,.55 if q%4==0 else .4,.4 if q%2 else -.4,1700)
        x.a('tim',t,1,r+12 if r<38 else r,.7)
        if s in(2,4,5): [x.a('cho',t,3.9,m+12,.5,(j-1)*.5) for j,m in enumerate(V)]
        if s>3: [x.a('org',t,3.8,m,.3,(j-1)*.3) for j,m in enumerate(V)]; x.a('bel',t,1,r+24,.25,-.3)
        if k in(0,4): x.a('crs',t,1,0,.9,-.3); x.a('crs',t,1,0,.5,.4)
        if k==7: [(x.a('snr',t+2+q/4,1,0,.5+q*.06,0,18),x.a('tai',t+2+q/4,1,41-q,.6,-.5+q*.14)) for q in range(8)]
    x.line('brs',0,TB,.55,-1,.1,.9)
    for b,T,o in ((8,TA,0),(16,TB,0),(32,TA,1/6),(40,TB,1/6)):
        x.line('brs',b,T,1.7,o,.1); x.line('brs',b,T,1,o-1,-.25); x.line('str',b,T,1,o,.3,1,2800)
        if b>30: x.line('cho',b,T,.6,o,0,1); x.line('str',b,T,.45,o+1,-.3,1,3000)
    x.line('flu',24,TC,.8,0,.1); x.line('brs',24,TC,.55,-1,-.2)
    x.out('musica_blabla',.36,.82,.45,.45)

T={'escolhas':escolhas,'ratos':ratos,'lobo':lobo,'slime':slime,'goblins':goblins,'esqueletos':esqueletos,'cogumelo':cogumelo,'bruxa':bruxa,'troll':troll,'alfa':alfa,'mimico':mimico,'disco':disco,'vampiro':vampiro,'medusa':medusa,'flautista':flautista,'semcabeca':semcabeca,'paladino':paladino,'feiticeira':feiticeira,'arqueira':arqueira,'lince':lince,'cobra':cobra,'contrario':contrario,'blabla':blabla}
for k in sys.argv[1:] or T: T[k]()
