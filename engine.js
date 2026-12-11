const E=(()=>{
const ST='甲乙丙丁戊己庚辛壬癸',STK='갑을병정무기경신임계',BR='子丑寅卯辰巳午未申酉戌亥',BRK='자축인묘진사오미신유술해';
const SEL=[0,0,1,1,2,2,3,3,4,4],BEL=[4,2,0,0,2,1,1,2,3,3,2,4];
const HID=[[8,9],[9,7,5],[4,2,0],[0,1],[1,9,4],[4,6,2],[2,5,3],[3,1,5],[4,8,6],[6,7],[7,3,4],[4,0,8]];
const TGN=[['비견','겁재'],['식신','상관'],['편재','정재'],['편관','정관'],['편인','정인']];
const UNS=['장생','목욕','관대','건록','제왕','쇠','병','사','묘','절','태','양'],CS=[11,6,2,9,2,9,5,0,8,3];
const TERMS=['춘분','청명','곡우','입하','소만','망종','하지','소서','대서','입추','처서','백로','추분','한로','상강','입동','소설','대설','동지','소한','대한','입춘','우수','경칩'];
const mod=(a,n)=>((a%n)+n)%n,pidx=(s,b)=>mod(6*s-5*b,60),D2R=Math.PI/180,n360=x=>mod(x,360);
const tgr=(d,o)=>mod(SEL[o]-SEL[d],5);
const tg=(d,o)=>TGN[tgr(d,o)][(d%2)===(o%2)?0:1];
const uns=(s,b)=>UNS[s%2===0?mod(b-CS[s],12):mod(CS[s]-b,12)];
function dT(y){let t;
 if(y<1900){const u=(y-1820)/100;return -20+32*u*u}
 if(y<1920){t=y-1900;return -2.79+1.494119*t-0.0598939*t*t+0.0061966*t**3-0.000197*t**4}
 if(y<1941){t=y-1920;return 21.20+0.84493*t-0.0761*t*t+0.0020936*t**3}
 if(y<1961){t=y-1950;return 29.07+0.407*t-t*t/233+t**3/2547}
 if(y<1986){t=y-1975;return 45.45+1.067*t-t*t/260-t**3/718}
 if(y<2005){t=y-2000;return 63.86+0.3345*t-0.060374*t*t+0.0017275*t**3+0.000651814*t**4+0.00002373599*t**5}
 if(y<2050){t=y-2000;return 62.92+0.32217*t+0.005589*t*t}
 if(y<2150){const u=(y-1820)/100;return -20+32*u*u-0.5628*(2150-y)}
 const u=(y-1820)/100;return -20+32*u*u}
function jdn(y,m,d){const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045}
function ymd(J){const a=J+32044,b=Math.floor((4*a+3)/146097),c=a-Math.floor(146097*b/4),d=Math.floor((4*c+3)/1461),e=c-Math.floor(1461*d/4),m=Math.floor((5*e+2)/153);return[100*b+d-4800+Math.floor(m/10),m+3-12*Math.floor(m/10),e-Math.floor((153*m+2)/5)+1]}
const VL=["175347046,0,0;3341656,4.6692568,6283.07585;34894,4.6261,12566.1517;3497,2.7441,5753.3849;3418,2.8289,3.5231;3136,3.6277,77713.7715;2676,4.4181,7860.4194;2343,6.1352,3930.2097;1324,0.7425,11506.7698;1273,2.0371,529.691;1199,1.1096,1577.3435;990,5.233,5884.927;902,2.045,26.298;857,3.508,398.149;780,1.179,5223.694;753,2.533,5507.553;505,4.583,18849.228;492,4.205,775.523;357,2.92,0.067;317,5.849,11790.629;284,1.899,796.298;271,0.315,10977.079;243,0.345,5486.778;206,4.806,2544.314;205,1.869,5573.143;202,2.458,6069.777;156,0.833,213.299;132,3.411,2942.463;126,1.083,20.775;115,0.645,0.98;103,0.636,4694.003;102,0.976,15720.839;102,4.267,7.114;99,6.21,2146.17;98,0.68,155.42;86,5.98,161000.69;85,1.3,6275.96;85,3.67,71430.7;80,1.81,17260.15;79,3.04,12036.46;75,1.76,5088.63;74,3.5,3154.69;74,4.68,801.82;70,0.83,9437.76;62,3.98,8827.39;61,1.82,7084.9;57,2.78,6286.6;56,4.39,14143.5;56,3.47,6279.55;52,0.19,12139.55;52,1.33,1748.02;51,0.28,5856.48;49,0.49,1194.45;41,5.37,8429.24;41,2.4,19651.05;39,6.17,10447.39;37,6.04,10213.29;37,2.57,1059.38;36,1.71,2352.87;36,1.78,6812.77;33,0.59,17789.85;30,0.44,83996.85;30,2.74,1349.87;25,3.16,4690.48","628331966747,0,0;206059,2.678235,6283.07585;4303,2.6351,12566.1517;425,1.59,3.523;119,5.796,26.298;109,2.966,1577.344;93,2.59,18849.23;72,1.14,529.69;68,1.87,398.15;67,4.41,5507.55;59,2.89,5223.69;56,2.17,155.42;45,0.4,796.3;36,0.47,775.52;29,2.65,7.11;21,5.34,0.98;19,1.85,5486.78;19,4.97,213.3;17,2.99,6275.96;16,0.03,2544.31;16,1.43,2146.17;15,1.21,10977.08;12,2.83,1748.02;12,3.26,5088.63;12,5.27,1194.45;12,2.08,4694;11,0.77,553.57;10,1.3,6286.6;10,4.24,1349.87;9,2.7,242.73;9,5.64,951.72;8,5.3,2352.87;6,2.65,9437.76;6,4.67,4690.48","52919,0,0;8720,1.0721,6283.0758;309,0.867,12566.152;27,0.05,3.52;16,5.19,26.3;16,3.68,155.42;10,0.76,18849.23;9,2.06,77713.77;7,0.83,775.52;5,4.66,1577.34;4,1.03,7.11;4,3.44,5573.14;3,5.14,796.3;3,6.05,5507.55;3,1.19,242.73;3,6.12,529.69;3,0.31,398.15;3,2.28,553.57;2,4.38,5223.69;2,3.75,0.98","289,5.844,6283.076;35,0,0;17,5.49,12566.15;3,5.2,155.42;1,4.72,3.52;1,5.3,18849.23;1,5.97,242.73","114,3.142,0;8,4.13,6283.08;1,3.84,12566.15","1,3.14,0"].map(t=>t.split(';').map(r=>r.split(',').map(Number)));
function sunLon(jde){const tau=(jde-2451545)/365250,T=tau*10;let L=0;
 for(let i=0;i<6;i++){let s=0;for(const [a,b,c] of VL[i])s+=a*Math.cos(b+c*tau);L+=s*tau**i}
 const Om=(125.04452-1934.136261*T)*D2R,Ls=(280.4665+36000.7698*T)*D2R,Lm=(218.3165+481267.8813*T)*D2R,M=(357.52911+35999.05029*T)*D2R;
 const dpsi=-17.2*Math.sin(Om)-1.32*Math.sin(2*Ls)-0.23*Math.sin(2*Lm)+0.21*Math.sin(2*Om),R=1.00014-0.016708*Math.cos(M)-0.000139*Math.cos(2*M);
 return n360(L/1e8/D2R+180+(-0.09033+dpsi-20.4898/R)/3600)}
function solve(lon,j){for(let i=0;i<60;i++){const d=mod(lon-sunLon(j)+180,360)-180;j+=d*365.2422/360;if(Math.abs(d)<1e-7)break}return j}
function termUT(Y,lon){lon=n360(lon);const base=lon>=285?Y-1:Y,g=2451623.81+365.2422*(base-2000)+lon/360*365.2422;return solve(lon,g)-dT(Y)/86400}
function nmUT(k){const T=k/1236.85,s=Math.sin;
 let J=2451550.09766+29.530588861*k+0.00015437*T*T-0.00000015*T**3+0.00000000073*T**4;
 const Ec=1-0.002516*T-0.0000074*T*T,M=(2.5534+29.1053567*k-0.0000014*T*T-0.00000011*T**3)*D2R,
 Mp=(201.5643+385.81693528*k+0.0107582*T*T+0.00001238*T**3-0.000000058*T**4)*D2R,
 F=(160.7108+390.67050284*k-0.0016118*T*T-0.00000227*T**3+0.000000011*T**4)*D2R,
 Om=(124.7746-1.56375588*k+0.0020672*T*T+0.00000215*T**3)*D2R;
 J+=-0.4072*s(Mp)+0.17241*Ec*s(M)+0.01608*s(2*Mp)+0.01039*s(2*F)+0.00739*Ec*s(Mp-M)-0.00514*Ec*s(Mp+M)+0.00208*Ec*Ec*s(2*M)-0.00111*s(Mp-2*F)-0.00057*s(Mp+2*F)+0.00056*Ec*s(2*Mp+M)-0.00042*s(3*Mp)+0.00042*Ec*s(M+2*F)+0.00038*Ec*s(M-2*F)-0.00024*Ec*s(2*Mp-M)-0.00017*s(Om)-0.00007*s(Mp+2*M)+0.00004*s(2*Mp-2*F)+0.00004*s(3*M)+0.00003*s(Mp+M-2*F)+0.00003*s(2*Mp+2*F)-0.00003*s(Mp+M+2*F)+0.00003*s(Mp-M+2*F)-0.00002*s(Mp-M-2*F)-0.00002*s(3*Mp+M)+0.00002*s(4*Mp);
 const A=[[299.77,0.107408,0.000325],[251.88,0.016321,0.000165],[251.83,26.651886,0.000164],[349.42,36.412478,0.000126],[84.66,18.206239,0.00011],[141.74,53.303771,0.000062],[207.14,2.453732,0.00006],[154.84,7.30686,0.000056],[34.52,27.261239,0.000047],[207.19,0.121824,0.000042],[291.34,1.844379,0.00004],[161.72,24.198154,0.000037],[239.56,25.513099,0.000035],[331.55,3.592518,0.000023]];
 for(const [a,b,c] of A)J+=c*s((a+b*k-(a===299.77?0.009173*T*T:0))*D2R);
 return J-dT(2000+k/12.3685)/86400}
const KD=jd=>Math.floor(jd+0.5+0.375);
function nmBefore(J){let k=Math.floor((J-2451550.1)/29.530588861);while(KD(nmUT(k))>J)k--;while(KD(nmUT(k+1))<=J)k++;return k}
const LC={};
function lunarYear(Y){if(LC[Y])return LC[Y];
 const k1=nmBefore(KD(termUT(Y-1,270))),k2=nmBefore(KD(termUT(Y,270))),st=[];
 for(let k=k1;k<=k2;k++)st.push(KD(nmUT(k)));
 const zq=[KD(termUT(Y-1,270))];for(let l=300;l<=630;l+=30)zq.push(KD(termUT(Y,l%360)));
 const n=k2-k1;let leap=-1;
 if(n===13)for(let i=1;i<13;i++)if(!zq.some(z=>z>=st[i]&&z<st[i+1])){leap=i;break}
 const ms=[];let num=11,yr=Y-1;
 for(let i=0;i<n;i++){let lp=false;if(i>0){if(i===leap)lp=true;else{num=num%12+1;if(num===1)yr=Y}}ms.push({s:st[i],e:st[i+1],n:num,l:lp,y:yr})}
 return LC[Y]=ms}
function s2l(J){const Y=ymd(J)[0];for(const y of [Y,Y+1,Y-1]){const m=lunarYear(y).find(o=>J>=o.s&&J<o.e);if(m)return{y:m.y,m:m.n,l:m.l,d:J-m.s+1,len:m.e-m.s}}return null}
function lmonth(LY,n,l){for(const y of [LY,LY+1]){const m=lunarYear(y).find(o=>o.y===LY&&o.n===n&&o.l===l);if(m)return m}return null}
const DST=[[1948,6,1,9,13],[1949,4,3,9,11],[1950,4,1,9,10],[1951,5,6,9,9],[1955,5,5,9,9],[1956,5,20,9,30],[1957,5,5,9,22],[1958,5,4,9,21],[1959,5,3,9,20],[1960,5,1,9,18],[1987,5,10,10,11],[1988,5,8,10,9]];
function tz(y,m,d){const J=jdn(y,m,d);const base=(J>=jdn(1908,4,1)&&J<jdn(1912,1,1))||(J>=jdn(1954,3,21)&&J<jdn(1961,8,10))?8.5:9;const r=DST.find(a=>a[0]===y&&J>=jdn(y,a[1],a[2])&&J<jdn(y,a[3],a[4]));return{base,dst:r?1:0}}
function kst(jd){const t=jd+0.5+0.375,dj=Math.floor(t),[y,m,d]=ymd(dj),mins=Math.round((t-dj)*1440),h=Math.floor(mins/60)%24,mi=mins%60;return{y,m,d,h,mi}}
const NS=[9,8,7,6,5,9,8,7,6,5],NB=[9,8,7,6,5,4,9,8,7,6,5,4];
function shinsal(P){const ds=P.d.s,br=[P.h?P.h.b:null,P.d.b,P.m.b,P.y.b],res=[[],[],[],[]],add=(i,n)=>{if(!res[i].includes(n))res[i].push(n)};
 const CY=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[5,3],[5,3]];
 const grp=b=>[8,0,4].includes(b)?0:[2,6,10].includes(b)?1:[5,9,1].includes(b)?2:3;
 const DOHWA=[9,3,6,0],YEOK=[2,8,11,5],HWA=[4,10,1,7],YANG={0:3,2:6,4:6,6:9,8:0},MUN=[5,6,8,9,8,9,11,0,2,3],HONG=[6,6,2,7,4,4,10,9,0,8];
 br.forEach((b,i)=>{if(b===null)return;
  if(CY[ds].includes(b))add(i,'천을귀인');
  for(const [bb,bi] of [[P.d.b,1],[P.y.b,3]]){if(bi===i)continue;const g=grp(bb);if(b===DOHWA[g])add(i,'도화살');if(b===YEOK[g])add(i,'역마살');if(b===HWA[g])add(i,'화개살')}
  if(YANG[ds]===b)add(i,'양인살');if(MUN[ds]===b)add(i,'문창귀인');if(HONG[ds]===b)add(i,'홍염살')});
 const BH=[pidx(0,4),pidx(1,7),pidx(2,10),pidx(3,1),pidx(4,4),pidx(8,10),pidx(9,1)];
 [P.h,P.d,P.m,P.y].forEach((q,i)=>{if(q&&BH.includes(pidx(q.s,q.b)))add(i,'백호살')});
 if([pidx(6,4),pidx(6,10),pidx(8,4),pidx(8,10),pidx(4,10)].includes(pidx(P.d.s,P.d.b)))add(1,'괴강살');
 const di=pidx(P.d.s,P.d.b),x=(di-di%10)%12,gm=[(x+10)%12,(x+11)%12];
 [0,2,3].forEach(i=>{if(br[i]!==null&&gm.includes(br[i]))add(i,'공망')});
 return{res,gm}}
function compute(p){
 let J;
 if(p.cal!=='solar'){const lp=p.cal==='leap',m=lmonth(p.y,p.m,lp);
  if(!m)throw Error(p.y+'년에는 음력 '+(lp?'윤':'')+p.m+'월이 없습니다.'+(lp?' 평달로 바꿔 보세요.':''));
  if(p.d>m.e-m.s)throw Error(p.y+'년 음력 '+(lp?'윤':'')+p.m+'월은 '+(m.e-m.s)+'일까지입니다.');J=m.s+p.d-1}
 else{J=jdn(p.y,p.m,p.d);if(ymd(J)[1]!==p.m)throw Error(p.y+'년 '+p.m+'월에는 '+p.d+'일이 없습니다.')}
 const [sy,sm,sd]=ymd(J),lun=s2l(J),known=p.hh!==null||p.sj!=null,z=p.tz!=null?{base:p.tz,dst:0}:tz(sy,sm,sd);
 // 시진(자시~해시)으로 고른 경우: 경도 보정·서머타임과 상관없이 고른 시진의 한가운데가 되도록 시계 시각을 거꾸로 구한다.
 // 12는 자정 전 자시(23~24시). 시계 시각이 24를 넘거나 0보다 작아도 아래 utc 식에서 앞뒤 날로 자연스럽게 넘어간다.
 const sjE=p.sj==null?null:p.sj===12?23.5:p.sj===0?0.5:p.sj*2;
 const hh=sjE!==null?(p.corr?sjE-p.lon/15+z.base+z.dst:sjE+z.dst):known?p.hh:12,mi=sjE!==null||!known?0:p.mi;
 const utc=J-0.5+(hh+mi/60-z.base-z.dst)/24,eff=p.corr?utc+p.lon/15/24:utc+z.base/24;
 const t=eff+0.5,dj=Math.floor(t),h=(t-dj)*24,dt=dT(sy)/86400,lam=sunLon(utc+dt),sec=Math.floor(n360(lam-315)/30);
 const yy=(sm<=2&&sec>=10)?sy-1:sy,ys=mod(yy-4,10),yb=mod(yy-4,12),ms=mod((ys%5)*2+2+sec,10),mb=(sec+2)%12;
 let di=mod(dj+49,60);const late=h>=23;if(late&&p.zi==='jo')di=(di+1)%60;
 let H=null;if(known){const hb=Math.floor((h+1)/2)%12,dsH=late&&p.zi==='ya'?(di+1)%10:di%10;H={s:mod((dsH%5)*2+hb,10),b:hb}}
 const P={h:H,d:{s:di%10,b:di%12},m:{s:ms,b:mb},y:{s:ys,b:yb}};
 const s0=n360(315+30*sec),fwd=(ys%2===0)===(p.sex==='M'),tgt=fwd?n360(s0+30):s0,tj=solve(tgt,utc+dt)-dt;
 const days=Math.abs(tj-utc),su=Math.max(1,Math.round(days/3)),mi60=pidx(ms,mb),dy=[];
 for(let k=1;k<=10;k++){const i=mod(mi60+(fwd?k:-k),60);dy.push({s:i%10,b:i%12,age:su+10*(k-1),year:sy+su+10*(k-1)})}
 const prevT=solve(s0,utc+dt)-dt,nextT=solve(n360(s0+30),utc+dt)-dt;
 const effT=kst(eff-0.375);
 // 토정비결
 const TY=2027,age=TY-lun.y+1,tae=NS[3]+NB[7],lm=lmonth(TY,lun.m,false),mlen=lm.e-lm.s,mst=(8+lun.m-1)%10,mbr=(lun.m+1)%12,wol=NS[mst]+NB[mbr];
 const dd=Math.min(lun.d,mlen),dJ=lm.s+dd-1,dix=mod(dJ+49,60),il=NS[dix%10]+NB[dix%12];
 const up=mod(age+tae,8)||8,mid=mod(mlen+wol,6)||6,low=mod(lun.d+il,3)||3;
 const tjm=[];for(let n=1;n<=12;n++){const o=lmonth(TY,n,false);tjm.push({n,s:(8+n-1)%10,b:(n+1)%12,start:ymd(o.s)})}
 return{p,P,solar:[sy,sm,sd],lun,known,z,effT,h,sec,fwd,days,su,dy,near:Math.min(utc-prevT,nextT-utc)*24,prevT:{lon:s0,at:kst(prevT)},nextT:{lon:n360(s0+30),at:kst(nextT)},ss:shinsal(P),
  tj:{age,tae,lm:lun.m,mlen,mst,mbr,wol,dd,dJ:ymd(dJ),dix,il,up,mid,low,lunY:lun.y,months:tjm}}}
return{ST,STK,BR,BRK,SEL,BEL,HID,TERMS,UNS,TGN,tg,tgr,uns,pidx,mod,compute,s2l,lmonth,termUT,kst,ymd,jdn,lunarYear,sunLon,NS,NB}})();
