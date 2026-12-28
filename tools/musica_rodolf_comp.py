import subprocess,sys,re
NT={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def n(s): m=re.match(r'([A-G])([#b]?)(\d)',s); return NT[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def mel(s): # "D4:2 Eb4:1 -:1"
    for x in s.split():
        if x=='|': continue
        a,b=x.split(':'); yield (None if a=='-' else n(a)),float(b)
class M:
    def __init__(s,bpm,bars): s.b=60/bpm; s.bars=bars; s.L=bars*4*s.b; s.e=[]
    def a(s,k,beat,d,m,v,pan=0,p=0): s.e.append((k,beat*s.b,d*s.b,m,v,pan,p))
    def line(s,k,bar,txt,v,oct=0,pan=0,leg=.95,p=0):
        t=bar*4
        for m,d in mel(txt):
            if m is not None: s.a(k,t,d*leg,m+12*oct,v,pan,p)
            t+=d
        return t/4
    def out(s,name,wet,fb,gain,br):
        with open(name+'.txt','w') as f:
            for c in range(3):
                for z,e in enumerate(s.e):
                    t=e[1]+c*s.L
                    if t<2*s.L+3: f.write('%s %.5f %.5f %g %g %g %g %d\n'%(e[0],t,*e[2:],z))
        subprocess.run(['./syn',name+'.txt',name+'.raw',str(2*s.L+2),str(wet),str(fb),str(gain),str(br)],check=True)
        subprocess.run(f"ffmpeg -v error -y -f f32le -ar 44100 -ac 2 -ss {s.L} -i {name}.raw -t {s.L+.6} -af afade=t=in:d=0.004 -c:a libmp3lame -b:a 128k {name}.mp3",shell=True,check=True)
        print(name,s.L)
CH={'Dm':('D','D F A'),'Bb':('Bb','Bb D F'),'Gm':('G','G Bb D'),'A':('A','A C# E'),'Eb':('Eb','Eb G Bb'),'F':('F','F A C'),'C':('C','C E G'),'E':('E','E G# B')}
def tri(c,lo): # voicing fechado a partir de lo
    r=[]
    for x in CH[c][1].split():
        m=n(x+'0')
        while m<lo: m+=12
        r.append(m)
    return sorted(r)
def root(c,lo):
    m=n(CH[c][0]+'0')
    while m<lo: m+=12
    return m

# ---------- Fase 1: a corte do rei. Lenta, ré menor, órgão, metais, coro e tambores. ----------
r=M(76.8,32)
prog='Dm Bb Gm A Dm Eb A Dm | Dm Bb Gm A Dm Eb A Dm | Bb C Dm Dm Gm Eb A A | Dm F Bb Eb Gm Bb A A'.replace('| ','').split()
T1="D4:2 Eb4:1 D4:1 | F4:3 E4:.5 D4:.5 | Bb3:2 D4:1 G4:1 | E4:3 C#4:1 | A4:2 F4:1 D4:1 | Eb4:2 G4:1.5 F4:.5 | E4:1.5 C#4:.5 E4:1 A3:1 | D4:4"
T2="D4:1.5 F4:.5 Bb4:2 | C5:1.5 Bb4:.5 G4:2 | A4:3 G4:.5 F4:.5 | A4:2 D5:2 | Bb4:1.5 A4:.5 G4:1 D4:1 | Eb4:1.5 G4:.5 Bb4:2 | A4:2 C#5:2 | E5:3 -:1"
T3="D5:2 Eb5:1 D5:1 | C5:3 A4:1 | Bb4:2 D5:1 F5:1 | Eb5:3 D5:1 | Bb4:1.5 D5:.5 G5:2 | F5:2 D5:1 Bb4:1 | A4:1.5 C#5:.5 E5:2 | A4:2 A3:2"
for i,c in enumerate(prog):
    t=i*4; s=i//8
    R=root(c,33)
    r.a('org',t,3.95,R,.55 if s else .7); 
    for m in tri(c,50): r.a('org',t,3.9,m,.34 if s in(0,3) else .24,(m%5-2)*.1)
    # contrabaixo de metais: pontuado, passo de marcha
    for q,d in ((0,1.4),(1.5,.4),(2,1.4),(3.5,.4)): r.a('brs',t+q,d,R+(12 if R<36 else 0),.6 if s else .45,-.25)
    # cordas em colcheias a partir da segunda parte
    if s>=1:
        v=tri(c,50); pat=[v[0],v[0],v[1],v[0],v[2],v[0],v[1],v[0]]
        for q,m in enumerate(pat):
            r.a('str',t+q/2,.4,m,.5 if q%4==0 else .36,.35,1100); r.a('str',t+q/2,.4,m-12,.42,-.35,900)
        if s==3:
            for q in range(16): r.a('str',t+q/4,.2,v[(q//2)%3]+12,.2+(q%4==0)*.1,.5,1700)
    # coro
    if s in(1,3):
        for j,m in enumerate(tri(c,57 if s==1 else 62)): r.a('cho',t,3.9,m,.34 if s==1 else .42,(-.5,0,.5)[j])
        r.a('cho',t,3.9,root(c,45),.34,0)
    # percussão
    tm=root(c,38) if root(c,38)<46 else root(c,38)-12
    r.a('tai',t,1,31,.95); r.a('tim',t,1,tm,.6,.15)
    if s==0:
        r.a('tai',t+2.5,1,33,.45,-.2); r.a('tai',t+3,1,31,.65)
    else:
        for q,ve in ((1.5,.5),(2,.8),(3,.5),(3.5,.65)): r.a('tai',t+q,1,31+(q==1.5)*3,ve,-.2)
        r.a('snr',t+1,1,0,.34,.1,14); r.a('snr',t+3,1,0,.4,.1,14)
        for q in (2.5,2.75,3.5,3.75): r.a('snr',t+q,1,0,.13 if s<3 else .2,.1,24)
    if i%8==7:
        for q in range(8): r.a('tim',t+2+q/4,1,tm if q%2 else tm,.2+q*.05,.15)
        r.a('swl',t+2,2,0,.5)
    if i%8==0: r.a('crs',t,1,0,.55 if s else .35,.2); r.a('bel',t,1,n('D3'),.55,-.2)
    elif s==0 and i%4==0 or s==2 and i%2==0: r.a('bel',t,1,root(c,50),.38,-.2)
r.line('brs',0,T1,.62,-1,.15); r.line('brs',0,T1,.3,0,-.1)
r.line('brs',8,T1,.75,0,.15); r.line('brs',8,T1,.55,-1,-.2); r.line('str',8,T1,.3,1,.3,1,1800)
r.line('cho',16,T2,.6,0,0,1); r.line('str',16,T2,.45,0,-.2,1,1700); r.line('org',16,T2,.2,1)
r.line('brs',24,T3,.8,0,.15); r.line('brs',24,T3,.62,-1,-.2); r.line('str',24,T3,.36,1,.3,1,2000)
r.out('musica_rodolf',.5,.86,.85,.9)

# ---------- Fase 2: o javali. 168 bpm, guitarras, bumbo duplo, o mesmo tema em cima. ----------
j=M(168,64)
G='D2'
def chug(bar,pat,root_=n('D2'),v=.9):
    # pat: 16 semicolcheias; x abafada, . pausa, letra aberta com intervalo
    iv={'0':0,'1':1,'3':3,'5':5,'6':6,'7':7,'8':8,'2':2,'4':4}; q=0
    while q<16:
        c=pat[q]
        if c=='x': j.a('gtr',bar*4+q/4,.23,root_,v,0,1); j.a('bas',bar*4+q/4,.22,root_-12,.7)
        elif c in iv:
            e=q+1
            while e<16 and pat[e]=='-': e+=1
            j.a('gtr',bar*4+q/4,(e-q)/4*.96,root_+iv[c],v,0,0); j.a('bas',bar*4+q/4,(e-q)/4*.95,root_-12+iv[c],.75)
        q+=1
def drums(bar,kind,fill=False):
    t=bar*4
    if kind=='gal':
        for q in range(4):
            for x in (0,.5,.75): j.a('kck',t+q+x,1,0,.85 if x==0 else .65)
        for q in (1,3): j.a('snr',t+q,1,0,.85,0,15)
        for q in range(8): j.a('hat',t+q/2,1,0,.7 if q%2==0 else .45,.35)
    if kind=='dbl':
        for q in range(16): j.a('kck',t+q/4,1,0,.8 if q%4==0 else .55)
        for q in (1,3): j.a('snr',t+q,1,0,.95,0,14)
        for q in range(4): j.a('crs',t+q,1,0,.26,.35)
    if kind=='hlf':
        for q in (0,.75,1.5,2.75,3.5): j.a('kck',t+q,1,0,.9)
        j.a('snr',t+2,1,0,1,0,9); j.a('tai',t,1,31,.7); j.a('tai',t+2,1,34,.6)
        for q in range(4): j.a('hat',t+q,1,0,.7,.35)
    if fill:
        for q in range(8): j.a('snr',t+2+q/4,1,0,.45+q*.06,0,20); j.a('tai',t+2+q/4,1,38-q,.45,-.4+q*.1)
RA=['0-xx0-xx0-xx1-0-','0-xx0-xx3-xx1-0-','0-xx0-xx0-xx1-0-','6-xx5-xx3---1---']
RB=['0-xxxxxx1-xxxxxx','3-xxxxxx1-xxxxxx','0-xxxxxx1-xxxxxx','6-xxxxxx5-xxxxxx']
RC=['0-----x-1-----x-','0-----x-6-5-3-1-']
for b in range(8): chug(b,RA[b%4]); drums(b,'gal',b==7)
for i,c in enumerate('Dm Dm Bb Bb Gm Eb A A Dm Dm Bb C Gm Eb A A'.split()):
    b=8+i; R=root(c,33); chug(b,'xxxxxxxx0-xx0-xx' if i%2 else '0-xxxxxx0-xxxxxx',R); drums(b,'dbl',i in(7,15))
    for m in tri(c,57): j.a('org',b*4,3.8,m,.26,(m%5-2)*.15)
for i in range(8): b=24+i; chug(b,RC[i%2]); drums(b,'hlf',i==7)
for i in range(16): b=32+i; chug(b,(RB if i<8 else RA)[i%4]); drums(b,'dbl' if i<8 else 'gal',i%8==7)
for i,c in enumerate('Dm F Bb Eb Gm Bb A A Dm F Bb Eb Gm Eb A A'.split()):
    b=48+i; R=root(c,33); chug(b,'0-xxxxxx0-xxxxxx',R); drums(b,'dbl',i in(7,15))
    for k,m in enumerate(tri(c,62)): j.a('cho',b*4,3.9,m,.46,(-.5,0,.5)[k])
    for m in tri(c,50): j.a('org',b*4,3.8,m,.3)
    j.a('tim',b*4,1,root(c,33)+12 if R<40 else R,.5)
for b in (0,8,16,24,32,40,48,56): j.a('crs',b*4,1,0,.8,-.3); j.a('crs',b*4,1,0,.6,.4)
for b in (7,23,31,47,63): j.a('swl',b*4+1,3,0,.6)
# o tema do rei, agora em compassos inteiros
J1="D4:2 Eb4:1 D4:1 | F4:3 D4:1 | D4:1.5 F4:.5 Bb4:2 | A4:2 F4:2 | G4:1.5 A4:.5 Bb4:2 | G4:2 Eb4:2 | E4:1 C#4:1 E4:1 G4:1 | A4:4 | A4:2 Bb4:1 A4:1 | F4:3 D4:1 | F4:1.5 D4:.5 Bb4:2 | C5:3 Bb4:1 | Bb4:1 G4:1 D4:1 G4:1 | Bb4:2 G4:2 | A4:1 C#5:1 E5:2 | C#5:2 A4:2"
j.line('brs',8,J1,.95,0,.1); j.line('brs',8,J1,.7,-1,-.15); j.line('str',8,J1,.4,1,.3,1,2400)
J2="-:2 D4:2 | Eb4:2 D4:2 | -:2 D4:2 | G#4:2 F4:2 | -:2 D4:2 | Eb4:2 D4:2 | A4:2 G#4:2 | F4:2 Eb4:2"
j.line('cho',24,J2,.9,0,0,1); j.line('cho',24,J2,.8,-1,0,1); j.line('org',24,J2,.4,0)
for i in range(8):
    for q in range(8): j.a('str',(32+i)*4+q/2,.4,n('D4')+(0,1,0,3,0,1,6,5)[q],.5,.4 if q%2 else -.4,2600)
for i in range(8,16): j.a('brs',(32+i)*4,1.4,n('D3')+(0,0,1,1,0,0,6,5)[i%8],.9); j.a('brs',(32+i)*4+2,1.4,n('D3')+(1,3,0,3,1,3,5,1)[i%8],.9)
J3="D5:2 Eb5:1 D5:1 | C5:2 A4:1 F4:1 | Bb4:2 D5:1 F5:1 | Eb5:3 D5:1 | Bb4:1 D5:1 G5:2 | F5:2 D5:2 | E5:1 C#5:1 A4:1 C#5:1 | E5:4 | D5:2 Eb5:1 D5:1 | F5:3 C5:1 | D5:1.5 F5:.5 Bb5:2 | G5:2 Eb5:2 | D5:1 G5:1 Bb5:2 | G5:2 Eb5:2 | C#5:1 E5:1 A5:2 | A4:2 A3:2"
j.line('brs',48,J3,.95,0,.1); j.line('brs',48,J3,.8,-1,-.15); j.line('str',48,J3,.42,0,.3,1,2800)
j.out('musica_javali',.32,.78,.6,.35)
