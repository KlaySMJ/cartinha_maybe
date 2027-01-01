# Músicas provisórias das escolhas e dos chefes, por código. Uso, numa pasta vazia:
#   gcc -O3 -ffast-math -o syn <repo>/tools/musica_rodolf_syn.c -lm && python3 <repo>/tools/musica_rodadas.py [nomes]
# Cada uma imprime a duração do laço: ela vai em LACO, em src/ui/som.js.
import random,re,subprocess,sys
NT={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def n(s): m=re.match(r'([A-G])([#b]?)(\d)$',s); return NT[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def mel(s):
    for bar in s.split('|'):
        v=[x.split(':') for x in bar.split()]; assert abs(sum(float(d) for _,d in v)-4)<1e-6,bar
        for a,b in v: yield (None if a=='-' else n(a)),float(b)
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'m9':(0,3,7,10,14),'9':(0,4,7,10,14),'M7':(0,4,7,11),'m7b5':(0,3,6,10),'5':(0,7,12)}
def ch(c): m=re.match(r'([A-G][#b]?)(.*)$',c); return n(m[1]+'0')%12,Q[m[2]]
def at(pc,lo): return lo+(pc-lo)%12
def voz(c,lo,sem_baixo=False): r,q=ch(c); return sorted(at((r+i)%12,lo) for i in (q[1:] if sem_baixo else q))
class M:
    def __init__(s,bpm,bars,swing=0): s.b=60/bpm; s.L=bars*4*s.b; s.e=[]; s.sw=swing; s.R=random.Random(7)
    def a(s,k,beat,d,m,v,pan=0,p=0,solto=.006):
        f=beat%1
        if s.sw and abs(f-.5)<.01: beat+=s.sw
        s.e.append((k,max(0,beat*s.b+s.R.uniform(0,solto)),d*s.b,m,v*s.R.uniform(.92,1.05),pan,p))
    def line(s,k,bar,txt,v,oct=0,pan=0,leg=.95,p=0,det=0,eco=0):
        t=bar*4
        for m,d in mel(txt):
            if m is not None:
                x=m+12*oct+(s.R.uniform(-det,det) if det else 0); s.a(k,t,d*leg,x,v,pan,p)
                if eco: s.a(k,t+.75,d*leg,x,v*eco,-pan or .5,p); s.a(k,t+1.5,d*leg,x,v*eco*eco,pan,p)
            t+=d
    def out(s,name,wet,fb,gain,br):
        with open(name+'.txt','w') as f:
            for c in range(3):
                for z,e in enumerate(s.e):
                    t=e[1]+c*s.L
                    if t<2*s.L+2: f.write('%s %.5f %.5f %g %g %g %g %d\n'%(e[0],t,*e[2:],z))
        subprocess.run(['./syn',name+'.txt',name+'.raw',str(2*s.L+2),str(wet),str(fb),str(gain),str(br)],check=True)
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

T={'escolhas':escolhas,'ratos':ratos,'lobo':lobo,'slime':slime}
for k in sys.argv[1:] or T: T[k]()
