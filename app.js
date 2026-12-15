{
const $=id=>document.getElementById(id);
const {ST,STK,BR,BRK,SEL,BEL,HID,TERMS,tg,tgr,uns,pidx,mod}=E;
const EL='木火土金水',ELK='목화토금수',GRP=['비겁','식상','재성','관성','인성'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cv=e=>'var(--w'+e+')',pad=n=>String(n).padStart(2,'0');
const DAY={
0:['큰 나무','곧게 위로 자라는 큰 나무의 기운입니다. 진취적이고 곧은 성품으로 한번 정한 방향은 쉽게 꺾지 않으며, 앞장서서 길을 여는 리더의 자질이 있습니다. 자존심이 강해 굽히기를 어려워하니, 바람에 휘는 법을 익히면 더 크게 자랍니다.'],
1:['풀과 덩굴','유연하게 뻗어 나가는 풀과 덩굴의 기운입니다. 환경에 적응하는 힘과 끈기가 뛰어나고, 사람과 관계를 잘 엮어 목표에 이릅니다. 섬세하고 실속을 챙기지만, 결정을 미루거나 남에게 기대는 버릇은 경계하세요.'],
2:['태양','세상을 비추는 태양의 기운입니다. 밝고 열정적이며 숨김이 없어 주변을 환하게 만듭니다. 표현력과 추진력이 좋고 공정함을 중시합니다. 다만 쉽게 달아오르고 식을 수 있어 꾸준함을 기르는 것이 과제입니다.'],
3:['촛불과 등불','어둠을 밝히는 등불의 기운입니다. 겉은 차분해도 안에 뜨거운 열정을 품었고, 한 가지에 깊이 몰입하는 집중력과 세심한 배려가 돋보입니다. 예민하고 걱정이 많을 수 있으니 마음을 쉬게 하는 시간이 필요합니다.'],
4:['큰 산','묵직하게 자리를 지키는 큰 산의 기운입니다. 믿음직하고 포용력이 있어 사람들이 기대어 옵니다. 신용을 중시하고 중재에 능합니다. 변화에 느리고 고집스러워 보일 수 있으니, 때로는 먼저 움직이는 결단이 필요합니다.'],
5:['기름진 논밭','만물을 길러 내는 논밭의 기운입니다. 현실적이고 꼼꼼하며 실속을 잘 챙기고, 사람과 일을 키워 내는 재주가 있습니다. 속마음을 잘 드러내지 않고 생각이 많은 편이니 마음을 나눌 상대를 곁에 두세요.'],
6:['바위와 쇠','단단한 바위와 쇠의 기운입니다. 결단력과 추진력이 강하고 의리와 정의감이 뚜렷합니다. 어려운 일일수록 힘을 내는 승부사형입니다. 말이 직설적이라 부딪힘이 생길 수 있으니 부드러운 표현을 곁들이면 좋습니다.'],
7:['보석','갈고 다듬은 보석의 기운입니다. 섬세하고 예리하며 미적 감각과 자존심이 높습니다. 완성도를 추구해 결과물이 깔끔하지만, 완벽주의와 예민함이 스스로를 지치게 할 수 있습니다.'],
8:['큰 강과 바다','넓게 흐르는 강과 바다의 기운입니다. 지혜롭고 생각의 스케일이 크며 자유로움을 좋아합니다. 사람과 정보를 두루 품는 포용력이 장점이고, 흐름이 넓은 만큼 방향을 잃지 않도록 목표를 분명히 하세요.'],
9:['비와 이슬','땅을 적시는 비와 이슬의 기운입니다. 총명하고 직관이 뛰어나며 조용히 주변을 살피는 배려심이 있습니다. 상상력과 감수성이 풍부하지만 생각이 많아 실행이 늦어질 수 있습니다.']};
const EMORE=['나무 기운이 많아 계획과 성장 욕구가 강하고 추진력이 있으나, 일을 벌이기만 하고 마무리가 약할 수 있습니다.','불 기운이 많아 열정과 표현력이 넘치지만, 성급함과 감정 기복을 다스려야 합니다.','흙 기운이 많아 안정과 신용을 중시하나, 변화가 더디고 생각이 한곳에 머무를 수 있습니다.','쇠 기운이 많아 결단과 원칙이 분명하지만, 날카로운 말과 융통성 부족을 조심해야 합니다.','물 기운이 많아 지혜와 적응력이 뛰어나지만, 생각이 깊어져 걱정과 망설임이 늘 수 있습니다.'];
const ELACK=['나무가 없어 새 일을 시작하는 추진력과 계획성을 의식적으로 채우면 좋습니다. 초록색, 동쪽, 아침 산책이 보탬이 됩니다.','불이 없어 표현과 열정을 드러내는 데 서툴 수 있습니다. 밝은 색, 햇볕, 사람들 앞에 서는 경험이 보탬이 됩니다.','흙이 없어 중심을 잡고 꾸준히 버티는 힘을 길러야 합니다. 규칙적인 생활과 저축 습관이 보탬이 됩니다.','쇠가 없어 결단하고 정리하는 힘을 기르면 좋습니다. 마감과 원칙을 정해 두는 습관이 보탬이 됩니다.','물이 없어 쉬어 가며 생각을 정리하는 여유가 필요합니다. 독서, 충분한 수면, 물가 휴식이 보탬이 됩니다.'];
const GMORE=['비겁이 강해 자립심과 경쟁심이 크고 내 사람을 챙깁니다. 동업과 금전 거래는 문서로 분명히 하세요.','식상이 강해 재능과 표현력이 뛰어나고 말과 손재주로 길을 엽니다. 말이 앞서지 않게 조절하면 좋습니다.','재성이 강해 현실 감각과 재물 운용 능력이 있고 결과를 중시합니다. 욕심이 앞서면 몸이 고단해집니다.','관성이 강해 책임감과 규범 의식이 뚜렷하고 조직에서 인정받습니다. 스스로를 너무 옥죄지 않도록 하세요.','인성이 강해 배움과 생각이 깊고 도움을 잘 받습니다. 생각만 하고 실행이 늦어지는 점을 경계하세요.'];
const GNONE=['비겁이 없어 혼자 버티는 일이 많을 수 있으니 믿을 동료를 만들어 두면 힘이 됩니다.','식상이 없어 속마음을 표현하는 연습이 필요합니다. 글이나 취미로 풀어내면 좋습니다.','재성이 없어 돈에 대한 욕심이 적은 편이니 관리 습관을 일부러 들이면 좋습니다.','관성이 없어 자유로운 기질입니다. 스스로 정한 규칙과 마감이 큰 힘이 됩니다.','인성이 없어 배움과 휴식을 의식적으로 챙기면 균형이 잡힙니다.'];
const SSD={'천을귀인':'어려울 때 귀인이 나타나 돕는 가장 좋은 길신입니다. 사람 복과 위기 회복력이 좋습니다.','문창귀인':'총명함과 학문, 글재주의 별입니다. 공부와 시험, 문서 일에 유리합니다.','도화살':'사람을 끄는 매력과 인기의 별입니다. 대인 관계와 예술, 서비스 분야에서 빛나며 이성 관계는 절제가 필요합니다.','역마살':'이동과 변화의 별입니다. 출장, 여행, 이사, 해외와 인연이 많고 한곳에 머무르면 답답함을 느낍니다.','화개살':'예술과 종교, 철학의 별입니다. 혼자 깊이 파고드는 집중력과 정신적인 감수성이 있습니다.','양인살':'칼날 같은 강한 기운입니다. 추진력과 승부욕이 크지만 다툼과 다치는 일을 조심해야 합니다.','홍염살':'다정하고 화려한 매력의 별입니다. 감성이 풍부하고 이성에게 인기가 많습니다.','백호살':'강한 에너지와 급격한 변화를 뜻합니다. 큰일을 해내는 힘이 되지만 건강과 안전에 늘 주의하세요.','괴강살':'우두머리 기질의 강한 별입니다. 결단력과 카리스마가 뛰어나며, 지나친 고집은 경계해야 합니다.','공망':'그 자리의 기운이 비어 있다는 뜻입니다. 해당 기둥이 뜻하는 일(년주는 조상·초년, 월주는 부모·사회, 시주는 자녀·말년)에서 기대를 낮추고 실속을 챙기면 오히려 편합니다.'};
const YTG={'비견':'나와 같은 기운이 들어와 자립심이 커지고 동료·경쟁자가 늘어납니다. 독립과 새 출발에 힘이 실리지만 지출과 경쟁도 커집니다.','겁재':'경쟁과 승부의 해입니다. 과감한 도전으로 판을 바꿀 수 있으나, 돈거래와 보증, 동업은 특히 조심하세요.','식신':'재능과 여유가 피어나는 해입니다. 먹고 사는 일이 순조롭고, 새 기술을 익히거나 일을 벌이기에 좋습니다.','상관':'표현과 변화의 해입니다. 아이디어와 말솜씨가 빛나지만 윗사람·규칙과 부딪히기 쉬우니 말을 다듬으세요.','편재':'큰 재물과 활동의 해입니다. 사업 확장, 투자, 바깥 활동이 늘어나며 기회가 큰 만큼 기복도 큽니다.','정재':'성실한 결실의 해입니다. 고정 수입과 저축, 살림이 안정되고 꾸준히 쌓아 온 것이 보상받습니다.','편관':'압박과 도전의 해입니다. 책임이 무거워지고 변수가 많지만, 이겨내면 지위와 실력이 한 단계 오릅니다. 건강 관리가 중요합니다.','정관':'명예와 인정의 해입니다. 승진, 합격, 계약 등 공적인 일이 잘 풀리고 사회적 신뢰가 높아집니다.','편인':'통찰과 전환의 해입니다. 특별한 공부나 기술, 종교·철학에 끌리며 계획이 자주 바뀔 수 있으니 하나에 집중하세요.','정인':'도움과 배움의 해입니다. 윗사람과 문서의 덕을 보고 자격, 시험, 계약에 유리합니다.'};
const MTG={'비견':'동료와 손잡되 내 몫은 분명히.','겁재':'지출과 경쟁 과열을 조심.','식신':'일과 재능에 즐거움이 붙는 달.','상관':'말과 글로 기회를 얻되 언쟁은 피하기.','편재':'바깥 활동과 큰돈의 흐름이 생기는 달.','정재':'꾸준한 수입과 정리가 잘되는 달.','편관':'일이 몰리니 몸과 마음을 아끼기.','정관':'인정과 공적인 일에 좋은 달.','편인':'새로운 공부와 아이디어가 떠오르는 달.','정인':'도움받을 일이 생기고 문서운이 좋은 달.'};
const TRI=[null,['건(乾)','하늘','하늘이 열리듯 기운이 굳세고 위로 뻗는 해입니다. 스스로 주도할 때 길이 열리며, 오래 품어 온 목표를 밀어붙이기에 좋습니다. 다만 지나친 자신감은 고립을 부르니 주변의 말에 귀를 여세요.',['일과 명예','주도권을 잡고 책임을 맡을수록 평가가 오릅니다.'],['재물','큰 흐름은 좋으나 과시성 지출을 줄이세요.'],['관계','윗사람과 인연이 좋고, 아랫사람에겐 너그럽게.'],['건강','과로로 머리와 폐가 지치기 쉬우니 휴식 리듬을.']],
['태(兌)','연못','연못에 물이 차듯 기쁨과 소통이 넘치는 해입니다. 말과 사람으로 기회가 들어오고 모임과 협업에서 성과가 납니다. 즐거움에 취해 약속을 가볍게 하지 않도록 하세요.',['일과 명예','말·영업·교육·상담처럼 사람을 상대하는 일에 길합니다.'],['재물','작은 돈이 자주 들어오니 새는 곳을 막으면 넉넉합니다.'],['관계','인연이 늘고 연애·결혼운이 밝습니다.'],['건강','입과 호흡기, 과음·과식을 조심하세요.']],
['리(離)','불','불이 밝게 타오르듯 드러나고 빛나는 해입니다. 실력과 이름이 알려지고 문서·공부·예술에서 결실이 있습니다. 밝은 만큼 시비도 드러나니 감정이 앞설 때 한 번 더 생각하세요.',['일과 명예','발표, 시험, 홍보처럼 드러내는 일에 운이 따릅니다.'],['재물','명예가 먼저 오고 돈은 뒤따르니 서두르지 마세요.'],['관계','관심을 많이 받는 만큼 말조심이 복을 지킵니다.'],['건강','눈과 심장, 열이 오르는 증상을 살피세요.']],
['진(震)','우레','우레가 치듯 움직임과 시작의 해입니다. 이사, 이직, 창업처럼 판을 바꾸는 변화가 찾아오고, 먼저 움직이는 사람이 기회를 잡습니다. 놀라는 일도 있으나 지나고 나면 길이 넓어집니다.',['일과 명예','새 프로젝트와 도전에 길하고 정체된 일은 정리하세요.'],['재물','움직이는 만큼 벌고 쓰니 계획 지출이 핵심입니다.'],['관계','새로운 사람을 많이 만나며 젊은 인연이 힘이 됩니다.'],['건강','발과 간, 급한 동작에서 오는 부상을 조심하세요.']],
['손(巽)','바람','바람이 두루 퍼지듯 넓히고 교류하는 해입니다. 거래, 유통, 여행, 정보에서 이득이 있고 부드럽게 스며드는 태도가 큰 문을 엽니다. 이리저리 흔들리지 않도록 중심 하나를 정하세요.',['일과 명예','협상과 연결, 중개하는 역할에서 빛납니다.'],['재물','꾸준히 늘어나는 흐름이니 분산보다 한곳에 모으세요.'],['관계','멀리 있는 사람과의 인연이 도움이 됩니다.'],['건강','기관지와 신경 피로, 냉한 바람을 조심하세요.']],
['감(坎)','물','물이 험한 골짜기를 지나듯 시련 속에 지혜를 얻는 해입니다. 쉽게 풀리는 일은 적지만, 참고 깊이 파고들면 남이 못 보는 길을 찾습니다. 무리한 확장보다 내실과 공부에 힘을 쏟으세요.',['일과 명예','연구, 기획, 준비에 좋고 큰 결정은 늦가을 이후로.'],['재물','지키는 해입니다. 보증과 고위험 투자는 피하세요.'],['관계','속 깊은 대화를 나눌 한 사람이 큰 힘이 됩니다.'],['건강','신장·방광과 몸의 냉기, 수면을 챙기세요.']],
['간(艮)','산','산처럼 멈추어 쌓는 해입니다. 서두르면 막히고 머물러 다지면 단단해집니다. 부동산, 저축, 자격처럼 오래 남는 것을 쌓기에 좋으며, 멈출 때를 아는 것이 지혜입니다.',['일과 명예','자리를 지키며 실력을 다지면 다음 해에 크게 씁니다.'],['재물','모으는 운이 좋아 목돈 마련에 적합합니다.'],['관계','가족과 오랜 벗이 든든한 버팀목입니다.'],['건강','위장과 허리, 관절을 꾸준히 관리하세요.']],
['곤(坤)','땅','땅이 만물을 품듯 받아들이고 기르는 해입니다. 앞장서기보다 돕고 따를 때 복이 오고, 꾸준한 노력이 큰 수확으로 돌아옵니다. 남의 짐까지 떠안지 않도록 선을 지키세요.',['일과 명예','보좌와 협력, 살림을 맡는 자리에서 인정받습니다.'],['재물','작게 꾸준히 쌓여 연말에 넉넉해집니다.'],['관계','어머니·여성 인연과 동네 이웃의 덕이 있습니다.'],['건강','소화기와 체중 관리, 규칙적인 식사가 중요합니다.']]];
const MIDT=[null,['봄(1–3월)','한 해의 기운이 정월부터 일찍 오릅니다. 새해 초에 세운 계획을 빠르게 실행할수록 좋습니다.'],['여름(4–6월)','늦봄부터 여름 사이에 기회가 몰립니다. 초봄에는 준비하고 여름에 힘을 쓰세요.'],['가을(7–9월)','가을에 결실이 맺히는 흐름입니다. 상반기의 더딤에 조급해하지 마세요.'],['겨울(10–12월)','연말로 갈수록 운이 살아납니다. 연초에는 기초를 다지고 하반기에 승부하세요.'],['상반기','상반기에 운이 고르게 좋고 하반기엔 숨을 고릅니다. 중요한 일은 6월 전에 마무리하세요.'],['하반기','하반기에 운이 차오릅니다. 7월 이후에 큰 결정을 내리는 편이 유리합니다.']];
const LOWT=[null,'끝이 좋은 괘입니다. 한 해를 마무리할 때 얻는 것이 처음보다 많아집니다.','고르게 흘러가는 괘입니다. 큰 굴곡 없이 노력한 만큼 거두는 한 해입니다.','마무리를 신중히 해야 하는 괘입니다. 연말에는 벌이기보다 지키는 쪽을 택하세요.'];
const GRADE=[['길','var(--w0)',['순풍에 돛을 단 듯 일이 매끄럽게 풀립니다.','바라던 소식이 들려오고 사람의 도움이 따릅니다.','움직이는 만큼 성과가 나니 미뤄 둔 일을 시작하세요.']],['평','var(--w2)',['큰 굴곡 없이 평탄하니 하던 일을 다지기 좋습니다.','얻는 것과 나가는 것이 비슷하니 계획대로 움직이세요.','조용히 실속을 챙기면 다음 달에 힘이 됩니다.']],['주의','var(--warn)',['막히는 일이 있어도 서두르지 말고 한발 물러서세요.','말과 돈거래에서 오해가 생기기 쉬우니 문서를 분명히.','몸이 지치기 쉬우니 무리한 약속을 줄이세요.']]];
const BAL=[0,1,1,0.5,0,0.5,-1,-0.5,0];
const TGS={'비견':0,'겁재':-0.8,'식신':1,'상관':-0.3,'편재':0.6,'정재':1,'편관':-0.8,'정관':0.8,'편인':-0.2,'정인':0.9};
const GJOB=['독립·자영업, 영업, 스포츠, 협업형 일','전문 기술, 교육, 예술, 서비스, 콘텐츠','사업, 금융, 영업, 유통, 투자','공직, 대기업, 관리직, 법·행정','교육, 연구, 자격 전문직, 상담, 문서'];
const DTG={'비견':'독립과 자립의 10년입니다. 내 사업, 내 집을 세우려는 의지가 커집니다.','겁재':'경쟁과 승부의 10년입니다. 큰 판을 벌이되 돈 관리는 엄격하게 하세요.','식신':'재능과 여유의 10년입니다. 전문성이 소득으로 이어집니다.','상관':'변화와 표현의 10년입니다. 틀을 깨는 시도가 많아집니다.','편재':'활동과 재물 확장의 10년입니다. 사업과 투자 기회가 큽니다.','정재':'성실한 축적의 10년입니다. 자산이 안정적으로 늘어납니다.','편관':'시련과 책임의 10년입니다. 이겨 내면 지위가 오릅니다.','정관':'명예와 안정의 10년입니다. 직장과 가정이 반듯해집니다.','편인':'전환과 탐구의 10년입니다. 새 공부나 특수 분야로 길이 바뀝니다.','정인':'도움과 배움의 10년입니다. 문서, 자격, 윗사람의 덕이 있습니다.'};
const DIR8=['북','북동','동','남동','남','남서','서','북서'],ELDEG=[90,180,null,270,0];
const PL=[];TX.PLACES.forEach(([g,cs])=>cs.forEach(c=>PL.push({g,n:c[0],lat:c[1],lon:c[2]})));
const WK='일월화수목금토';
// form setup
const opt=(v,t,sel)=>'<option value="'+v+'"'+(sel?' selected':'')+'>'+t+'</option>';
// 시진: 0~11은 자시~해시, 12는 자정 전(23~24시) 자시. 시각은 경도 보정한 태양 시각 기준이다.
const SJN=['자시','축시','인시','묘시','진시','사시','오시','미시','신시','유시','술시','해시'];
const sjName=i=>SJN[i%12]+' '+'子丑寅卯辰巳午未申酉戌亥'[i%12]+'時';
const sjLabel=i=>sjName(i)+' · '+(i===0?'0~1시 (자정 지나서)':i===12?'23~24시 (자정 전)':pad(i*2-1)+'~'+pad(i*2+1)+'시');
const isSJ=hv=>String(hv).charAt(0)==='j';
const hhTxt=v=>v.hh==='x'?'시각 모름':isSJ(v.hh)?sjName(+v.hh.slice(1)):pad(v.hh)+':'+pad(v.mi);
const plOpts=()=>TX.PLACES.map(([g,cs])=>'<optgroup label="'+g+'">'+cs.map(c=>opt(PL.findIndex(p=>p.n===c[0]),c[0])).join('')+'</optgroup>').join('');
// 첫 선택지는 빈 값('선택'): 새로 넣는 폼은 사람마다 다른 칸을 비워 두고 고르게 한다
let h=opt('','년 선택');for(let y=1900;y<=2099;y++)h+=opt(y,y+'년');$('y').innerHTML=h;
h=opt('','월 선택');for(let m=1;m<=12;m++)h+=opt(m,m+'월');$('m').innerHTML=h;
h=opt('','일 선택');for(let d=1;d<=31;d++)h+=opt(d,d+'일');$('d').innerHTML=h;
h=opt('','시 선택')+opt('x','시각 모름')+'<optgroup label="시각으로 고르기">';for(let i=0;i<24;i++)h+=opt(i,pad(i)+'시');
h+='</optgroup><optgroup label="시진으로 고르기 (○○시만 알 때)">';for(let i=0;i<13;i++)h+=opt('j'+i,sjLabel(i));$('hh').innerHTML=h+'</optgroup>';
h='';for(let i=0;i<60;i++)h+=opt(i,pad(i)+'분');$('mi').innerHTML=h;
$('place').innerHTML=plOpts()+'<optgroup label="그 밖">'+opt('custom','해외·직접 입력')+'</optgroup>';
const DL=[];TX.DIST.forEach(([c,ds])=>ds.forEach(d=>DL.push({g:c,city:c,n:c+' '+d[0],s:d[0],lat:d[1],lon:d[2]})));
$('home').innerHTML=opt('same','태어난 곳과 같음')+TX.DIST.map(([c])=>'<optgroup label="'+c+' (구·군)">'+DL.map((d,i)=>d.city===c?opt('g'+i,d.n):'').join('')+'</optgroup>').join('')+plOpts();
const KEY='saju-input-v2',IDS=['sex','cal','y','m','d','hh','mi','place','home','zi','clon','ctz'];
const DEF={sex:'M',cal:'solar',y:'1990',m:'5',d:'15',hh:'14',mi:'30',place:'0',home:'same',zi:'jo',clon:'127',ctz:'9',corr:true};
// 새로 넣는 폼의 값: 성별·생년월일·시각은 비운다(예시·지금 사람 값이 그대로 저장되던 문제). DEF는 링크·예전 저장값의 빈 칸 채움과 예시 사주에만 쓴다
const BLANK={...DEF,sex:'',y:'',m:'',d:'',hh:'',mi:'0'};
const read=()=>{const o={};IDS.forEach(k=>o[k]=$(k).value);o.corr=$('corr').checked;return o};
// 시각 모름·시진이면 분 칸을 끄고, 해외 입력일 때만 경도 칸을 연다
function formSync(){const v=read();$('mi').disabled=v.hh===''||v.hh==='x'||isSJ(v.hh);$('customRow').hidden=v.place!=='custom';
 $('hx').textContent=v.hh==='x'?'시각을 알아요':'시각을 몰라요';
 $('advs').textContent=v.home!=='same'||v.zi!=='jo'||!v.corr?'바꾼 설정 있음':'기본값으로 계산해요';fchk(false)}
// 빈 칸 알림(이름·성별·생년월일·시각 순). show면 빈 칸마다 알리고 첫 빈 칸으로 초점을 옮긴다. 아니면 채워진 칸의 알림만 지운다
const FE=[['name',v=>!$('sname').value.trim(),()=>'sname','탭에 보일 이름을 넣어 주세요. 예: 엄마, 첫째'],['sex',v=>!v.sex,()=>'sex','성별을 골라 주세요'],
 ['date',v=>!v.y||!v.m||!v.d,v=>!v.y?'y':!v.m?'m':'d','생년월일을 골라 주세요'],['time',v=>v.hh==='',()=>'hh','태어난 시각을 고르거나 \'시각을 몰라요\'를 눌러 주세요']];
function fchk(show){const v=read();let f=null;FE.forEach(([k,miss,fid,t])=>{const e=$('e-'+k),m=miss(v);if(m&&show){e.textContent=t;e.hidden=false;if(!f)f=fid(v)}else if(!m)e.hidden=true});if(f)$(f).focus();return!f}
// 입력 칸에 값을 넣는다. 링크·예전 저장값에 없는 칸은 기본값으로
const fillF=v=>{IDS.forEach(k=>$(k).value=v[k]!=null?v[k]:DEF[k]);$('corr').checked=v.corr!==false;formSync()};
const J=(e,k)=>{const b=e===0||e===3;return{이가:b?'이':'가',은는:b?'은':'는',을를:b?'을':'를'}[k]};
const gz=q=>ST[q.s]+BR[q.b],gzk=q=>STK[q.s]+BRK[q.b];
// 입력값 → 화면에 쓸 풀이 묶음. 사람이 바뀔 때만 부른다(화면을 옮길 때마다 다시 계산하지 않음)
function calcV(v){
 const cust=v.place==='custom',lon=cust?+v.clon:PL[+v.place].lon;
 if(cust&&(!isFinite(lon)||lon<-180||lon>180||!isFinite(+v.ctz)))return{err:'경도는 -180~180, UTC 오프셋은 숫자로 넣어 주세요.'};
 const p={sex:v.sex,cal:v.cal,y:+v.y,m:+v.m,d:+v.d,hh:v.hh==='x'||isSJ(v.hh)?null:+v.hh,sj:isSJ(v.hh)?+v.hh.slice(1):null,mi:+v.mi,lon,corr:v.corr,zi:v.zi,tz:cust?+v.ctz:null};
 let r;try{r=E.compute(p)}catch(e){return{err:e.message}}
 return{M:render(r,v)}}
// 펼침 항목: 지금 카드의 첫 문장을 한 줄 요약으로, 나머지를 펼친 본문으로 옮긴다(새 문장 없이)
const cut1=t=>{const m=/^([\s\S]*?[.!?])\s+([\s\S]+)$/.exec(t);return m?[m[1],m[2]]:[t,'']};
const itm=(t,arr,pre,post)=>{const [a,b]=cut1(arr[0]);return{t,s:a,b:(pre||'')+(b?'<p>'+b+'</p>':'')+arr.slice(1).map(x=>'<p>'+x+'</p>').join('')+(post||'')}};
// 허브 제목 한 줄: [일간 그림말]처럼 [수식어] [가장 강한 십신 무리 별명] 사주예요
// 공유 카드: 일주 번호(60갑자 순서 0~59, pidx)와 무리 번호(gc 최댓값 위치 0~4, 아이는 'c') 두 값만으로 카드 글을 다시 그린다.
// 받은 화면(#/card/…)이 생년월일 없이 같은 카드를 그리는 근거라, 다른 값(신강약·용신 등)을 끌어오지 않는다
// 아이 판정(양력 생년 2009년 이후 — 나이별 문서 결정 2-A). 나 요약 카드와 아이 풀이가 같은 기준을 쓴다
const isKidY=y=>y>=2009;
// 아이 화면에서는 '살'을 쓰지 않고 '별' 이름만(도화살 → 도화)
const sn=n=>n.replace(/살$/,'');
const cardOf=(di,g)=>{const s=di%10,b=di%12,C=TX.CARD,kid=g==='c';return{di,g,s,b,read:STK[s]+BRK[b]+' 일주 · '+C.COL[s>>1]+' '+ANI[b],
 title:kid?PIC[s]+'처럼 '+C.ADV[s]+' 자라는 아이예요':PIC[s]+'처럼 '+ADJ[s]+' '+NICK[g]+' 사주예요',one:(kid?C.KID:C.ONE)[s],kw:C.KW[s]}};
const PIC=['큰 나무','덩굴','태양','등불','큰 산','논밭','바위','보석','바다','이슬'],ADJ=['곧은','유연한','밝은','따뜻한','듬직한','너그러운','단단한','섬세한','넓은','촉촉한'],NICK=['승부사','표현가','실속파','책임자','탐구자'];
// 원국 관계
function relations(P){
 const pos=[['시',P.h],['일',P.d],['월',P.m],['년',P.y]].filter(x=>x[1]),out=[],ord={'년':0,'월':1,'일':2,'시':3};
 const key=(a,b)=>ord[a]<ord[b]?a+'-'+b:b+'-'+a;
 for(let i=0;i<pos.length;i++)for(let j=i+1;j<pos.length;j++){
  const [na,a]=pos[i],[nb,b]=pos[j],k=key(na,nb),s1=a.s,s2=b.s,b1=a.b,b2=b.b;
  if(mod(s1-s2,10)===5)out.push({t:'천간합',k,x:ST[s1]+ST[s2]});
  if(mod(s1-s2,10)===6||mod(s2-s1,10)===6){if(![4,5].includes(s1)&&![4,5].includes(s2))out.push({t:'천간충',k,x:ST[s1]+ST[s2]})}
  const bx=BR[b1]+BR[b2],d=mod(b1-b2,12),pair=(x,y)=>(b1===x&&b2===y)||(b1===y&&b2===x);
  if((b1+b2)%12===1)out.push({t:'육합',k,x:bx});
  if(d===6)out.push({t:'충',k,x:bx});
  if(pair(2,5)||pair(5,8)||pair(2,8)||pair(1,10)||pair(10,7)||pair(1,7)||pair(0,3)||(b1===b2&&[4,6,9,11].includes(b1)))out.push({t:'형',k,x:bx});
  if(pair(0,9)||pair(1,4)||pair(2,11)||pair(3,6)||pair(5,8)||pair(7,10))out.push({t:'파',k,x:bx});
  if(pair(0,7)||pair(1,6)||pair(2,5)||pair(3,4)||pair(8,11)||pair(9,10))out.push({t:'해',k,x:bx});
  if(pair(0,7)||pair(1,6)||pair(2,9)||pair(3,8)||pair(4,11)||pair(5,10))out.push({t:'원진',k,x:bx});
 }
 const bs=pos.map(x=>x[1].b),SH=[[8,0,4,'水'],[11,3,7,'木'],[2,6,10,'火'],[5,9,1,'金']];
 SH.forEach(([a,c,e,el])=>{const n=[a,c,e].filter(x=>bs.includes(x)).length;if(n===3)out.push({t:'삼합',k:'',x:BR[a]+BR[c]+BR[e]+' '+el+'국'});else if(n===2&&bs.includes(c))out.push({t:'반합',k:'',x:[a,c,e].filter(x=>bs.includes(x)).map(x=>BR[x]).join('')+' '+el})});
 return out}
function domScore(gods,sex){return TX.DOMAINS.map((_,i)=>{let s=gods.reduce((a,[g,w])=>a+w*TX.DW[i][TX.TGO.indexOf(g)],0);
 gods.forEach(([g,w])=>{if(i===7){if(sex==='M'){if(g==='정재')s+=0.5*w;if(g==='겁재')s-=0.5*w}else{if(g==='정관')s+=0.5*w;if(g==='상관')s-=0.5*w}}
  if(i===5){const gr=Math.floor(TX.TGO.indexOf(g)/2);if((sex==='M'&&gr===3)||(sex==='F'&&gr===1))s+=0.3*w}});return s})}
const gradeI=s=>s>=0.8?0:s>=-0.2?1:2;
const chip=(gi)=>'<span class="gd" style="--g:'+TX.GRADE3[gi][1]+'">'+TX.GRADE3[gi][0]+'</span>';
function elItem(e,role){const x=TX.EL[e];return{t:'<span class="han" style="color:'+cv(e)+'">'+x.h+'</span> '+x.n+' · '+role,s:x.col+' · '+x.dir,b:'<table class="kv"><tr><th>색</th><td>'+x.col+'</td></tr><tr><th>방향</th><td>'+x.dir+'</td></tr><tr><th>숫자</th><td>'+x.num+'</td></tr><tr><th>계절</th><td>'+x.sea+'</td></tr><tr><th>음식</th><td>'+x.food+'</td></tr><tr><th>생활</th><td>'+x.act+'</td></tr><tr><th>소품</th><td>'+x.item+'</td></tr><tr><th>맞는 일</th><td>'+x.job+'</td></tr></table>'}}
// 명식표를 처음 보는 사람도 읽을 수 있게 붙이는 짧은 뜻풀이
const TGMEAN={비견:'나와 같은 동료',겁재:'경쟁하는 동료',식신:'재능·먹을 복',상관:'말솜씨·끼',편재:'큰돈·사업',정재:'꾸준한 돈',편관:'도전·압박',정관:'직장·명예',편인:'특별한 재주',정인:'공부·어머니'};
const UNSS={장생:'태어남',목욕:'설렘·변화',관대:'자라남',건록:'자리 잡음',제왕:'가장 셈',쇠:'무르익음',병:'힘 빠짐',사:'멈춤',묘:'저장',절:'끊김',태:'새로 생김',양:'키워짐'};
const ANI=['쥐','소','범','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
const COLS=[['시주','태어난 시','말년·자녀'],['일주','태어난 날','나·배우자'],['월주','태어난 달','청년·부모'],['년주','태어난 해','어린 시절·조상']];
const sub=(a,b)=>a+'<small>'+b+'</small>';
// 본문 속 간지 한자를 .han 으로 감싼다. Plex KR에 庚·辰 같은 글자가 없어, 그냥 두면 丁(Plex)·未(대체 글꼴)처럼 한 낱말 안에서 글꼴이 섞여 보인다
function hanWrap(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode())if(/[\u3400-\u9fff]/.test(n.data)&&!n.parentElement.closest('.han,.gl,.gl2,.big,.hid,.gua,svg'))ns.push(n);
 for(const t of ns){const f=document.createDocumentFragment();for(const s of t.data.split(/([\u3400-\u9fff]+)/))if(s){if(/^[\u3400-\u9fff]/.test(s)){const e=document.createElement('span');e.className='han';e.textContent=s;f.append(e)}else f.append(s)}t.replaceWith(f)}}
// 화면 말투 맞춤: 풀이 원문(YTG '…의 해입니다')은 두고 화면에 쓸 때만 '~예요'로. 지금 YTG 첫 문장 끝은 '해입니다'·'늘어납니다' 두 꼴뿐
const toYo=t=>t.replace(/입니다$/,'예요').replace(/납니다$/,'나요');
// 오행 쉬운 이름(허브 카드 한 줄용)
const ELW=['나무','불','흙','쇠','물'];
function render(r,v){
 const P=r.P,ds=P.d.s,dE=SEL[ds],cols=[['시주',P.h],['일주',P.d],['월주',P.m],['년주',P.y]],sex=v.sex;
 const [sy,sm,sd]=r.solar,L=r.lun,cust=v.place==='custom',bp=cust?null:PL[+v.place],place=cust?'직접 입력(경도 '+v.clon+'°)':bp.n;
 const cnt=[0,0,0,0,0],gc=[0,0,0,0,0],tc={};TX.TGO.forEach(n=>tc[n]=0);
 cols.forEach(([,q],i)=>{if(!q)return;cnt[SEL[q.s]]++;cnt[BEL[q.b]]++;if(i!==1){gc[tgr(ds,q.s)]++;tc[tg(ds,q.s)]++}const mh=HID[q.b][HID[q.b].length-1];gc[tgr(ds,mh)]++;tc[tg(ds,mh)]++});
 const tot=cnt.reduce((a,b)=>a+b,0);
 const W=[[P.y.s,1,1],[P.m.s,1,1],[P.h&&P.h.s,1,1],[P.y.b,1,0],[P.m.b,3,0],[P.d.b,1.5,0],[P.h&&P.h.b,1,0]];
 let sup=0,all=0;W.forEach(([x,w,isS])=>{if(x===null||x===undefined)return;const e=isS?SEL[x]:BEL[x],rr=mod(e-dE,5);all+=w;if(rr===0||rr===4)sup+=w});
 const ratio=sup/all,strong=ratio>=0.5,lvl=ratio>=0.62?'신강':ratio>=0.5?'중화에 가까운 신강':ratio>=0.38?'중화에 가까운 신약':'신약';
 // 용신
 const gEl=g=>(dE+g)%5;let yong;
 // 1차 후보를 정하되, 이미 3개 이상 넘치는 오행이면 같은 쪽(돕는 쪽/빼는 쪽)의 다른 후보로 바꾼다
 const over=g=>cnt[gEl(g)]>=3;let prim;
 if(strong){prim=gc[4]>=gc[0]?2:(gc[3]>0?3:1);const alt=[prim,...[2,3,1].filter(g=>g!==prim)].find(g=>!over(g));yong=alt===undefined?prim:alt}
 else{const dr=[gc[1],gc[2],gc[3]],mx=dr.indexOf(Math.max(...dr));prim=mx===1?0:4;const o=prim?0:4;yong=over(prim)&&!over(o)?o:prim}
 const yFall=yong!==prim;
 const yE=gEl(yong),hE=(yE+4)%5,giE=(yE+3)%5;
 const season=[5,6,7].includes(P.m.b)?'여름':[11,0,1].includes(P.m.b)?'겨울':null;
 const johu=season==='여름'&&cnt[4]<=1?4:season==='겨울'&&cnt[1]<=1?1:null;
 // 격국
 const mh=HID[P.m.b],stems=[P.y.s,P.m.s,P.h&&P.h.s].filter(x=>x!==null&&x!==undefined);
 const nonBi=x=>tgr(ds,x)!==0,cand=[...mh].reverse();let gs=cand.find(x=>stems.includes(x)&&nonBi(x));if(gs===undefined)gs=cand.find(nonBi);
 const mu=uns(ds,P.m.b);let gName,GK;if(gs===undefined||mu==='건록'||mu==='제왕'){gs=mh[mh.length-1];gName=tg(ds,gs);GK=mu==='제왕'?(ds%2===0?'양인격':'월겁격'):'건록격'}else{gName=tg(ds,gs);GK=gName==='편관'?'편관격':gName+'격'}
 const ss=r.ss.res,hasSS=n=>ss.some(a=>a.includes(n)),rels=relations(P);
 const timeTxt=hhTxt(v);
 const effTxt=r.p.sj!=null?'시진으로 입력 · 경도 보정과 상관없이 고른 시진으로 계산':r.known?(r.p.corr?'보정 시각 '+pad(r.effT.h)+':'+pad(r.effT.mi)+' ('+place+' 경도 기준)':'경도 보정 없음'):'';
 const tzt=r.z.dst?' · 서머타임 1시간 제외':'';
 const prv=r.prevT,nxt=r.nextT,tName=l=>TERMS[Math.round(l/15)%24],fd=a=>a.y+'.'+a.m+'.'+a.d+' '+pad(a.h)+':'+pad(a.mi);
 const cellG=(ch,ko,e,day,ex)=>'<div class="cell cbg'+(day?' day':'')+'" style="--c:'+cv(e)+'"><span class="gl han">'+ch+'</span><span class="gk">'+ko+' · '+ELK[e]+(ex?' · '+ex:'')+'</span></div>';
 const mkG=(CO,TM,SN)=>{const tgC=n=>'<div class="tgc">'+sub(n,TM[n])+'</div>';
 let g='<div class="rh"></div>'+CO.map(c=>'<div class="ch">'+c[0]+'<small>'+c[1]+'</small><small>'+c[2]+'</small></div>').join('');
 g+='<div class="rh">'+sub('십신','나와의 관계')+'</div>'+cols.map(([,q],i)=>q?(i===1?'<div class="tgc"><b>일간</b><small>바로 나</small></div>':tgC(tg(ds,q.s))):'<div></div>').join('');
 g+='<div class="rh">'+sub('천간','하늘 기운')+'</div>'+cols.map(([,q],i)=>q?cellG(ST[q.s],STK[q.s],SEL[q.s],i===1):'<div class="cell"><span class="gk">시각 모름</span></div>').join('');
 g+='<div class="rh">'+sub('지지','땅 기운·띠')+'</div>'+cols.map(([,q])=>q?cellG(BR[q.b],BRK[q.b],BEL[q.b],false,ANI[q.b]):'<div class="cell"><span class="gk">—</span></div>').join('');
 g+='<div class="rh">'+sub('십신','나와의 관계')+'</div>'+cols.map(([,q])=>q?tgC(tg(ds,HID[q.b][HID[q.b].length-1])):'<div></div>').join('');
 g+='<div class="rh">'+sub('지장간','속에 숨은 글자')+'</div>'+cols.map(([,q])=>'<div class="hid">'+(q?HID[q.b].map(x=>ST[x]).join(' '):'')+'</div>').join('');
 g+='<div class="rh">'+sub('12운성','기운의 세기')+'</div>'+cols.map(([,q])=>{if(!q)return'<div></div>';const u=uns(ds,q.b);return'<div class="tgc">'+sub(u,UNSS[u])+'</div>'}).join('');
 g+='<div class="rh">신살</div>'+cols.map((c,i)=>'<div>'+ss[i].map(n=>'<span class="tag">'+(SN?SN(n):n)+'</span>').join('')+'</div>').join('');return g},g=mkG(COLS,TGMEAN);
 const elBars=cnt.map((c,e)=>'<div class="elrow" style="--c:'+cv(e)+'"><span><b class="han" style="color:var(--c)">'+EL[e]+'</b> '+ELK[e]+'</span><div class="bar"><i style="width:'+(c/tot*100)+'%"></i></div><span class="num">'+c+'개</span></div>').join('');
 const yg=tg(ds,3),ybg=tg(ds,HID[7][2]);
 const M={r,v,P,ds,dE,yE,gc,yg,timeTxt,place,D:{}};
 M.chart='<div class="hero"><div class="panel board">'+
  
  '<div class="meta"><span>양력 <b>'+sy+'년 '+sm+'월 '+sd+'일 '+timeTxt+'</b></span><span>음력 <b>'+L.y+'년 '+(L.l?'윤':'')+L.m+'월 '+L.d+'일</b></span><span>'+(sex==='M'?'남':'여')+' · '+esc(place)+'</span>'+(effTxt?'<span>'+esc(effTxt)+tzt+'</span>':'')+'<span>절입 '+tName(prv.lon)+' '+fd(prv.at)+' → 다음 '+tName(nxt.lon)+' '+fd(nxt.at)+'</span>'+(r.near<2?'<span style="color:var(--warn)">절입 시각과 '+Math.round(r.near*60)+'분 차이라 월주·년주가 출생 시각 오차에 민감합니다.</span>':'')+'</div>'+
  '<div class="grid4">'+g+'</div>'+
  '<p class="note howto"><b>읽는 법</b> 오른쪽 년주에서 왼쪽 시주로, 태어난 해→달→날→시 순서입니다. 기둥마다 위 글자(천간)와 아래 글자(지지) 두 개씩, 모두 여덟 글자라 ‘팔자’라고 합니다. 밑줄 친 일간이 ‘나’이고, 나머지 글자는 나와 어떤 관계인지(십신)로 풉니다. 글자 색은 오행입니다 — 초록 목(나무), 빨강 화(불), 황토색 토(흙), 회색 금(쇠), 남색 수(물).</p></div>'+
  '<div class="side"><div class="panel"><div class="lab">일간 · 나를 뜻하는 글자</div><div style="display:flex;gap:14px;align-items:center;margin-top:6px"><span class="big" style="--c:'+cv(dE)+'">'+ST[ds]+'</span><div><h3>'+STK[ds]+ELK[dE]+' · '+DAY[ds][0]+'</h3><div class="note">일주 '+gz(P.d)+'('+gzk(P.d)+') · '+GK+' · '+lvl+'</div></div></div></div>'+
  '<div class="panel"><div class="lab">오행 분포 ('+tot+'글자)</div>'+elBars+'<p class="note" style="margin:8px 0 0">채우면 좋은 기운: <b class="han" style="color:'+cv(yE)+'">'+EL[yE]+'</b>'+ELK[yE]+'(용신), <b class="han" style="color:'+cv(hE)+'">'+EL[hE]+'</b>'+ELK[hE]+'(희신)</p></div></div></div>';
 // 2027 머리 줄은 쉬운 말로, 세운 십신·괘 번호는 꼬리표(y1t)로 내린다
 M.y1='2027년은 '+toYo(YTG[yg].split('.')[0])+'. 토정비결로는 '+TRI[r.tj.up][1]+'의 해예요.';M.y1t='세운 丁 '+yg+' · 괘 '+r.tj.up+r.tj.mid+r.tj.low;
 M.elBars='<div class="lab">오행 분포 ('+tot+'글자)</div>'+elBars;
 // 어른 카드. 아이(isKidY)는 아래 M.K.card 를 쓰고, '어른 풀이로 보기'를 누르면 이 카드로 바뀐다
 M.card=cardOf(pidx(P.d.s,P.d.b),gc.indexOf(Math.max(...gc)));
 M.title=M.card.title;
 // 타고난 성향
 const maxE=cnt.indexOf(Math.max(...cnt)),lack=cnt.map((c,e)=>c===0?e:-1).filter(e=>e>=0);
 const gmax=Math.max(...gc)>=3?gc.indexOf(Math.max(...gc)):-1,gnone=gc.map((c,i)=>c===0?i:-1).filter(i=>i>=0);
 const grows=gc.map((c,i)=>'<div class="elrow"><span>'+GRP[i]+'</span><div class="bar"><i style="width:'+(c/Math.max(1,...gc)*100)+'%;background:var(--sub)"></i></div><span class="num">'+c+'</span></div>').join('');
 const gk=TX.GYEOK[GK];
 // 제목 줄은 쉬운 말, 전문용어는 작은 꼬리표(.ats)로. 펼친 본문은 그대로
 const NT=(t,g)=>t+'<span class="ats">'+g+'</span>';
 M.D.nature={line:TX.GKLINE[GK]||gzk(P.d)+' 일주, '+GK+'의 사주예요',lt:gzk(P.d)+' 일주 · '+GK,items:[
  itm(NT('나를 한 줄로','일주 '+gz(P.d)),[TX.ILJU[gz(P.d)]]),
  itm(NT('타고난 바탕','일간 '+ST[ds]+' · '+DAY[ds][0]),[DAY[ds][1]]),
  itm(NT('내가 힘을 내는 방식','격국 '+GK),[gk[0]],'','<p class="note">월지 '+BR[P.m.b]+'의 지장간 중 '+ST[gs]+'('+gName+')을 격으로 잡았습니다.</p>'),
  itm(NT('내 기운의 세기','신강·신약 · '+lvl),['나를 돕는 기운(비겁·인성)이 약 '+Math.round(ratio*100)+'%입니다. '+(strong?'힘이 넉넉하니 재능을 펼치고(식상), 결과를 거두고(재성), 책임을 맡는(관성) 쪽으로 기운을 흘려보낼 때 운이 트입니다.':'힘이 약한 편이니 배움과 도움(인성), 믿을 동료(비겁)를 곁에 둘 때 운이 안정됩니다.')]),
  {t:NT('다섯 기운의 균형','오행·십신'),s:EMORE[maxE],b:grows+'<p style="margin-top:10px">'+(gmax>=0?GMORE[gmax]:'어느 한 십신이 크게 치우치지 않아 여러 역할을 고르게 해내는 구성입니다.')+'</p>'+gnone.map(i=>'<p>'+GNONE[i]+'</p>').join('')},
  rels.length?{t:NT('글자끼리 잘 맞는 곳, 부딪히는 곳','합·충·형·파·해'),s:rels.map(o=>o.t+' '+o.x).join(' · '),b:'<div class="ssl">'+rels.map(o=>'<div class="panel card"><h3>'+o.t+' <span class="han">'+o.x+'</span>'+(o.k?'<span>'+o.k+' · '+TX.POS[o.k]+'</span>':'')+'</h3><p style="margin:0">'+TX.REL[o.t]+'</p></div>').join('')+'</div>'}
   :{t:NT('글자끼리 잘 맞는 곳, 부딪히는 곳','합·충·형·파·해'),s:'원국 안에 두드러진 합·충·형이 없어 기운의 흐름이 비교적 순탄합니다.',b:''}]};
 // 부족한 것과 채우는 법
 const few0=cnt.map((c,e)=>c===0?e:-1).filter(e=>e>=0),few=few0.length?few0:cnt.map((c,e)=>c===1?e:-1).filter(e=>e>=0),many=cnt.map((c,e)=>c>=3?e:-1).filter(e=>e>=0);
 const strongWhy=strong?(yFall?'힘이 넉넉한데 '+GRP[prim]+' 기운은 이미 넘치니, '+['','재능을 밖으로 쓰는 식상','결과를 만드는 재성','나를 다듬는 관성'][yong]:yong===2?'인성이 많아 생각에 비해 실행이 늦으니, 결과를 만드는 재성':yong===3?'비겁이 강해 고집이 세니, 나를 다듬는 관성':'비겁이 강하고 관성이 없어, 힘을 밖으로 쓰는 식상')
  :(yFall?(yong===4?'재성이 많아 힘이 부치지만 나와 같은 비겁 기운은 이미 넘치니, 나를 돕는 인성':'힘이 약한데 나를 돕는 인성 기운은 이미 넘치니, 나와 같은 편인 비겁'):yong===0?'재성이 많아 힘이 부치니, 나와 같은 편인 비겁':'식상이나 관성에 힘이 빠지니, 나를 돕는 인성');
 const yIn=few.includes(yE),fewT=few.map(e=>EL[e]+'('+ELK[e]+')').join(', ');
 M.D.fill={line:(!few.length?'부족한 기운은 뚜렷하지 않고, 채울 기운은 ':few.length>1&&yIn?'부족한 기운은 '+fewT+', 그중 먼저 채울 기운은 ':yIn?'부족하고 채울 기운은 ':'부족한 기운은 '+fewT+'이지만, 먼저 채울 기운은 ')+EL[yE]+'('+ELK[yE]+')입니다',items:[
  itm('무엇이 부족하고 넘치나',(lack.length?lack.map(e=>ELACK[e]):['다섯 오행이 모두 있어 균형이 좋은 편입니다.']).concat(many.length?['넘치는 기운: '+many.map(e=>EL[e]+'('+ELK[e]+') '+cnt[e]+'개').join(', ')+'. '+EMORE[many[0]]]:[]),M.elBars),
  itm('무엇으로 채우나',[lvl+' 사주로, '+strongWhy+'의 기운인 <b>'+EL[yE]+'('+ELK[yE]+')</b>'+J(yE,'이가')+' 용신, 이를 낳아 주는 <b>'+EL[hE]+'('+ELK[hE]+')</b>'+J(hE,'이가')+' 희신입니다. 반대로 <b>'+EL[giE]+'('+ELK[giE]+')</b>'+J(giE,'은는')+' 용신을 누르니 과하게 쓰지 마세요.']
   .concat(few.length&&!yIn?['개수로는 '+fewT+J(few[few.length-1],'이가')+' 적지만, 채울 기운은 개수가 아니라 나(일간 '+ST[ds]+')의 힘이 세고 약한 정도를 맞추는 쪽으로 정합니다. '+(few.includes(hE)?EL[hE]+'('+ELK[hE]+')'+J(hE,'은는')+' 희신이라 함께 채우면 좋습니다.':'')]:[])
   .concat(johu!==null?['<b>조후(계절 균형):</b> '+season+'에 태어났는데 '+EL[johu]+'('+ELK[johu]+')'+J(johu,'이가')+' 부족합니다. '+(johu===4?'뜨거운 사주를 식혀 줄 물 기운':'차가운 사주를 데워 줄 불 기운')+'을 함께 챙기면 좋습니다.']:[]),'','<p class="note">용신은 억부(강약 조절) 기준으로 단순화해 정한 참고값입니다.</p>'),
  elItem(yE,'용신'),elItem(hE,'희신')].concat(johu!==null&&johu!==yE&&johu!==hE?[elItem(johu,'조후')]:[])};
 // 평생 분야별 운
 const male=sex==='M',spouse=male?gc[2]:gc[3],child=male?gc[3]:gc[1];
 const yeok=hasSS('역마살'),chungIn=rels.filter(o=>o.t==='충'),dayChung=chungIn.some(o=>o.k.includes('일')),monChung=chungIn.some(o=>o.k.includes('월'));
 const L9=[];
 {const t=[];if(gc[2]===0)t.push('사주에 재성이 드러나 있지 않아 돈을 직접 쫓기보다 '+(gc[1]?'재능(식상)으로 벌어들이는':'명예와 전문성을 따라 들어오는')+' 구조입니다. 지출 통제와 자동 저축이 재물을 지키는 열쇠입니다.');
  else if(gc[2]>=3&&!strong)t.push('재성이 많고 몸이 약한 재다신약 구조입니다. 돈이 눈앞에 많이 보이지만 다 잡으려 하면 지칩니다. 한두 가지 확실한 수입원에 집중하고 공격적인 투자는 줄이세요.');
  else if(strong)t.push('스스로의 힘이 있어 재물을 감당하는 그릇이 큽니다. 40대 이후 쌓은 경험이 자산으로 바뀌는 흐름입니다.');
  else t.push('재물은 있으나 힘이 약해 지키는 것이 더 중요합니다. 문서·자격과 함께 가는 안정형 자산이 맞습니다.');
  if(gc[0]>=3&&gc[2]<=1)t.push('비겁이 많아 형제·동업자로 돈이 새는 군겁쟁재의 기운이 있습니다. 보증과 금전 대여는 피하세요.');
  if(tc['편재']>tc['정재'])t.push('편재가 두드러져 사업·투자형 재물입니다. 크게 벌 때와 잃을 때가 있으니 수익의 일부는 반드시 안전 자산으로 옮기세요.');else if(tc['정재']>0)t.push('정재가 중심이라 월급·임대·이자처럼 꾸준한 소득으로 모으는 안정형입니다.');
  if(gc[1]&&gc[2])t.push('식상이 재성을 낳는 식상생재 구조라 기술과 재능이 곧 돈이 됩니다.');L9.push(['재물·투자',t])}
 {const t=[];if(cnt[2]>=3)t.push('토 기운이 넉넉해 땅과 집에 인연이 깊습니다. 부동산이 주된 자산이 될 수 있습니다.');else if(cnt[2]===0)t.push('토 기운이 없어 부동산은 무리하게 늘리기보다 실거주 한 채를 단단히 지키는 편이 맞습니다.');
  t.push(gc[4]?'인성이 있어 문서운이 좋고 계약에서 손해를 덜 봅니다.':'인성이 약하니 큰 계약서는 꼭 전문가 확인을 받으세요.');
  t.push(dayChung||monChung?'원국에 충이 있어 이사와 거처 변동이 잦은 편입니다. 옮길 때마다 기회가 함께 옵니다.':yeok?'역마살이 있어 한곳에 오래 머물기보다 옮겨 다니며 기회를 얻습니다.':'거처를 자주 옮기기보다 한곳에 뿌리내릴 때 복이 쌓이는 사주입니다.');
  t.push('좋은 이사 방향은 '+TX.EL[yE].dir+'('+EL[yE]+')입니다. 아래 \'이사 방향과 지역\'에서 구체적인 지역을 확인하세요.');L9.push(['부동산·이사',t])}
 {const t=[gk[0]+' 잘 맞는 분야: '+gk[1]+'.'];const top=gc.indexOf(Math.max(...gc));t.push(GRP[top]+'의 기운이 가장 강해 '+GJOB[top]+' 쪽 재능도 살릴 수 있습니다.');
  if(gc[3]&&gc[4])t.push('관성과 인성이 함께 있어(관인상생) 조직에서 인정받고 승진하기 유리합니다.');else if(!gc[3])t.push('관성이 없어 조직의 틀보다 전문성과 자율성이 보장되는 일에서 힘을 냅니다.');
  if(tc['상관']&&tc['정관'])t.push('상관과 정관이 함께 있어 윗사람과 부딪히기 쉬우니 직언은 부드럽게 하세요.');L9.push(['직장·승진',t])}
 {const mob=tc['상관']+tc['편재']+tc['겁재']+tc['편관']+(yeok?1:0)+chungIn.length,t=[];M.mob=mob;
  t.push(mob>=4?'변동형 사주입니다. 한 직장에 오래 있기보다 경력을 옮기며 몸값을 올리는 방식이 맞습니다.':mob>=2?'필요할 때 움직이는 중간형입니다. 확실한 조건이 있을 때만 옮기면 손해가 적습니다.':'안정형 사주입니다. 잦은 이직보다 한 분야, 한 조직에서 깊이를 쌓을 때 크게 됩니다.');
  if(gc[1]&&gc[2]&&strong)t.push('식상생재에 힘도 있어 창업에 적합합니다. 40~50대에 내 이름을 건 사업을 해 볼 만합니다.');else if(gc[2]&&!strong)t.push('창업한다면 혼자 크게 벌이기보다 작은 규모나 검증된 모델로 시작하세요.');else if(gc[3]>=2&&!gc[1])t.push('창업보다는 조직 안에서 책임자로 올라가는 길이 더 잘 맞습니다.');else t.push('창업은 기술이나 자격을 먼저 갖춘 뒤 시작하면 안정적입니다.');L9.push(['이직·창업',t])}
 {const t=[];lack.forEach(e=>t.push(TX.EL[e].org+' 쪽이 약하기 쉬우니 정기 검진을 챙기세요.'));many.forEach(e=>t.push(TX.EL[e].n+' 기운이 넘쳐 '+TX.EL[e].org+'에 부담이 갈 수 있습니다.'));
  if(hasSS('백호살')||hasSS('양인살'))t.push('백호·양인의 기운이 있어 사고, 수술, 급성 질환에 주의하고 안전을 늘 우선하세요.');
  t.push('40대 이후에는 '+TX.EL[lack.length?lack[0]:yE].org+'부터 관리하고, '+TX.EL[yE].act.split(',')[0]+' 같은 '+ELK[yE]+' 기운의 생활 습관이 건강을 지켜 줍니다.');L9.push(['건강',t])}
 {const t=[];if(child===0)t.push('자녀를 뜻하는 별이 드러나지 않아 자녀와는 서로의 삶을 존중하는 거리감 있는 관계가 편합니다. 자녀 걱정을 줄이고 내 노후를 먼저 챙기세요.');else if(child>=3)t.push('자녀를 뜻하는 별이 많아 자녀 일로 신경 쓸 일이 많지만 그만큼 정도 깊습니다.');else t.push('자녀와의 인연이 무난하고, 자녀가 커 가며 든든한 힘이 됩니다.');
  if(P.h){const u=uns(ds,P.h.b);t.push('자녀 자리(시주)는 '+tg(ds,P.h.s)+', 12운성 '+u+'입니다. '+(['장생','관대','건록','제왕'].includes(u)?'자녀가 자기 길을 잘 찾아 힘이 되어 줍니다.':['병','사','묘','절'].includes(u)?'자녀에게 기대기보다 독립적인 노후 준비가 마음 편합니다.':'자녀와 꾸준히 대화하며 관계를 가꾸면 좋습니다.'))}else t.push('태어난 시각을 넣으면 자녀 자리(시주)까지 풀이합니다.');
  if(!male&&tc['편인']>=2)t.push('편인이 강해 자녀 문제에 걱정이 앞설 수 있으니 믿고 맡기는 연습이 필요합니다.');L9.push(['자녀',t])}
 {const sc2=(yeok?2:0)+tc['편재']+tc['상관']+tc['편인']+(cnt[4]>=3?1:0)+chungIn.length,t=[];
  t.push(sc2>=4?'해외·원거리와 인연이 깊습니다. 해외 출장, 이민, 해외 투자나 거래에서 기회를 얻습니다.':sc2>=2?'필요할 때 멀리 움직이면 기회가 생깁니다. 해외 여행과 연수가 시야를 넓혀 줍니다.':'국내 기반에서 힘을 쓰는 사주입니다. 해외는 여행과 휴식 정도가 알맞습니다.');
  if(yeok)t.push('역마살이 있어 이동과 출장이 많을수록 운이 살아납니다.');L9.push(['해외·이동',t])}
 {const t=[TX.ILJI[tg(ds,HID[P.d.b][HID[P.d.b].length-1])]];
  t.push(spouse===0?'배우자를 뜻하는 별이 약해 결혼을 늦게 하거나, 결혼 후에도 서로 독립적인 생활이 맞습니다.':spouse>=3?'이성 인연이 많은 편이라 한 사람에게 집중하는 노력이 가정을 지킵니다.':'배우자 인연이 무난합니다.');
  if(hasSS('도화살')||hasSS('홍염살'))t.push('도화·홍염의 매력이 있어 나이가 들어도 인기가 많으니 오해 살 일을 조심하세요.');
  if(dayChung||rels.some(o=>o.t==='원진'&&o.k.includes('일')))t.push('배우자 자리가 충이나 원진을 받아 떨어져 지내거나 다투기 쉬우니 대화 시간을 일부러 만드세요.');L9.push(['부부·가정',t])}
 {const t=[];if(P.h){t.push(TX.SIJU[tg(ds,P.h.s)]);t.push('말년 자리 12운성은 '+uns(ds,P.h.b)+'('+TX.UNSM[uns(ds,P.h.b)]+')입니다.')}else t.push('태어난 시각을 넣으면 말년(시주)까지 풀이합니다.');
  t.push(gc[4]?'인성이 있어 연금, 보험, 자격처럼 문서로 남는 노후 자산이 잘 맞습니다.':'노후 자금은 연금처럼 자동으로 쌓이는 구조를 일찍 만들어 두세요.');L9.push(['노후·말년',t])}
 M.L9={};L9.forEach(([n,t])=>M.L9[n]=t);
 // 이사 방향
 const home=v.home==='same'?bp:v.home[0]==='g'?DL[+v.home.slice(1)]:PL[+v.home],tgtDeg=ELDEG[yE],tgt2=ELDEG[hE];
 const homeCity=home?(home.city||(TX.DIST.some(([c])=>c===home.n)?home.n:null)):null;
 const geo=c=>{const dy=c.lat-home.lat,dx=(c.lon-home.lon)*Math.cos(home.lat*Math.PI/180),ang=mod(Math.atan2(dx,dy)*180/Math.PI,360);return{...c,ang,km:Math.hypot(dx,dy)*111,dir:DIR8[Math.round(ang/45)%8]}};
 const inDir=(c,deg,w=45)=>Math.abs(mod(c.ang-deg+180,360)-180)<=w;
 // 같은 도시 안의 구·군
 const inner=deg=>homeCity?DL.filter(d=>d.city===homeCity&&d!==home).map(geo).filter(c=>c.km>=1&&(deg===null?c.km<=6:inDir(c,deg,50))).sort((a,b)=>a.km-b.km).slice(0,5):[];
 // 생활권 근교: 60km 이내 (같은 도시·북한 제외)
 const SUB=PL.filter(c=>c.g!=='북한').concat(TX.NEARBY.map(([n,lat,lon])=>({g:'근교',n,lat,lon})));
 const near=deg=>home?SUB.filter(c=>c.n!==homeCity&&c.n!==home.n).map(geo).filter(c=>c.km>=5&&c.km<=(deg===null?25:60)&&(deg===null||inDir(c,deg))).sort((a,b)=>a.km-b.km).slice(0,4):[];
 const li=c=>'<li><b>'+esc(c.s||c.n)+'</b><span>'+c.dir+'쪽 약 '+(c.km<10?c.km.toFixed(1):Math.round(c.km))+'km</span></li>';
 const list=deg=>{if(!home)return'';const a=inner(deg),b=near(deg);
  return(homeCity?(a.length?'<p class="note" style="margin:0 0 4px">'+homeCity+' 안에서</p><ul class="cities">'+a.map(li).join('')+'</ul>':'<p class="note">'+homeCity+' 안에서는 같은 구 안에서 그 방향 동네를 고르세요.</p>'):'<p class="note">'+esc(home.n)+' 안에서는 그 방향 동네를 먼저 보세요.</p>')+
   (b.length?'<p class="note" style="margin:8px 0 4px">가까운 근교</p><ul class="cities">'+b.map(li).join('')+'</ul>':'')};
 const dname=d=>d===null?'중앙':DIR8[Math.round(d/45)%8];
 const tjMonths=r.tj.months,dayB=P.d.b;
 const goodM=tjMonths.map(o=>{let s=BAL[r.tj.up]+TGS[tg(ds,o.s)];if(mod(o.b-dayB,12)===6)s-=2;return{...o,s}}).sort((a,b)=>b.s-a.s).slice(0,3).sort((a,b)=>a.n-b.n);
 const sonDays=o=>{const m=E.lmonth(2027,o.n,false);if(!m)return'';const len=m.e-m.s;return[9,10,19,20,29,30].filter(d=>d<=len).map(d=>{const J=m.s+d-1,[,mm,dd]=E.ymd(J);return mm+'/'+dd+'('+WK[(J+1)%7]+')'}).join(', ')};
 const sam=[11,3,7].includes(P.y.b)?'날삼재(삼재의 마지막 해)':null;
 M.move={line:(tgtDeg===null?'이사는 '+(home?esc(home.n)+' ':'지금 ')+'생활권 안에서 가까이 옮기는 것이 좋습니다':'이사는 '+(home?esc(home.n)+'에서 ':'')+dname(tgtDeg)+'쪽이 좋습니다'),
  note:(home?'기준: '+esc(home.n)+(v.home==='same'||!home.city&&homeCity?' (위 입력의 현재 사는 곳에서 구·군까지 고르면 더 정확해집니다)':''):'해외 출생은 현재 사는 곳을 고르면 지역을 추천합니다'),
  a:{t:'1순위 · 용신 '+EL[yE]+'('+ELK[yE]+') 방향: '+TX.EL[yE].dir,s:'',b:(tgtDeg===null?'<p>토가 용신이라 멀리 옮기기보다 지금 생활권 안에서 옮기는 것이 좋습니다.</p>':'')+list(tgtDeg)},
  b:{t:'2순위 · 희신 '+EL[hE]+'('+ELK[hE]+') 방향: '+TX.EL[hE].dir,s:'',b:list(tgt2)+'<p class="note">'+EL[giE]+'('+ELK[giE]+') 방향인 '+TX.EL[giE].dir+'은 용신을 누르는 쪽이라 되도록 피하세요.</p>'},
  c:itm('2027년 이사 체크',['2027 정미년의 <b>대장군 방위는 동쪽</b>, <b>삼살 방위는 서쪽</b>입니다. 전통적으로 이 해에는 두 방향으로의 이사·큰 공사를 꺼립니다.'+(['동','북동','남동'].includes(dname(tgtDeg))||['서','북서','남서'].includes(dname(tgtDeg))?' 좋은 방향이 이 방위와 겹치니, 2027년에는 2순위 방향을 쓰거나 2028년으로 미루는 것을 권합니다.':'')]
   .concat(sam?[BR[P.y.b]+'띠라 2027년은 '+sam+'입니다. 큰 이동은 신중히 하되, 마무리의 해라 지나치게 걱정할 필요는 없습니다.']:[])
   .concat(['<b>이사하기 좋은 달(음력):</b> '+goodM.map(o=>o.n+'월').join(', ')]),'',goodM.map(o=>'<p class="note">음력 '+o.n+'월 손 없는 날: '+sonDays(o)+'</p>').join(''))};
 // 신살
 const names=[];ss.forEach((a,i)=>a.forEach(n=>{let o=names.find(x=>x.n===n);if(!o){o={n,at:[]};names.push(o)}o.at.push(cols[i][0])}));
 M.nStar=names.length;
 M.D.star={line:names.length?'명식에 '+names.length+'가지 신살이 있습니다':'두드러진 신살이 없습니다',pre:'<p class="note">공망: '+r.ss.gm.map(b=>BR[b]+'('+BRK[b]+')').join(', ')+' · 신살은 기둥의 성향을 더하는 보조 지표입니다.</p>',
  items:names.map(o=>itm(o.n+'<span class="ats">'+o.at.join(', ')+'</span>',[SSD[o.n]]))};
 // 대운
 const cur=r.dy.filter(d=>d.year<=2027).pop();
 const dyH=r.dy.map(d=>'<div class="d'+(d===cur?' now':'')+'"><small>'+d.age+'세</small><span class="gl2" style="color:'+cv(SEL[d.s])+'">'+ST[d.s]+'</span><span class="gl2" style="color:'+cv(BEL[d.b])+'">'+BR[d.b]+'</span><small>'+tg(ds,d.s)+'</small><small>'+d.year+'~</small></div>').join('');
 const drow=r.dy.slice(0,9).map(d=>{const g1=tg(ds,d.s),g2=tg(ds,HID[d.b][HID[d.b].length-1]),sc=domScore([[g1,1],[g2,1]],sex);if(mod(d.b-dayB,12)===6){sc[7]-=0.8;sc[1]-=0.3}
  const idx=sc.map((s,i)=>[s,i]).sort((a,b)=>b[0]-a[0]),up=idx.slice(0,2).filter(x=>x[0]>0).map(x=>TX.DOMAINS[x[1]]),dn=idx[idx.length-1];
  const fx=(up.length?up.join(', ')+' 상승':'')+(dn[0]<0?(up.length?' · ':'')+'<span style="color:var(--warn)">'+TX.DOMAINS[dn[1]]+' 주의</span>':'');
  return{now:d===cur,t:'<b>'+d.age+'~'+(d.age+9)+'세</b>'+(d===cur?'<span class="nowt">지금</span>':''),s:d.year+'~'+(d.year+9)+' · <span class="han">'+gz(d)+'</span> '+g1+'·'+g2,
   b:'<p>'+DTG[g1]+(mod(d.b-dayB,12)===6?' 일지와 충이라 이사·가정의 변동이 큽니다.':'')+'</p><p class="note">12운성 '+uns(ds,d.b)+' · '+TX.UNSM[uns(ds,d.b)]+'</p>'+(fx?'<p>'+fx+'</p>':'')}});
 M.dyNow=drow.findIndex(o=>o.now);
 // 허브 카드 한 줄: 지금 지나는 10년 구간(끝 나이 = 다음 대운 시작 − 1, #/luck 과 같은 만 나이)
 M.curDy=cur?'지금 '+cur.age+'~'+(cur.age+9)+'세 구간':'첫 구간은 '+r.dy[0].age+'세부터';
 M.D.luck={line:cur?cur.age+'세부터 '+gz(cur)+' 대운을 지나고 있습니다':'아직 첫 대운이 시작되기 전입니다',
  pre:'<p class="note">'+(r.fwd?'순행':'역행')+' 대운 · 대운수 '+r.su+' (생일에서 '+(r.fwd?'다음':'지난')+' 절입까지 '+r.days.toFixed(1)+'일 ÷ 3) · 나이는 만 나이 기준, 시작 연도는 근사값입니다.</p><div class="dy" tabindex="0" aria-label="대운 목록">'+dyH+'</div>',
  items:drow,open:Math.max(0,M.dyNow)};
 // 2027 세운
 const gods=[[yg,1],[ybg,1]];if(cur){gods.push([tg(ds,cur.s),0.6]);gods.push([tg(ds,HID[cur.b][HID[cur.b].length-1]),0.6])}
 const S=domScore(gods,sex),note=TX.DOMAINS.map(()=>[]);let mov=TX.MOVE[TX.TGO.indexOf(yg)]+TX.MOVE[TX.TGO.indexOf(ybg)];
 const nb=[[P.h&&P.h.b,'시지'],[P.d.b,'일지'],[P.m.b,'월지'],[P.y.b,'년지']];
 nb.forEach(([b,nm],i)=>{if(b===null||b===undefined)return;
  if(b===1){mov++;if(i===1){S[7]-=0.8;S[4]-=0.3;note[1].push('일지 丑과 未가 충하여 이사·거처 변동수가 있습니다.');note[7].push('배우자 자리가 충을 받아 서로 예민해지기 쉽습니다.')}if(i===2){S[2]-=0.3;note[3].push('월지 丑과 충하여 직장 환경이 바뀌기 쉽습니다.')}if(i===3){S[8]-=0.6;note[8].push('년지와 충하여 부모님 건강과 집안일에 신경 쓸 일이 생깁니다.')}if(i===0){S[5]-=0.5;note[5].push('자녀 자리와 충하여 자녀의 이동·독립 문제가 생길 수 있습니다.')}}
  if(b===6){if(i===1){S[7]+=0.8;note[7].push('일지 午와 未가 합하여 부부 사이가 다정해집니다.')}if(i===2){S[2]+=0.4;note[2].push('월지 午와 합하여 직장에서 협력자가 생깁니다.')}if(i===3)S[8]+=0.3;if(i===0){S[5]+=0.4;note[5].push('자녀 자리와 합하여 자녀에게 좋은 인연이 생깁니다.')}}
  if(b===1||b===10){S[1]-=0.3;S[4]-=0.3;if(!note[1].some(x=>x.includes('계약')))note[1].push(nm+'와 형(刑)이 되어 계약서와 법적 문제를 꼼꼼히 확인하세요.')}
  if(b===0&&i===1){S[7]-=0.4;note[7].push('일지 子와 원진이라 사소한 말에 서운함이 쌓이기 쉽습니다.')}});
 if([0,4,6].includes(ds)){S.forEach((_,i)=>S[i]+=0.3);note[0].push('未가 천을귀인이라 어려울 때 귀인이 돕습니다.')}
 const u27=uns(ds,7),uh={'장생':0.3,'관대':0.3,'건록':0.5,'제왕':0.5,'병':-0.3,'사':-0.3,'묘':-0.2,'절':-0.3,'양':0.2}[u27]||0;S[4]+=uh;
 if(cnt[1]>=3){S[4]-=0.4;note[4].push('원국에 불이 많은데 丁未년이 불을 더해 혈압·심혈관과 열 관리에 유의하세요.')}
 if(cnt[2]>=3){S[4]-=0.2;note[4].push('흙 기운이 겹쳐 위장과 소화기 관리가 필요합니다.')}
 if(cnt[4]===0){S[4]-=0.3;note[4].push('물 기운이 없는데 뜨겁고 건조한 해라 수분 섭취와 신장 건강을 챙기세요.')}
 if(!strong&&[yg,ybg].some(g=>g.includes('재'))){S[0]-=0.4;note[0].push('힘이 약한데 재물 기운이 들어와 욕심을 줄여야 실속이 남습니다.')}
 if(yeok){S[6]+=0.3;note[6].push('타고난 역마의 기운이 살아나 이동이 많아집니다.')}
 if(sam)note[1].push(BR[P.y.b]+'띠는 2027년이 날삼재라 큰 이동은 신중히 결정하세요.');
 const ygr=tgr(ds,3),bgr=tgr(ds,HID[7][2]);
 note[3].unshift(mov>=3?'올해는 자리 변동 가능성이 높습니다.':mov>=2?'움직일 기회가 한두 번 찾아옵니다.':'변동보다 지금 자리를 다지는 해입니다.');
 M.mov=mov;const rel=[];if(ds===8)rel.push('일간 壬과 丁이 합하여 계약과 인연이 맺어지는 해입니다.');if(ds===9)rel.push('일간 癸와 丁이 충하여 감정적으로 부딪히는 일을 경계하세요.');
 M.y27Line='2027년, '+yg+'의 해: '+YTG[yg].split('.')[0];
 M.yr=  '<div class="panel yr"><div style="text-align:center"><span class="gl2 han" style="color:var(--w1);font-size:46px">丁</span><span class="gl2 han" style="color:var(--w2);font-size:46px">未</span><small class="note">정미년</small></div><div><h3>천간 '+yg+' · 지지 '+ybg+' · 12운성 '+u27+'</h3><p>'+YTG[yg]+'</p><p>'+(ybg!==yg?'땅의 기운(未)은 '+ybg+'로 작용합니다. '+YTG[ybg].split('.')[0]+'.':'')+(cur?' 지금 대운 '+gz(cur)+'('+tg(ds,cur.s)+')과 함께 '+(tgr(ds,cur.s)===ygr?'같은 성격의 기운이 겹쳐 그 특징이 더욱 뚜렷합니다.':'두 기운이 함께 작용합니다.'):'')+' 몸의 기운은 '+u27+'('+TX.UNSM[u27]+')의 상태입니다.</p>'+(rel.length?'<p>'+rel.join(' ')+'</p>':'')+'</div></div>';
 M.Y=TX.DOMAINS.map((n,i)=>{const gi=gradeI(S[i]),t=[TX.YD[i][ygr]];if(bgr!==ygr)t.push(TX.YD[i][bgr]);return{n,gi,arr:note[i].concat(t)}});
 // 토정비결
 const T=r.tj,tri=TRI[T.up],months=T.months,grpDay=[8,0,4].includes(dayB)?0:[2,6,10].includes(dayB)?1:[5,9,1].includes(dayB)?2:3;
 const CY=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[5,3],[5,3]][ds];
 const sc=months.map(o=>{let s=BAL[T.up];const n=o.n,c=T.mid;
  const peak=c<=4?(n>=c*3-2&&n<=c*3):(c===5?n<=6:n>=7);s+=peak?(c<=4?1.5:1):-0.3;
  if(T.low===1&&n>=10)s+=0.7;if(T.low===3){if(n>=10)s-=0.5;else if(n<=3)s+=0.3}
  const gname=tg(ds,o.s);let ts=TGS[gname];const gr=tgr(ds,o.s);if(!strong&&(gr===0||gr===4))ts+=0.6;if(!strong&&gr>=1&&gr<=3)ts-=0.4;if(strong&&(gr===0||gr===4))ts-=0.4;if(strong&&gr>=1&&gr<=3)ts+=0.3;
  s+=ts;const ex=[];if(mod(o.b-dayB,12)===6){s-=1;ex.push('이사·이동수가 있는 달입니다.')}if(CY.includes(o.b)){s+=0.4;ex.push('귀인이 돕는 달입니다.')}
  if(o.b===[2,8,11,5][grpDay])ex.push('출장과 이동이 많은 달입니다.');if(o.b===[9,3,6,0][grpDay])ex.push('모임과 인연이 많은 달입니다.');return{...o,score:s,gname,ex}});
 const gradeOf=s=>s>=0.5?0:s>=-0.5?1:2,MG=[['길','var(--w0)',TX.MGOOD],['평','var(--w2)',TX.MMID],['주의','var(--warn)',TX.MBAD]];
 const mx=Math.max(2.5,...sc.map(o=>Math.abs(o.score)));
 const chart=sc.map(o=>{const gi=gradeOf(o.score),hgt=Math.abs(o.score)/mx*50;return'<div class="col" style="--g:'+MG[gi][1]+'" title="'+o.n+'월 '+MG[gi][0]+'"><i style="'+(o.score>=0?'bottom:50%':'top:50%')+';height:'+Math.max(2,hgt)+'%"></i></div>'}).join('');
 const best=sc.reduce((a,b)=>b.score>a.score?b:a),worst=sc.reduce((a,b)=>b.score<a.score?b:a);
 const mg=sc.map(o=>{const gi=gradeOf(o.score),G=MG[gi],t=G[2][(o.n*7+T.up+T.mid+T.low)%5];return'<div class="mo" style="--g:'+G[1]+'"><span class="gd">'+G[0]+'</span><b>음력 '+o.n+'월</b> <span class="note">'+ST[o.s]+BR[o.b]+' · 양력 '+o.start[1]+'/'+o.start[2]+'~</span><p style="margin:4px 0 0;font-size:15px">'+t+' '+MTG[o.gname]+(o.ex.length?' '+o.ex.join(' '):'')+'</p></div>'}).join('');
 M.tj={line:'2027 토정비결 '+T.up+T.mid+T.low+'괘: '+tri[1]+'의 해, '+MIDT[T.mid][0]+'에 운이 오릅니다',
  pre:'<div class="gua" aria-label="괘 '+T.up+T.mid+T.low+'"><span>'+T.up+'</span><span>'+T.mid+'</span><span>'+T.low+'</span></div>',
  items:[itm(tri[0]+' · '+tri[1],[tri[2],MIDT[T.mid][1]+' '+LOWT[T.low]]),
   {t:tri.slice(3).map(d=>d[0]).join(' · '),s:'',b:'<div class="dom">'+tri.slice(3).map(d=>'<div><b>'+d[0]+'</b>'+d[1]+'</div>').join('')+'</div>'},
   {t:'월별 흐름',s:'음력 월 기준 · 가장 좋은 달 '+best.n+'월, 조심할 달 '+worst.n+'월',b:'<div class="chart" aria-label="월별 운세 막대">'+chart+'</div><div class="clab">'+sc.map(o=>'<span>'+o.n+'</span>').join('')+'</div>'},
   {t:'12달 풀이',s:'',b:'<div class="mgrid">'+mg+'</div>'},
   {t:'괘를 셈하는 법',s:'',b:'<table class="calc"><tr><td>상괘 = (2027년 나이 '+T.age+'세 + 태세수 丁未 '+T.tae+') ÷ 8의 나머지</td><td>'+T.up+'</td></tr>'+
    '<tr><td>중괘 = (2027년 음력 '+T.lm+'월 날수 '+T.mlen+'일 + 월건수 '+ST[T.mst]+BR[T.mbr]+' '+T.wol+') ÷ 6의 나머지</td><td>'+T.mid+'</td></tr>'+
    '<tr><td>하괘 = (생일 음력 '+r.lun.d+'일 + 일진수 '+ST[T.dix%10]+BR[T.dix%12]+' '+T.il+') ÷ 3의 나머지</td><td>'+T.low+'</td></tr></table>'+
    '<p class="note" style="margin-top:8px">나머지가 0이면 8·6·3으로 셉니다. 나이는 음력 '+T.lunY+'년생 기준 세는 나이, 일진은 2027년 음력 '+T.lm+'월 '+T.dd+'일('+T.dJ[1]+'/'+T.dJ[2]+')입니다.'+(T.dd<r.lun.d?' 그해 그 달에 '+r.lun.d+'일이 없어 그믐날로 셉니다.':'')+'</p>'}]};
 // 분야 상세: 타고난 모습 = 지금 '평생의 분야별 운' 카드, 2027·10년 흐름 = 지금 '2027 운세' 분야 칸
 const lifeTop='<p class="note"><b>평생의 분야별 운</b> · 원국(타고난 여덟 글자)으로 본 기본 성향입니다. 해마다의 흐름은 위쪽 \'2027·10년 흐름\' 탭과 \'10년 흐름\' 카드에서 볼 수 있어요.</p>';
 const lf=n=>itm(n,M.L9[n]),yi=i=>{const o=M.Y[i];return itm(o.n+chip(o.gi),o.arr)},lo=(...a)=>Math.max(...a.map(i=>M.Y[i].gi));
 const ly=M.dyNow>=0?drow.slice(M.dyNow,M.dyNow+2):[];

 // ── 분야별 좋은 해(요청서 261215-좋은-해-짚어주기). 위 2027 세운 셈(S)은 丁未 글자를 박아 넣은 규칙(丑 충·午 합·丑戌 형·子 원진·甲戊庚 천을)이라,
 // 같은 뜻을 세운 지지가 무엇이든 쓰게 넓혔다. 2027을 넣으면 S 와 같은 값이 나온다(대량 대조로 확인). 엔진은 그대로, 세운 간지는 (Y-4)의 60갑자
 const BH=b=>HID[b][HID[b].length-1],pr=(a,b,x,y)=>(a===x&&b===y)||(a===y&&b===x);
 const HYG=(a,b)=>pr(a,b,2,5)||pr(a,b,5,8)||pr(a,b,2,8)||pr(a,b,1,10)||pr(a,b,10,7)||pr(a,b,1,7)||pr(a,b,0,3)||(a===b&&[4,6,9,11].includes(a));
 const WJ=(a,b)=>pr(a,b,0,7)||pr(a,b,1,6)||pr(a,b,2,9)||pr(a,b,3,8)||pr(a,b,4,11)||pr(a,b,5,10);
 const dyAt=Y=>r.dy.filter(d=>d.year<=Y).pop(),UH={'장생':0.3,'관대':0.3,'건록':0.5,'제왕':0.5,'병':-0.3,'사':-0.3,'묘':-0.2,'절':-0.3,'양':0.2};
 // 시험·자격(어른만, TX.DOMAINS 밖이라 #/2027 화면은 그대로): 관인상생 관례를 숫자로. 재성이 마이너스인 것은 재극인 관례
 const STW=[0,-0.3,0.3,-0.3,-0.5,-0.3,0,0.8,0.6,1],stw=g=>STW[TX.TGO.indexOf(g)];
 function yearS(Y){const s=mod(Y-4,10),b=mod(Y-4,12),g1=tg(ds,s),g2=tg(ds,BH(b)),d=dyAt(Y),gods=[[g1,1],[g2,1]];if(d){gods.push([tg(ds,d.s),0.6]);gods.push([tg(ds,BH(d.b)),0.6])}
  const S=domScore(gods,sex);
  nb.forEach(([x],i)=>{if(x===null||x===undefined)return;
   if(mod(b-x,12)===6){if(i===1){S[7]-=0.8;S[4]-=0.3}if(i===2)S[2]-=0.3;if(i===3)S[8]-=0.6;if(i===0)S[5]-=0.5}
   if((b+x)%12===1){if(i===1)S[7]+=0.8;if(i===2)S[2]+=0.4;if(i===3)S[8]+=0.3;if(i===0)S[5]+=0.4}
   if(HYG(b,x)){S[1]-=0.3;S[4]-=0.3}
   if(i===1&&WJ(b,x))S[7]-=0.4});
  const cy=CY.includes(b);if(cy)S.forEach((_,i)=>S[i]+=0.3);
  S[4]+=UH[uns(ds,b)]||0;
  if(cnt[SEL[s]]>=3)S[4]-=0.4;if(cnt[BEL[b]]>=3)S[4]-=0.2;if(cnt[4]===0&&[SEL[s],BEL[b]].some(e=>e===1||e===2))S[4]-=0.3;
  // '재'가 든 십신(편재·정재 + 겁재)이면 −0.4. 겁재까지 걸리는 것은 2027 셈(S)의 includes('재') 그대로 — 2027 등급이 바뀌지 않게 맞춘 것(saju-qa 판정 대상)
  if(!strong&&[g1,g2].some(g=>g.includes('재')))S[0]-=0.4;
  if(yeok)S[6]+=0.3;
  let st=stw(g1)+stw(g2);if(d)st+=0.6*(stw(tg(ds,d.s))+stw(tg(ds,BH(d.b))));
  const gr=[tgr(ds,s),tgr(ds,BH(b))];if(gr.includes(3)&&gr.includes(4))st+=0.3;if(cy)st+=0.3;
  return{S,st,s,b,g1,g2,d}}
 const YRS=[2027,2028,2029,2030,2031,2032],YS=YRS.map(yearS),WT=TX.WHEN,WU=WT.UI;M.YS=YS;
 const fillT=(t,o)=>t.replace(/\{(\w+)\}/g,(m,k)=>o[k]!=null?o[k]:m),bold=t=>t.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'),eun=w=>w+josa(w,'은','는');
 // 분야 하나: 올해 등급 + 2028~2032 중 가장 가까운 '좋음' 해 → ①기다릴 해 있음 ②올해 좋고 다음도 ③올해가 가장 좋음 ④5년이 고름
 const wDom=(key,f,nm2)=>{const D=WT.D[key],sc=YS.map(f),g=sc.map(gradeI),fi=g.slice(1).indexOf(0),Y=fi<0?null:YRS[fi+1],c=g[0]===0?(Y?2:3):(Y?1:4);
  const hl=key==='health',P_=WT.P[hl?1:0],ph=hl?'':D[2],H=hl?WT.HEALTH[g[0]===2?1:0]:'올해 '+eun(D[1])+' '+WU.weak[g[0]===2?1:0];
  const t=fillT(WU['c'+c],{H,Y,P1:ph+P_[0],P2:P_[1],P3:ph+P_[2],W:c===4?cut1(D[3])[0]:D[3],N:D[4]});
  return{key,name:nm2||D[0],sc,g,Y,c,html:bold(t)}};
 // 근거 한 줄: 그해 간지·십신 + 원국과의 충·합(일지·월지)·형·원진(일지)·천을 + 그해 대운(2027과 다르면 바뀐 해)
 const wBasis=Y=>{const o=YS[Y-2027],x=[];nb.forEach(([v,n],i)=>{if(v===null||v===undefined)return;const p=BR[v]+BR[o.b];
   if((i===1||i===2)&&mod(o.b-v,12)===6)x.push(p+' 충('+n+')');if((i===1||i===2)&&(o.b+v)%12===1)x.push(p+' 합('+n+')');if(HYG(o.b,v))x.push(p+' 형('+n+')');if(i===1&&WJ(o.b,v))x.push(p+' 원진('+n+')')});
  if(CY.includes(o.b))x.push('천을귀인');
  return Y+' '+ST[o.s]+BR[o.b]+' — '+ST[o.s]+' '+o.g1+' · '+BR[o.b]+' '+o.g2+(x.length?' · '+x.join(' · '):'')+(o.d?' · 대운 '+gz(o.d):'')+(o.d&&o.d!==cur?' · '+fillT(WU.dyChg,{Y:o.d.year,G:gz(o.d)}):'')};
 // 펼침 항목 "언제 힘이 실릴까": 분야별 문장 → 5년 띠('좋음'만 점, 주의 색은 안 씀) → 범례·안내 → 근거
 const wItem=(k,list)=>{const L=list.map(a=>wDom(...a)),low=L.reduce((a,b)=>b.sc[0]<a.sc[0]?b:a),multi=L.length>1;
  const s=low.Y?fillT(WU.fold,{N:eun(low.name),Y:low.Y}):low.c===3?WU.best:fillT(WU.even,{N:eun(low.name)});
  const body=L.map(o=>(multi?'<h4 class="wh">'+o.name+'</h4>':'')+'<p>'+o.html+'</p>'+(o.key==='study'?'<p class="kb">'+WU.study+'</p>':'')).join('');
  const chg=YRS.map(Y=>Y>2027&&r.dy.some(d=>d.year===Y));
  const aria=o=>{const y=YRS.filter((Y,i)=>i&&o.g[i]===0);return o.name+' · '+(y.length?WU.ariaY+y.map(Y=>Y+'년').join(', '):o.g[0]===0?WU.ariaBest:WU.ariaEven)};
  const strip='<div class="yb"><div class="ybh" aria-hidden="true"><span></span>'+YRS.map(Y=>'<span>'+String(Y).slice(2)+'</span>').join('')+'</div>'+
   L.map(o=>'<div class="ybr" role="img" aria-label="'+aria(o)+'"><span aria-hidden="true">'+o.name+'</span>'+o.g.map(x=>'<i'+(x===0?' class="on"':'')+'></i>').join('')+'</div>').join('')+
   (chg.some(Boolean)?'<div class="ybh ybc"><span></span>'+chg.map(c=>'<span>'+(c?WU.chg:'')+'</span>').join('')+'</div>':'')+'</div>';
  const ys=[...new Set(L.map(o=>o.Y).filter(Boolean))].sort();
  return{k,t:WU.t,s,b:body+strip+'<p class="kb"><i class="dot" style="background:var(--w0)"></i>'+WU.legend+'</p><p class="kb">'+WU.guide+'</p>'+
   '<p class="kb">'+TX.SIT.UI.basis+(ys.length?ys:[2027]).map(wBasis).join(' / ')+' · '+WU.ipchun+(P.h?'':' · '+TX.SIT.UI.noHour)+'</p>'}};
 const wJob=['job',o=>o.S[3]],wWork=wItem('work.when',[['promo',o=>o.S[2]],wJob,['study',o=>o.st]]);
 // ── 어른 상황별 보기 1차(요청서 261215-어른-상황별-보기 · 문장은 261215-직장-사업-문장 그대로). 항목마다 위에서부터 처음 맞는 조건 하나 + 덧붙임 최대 1줄.
 // 성별은 쓰지 않는다(남↔여를 바꿔도 '타고난 모습' 글이 같게). 덧붙임은 "이렇게 하면 좋아요" 상자 둘째 줄
 const SX=TX.SIT,SU=SX.UI,sw=strong?'신강':'신약',WX=SX.work,BX=SX.biz,inN=gc[4],gw=gc[3],pgw=tc['편관'],jgw=tc['정관'],cheon=hasSS('천을귀인'),sgj=tc['상관']>0&&tc['정관']>0;
 const sat2=n=>{const o=names.find(x=>x.n===n);return o?sn(n)+'('+o.at.join('·')+')':''};
 const SB=(...a)=>'<p class="kb">'+SU.basis+a.filter(Boolean).join(' · ')+(P.h?'':' · '+SU.noHour)+'</p>';
 const sI=(k,t,[s,body],adds,basis)=>{const [m,e]=body.split('|'),bx=[e].concat(adds||[]).filter(Boolean);
  return{k,t,s,b:'<p>'+bold(m)+'</p>'+(bx.length?'<div class="khelp"><b>'+SU.help+'</b>'+bx.map(x=>'<p>'+x+'</p>').join('')+'</div>':'')+basis}};
 // 직장 職
 const hk=!gw?'none':gw>=3?'many':pgw>jgw||pgw===jgw&&GK==='편관격'?'pyeon':jgw>pgw||pgw===jgw&&GK==='정관격'?'jeong':'even';
 const hAdd=gw&&inN?[WX.honor['+gwanin'],'관인상생(인성 '+inN+')']:(GK==='정관격'||GK==='편관격')&&hk!=='pyeon'&&hk!=='jeong'?[fillT(WX.honor['+gyeok'],{g:GK}),GK]:null;
 const hB={none:'관성 0개',many:'관성 '+gw+'개',pyeon:'관성 '+gw+'개(편관 '+pgw+' · 정관 '+jgw+') · '+GK,jeong:'관성 '+gw+'개(정관 '+jgw+' · 편관 '+pgw+') · '+GK,even:'관성 '+gw+'개'}[hk];
 const pk=gw&&inN&&strong?'big':!strong&&gw>=2?'expert':gc[2]&&gw?'result':!gw?'none':'else';
 const pB={big:'관성 '+gw+' · 인성 '+inN+'(관인상생) · 신강',expert:'신약 · 관성 '+gw+'개',result:'재성 '+gc[2]+' · 관성 '+gw+'(재생관)',none:'관성 0개',else:'관성 '+gw+' · '+sw}[pk];
 const gmx=Math.max(...gc),gcd=[0,1,2,3,4].filter(i=>gc[i]===gmx),mgr=tgr(ds,BH(P.m.b)),rk=gcd.includes(mgr)?mgr:[3,4,1,2,0].find(i=>gcd.includes(i));
 const mb=M.mob,mvk=mb>=4?'go':mb>=2?'mid':'stay';
 const ppk=sgj&&(inN||cheon)?'sg':sgj?'sg2':gc[0]>=3?'many':!gc[0]?'alone':inN?'in':cheon?'cheon':'else';
 const ppB={sg:'상관 · 정관 함께(상관견관) · '+(inN?'인성 '+inN:sat2('천을귀인')),sg2:'상관 · 정관 함께(상관견관)',many:'비겁 '+gc[0]+'개',alone:'비겁 0개',in:'인성 '+inN+'개',cheon:sat2('천을귀인'),else:'비겁 '+gc[0]+' · 인성 '+inN}[ppk];
 const rsk=gw>=3||!strong&&gw>=2?'load':gc[1]>=3?'many':cnt[1]>=3?'fire':'even',fire2=cnt[1]>=3&&rsk!=='fire';
 const rsB={load:'관성 '+gw+'개'+(strong?'':' · 신약'),many:'식상 '+gc[1]+'개',fire:'오행 火 '+cnt[1]+'개',even:'관성 '+gw+' · 식상 '+gc[1]+' · '+sw}[rsk];
 const sdk=gc[1]&&gc[2]&&strong?'ready':gc[2]&&!strong?'small':gw>=2&&!gc[1]?'org':'skill';
 const sdB={ready:'식상 '+gc[1]+' · 재성 '+gc[2]+'(식상생재) · 신강',small:'재성 '+gc[2]+' · 신약',org:'관성 '+gw+' · 식상 0',skill:'식상 '+gc[1]+' · 재성 '+gc[2]+' · '+sw}[sdk];
 const wTag=lo(2,3),bTag=lo(0,3),yB='세운 丁('+yg+') · 未('+ybg+')',mov2=M.mov;
 const wyA=mov2>=3?['move3','변동 점수 '+mov2]:P.m.b===6?['hap','월지 午 합']:mov2===2?['move2','변동 점수 '+mov2]:['move0','변동 점수 '+mov2];
 // 눈여겨볼 달: 토정비결의 2027 음력 달(r.tj.months)의 천간 십신·지지로 고른다(나이별 문서·상황별 문서 셈 그대로)
 const mo=r.tj.months,mtg=o=>tg(ds,o.s),mch=o=>mod(o.b-P.m.b,12)===6,ml=a=>a.map(o=>'음력 '+o.n+'월(양력 '+o.start[1]+'/'+o.start[2]+'~)').join(', ');
 const mI=(k,T,rows)=>{const s=T.rows.map(([n],i)=>rows[i].length?n+' '+rows[i].map(o=>o.n+'월').join('·'):'').filter(Boolean).join(' / ');
  return{k,t:T.t,s:s||cut1(T.none)[0],b:(s?T.rows.map(([n,tip],i)=>rows[i].length?'<p><b>'+n+':</b> '+ml(rows[i])+' · '+tip+'</p>':'').join(''):'<p>'+T.none+'</p>')+'<p class="kb">'+SU.mnote+'</p><p class="kb">'+SU.basis+T.why+'</p>'}};
 // 10년 흐름 2줄(지금·다음 대운): DTG 첫 문장 + 상황별 꼬리(대운 천간 무리)
 const dI=(k,T)=>{const i0=r.dy.indexOf(cur),two=(i0>=0?[r.dy[i0],r.dy[i0+1]]:[r.dy[0]]).filter(Boolean),f=two[0];
  return{k,t:SU.dy,s:(f===cur?SU.now+' '+gz(f)+' 대운 · ':'')+cut1(T[tgr(ds,f.s)])[0],
   b:two.map(d=>{const g1=tg(ds,d.s);return'<p><b>'+(d===cur?SU.now:SU.next)+'('+d.age+'~'+(d.age+9)+'세)</b> '+g1+' 대운 · '+cut1(DTG[g1])[0]+' '+T[tgr(ds,d.s)]+'</p>'}).join('')+
    '<p class="note">'+SU.dyMore+'</p><p class="kb">'+SU.basis+two.map(d=>'대운 천간 '+ST[d.s]+' = '+tg(ds,d.s)).join(' · ')+'</p>'}};
 const wItems=[sI('work.honor',WX.honor.t,WX.honor[hk],hAdd&&[hAdd[0]],SB(hB,hAdd&&hAdd[1])),
  sI('work.promo',WX.promo.t,WX.promo[pk],[],SB(pB)),
  sI('work.role',WX.role.t,WX.role.G[rk],[fillT(WX.role['+gyeok'],{f:gk[1]})],SB(GRP[rk]+' '+gc[rk]+'개로 제일 많음',WX.role.why,GK)),
  sI('work.move',WX.move.t,WX.move[mvk],[],SB('변동 점수 '+mb+(mvk==='go'?'('+WX.move.why+')':''))),
  sI('work.people',WX.people.t,WX.people[ppk],[],SB(ppB)),
  sI('work.rest',WX.rest.t,WX.rest[rsk],fire2?[WX.rest['+fire']]:[],SB(rsB,fire2&&'火 '+cnt[1]+'개')),
  sI('work.side',WX.side.t,WX.side[sdk],[],SB(sdB))];
 M.Dw={line:wItems[0].s,tag:wTag,pre:'<p class="note">'+SX.OPT[0][1]+SU.dnote+'</p>',items:wItems,
  y27:[sI('work.y27',SU.y27+chip(wTag),WX.y27[yg],[WX.y27['+'+wyA[0]]],SB(yB,wyA[1])),wWork,
   mI('work.month',WX.month,[mo.filter(o=>['정관','정인'].includes(mtg(o))),mo.filter(o=>['상관','편재','겁재'].includes(mtg(o))||mch(o)),gw>=2?mo.filter(o=>mtg(o)==='편관'):[]]),dI('work.dy',WX.dy)]};
 // 내 사업 業
 const ick=gc[2]>=3&&!strong?'many':!gc[2]&&gc[1]?'skill':!gc[2]?'trust':gc[1]?'flow':'eye',iAdd=gc[2]&&ick!=='many'?(tc['정재']>tc['편재']?'+jeong':tc['편재']>tc['정재']?'+pyeon':''):'';
 const iB={many:'재성 '+gc[2]+'개 · 신약',skill:'재성 0개 · 식상 '+gc[1]+'개',trust:'재성 0개 · 식상 0개',flow:'식상 '+gc[1]+' · 재성 '+gc[2]+'(식상생재)',eye:'재성 '+gc[2]+' · 식상 0'}[ick];
 const dohN=hasSS('도화살')?'도화살':hasSS('홍염살')?'홍염살':'',nmC=[[tc['식신']+tc['상관']>0,tc['식신']>=tc['상관']?'siksin':'sanggwan'],[gw>0,'gwan'],[hasSS('문창귀인'),'munchang'],[!!dohN,'dohwa'],[hasSS('화개살'),'hwagae']].filter(x=>x[0]).map(x=>x[1]);
 const nmB={siksin:'식신 '+tc['식신']+'개',sanggwan:'상관 '+tc['상관']+'개',gwan:'관성 '+gw+'개',munchang:sat2('문창귀인'),dohwa:sat2(dohN)+' · '+BX.name.modern,hwagae:sat2('화개살'),else:'식상 0 · 관성 0'};
 const nk=nmC[0]||'else',nAdd=nmC[1];
 const ck=cheon?'cheon':sgj?'sg':!inN?'in0':'in',cB={cheon:sat2('천을귀인'),sg:'상관 · 정관 함께(상관견관)',in0:'인성 0개',in:'인성 '+inN+'개'}[ck],cAdd=ck==='cheon'&&sgj;
 const ptk=strong&&gc[0]>=3&&gc[2]<=1?'share':!gc[0]?'alone':!strong?'help':'free';
 const ptB={share:'비겁 '+gc[0]+' · 재성 '+gc[2]+' · 신강(군겁쟁재)',alone:'비겁 0개',help:'신약 · 비겁 '+gc[0]+'개',free:'비겁 '+gc[0]+' · '+sw}[ptk];
 const brk=gc[2]>=3&&!strong?'load':gc[1]>=3?'many':cnt[1]>=3?'fire':'even',bfire=cnt[1]>=3&&brk!=='fire';
 const brB={load:'재성 '+gc[2]+'개 · 신약',many:'식상 '+gc[1]+'개',fire:'오행 火 '+cnt[1]+'개',even:'재성 '+gc[2]+' · 식상 '+gc[1]+' · '+sw}[brk];
 const byA=CY.includes(7)?['+cheon','천을귀인 未']:['식신','편재','정재'].includes(ybg)&&!['식신','편재','정재'].includes(yg)?['+income','']:P.m.b===1?['+chung','월지 丑 충']:null;
 const bItems=[sI('biz.income',BX.income.t,BX.income[ick],iAdd?[BX.income[iAdd]]:[],SB(iB,iAdd&&'정재 '+tc['정재']+' · 편재 '+tc['편재'])),
  sI('biz.name',BX.name.t,BX.name[nk],nAdd?[BX.name['+'+nAdd]]:[],SB(nmB[nk],nAdd&&nmB[nAdd])),
  sI('biz.client',BX.client.t,BX.client[ck],cAdd?[BX.client['+sg']]:[],SB(cB,cAdd&&'상관 · 정관 함께')),
  sI('biz.partner',BX.partner.t,BX.partner[ptk],[],SB(ptB)),
  sI('biz.scale',BX.scale.t,BX.scale[strong?'strong':'weak'],[],SB(sw+'(돕는 기운 '+Math.round(ratio*100)+'%)')),
  sI('biz.rest',BX.rest.t,BX.rest[brk],bfire?[BX.rest['+fire']]:[],SB(brB,bfire&&'火 '+cnt[1]+'개'))];
 const bizD={line:bItems[0].s,tag:bTag,pre:'<p class="note">'+SX.OPT[1][1]+SU.dnote+'</p>',items:bItems,
  y27:[sI('biz.y27',SU.y27+chip(bTag),BX.y27[yg],byA?[BX.y27[byA[0]]]:[],SB(yB,byA&&byA[1])),wItem('biz.when',[['job',o=>o.S[3],'넓히기·새 시작']]),
   mI('biz.month',BX.month,[mo.filter(o=>['식신','편재','정재'].includes(mtg(o))),mo.filter(o=>['상관','겁재'].includes(mtg(o))||mch(o)),!strong?mo.filter(o=>mtg(o)==='편관'):[]]),dI('biz.dy',BX.dy)]};
 Object.assign(M.D,{
  work:{tag:lo(2,3),pre:lifeTop,items:[lf('직장·승진'),lf('이직·창업')],y27:[yi(2),yi(3),wWork].concat(ly)},
  biz:bizD,
  money:{tag:lo(0),pre:lifeTop,items:[lf('재물·투자')],y27:[yi(0),wItem('money.when',[['money',o=>o.S[0]]])]},
  love:{tag:lo(7),pre:lifeTop,items:[lf('부부·가정')],y27:[yi(7),yi(8),wItem('love.when',[['love',o=>o.S[7]]])]},
  kids:{tag:lo(5),pre:lifeTop,items:[lf('자녀')],y27:[yi(5)]},
  health:{tag:lo(4),pre:lifeTop,items:[lf('건강')],y27:[yi(4),wItem('health.when',[['health',o=>o.S[4]]])]},
  move:{line:M.move.line,tag:lo(1,6),pre:lifeTop+'<p class="note">'+M.move.note+'</p>',items:[lf('부동산·이사'),lf('해외·이동'),M.move.a,M.move.b],y27:[yi(1),yi(6),wItem('move.when',[['home',o=>o.S[1]],['far',o=>o.S[6]]]),M.move.c]},
  later:{pre:lifeTop,items:[lf('노후·말년')]}});
 if(isKidY(sy))M.K=kidM();
 return M;
 // ── 아이 풀이(4단계): 원국과 2027 세운만 쓴다. 대운은 성별에 따라 방향이 갈리므로 카드 문장에 쓰지 않는다(남↔여를 바꿔도 같은 글) ──
 function kidM(){const X=TX.KIDS,U=X.UI,PN=['시','일','월','년'],tpos={};TX.TGO.forEach(n=>tpos[n]=[]);
  cols.forEach(([,q],i)=>{if(!q)return;if(i!==1)tpos[tg(ds,q.s)].push(PN[i]+'간');const h0=HID[q.b][HID[q.b].length-1];tpos[tg(ds,h0)].push(PN[i]+'지')});
  // 근거 줄: "근거: 인성 0개 · 식신 1개(월간)". 시각 모름이면 꼬리에 "시주 없이 본 풀이"
  const bn=n=>n+' '+tc[n]+'개'+(tpos[n].length?'('+tpos[n].join('·')+')':''),gn=i=>GRP[i]+' '+gc[i]+'개';
  const sat=n=>{const o=names.find(x=>x.n===n);return o?sn(n)+'('+o.at.join('·')+')':''};
  const KB=(...a)=>'<p class="kb">'+U.basis+a.filter(Boolean).join(' · ')+(P.h?'':' · '+U.noHour)+'</p>';
  const KH=h=>'<div class="khelp"><b>'+U.help+'</b><p>'+h+'</p></div>';
  // 펼침 항목 하나 = 굵은 한 줄(요약) + 본문 + 이렇게 도와주세요 + 근거. k 는 보관함(3단계) ☆가 붙을 고정 id
  const ki=(k,t,s,body,h,basis)=>({k,t,s,b:[].concat(body||[]).filter(Boolean).map(x=>'<p>'+x+'</p>').join('')+KH(h)+basis});
  // 잘하는 것: 가장 많은 무리(동점이면 비겁→인성 앞쪽) → 활동. 화개·도화·문창은 덧붙임
  const top=gc.indexOf(Math.max(...gc)),TL=X.TALENT[top],tst=['화개살','도화살','문창귀인'].filter(n=>hasSS(n));
  const talent=[ki('kid.talent.main','해 보면 좋을 활동',TL[0],TL[1],TL[2],KB('가장 많은 무리 '+gn(top)))];
  if(tst.length)talent.push(ki('kid.talent.star','타고난 별로 보면',X.TSTAR[tst[0]][0],tst.slice(1).map(n=>X.TSTAR[n][0]),X.TSTAR[tst[0]][1],KB(...tst.map(sat))));
  // 배우는 방식: 인성(정인·편인) → 식신·상관·관성·재성 → 문창·학당(일간 장생지 기준)
  const inN=gc[4],LN=X.LEARN,lm=inN===0?LN.none:tc['편인']>tc['정인']?LN.pyeon:inN>=2?LN.jeong2:LN.jeong1;
  const learn=[ki('kid.learn.main','배우는 모습',lm[0],[lm[1]].concat(inN>=3?[LN.many[0]]:[]),inN>=3?LN.many[1]:lm[2],KB(gn(4),bn('정인'),bn('편인')))];
  const HB=X.HABIT,hb=[];if(tc['식신'])hb.push(HB.sik);if(tc['상관'])hb.push(HB.sang);hb.push(gc[3]?HB.gwan[0]:HB.nogwan[0]);if(gc[2]>=3&&inN<=1)hb.push(HB.jae);
  learn.push(ki('kid.learn.habit','잘 맞는 공부 습관',hb[0],hb.slice(1),gc[3]?HB.gwan[1]:HB.nogwan[1],KB(bn('식신'),bn('상관'),gn(3),gn(2))));
  const hak=cols.map(([,q],i)=>q&&uns(ds,q.b)==='장생'?PN[i]+'지':'').filter(Boolean),mun=hasSS('문창귀인');
  if(mun||hak.length)learn.push(ki('kid.learn.joy','배우는 즐거움',X.JOY.s,[mun?X.JOY.mun:'',hak.length?X.JOY.hak:''],X.JOY.h,KB(mun?sat('문창귀인'):'',hak.length?'학당(일간 장생지 기준, '+hak.join('·')+')':'')));
  // 친구: 비겁 개수·겁재 → 도화·천을귀인
  const FR=X.FRIEND,fb=gc[0]>=2?FR.many:gc[0]===0?FR.none:FR.one;
  const friend=[ki('kid.friend.main','친구와 지내는 모습',fb[0],tc['겁재']?[FR.geob]:[],fb[1],KB(gn(0),bn('겁재')))];
  const fst=['도화살','천을귀인'].filter(n=>hasSS(n));
  if(fst.length)friend.push(ki('kid.friend.star','사람과 이어 주는 별',FR[fst[0]][0],fst.slice(1).map(n=>FR[n][0]),FR[fst[0]][1],KB(...fst.map(sat))));
  // 부모와 지내는 법: 월주 = 부모 자리(COLS 의 '청년·부모'와 같은 기준). 월간·월지 주기운의 무리 → 월지-일지 충·합 → 인성 0
  const FM=X.FAMILY,mbH=HID[P.m.b][HID[P.m.b].length-1],mg=tgr(ds,P.m.s),mbg=tgr(ds,mbH),fgs=mg===mbg?[mg]:[mg,mbg];
  const family=[ki('kid.family.main','부모 자리(월주)로 보면',FM.G[fgs[0]][0],fgs.slice(1).map(i=>FM.G[i][0]),FM.G[fgs[0]][1],KB('월간 '+ST[P.m.s]+' '+tg(ds,P.m.s),'월지 '+BR[P.m.b]+' '+tg(ds,mbH)))];
  const mdC=rels.some(o=>o.t==='충'&&o.k==='월-일'),mdH=rels.some(o=>o.t==='육합'&&o.k==='월-일');
  if(mdC||mdH){const c=mdC?FM.chung:FM.hap;family.push(ki('kid.family.rhythm',c[0],c[1],'',c[2],KB('월지 '+BR[P.m.b]+'·일지 '+BR[P.d.b]+' '+(mdC?'충':'합'))))}
  if(!gc[4])family.push(ki('kid.family.self',FM.noin[0],FM.noin[1],'',FM.noin[2],KB(gn(4))));
  // 넓은 세상: 어른 해외 카드의 점수 sc2 를 그대로
  const sc2=(yeok?2:0)+tc['편재']+tc['상관']+tc['편인']+(cnt[4]>=3?1:0)+chungIn.length,WD=X.WORLD,wl=sc2>=4?WD.hi:sc2>=2?WD.mid:WD.lo;
  const world=[ki('kid.world.main','새로운 곳과 만나는 법',wl[0],wl[1],wl[2],KB(yeok?sat('역마살'):'',bn('편재'),bn('상관'),bn('편인'),'수 '+cnt[4]+'개','원국 충 '+chungIn.length+'개'))];
  if(yeok)world.push(ki('kid.world.yeok','움직이는 별(역마)',WD.yeok[0],WD.yeok[1],WD.yeok[2],KB(sat('역마살'))));
  // 신경 써 줄 것: 넘치는(3개 이상)·없는 오행 → 생활 습관. 양인·백호는 다침 해석 없이 활동량으로만
  const CR=X.CARE,ce=many.concat(lack),cs=ce.map((e,j)=>TX.EL[e].n+'('+EL[e]+') '+(j<many.length?CR.many:CR.lack)+' '+CR.ORG[e]+' '+CR.tail);
  const care=[ce.length?ki('kid.care.body','몸과 생활',cs[0],cs.slice(1),CR.ACT[ce[0]],KB(...ce.map(e=>ELK[e]+' '+cnt[e]+'개'),CR.ref)):ki('kid.care.body','몸과 생활',CR.even[0],'',CR.even[1],KB('다섯 오행이 고루 있음',CR.ref))];
  const cm=strong?CR.strong:CR.weak,cx=[];if(tc['상관']>=2)cx.push(CR.sang);if(gc[3]>=3)cx.push(CR.gwan);if(gc[0]>=3)cx.push(CR.bi);
  care.push(ki('kid.care.mind','마음과 버릇',cm[0],cx,cm[1],KB('몸의 힘 '+lvl,bn('상관'),gn(3),gn(0))));
  const act=['양인살','백호살'].filter(n=>hasSS(n));if(act.length)care.push(ki('kid.care.active','활동량이 큰 아이',CR.active[0],'',CR.active[1],KB(...act.map(sat))));
  // 2027: 세운 천간 丁(yg)·지지 未(ybg)의 십신. 칩은 좋음/보통만(빨간 '주의' 없음)
  const y2=[yg,ybg],good=[y2.some(g=>['정인','편인','정관','식신'].includes(g)),y2.some(g=>['비견','겁재','식신','상관'].includes(g)),!y2.some(g=>g==='편관'||g==='겁재')];
  const yb=KB('2027년 丁(하늘 기운)은 '+yg+', 未(땅 기운)은 '+ybg);
  const Y=X.Y3.map((c,i)=>{const o=c[good[i]?1:2];return{k:'kid.y27.'+['learn','friend','care'][i],gi:good[i]?0:1,t:c[0],s:o[0],h:o[1]}});
  // 배움에 힘이 붙는 해(좋은 해 요청서 §4): 칩 규칙을 해마다로 넓힌다. 대운을 안 써서 일간만으로 정해진다(남↔여 같음). 학령 꼬리는 허브 보기 띠와 같은 셈, 입시 낱말은 쓰지 않는다
  const KD=TX.WHEN.KID,kg=Y=>{const s=mod(Y-4,10),b=mod(Y-4,12),a=[tg(ds,s),tg(ds,BH(b))];return{Y,s,b,a,ok:a.some(g=>['정인','편인','정관','식신'].includes(g))}},kn=[2028,2029,2030,2031,2032].map(kg).find(o=>o.ok);
  const kst=Y=>{const a=Y-sy,g=a-6;return'('+(a<7?'취학 전':g<=6?'초등 '+g+'학년':g<=9?'중학교 '+(g-6)+'학년':g<=12?'고등학교 '+(g-9)+'학년':X.STAGE.find(([x,y])=>a>=x&&a<=y)[2])+' 무렵)'};
  const kx=fillT(kn?KD[good[0]?'b':'a']:KD.c,{Y:kn&&kn.Y,S:kn?kst(kn.Y):''});
  const kwI={k:'kid.learn.when',t:KD.t,s:kn?/\*\*(.+?)\*\*/.exec(kx)[1]:cut1(kx)[0],b:'<p>'+bold(kx)+'</p>'+KB(kn?kn.Y+' '+ST[kn.s]+BR[kn.b]+' — '+KD.sky+' '+kn.a[0]+' · '+KD.earth+' '+kn.a[1]:'2027 丁未 — '+KD.sky+' '+yg+' · '+KD.earth+' '+ybg,TX.WHEN.UI.ipchun)};
  const y3i=(o,more)=>({k:o.k,t:o.t+chip(o.gi),s:o.s,b:KH(o.h)+yb+(more||'')});
  const yS=X.Y27[yg],intro='<p class="note">'+U.intro+'</p>';
  const dd=(items,y)=>Object.assign({line:items[0].s,pre:intro,items},y?{tag:y.gi,y27:[y3i(y)]}:{});
  // 타고난 성향: 일주·일간·격국은 그대로(일주 풀이에서 어른 낱말이 든 문장만 뺌), 몸의 힘은 아이 문장, 합·충 카드 없음, 오행·십신은 막대만.
  // 아이 허브엔 氣·星 카드가 없으므로 채울 기운(아이용)과 타고난 별(아이용)을 이 안에 펼침 항목으로
  const kcut=t=>t.split(/(?<=[.!?])\s+/).filter(x=>!X.ADULTW.test(x)).join(' ');
  const NI=M.D.nature.items,FI=M.D.fill.items,kk=(o,k)=>Object.assign({},o,{k});
  const kel=(e,role,k)=>{const o=elItem(e,role);o.b=o.b.replace(/<tr><th>맞는 일<\/th>.*?<\/tr>/,'').replace('<td>'+TX.EL[e].act+'</td>','<td>'+X.ELACT[e]+'</td>');o.k=k;return o};
  const nat=[kk(itm(NT('나를 한 줄로','일주 '+gz(P.d)),[kcut(TX.ILJU[gz(P.d)])]),'kid.nature.ilju'),kk(NI[1],'kid.nature.ilgan'),kk(NI[2],'kid.nature.gyeok'),
   kk(itm(NT('내 기운의 세기','신강·신약 · '+lvl),[X.POWER[strong?0:1]]),'kid.nature.power'),{k:'kid.nature.el',t:NT('다섯 기운의 균형','오행·십신'),s:EMORE[maxE],b:grows},
   kk(itm('부족한 기운',(lack.length?lack.map(e=>X.ELACK[e]):['다섯 오행이 모두 있어 균형이 좋은 편입니다.']).concat(many.length?['넘치는 기운: '+many.map(e=>EL[e]+'('+ELK[e]+') '+cnt[e]+'개').join(', ')+'. '+EMORE[many[0]]]:[]),M.elBars),'kid.fill.need'),
   kk(FI[1],'kid.fill.how'),kel(yE,'용신','kid.fill.yong'),kel(hE,'희신','kid.fill.hee')].concat(johu!==null&&johu!==yE&&johu!==hE?[kel(johu,'조후','kid.fill.johu')]:[]);
  const gmT=U.gongmang+': '+r.ss.gm.map(b=>BR[b]+'('+BRK[b]+')').join(', ');
  nat.push({k:'kid.star',t:'타고난 별',s:names.length?'별 '+names.length+'가지 · '+names.map(o=>sn(o.n)).join(' · '):'두드러진 별이 없어요',
   b:names.map(o=>'<p><b>'+sn(o.n)+'</b><span class="ats">'+o.at.join(', ')+'</span><br>'+X.SS[sn(o.n)]+'</p>').join('')+'<p class="note">'+gmT+' · '+X.SS['공망']+'</p>'});
  // 10년 흐름: 앞쪽 3개 대운만, 나이 칸에 학령, 분야 열 없음
  const stg=a=>{const o=X.STAGE.map(([x,y,n])=>[Math.max(0,Math.min(y,a+9)-Math.max(x,a)+1),n]),m=o.filter(z=>z[0]>=3);return(m.length?m:[o.reduce((p,q)=>q[0]>p[0]?q:p)]).map(z=>z[1]).join('~')+' 무렵'};
  const kd=r.dy.slice(0,3).map((d,i)=>{const g1=tg(ds,d.s),D=X.DY[g1];return{k:'kid.luck.'+(i+1),now:d===cur,t:'<b>'+d.age+'~'+(d.age+9)+'세</b><span class="ats">'+stg(d.age)+'</span>'+(d===cur?'<span class="nowt">지금</span>':''),
   s:d.year+'~'+(d.year+9)+' · <span class="han">'+gz(d)+'</span> '+D[0],b:'<p>'+D[0]+'이에요.</p>'+KH(D[1])+KB('대운 천간 '+ST[d.s]+' = '+g1)}});
  const ti=M.tj.items;
  return{card:cardOf(pidx(P.d.s,P.d.b),'c'),chart:M.chart.replace(g,()=>mkG(X.COLS,Object.assign({},TGMEAN,X.TGM),sn)),
   y1:cut1(yS)[0],y27Line:cut1(yS)[0],Y,y3i,
   yr:'<div class="panel yr"><div style="text-align:center"><span class="gl2 han" style="color:var(--w1);font-size:46px">丁</span><span class="gl2 han" style="color:var(--w2);font-size:46px">未</span><small class="note">정미년</small></div><div><h3>'+yg+'의 해</h3><p>'+yS+'</p>'+yb+'</div></div>',
   // 토정비결: 괘와 달별 막대는 그대로, 풀이 문장(괘 풀이·영역 4칸·12달)은 '어른 기준'으로 접어 둔다(결정 4)
   tj:{line:M.tj.line,pre:M.tj.pre,items:[kk(ti[2],'kid.tj.months'),kk(ti[4],'kid.tj.calc'),{k:'kid.tj.adult',t:U.tjFoldT,s:U.tjFoldS,b:'<div class="kold"><h4>'+ti[0].t+'</h4><p>'+ti[0].s+'</p>'+ti[0].b+ti[1].b+ti[3].b+'</div>'}]},
   D:{'c-talent':dd(talent),'c-learn':Object.assign(dd(learn,Y[0]),{y27:[y3i(Y[0]),kwI]}),'c-friend':dd(friend,Y[1]),'c-family':dd(family),'c-world':dd(world),'c-care':dd(care,Y[2]),
    nature:{line:M.D.nature.line,lt:M.D.nature.lt,pre:intro,items:nat},
    luck:{line:cur?M.D.luck.line:r.dy[0].age+U.firstDy,pre:M.D.luck.pre,items:kd,open:Math.max(0,kd.findIndex(o=>o.now))}}}}
}
// 저장한 사주 — 키와 모양({name,v,t})은 그대로 둔다. 사람 탭·사람 화면은 먼저 저장한 사람이 왼쪽(위)에 오도록, 배열은 두고 그릴 때만 t로 정렬한다
const SK='saju-saved-v1';
let keepV=false;   // '이 사람 저장'(링크·저장 안 한 사주)으로 폼을 열 때만 지금 값을 채운다
const loadS=()=>{try{const a=JSON.parse(localStorage.getItem(SK)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
const storeS=a=>{try{localStorage.setItem(SK,JSON.stringify(a));return true}catch(e){return false}};
const sumTxt=v=>(v.cal==='solar'?'':v.cal==='leap'?'음(윤) ':'음 ')+v.y+'.'+v.m+'.'+v.d+' '+hhTxt(v)+' · '+(v.sex==='M'?'남':'여');
// 경도·오프셋 칸은 해외 입력일 때만 계산에 쓰이므로 그때만 비교한다(링크로 시작한 예전 저장값은 이 칸이 비어 있기도 하다)
const same=(a,b)=>IDS.every(k=>(k==='clon'||k==='ctz')&&a.place!=='custom'&&b.place!=='custom'||String(a[k])===String(b[k]))&&(a.corr!==false)===(b.corr!==false);
const byT=a=>a.map((o,i)=>({o,i})).sort((x,y)=>(x.o.t||0)-(y.o.t||0));
// 이름 뒤 조사: 받침 있으면 a, 없으면 b, 한글이 아니면 a(b)
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172?(c%28?a:b):a+'('+b+')'};

// 지금 보고 있는 사람. src: saved(저장 목록) · link(링크로 연 사주) · last(저장 안 한 마지막 입력) · example(처음 방문 예시)
// view: '' = 나이에 맞는 기본 보기, 'adult' = 아이 생년이지만 어른 풀이로 보기. 저장 목록 항목·마지막 입력(saju-input-v2)·링크(?view=)에 남긴다
// sit: 어른 상황(요청서 261215-어른-상황별-보기). 저장 목록 사람 객체의 최상위 필드 sit 에 남기고(v 와 섞지 않음), 없거나 모르는 값은 'all'(고르지 않음). 1차는 직장·내 사업만
const NOW={v:null,M:null,src:'',name:null,view:'',sit:'all'};
const SITS=['work','biz'],normSit=x=>SITS.includes(x)?x:'all',SITN=x=>(TX.SIT.OPT.find(o=>o[0]===x)||[])[1];
const kidOn=()=>!!(NOW.M&&NOW.M.K)&&NOW.view!=='adult';
// 직장을 고르면 職 상세가 직장 맞춤 7항목으로 바뀐다(고르지 않음·내 사업에서는 지금 2항목 그대로)
const curD=()=>NOW.M?(kidOn()?NOW.M.K.D:NOW.sit==='work'?Object.assign({},NOW.M.D,{work:NOW.M.Dw}):NOW.M.D):{};
const curCard=()=>kidOn()?NOW.M.K.card:NOW.M.card;
const withV=v=>NOW.view?{...v,view:NOW.view}:v;
// 아이 이름 부르는 말투: 받침 있으면 '이'(하은 → 하은이), 없거나 한글이 아니면 그대로
const kname=n=>{const c=n.charCodeAt(n.length-1)-0xAC00;return c>=0&&c<11172&&c%28?n+'이':n};
const TEMP={link:'링크로 연 사주',last:'저장 안 한 사주',example:'예시'};
const nm=()=>NOW.src==='example'?null:NOW.name;
const label=()=>NOW.src==='saved'?NOW.name:TEMP[NOW.src]||null;
function setPerson(v,src,name,view,sit){
 fillF(v);v=read();const c=calcV(v);if(c.err)return c.err;
 const o=src==='example'?null:loadS().find(x=>same(x.v,v));if(o){src='saved';name=o.name;view=o.view;sit=o.sit}
 Object.assign(NOW,{v,M:c.M,src,name:name||null,view:view==='adult'?'adult':'',sit:normSit(sit)});
 if(src==='saved')try{localStorage.setItem(KEY,JSON.stringify(withV(v)))}catch(e){}
 return null}

// ── 화면 나누기: 쿼리(?y=…)는 누구의 사주, 해시(#/…)는 어느 화면 ──
const HUB=[['nature','性','타고난 성향'],['work','職','일과 직장'],['money','財','재물'],['love','緣','인연과 가정'],['kids','子','자녀'],['health','健','건강'],['move','移','이사와 이동'],['later','老','노후'],['luck','運','10년 흐름'],['fill','氣','채울 기운'],['star','星','타고난 별(신살)']];
// 카드 링크 꼬리: <일주 0~59>-<무리 0~4 또는 c>
const CARDRE=/^([1-5]?\d)-([0-4]|c)$/;
// 아이 허브 카드 9개(새 화면 컨셉 §아이 허브 카드). 才~護는 아이 상세, 性·運은 아이용 내용, 卦는 토정비결 화면
const KHUB=[['c-talent','才','잘하는 것'],['c-learn','學','배우는 방식'],['c-friend','友','친구'],['c-family','家','부모와 지내는 법'],['c-world','旅','넓은 세상'],['c-care','護','신경 써 줄 것'],['nature','性','타고난 성향'],['luck','運','10년 흐름'],['tojeong','卦','토정비결']];
// 상황을 고르면 상황 카드가 첫 자리, 관련 카드를 당겨 오고 나머지는 지금 순서(요청서 표). 業 은 내 사업일 때만 허브에 나온다(주소로는 늘 열림)
const HUBX=HUB.concat([['biz','業','내 사업과 돈']]),SITO={work:['work','money','luck','nature','love','kids','health','move','later','fill','star'],biz:['biz','money','move','luck','nature','work','love','kids','health','later','fill','star']};
const hubL=()=>kidOn()?KHUB:NOW.sit!=='all'?SITO[NOW.sit].map(k=>HUBX.find(x=>x[0]===k)):HUB;
const HK=HUB.map(x=>x[0]),PAGES=['2027','tojeong','chart','saved','people','add','edit'];
// 예전 한 페이지 메뉴·북마크의 구역 주소
const OLDH={myeongsik:'chart',nature:'nature',fill:'fill',life:'',move:'move',shinsal:'star',luck:'luck',y2027:'2027',tojeong:'tojeong'};
// 2027 분야(TX.DOMAINS 순서) → 그 분야를 품은 상세
const DKEY=['money','move','work','work','health','kids','move','love','love'];
const TTL={'':'홈','2027':'2027 운세',tojeong:'토정비결',chart:'명식과 읽는 법',saved:'보관함',people:'사람',add:'사람 추가',edit:'고치기'};
HUBX.concat(KHUB).forEach(([k,,t])=>TTL[k]=t);
let SCR=null,hubY=0,first=true,shownH='';
history.scrollRestoration='manual';
// 지금 해시를 [화면, 탭]으로. 예전 주소·없는 주소는 새 주소로 바꿔 적는다(기록은 쌓지 않음)
function where(){
 const h=decodeURIComponent(location.hash.slice(1));let a='',b='';
 if(h&&h[0]!=='/')a=OLDH[h]!=null?OLDH[h]:'';
 else if(h.length>1)[a,b='']=h.slice(1).split('/');
 const D=curD();
 if(D[a]){if(b!=='2027'||!D[a].y27)b=''}
 else if(a==='card'){if(!CARDRE.test(b)){a='';b=''}}
 else if(!PAGES.includes(a)){a='';b=''}else b='';
 const want='#/'+a+(b?'/'+b:'');
 if(location.hash!==want)history.replaceState(history.state,'',want);
 return[a,b]}
// 뒤로 가기 깊이 2단: 허브에서 나갈 때만 기록을 쌓고, 그 밖의 이동은 바꿔치기. 그래서 뒤로 가기 한 번이면 허브로 온다
function go(h){
 if(h==='#/'){if(history.state&&history.state.d&&SCR&&SCR[0]!==''){history.back();return}history.replaceState(null,'',h)}
 else if(SCR&&SCR[0]===''){hubY=scrollY;history.pushState({d:1},'',h)}
 else history.replaceState(history.state,'',h);
 show()}
function show(){
 let [a,b]=where();
 const to=x=>{a=x;b='';history.replaceState(history.state,'','#/'+x)};
 if(!NOW.M&&!['add','people','saved','card'].includes(a))to('add');   // 받은 카드는 사람 없이도 연다   // 처음 방문: 입력 화면부터
 if(a==='edit'&&NOW.src!=='saved')to('add');
 // 저장된 사람·예시로 바뀌었으면 주소의 사람 쿼리를 지운다(새로고침해도 지금 사람으로 열리게)
 if(location.search&&NOW.src!=='link')history.replaceState(history.state,'',location.pathname+location.hash);
 const wasHub=SCR&&SCR[0]==='',isF=a==='add'||a==='edit';SCR=[a,b];
 $('vform').hidden=!isF;$('out').hidden=isF;
 if(isF)viewForm(a);
 else{$('out').innerHTML=a===''?viewHub():curD()[a]?viewDetail(a,b):a==='2027'?view2027():a==='tojeong'?viewTj():a==='chart'?viewChart():a==='saved'?viewSaved():a==='card'?viewCard(b):viewPeople();hanWrap($('out'))}
 document.body.dataset.v=a===''?'hub':curD()[a]||['2027','tojeong','chart'].includes(a)?'d':'p';
 // 메뉴 현재 표시: 상세·토정비결·명식은 홈 아래, 입력 화면은 사람 아래로 친다
 const mk=curD()[a]||a==='tojeong'||a==='chart'?'':isF?'people':a;
 document.querySelectorAll('.menu a').forEach(x=>{const on=x.dataset.m===mk;x.classList.toggle('on',on);if(on)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
 // 받은 카드 화면에선 아래 메뉴를 처음 온 사람에게 숨긴다(누르면 어차피 입력 화면으로 가므로)
 // 처음 방문(사람이 하나도 없음)에도 숨긴다 — 누르면 어차피 입력 화면이라 막다른 길만 늘어난다
 document.querySelector('.menu').hidden=!NOW.M||a==='card'&&!mineP();
 document.title=(a==='card'?TX.CARD.UI.docTitle:TTL[a]+(label()?' · '+label():''))+' — 타고나아';
 scrollTo(0,a===''?(wasHub?scrollY:hubY):0);
 // 상세 칩 줄: 지금 항목이 보이게 칩 줄만 옆으로 민다(페이지는 움직이지 않음)
 const cr=document.querySelector('.chips'),on=cr&&cr.querySelector('.on');
 if(on&&cr.scrollWidth>cr.clientWidth)cr.scrollLeft=on.offsetLeft-(cr.clientWidth-on.offsetWidth)/2;
 if(!first){const h1=document.querySelector(isF?'#vform h1':'#out h1');if(h1)h1.focus({preventScroll:true})}
 if(a===''&&mineP())prepImg(curCard());
 first=false;shownH=location.href}

// ── 화면 조각 ──
const gdot=gi=>'<i class="dot" style="background:'+TX.GRADE3[gi][1]+'"></i>';
const gtag=gi=>'<span class="gt">'+gdot(gi)+'2027 '+TX.GRADE3[gi][0]+'</span>';
// 펼침 항목 목록: 제목 줄은 button(aria-expanded), 여러 개를 함께 펼칠 수 있다. 본문이 없는 항목은 누를 것 없이 그대로 보인다
function acc(items,open){return'<div class="acc">'+items.map((o,i)=>{const id='ap'+i,op=Array.isArray(open)?open.includes(i):i===open,hd='<span class="at">'+o.t+'</span>'+(o.s?'<span class="as">'+o.s+'</span>':'');
 const dk=o.k?' data-k="'+o.k+'"':'';
 if(!o.b)return'<div class="ai st"'+dk+'><h3 class="ah">'+hd+'</h3></div>';
 return'<div class="ai'+(op?' open':'')+'"'+dk+'><h3><button type="button" class="ah" aria-expanded="'+op+'" aria-controls="'+id+'">'+hd+'<span class="chev" aria-hidden="true"></span></button></h3><div class="ab" id="'+id+'"'+(op?'':' hidden')+'>'+o.b+'</div></div>'}).join('')+'</div>'}
const whoChip=()=>'<span class="who">'+(NOW.src==='example'?'예시 사주':nm()?esc(nm())+'의 사주':TEMP[NOW.src])+'</span>';
const dtop='<div class="dtop"><a class="back" href="#/">← 홈</a><button type="button" class="cp" data-copy aria-label="이 화면 링크 복사">링크 복사</button></div>';
const BASIS=()=>'<details class="basis"><summary>계산 기준</summary>'+$('basis').innerHTML+'</details>';
// 카드 글 조각: 읽는 줄 · 큰 일주 한자(읽기 프로그램엔 숨기고 읽는 줄이 대신 읽힘) · 제목 h1 · 한 줄 · 키워드
const cardBody=C=>'<p class="crd">'+C.read+'</p><div class="cbig han" aria-hidden="true"><span style="color:'+cv(SEL[C.s])+'">'+ST[C.s]+'</span><span style="color:'+cv(BEL[C.b])+'">'+BR[C.b]+'</span></div>'+
 '<h1 tabindex="-1">'+C.title+'</h1><p class="cone">'+esc(C.one)+'</p><ul class="ckw" aria-label="'+TX.CARD.UI.kw+'">'+C.kw.map(k=>'<li>'+esc(k)+'</li>').join('')+'</ul>';
// 이 브라우저에 내 사람(저장·마지막 입력)이 있나 — 예시는 남의 것이라 치지 않는다
const mineP=()=>!!NOW.M&&NOW.src!=='example';
// 받은 사람 화면: NOW(지금 사람)를 바꾸지 않고 아무것도 저장하지 않는다
function viewCard(b){const [x,y]=b.split('-'),C=cardOf(+x,y==='c'?'c':+y),U=TX.CARD.UI,m=mineP();
 return'<div class="rcv"><p class="note cfrom">'+U.from+'</p><section class="panel sum">'+cardBody(C)+'</section><p class="note">'+U.about+'</p><a class="btn wide" href="'+(m?'#/':'#/add')+'">'+(m?U.myCard:U.mine)+'</a></div>'}
function viewHub(){
 const M=NOW.M,P=M.P,v=NOW.v,a=loadS(),n=nm(),me=n==='나',T=M.r.tj,tri=TRI[T.up];
 const tabs='<div class="ptabs" role="group" aria-label="사람 고르기">'+(NOW.src!=='saved'?'<span class="on" aria-current="true">'+TEMP[NOW.src]+'</span>':'')+
  byT(a).map(({o,i})=>{const on=NOW.src==='saved'&&o.name===NOW.name;return'<button type="button" data-pi="'+i+'"'+(on?' class="on" aria-current="true"':'')+'>'+esc(o.name)+'</button>'}).join('')+'<a href="#/add">+ 사람 추가</a></div>';
 const cal=v.cal==='solar'?'양력':v.cal==='leap'?'음력 윤달':'음력';
 const cell=(lab,q,day)=>'<span class="mc'+(day?' on':'')+'"><small>'+lab+'</small>'+(q?'<b class="han" style="color:'+cv(SEL[q.s])+'">'+ST[q.s]+'</b><b class="han" style="color:'+cv(BEL[q.b])+'">'+BR[q.b]+'</b>':'<em>모름</em>')+'</span>';
 const U=TX.CARD.UI,KU=TX.KIDS.UI,kid=kidOn(),sy=M.r.solar[0];
 // 보기 띠: 아이 생년일 때만(어른의 '전체 · 직장인' 칩은 5단계). 2027년 만 나이와 학령(무렵)
 const age=2027-sy,gr=age-6,school=age<7?'취학 전':gr<=6?'초등 '+gr+'학년':gr<=9?'중학교 '+(gr-6)+'학년':'고등학교 '+(gr-9)+'학년';
 const vband=!M.K?'':'<div class="vband"><p>'+(kid?'<b>'+KU.band+'</b> '+sy+'년생, '+(age>=0?'2027년에 만 '+age+'세('+school+' 무렵)':'2027년 뒤에 태어난 아이')+KU.bandWhy:'<b>'+KU.bandAdult+'</b>')+'</p>'+
  '<button type="button" data-view="'+(kid?'adult':'')+'">'+(kid?KU.toAdult:KU.toKid)+'</button></div>';
 // 날짜 줄·미니 표는 화면에만. 이미지에는 cardBody 부분(읽는 줄~키워드)만 그린다. 예시 사주는 누구의 카드도 아니라 저장 버튼을 뺀다
 const sum='<section class="panel sum"><p class="dl">'+v.y+'년 '+v.m+'월 '+v.d+'일 '+M.timeTxt+' · '+cal+' · '+(v.sex==='M'?'남':'여')+' · '+esc(M.place)+'</p>'+
  cardBody(curCard())+
  '<a class="mini" href="#/chart" aria-label="명식표 자세히 보기">'+cell('시',P.h)+cell('일',P.d,1)+cell('월',P.m)+cell('년',P.y)+'</a>'+
  '<a class="btn wide" href="#/'+hubL()[0][0]+'">'+(me?'내 ':n?esc(n)+' ':'')+'사주 풀이 보기</a>'+
  (NOW.src==='example'?'':'<button type="button" class="obtn" data-img aria-label="'+U.imgAria+'">'+U.img+'</button><p class="note shint">'+U.imgHint+'</p>')+'</section>'+
  // 예시 사주는 남의 것이라 '이 사람 저장' 대신 빈 폼으로 가는 '내 사주 넣기'
  (NOW.src==='example'?'<p class="note unsv">예시 사주예요. <a href="#/add">내 사주 넣기</a></p>':NOW.src!=='saved'?'<p class="note unsv">저장하지 않은 사주예요. <a href="#/add" data-keep>이 사람 저장</a></p>':'');
 // 상황 띠: 요약 카드 바로 아래(375px 첫 화면에 카드 제목·한 줄이 남게). 아이 풀이에는 없다
 const SU=TX.SIT.UI,sband=kid?'':'<div class="sband"><p>'+(NOW.sit!=='all'?'<b>'+SITN(NOW.sit)+'</b>'+SU.band1:SU.band0)+'</p><button type="button" data-sit-open aria-haspopup="dialog">'+(NOW.sit!=='all'?SU.change:SU.pick)+'</button></div>';
 const band='<a class="kband" href="#/2027">2027 정미년'+(me?', 내':n?', '+esc(kid?kname(n):n):'')+' 운세가 나왔어요 →</a>';
 const duo='<div class="duo"><a class="panel one" href="#/2027"><span class="lab">2027 한 줄</span><span class="ot">'+(kid?M.K.y1.replace(/\.$/,''):toYo(YTG[M.yg].split('.')[0]))+'. 토정비결로는 '+tri[1]+'의 해예요.</span></a>'+
  '<a class="deep" href="#/tojeong"><small>2027 토정비결</small><b>'+T.up+T.mid+T.low+'괘</b><span>'+tri[1]+'의 해</span></a></div>';
 const one=k=>{if(k==='tojeong')return ''+T.up+T.mid+T.low+'괘 · '+tri[1]+'의 해';const d=curD()[k];if(kid&&k.startsWith('c-'))return d.line;return d.tag!=null?(!kid&&k===NOW.sit?SITN(k)+SU.fit:'')+gdot(d.tag)+'2027 '+TX.GRADE3[d.tag][0]:{nature:'나를 이루는 기질',luck:M.curDy,fill:ELW[M.yE]+'('+EL[M.yE]+') 기운이 힘이 돼요',star:M.nStar?'별 '+M.nStar+'가지':'두드러진 신살 없음',later:'나이 들어 가는 모습'}[k]};
 const cards='<div class="cards">'+hubL().map(([k,h,t])=>'<a class="hc" href="#/'+k+'"><span class="hi han'+(!kid&&k===NOW.sit?' sk':'')+'">'+h+'</span><b>'+t+'</b><small>'+one(k)+'</small></a>').join('')+'</div>';
 return'<div class="hub"><div class="hl">'+tabs+vband+sum+sband+band+duo+'</div><div class="hr"><h2>무엇이 궁금하세요?</h2>'+(kid?'<p class="note kin">'+KU.intro+'</p>':'')+cards+'</div></div>'}
function viewDetail(k,b){
 const d=curD()[k],L=hubL(),y=b==='2027'&&d.y27,i=L.findIndex(x=>x[0]===k),nx=L[(i+1)%L.length];
 const seg=d.y27?'<div class="seg" role="group" aria-label="풀이 고르기"><a href="#/'+k+'"'+(y?'':' class="on" aria-current="page"')+'>타고난 모습</a><a href="#/'+k+'/2027"'+(y?' class="on" aria-current="page"':'')+'>2027·10년 흐름</a></div>':'';
 const line=d.line||d.tag!=null?'<p class="dline">'+(d.line?'<span>'+d.line+'</span>':'')+(d.lt?'<span class="ats">'+d.lt+'</span>':'')+(d.tag!=null?gtag(d.tag):'')+'</p>':'';
 const chips='<nav class="chips" aria-label="다른 항목">'+L.map(([x,,t])=>'<a href="#/'+x+'"'+(x===k?' class="on" aria-current="page"':'')+'>'+t+'</a>').join('')+'</nav>';
 return'<div class="dv">'+dtop+'<div class="dg2"><div class="dhead"><h1 tabindex="-1">'+TTL[k]+'</h1>'+whoChip()+'</div>'+chips+
  '<div class="dbody">'+line+seg+(y?'':d.pre||'')+acc(y?d.y27:d.items,y?0:d.open||0)+'<a class="nextb" href="#/'+nx[0]+'">다음 항목 · '+nx[2]+' →</a></div></div></div>'}
// 2027 운세·토정비결·명식: 상세 틀에서 칩 줄과 '다음 항목'만 뺀 화면
const plain=(t,line,body,wide,lt)=>'<div class="dv'+(wide?' wide':'')+'">'+dtop+'<div class="dg2 solo"><div class="dhead"><h1 tabindex="-1">'+t+'</h1>'+whoChip()+'</div><div class="dbody">'+(line?'<p class="dline"><span>'+line+'</span>'+(lt?'<span class="ats">'+lt+'</span>':'')+'</p>':'')+body+'</div></div></div>';
const view2027=()=>{const M=NOW.M;
 if(kidOn()){const K=M.K,U=TX.KIDS.UI;return plain('2027 정미년',K.y1,acc([{k:'kid.y27.all',t:U.y27Big,s:K.y27Line,b:K.yr}].concat(K.Y.map((o,i)=>K.y3i(o,'<p><a class="more" href="#/'+['c-learn','c-friend','c-care'][i]+'/2027">'+U.more+'</a></p>'))),0))}
 const od=NOW.sit==='work'?[2,3]:NOW.sit==='biz'?[0,3]:[],ix=od.concat(M.Y.map((_,i)=>i).filter(i=>!od.includes(i)));
 return plain('2027 정미년',M.y1,acc([{t:'올해의 큰 흐름',s:M.y27Line,b:M.yr}].concat(ix.map(i=>{const o=M.Y[i];return itm(o.n+chip(o.gi),o.arr,'','<p><a class="more" href="#/'+DKEY[i]+'/2027">이 분야 자세히 보기 →</a></p>')})),NOW.sit==='work'?[0,1,2]:0),0,M.y1t)};
const viewTj=()=>{const k=kidOn(),t=k?NOW.M.K.tj:NOW.M.tj;return plain('토정비결',t.line,t.pre+acc(t.items,0)+(k?'':'<p class="note tjw"><a class="more" href="#/work/2027">'+TX.WHEN.UI.tojeong+'</a></p>'))};
const viewChart=()=>plain('명식과 읽는 법','',(kidOn()?NOW.M.K.chart:NOW.M.chart)+BASIS(),1);
// 보관함(★)은 3단계. 메뉴 자리만 먼저 둔다
const viewSaved=()=>'<div class="pv"><h1 tabindex="-1">'+(nm()?esc(kidOn()?kname(nm())+' ':nm()+'의 ')+'보관함':'보관함')+'</h1><p class="note">풀이를 사람별로 담아 두는 보관함은 준비 중이에요.</p></div>';
function viewPeople(){const a=loadS();
 return'<div class="pv"><h1 tabindex="-1">사람</h1><a class="btn" href="#/add">+ 사람 추가</a>'+
  (a.length?'<ul class="plist">'+byT(a).map(({o,i})=>'<li'+(NOW.src==='saved'&&o.name===NOW.name?' class="on"':'')+'><div><b>'+esc(o.name)+'</b><small>'+esc(sumTxt(o.v)+(normSit(o.sit)!=='all'?' · '+SITN(o.sit):''))+'</small></div><div class="pact">'+
   [['see','보기'],['edit','고치기'],['link','링크 복사'],['del','삭제']].map(([x,t])=>'<button type="button" data-act="'+x+'" data-i="'+i+'" aria-label="'+esc(o.name)+' '+t+'">'+t+'</button>').join('')+'</div></li>').join('')+'</ul>':'<p class="note">아직 저장한 사람이 없어요.</p>')+
  BASIS()+'</div>'}
// 입력 화면: 폼은 index.html 에 그대로 두고 보였다 숨겼다 한다(시진 선택·시주 안내 접기 포함)
let fmode='add',fkeep=false;
function viewForm(a){fmode=a;const fresh=!mineP(),n=loadS().length,keep=keepV&&a==='add'&&mineP(),w=NOW.v;keepV=false;fkeep=keep;
 $('fh').textContent=fresh?'내 사주 보기':a==='edit'?'「'+NOW.name+'」 고치기':'사람 추가';
 $('intro').hidden=!fresh;$('exwrap').hidden=!fresh;
 // 고치기와 '이 사람 저장'만 지금 값을 채운다. 새로 넣을 땐 칸을 비우고 태어난 곳·자시·경도 보정만 지금 사람을 따른다(가족은 같은 지역이 많고 학파 선택은 사람마다 바꿀 일이 드묾)
 fillF(a==='edit'||keep?w:mineP()?{...BLANK,place:w.place,clon:w.clon,ctz:w.ctz,zi:w.zi,corr:w.corr}:BLANK);
 $('sname').value=a==='edit'?NOW.name:!n?'나':keep&&NOW.src==='link'&&NOW.name?NOW.name:'';
 $('adv').open=false;FE.forEach(([k])=>$('e-'+k).hidden=true);
 $('fsub').textContent=a==='edit'?'고친 내용 저장':'저장하고 보기';
 $('err').hidden=true;dupChk()}
function dupChk(){const n=$('sname').value.trim(),hit=!!n&&loadS().some(o=>o.name===n)&&!(fmode==='edit'&&n===NOW.name);
 $('dup').hidden=!hit;if(hit)$('dup').textContent='「'+n+'」'+josa(n,'이','가')+' 이미 있어요. 저장하면 생년월일을 이 내용으로 바꾸고, 보관함은 그대로 둬요.'}
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2000)};
async function copyLink(v,n,hash,view,sit){
 const q=new URLSearchParams();IDS.forEach(k=>{if((k!=='clon'&&k!=='ctz')||v.place==='custom')q.set(k,v[k])});if(v.corr===false)q.set('corr','0');if(n)q.set('n',n);if(view==='adult')q.set('view','adult');if(sit&&sit!=='all')q.set('sit',sit);
 const url=location.origin+location.pathname+'?'+q+(hash||'');
 try{await navigator.clipboard.writeText(url);toast(TX.CARD.UI.linkCopied)}catch(e){prompt('이 링크를 복사하세요',url)}}
// ── 나 요약 카드 이미지(1080×1350, 레몬 바탕) ──
// 색: :root 토큰은 light-dark() 꼴이라 canvas fillStyle 에서 무효가 된다. 그래서 이미지 전용 고정 토큰(--img-*)을 읽고,
// 받는 사람 화면 모드를 알 수 없으니 다크 모드에서도 늘 같은 밝은 이미지를 만든다
const IMGK=['bg','ink','sub','chip','w0','w1','w2','w3','w4'],PLEX='"IBM Plex Sans KR"',SERIF='"Noto Serif KR"';
const imgCol=()=>{const cs=getComputedStyle(document.documentElement),o={};IMGK.forEach(k=>o[k]=cs.getPropertyValue('--img-'+k).trim());return o};
// canvas 는 글꼴이 오기 전에 그리면 대체 글꼴로 굳는다. Google Fonts 는 한글·한자를 글자 묶음으로 쪼개 보내므로 그릴 글자를 함께 넘겨 기다린다(3초 넘으면 그대로 그림)
const fontsFor=(han,txt)=>Promise.race([Promise.all([document.fonts.load('600 260px '+SERIF,han),document.fonts.load('500 60px '+PLEX,txt),document.fonts.load('400 42px '+PLEX,txt)]),new Promise(r=>setTimeout(r,3000))]).catch(()=>{});
// 띄어쓰기 단위로 줄을 나누고 max 줄을 넘으면 자른다(지금 문장은 모두 2줄 안에 든다)
const wrapT=(x,t,w,max)=>{const L=[];let c='';for(const p of t.split(' ')){const n=c?c+' '+p:p;if(c&&x.measureText(n).width>w){L.push(c);c=p}else c=n}if(c)L.push(c);return L.slice(0,max)};
const rrect=(x,l,t,w,h,r)=>{x.beginPath();x.moveTo(l+r,t);x.arcTo(l+w,t,l+w,t+h,r);x.arcTo(l+w,t+h,l,t+h,r);x.arcTo(l,t+h,l,t,r);x.arcTo(l,t,l+w,t,r);x.closePath();x.fill()};
// 넣는 것: 타고난 나 · 일주 큰 한자 · 읽는 줄 · 제목 · 한 줄 · 키워드 · 로고. 생년월일·시각·곳·미니 표·이름·2027 한 줄은 넣지 않는다
async function drawCard(C){const U=TX.CARD.UI,K=imgCol(),W=1080,H=1350,X=96,MW=W-2*X,han=ST[C.s]+BR[C.b];
 await fontsFor(han,U.imgTop+C.read+C.title+C.one+C.kw.join('')+U.imgBrand+U.imgSlogan);
 const cn=document.createElement('canvas');cn.width=W;cn.height=H;const x=cn.getContext('2d'),f=(w,px,fam)=>x.font=w+' '+px+'px '+(fam||PLEX);
 x.fillStyle=K.bg;x.fillRect(0,0,W,H);x.textBaseline='alphabetic';
 // 내용 묶음을 세로로 가운데 쪽에 둔다 — 위에 붙이면 키워드 아래부터 로고까지 비어 아래가 허전하다(제목·키워드가 두 줄이 돼도 로고 위에서 끝남)
 const O=90;f(500,40);x.fillStyle=K.sub;x.fillText(U.imgTop,X,136+O);
 f(600,260,SERIF);x.fillStyle=K['w'+SEL[C.s]];x.fillText(ST[C.s],X,440+O);x.fillStyle=K['w'+BEL[C.b]];x.fillText(BR[C.b],X+x.measureText(ST[C.s]).width+10,440+O);
 f(500,40);x.fillStyle=K.sub;x.fillText(C.read,X,540+O);
 let y=650+O;f(500,60);x.fillStyle=K.ink;wrapT(x,C.title,MW,2).forEach((l,i)=>{if(i)y+=80;x.fillText(l,X,y)});
 y+=90;f(400,42);wrapT(x,C.one,MW,2).forEach((l,i)=>{if(i)y+=62;x.fillText(l,X,y)});
 // 키워드 알약: 넘치면 다음 줄
 y+=50;f(500,34);let kx=X;C.kw.forEach(k=>{const w=x.measureText(k).width+56;if(kx>X&&kx+w>W-X){kx=X;y+=82}x.fillStyle=K.chip;rrect(x,kx,y,w,68,34);x.fillStyle=K.ink;x.fillText(k,kx+28,y+46);kx+=w+14});
 // 맨 아래: 흰 네모 안 '타'(레몬 바탕 위라 로고 네모를 흰색으로) + 타고나아 / 오른쪽 한 줄
 const by=H-96-64;x.fillStyle=K.chip;rrect(x,X,by,64,64,14);f(500,36);x.fillStyle=K.ink;x.textAlign='center';x.fillText('타',X+32,by+45);
 x.textAlign='left';x.fillText(U.imgBrand,X+84,by+45);f(400,30);x.fillStyle=K.sub;x.textAlign='right';x.fillText(U.imgSlogan,W-X,by+44);
 return new Promise(r=>cn.toBlob(r,'image/png'))}
// 아이폰은 누른 직후(사용자 동작 안)에 share 를 불러야 하므로, 허브를 그릴 때 이미지를 미리 만들어 둔다. 이름이 안 들어가 카드 값(일주·무리)이 같으면 다시 안 그린다
let IMG=null;
const prepImg=C=>{const k=C.di+'-'+C.g;if(!IMG||IMG.k!==k){const o=IMG={k,b:null};o.p=drawCard(C).then(b=>o.b=b).catch(()=>null)}return IMG};
// 저장: 파일 공유가 되면 공유 시트(사진 저장·카톡·인스타가 여기서 뜬다) → 안 되거나 실패하면 PNG 내려받기. 공유 시트를 닫은 것(AbortError)은 조용히
// 공유 데이터에 글(text)을 넣으면 아이폰에서 '이미지 저장'이 빠지기도 해서 파일만 넘긴다
async function saveImg(C){const U=TX.CARD.UI,o=prepImg(C),b=o.b||await o.p;if(!b){toast(U.imgFail);return}
 const name='tagonaa-'+STK[C.s]+BRK[C.b]+'.png',file=new File([b],name,{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]}))try{await navigator.share({files:[file],title:U.imgTitle});toast(U.saved);return}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(U.saved)}
// 아이/어른 보기 바꾸기: 지금 사람이 있는 곳(저장 목록 항목·마지막 입력·링크 주소)에 함께 남긴다
function setView(w){NOW.view=w==='adult'?'adult':'';const x=NOW.view;
 if(NOW.src==='saved'){const a=loadS(),o=a.find(p=>p.name===NOW.name);if(o){if(x)o.view=x;else delete o.view;storeS(a)}}
 if(NOW.src==='saved'||NOW.src==='last')try{localStorage.setItem(KEY,JSON.stringify(withV(NOW.v)))}catch(e){}
 if(NOW.src==='link'){const q=new URLSearchParams(location.search);if(x)q.set('view',x);else q.delete('view');history.replaceState(history.state,'',location.pathname+'?'+q+location.hash)}
 show()}
// 상황 고르기 시트. 제목: 나·저장 안 한 사람·예시면 이름 없이, 다른 사람이면 '엄마는 …'
function openSit(){const d=$('sitd'),U=TX.SIT.UI,n=NOW.src==='saved'&&nm()!=='나'?nm():null;
 d.innerHTML='<div class="sbody"><div class="shd"><h2 id="sith" tabindex="-1">'+(n?esc(n)+josa(n,'은','는')+' ':'')+U.q+'</h2><button type="button" class="sx" data-sit-x aria-label="'+U.close+'">×</button></div><p class="note">'+U.desc+'</p>'+
  '<div class="sopt" role="radiogroup" aria-labelledby="sith">'+TX.SIT.OPT.map(([x,t,s])=>'<button type="button" role="radio" aria-checked="'+(NOW.sit===x)+'" data-sit="'+x+'"><span><b>'+t+'</b> · '+s+'</span><i aria-hidden="true">'+(NOW.sit===x?'✓':'')+'</i></button>').join('')+'</div></div>';
 d.showModal();$('sith').focus()}
// 고른 값을 지금 사람이 있는 곳에 남긴다: 저장 목록 → sit 필드, 링크 → 주소 ?sit=, 마지막 입력·예시 → 메모리만. 허브는 스크롤을 지킨 채 다시 그린다
function setSit(x){x=normSit(x);NOW.sit=x;const U=TX.SIT.UI;
 if(NOW.src==='saved'){const a=loadS(),o=a.find(p=>p.name===NOW.name);if(o){if(x!=='all')o.sit=x;else delete o.sit;storeS(a)}}
 if(NOW.src==='link'){const q=new URLSearchParams(location.search);if(x!=='all')q.set('sit',x);else q.delete('sit');history.replaceState(history.state,'',location.pathname+'?'+q+location.hash)}
 const d=$('sitd');if(d.open)d.close();show();toast(x==='all'?U.off:SITN(x)+U.on)}
$('sitd').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
$('sitd').addEventListener('close',()=>{const b=document.querySelector('.sband button');if(b)b.focus()});
function pick(i){const o=loadS()[i];if(!o)return false;const e=setPerson(o.v,'saved',o.name);if(e){toast(e);return false}hubY=0;return true}

// ── 입력 ──
$('sname').addEventListener('input',()=>{dupChk();fchk(false)});
// '시각을 몰라요'는 목록 속 '시각 모름'과 같은 값. 다시 누르면('시각을 알아요') 시 칸을 비우고 고르게 한다
$('hx').addEventListener('click',()=>{const x=$('hh').value==='x';$('hh').value=x?'':'x';formSync();if(x)$('hh').focus()});
$('f').addEventListener('change',formSync);
$('f').addEventListener('submit',e=>{e.preventDefault();if(!fchk(true))return;const v=read(),c=calcV(v);
 if(c.err){$('err').textContent=c.err;$('err').hidden=false;return}
 const a=loadS(),name=$('sname').value.trim();   // 빈 이름은 fchk 에서 막는다(탭에 '사주 2'로만 보여 누군지 모름)
 // 같은 이름이 있으면 그 사람의 생년월일만 바꾼다(저장 시각·덧붙인 필드는 그대로 — 사람 탭 순서가 흔들리지 않게)
 const j=a.findIndex(o=>o.name===name),k=fmode==='edit'?a.findIndex(o=>o.name===NOW.name):-1;
 if(j>=0)a[j]={...a[j],name,v};else if(k>=0)a[k]={...a[k],name,v};else a.unshift(Object.assign({name,v,t:Date.now()},fkeep&&NOW.sit!=='all'?{sit:NOW.sit}:{}));
 if(!storeS(a)){$('err').textContent='저장하지 못했어요. 브라우저의 사이트 데이터 저장이 꺼져 있는지 확인해 주세요.';$('err').hidden=false;return}
 const so=a.find(o=>o.name===name)||{},vw=so.view==='adult'?'adult':'';
 try{localStorage.setItem(KEY,JSON.stringify(vw?{...v,view:vw}:v))}catch(e){}
 Object.assign(NOW,{v,M:c.M,src:'saved',name,view:vw,sit:normSit(so.sit)});hubY=0;go('#/')});
$('ex').addEventListener('click',()=>{setPerson(DEF,'example',null);hubY=0;go('#/')});

// ── 누르기 ──
document.addEventListener('click',e=>{
 const l=e.target.closest('a[href^="#/"]');
 if(l){if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();keepV=l.dataset.keep!=null;go(l.getAttribute('href'));return}
 const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('ah')){const op=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',op);$(b.getAttribute('aria-controls')).hidden=!op;b.closest('.ai').classList.toggle('open',op);return}
 if(b.dataset.copy!=null){copyLink(NOW.v,nm(),location.hash,NOW.view,NOW.sit);return}
 if(b.dataset.sitOpen!=null){openSit();return}
 if(b.dataset.sit!=null){setSit(b.dataset.sit);return}
 if(b.dataset.sitX!=null){$('sitd').close();return}
 if(b.dataset.img!=null){if(NOW.M)saveImg(curCard());return}
 if(b.dataset.view!=null){setView(b.dataset.view);return}
 if(b.dataset.pi!=null){if(pick(+b.dataset.pi))show();return}
 const act=b.dataset.act;if(!act)return;const i=+b.dataset.i,o=loadS()[i];if(!o)return;
 if(act==='see'){if(pick(i))go('#/')}
 else if(act==='edit'){if(pick(i))go('#/edit')}
 else if(act==='link')copyLink(o.v,o.name,'#/',o.view,normSit(o.sit));
 else if(act==='del'&&confirm('「'+o.name+'」'+josa(o.name,'을','를')+' 지울까요?')){const a=loadS();a.splice(i,1);storeS(a);
  if(NOW.src==='saved'&&NOW.name===o.name){NOW.src='last';NOW.name=null}
  toast('「'+o.name+'」'+josa(o.name,'을','를')+' 지웠어요.');show()}
});
addEventListener('popstate',()=>{if($('sitd').open)$('sitd').close();if(location.href!==shownH)show()});
addEventListener('hashchange',()=>{if(location.href!==shownH)show()});

// ── 처음 열 때 사람 정하기: 링크 → 마지막 입력 → 저장 목록의 첫 사람 → (없으면) 처음 방문 ──
{const QP=new URLSearchParams(location.search);let last=null;try{last=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 let err=null;
 if(QP.has('y')){const u={};IDS.forEach(k=>{if(QP.has(k))u[k]=QP.get(k)});u.corr=QP.get('corr')!=='0';err=setPerson(u,'link',QP.get('n'),QP.get('view'),QP.get('sit'))}
 if(!NOW.M&&last)setPerson(last,'last',null,last.view);
 if(!NOW.M){const a=loadS();if(a.length){const o=byT(a)[0].o;setPerson(o.v,'saved',o.name)}}
 show();
 if(err){if(SCR[0]==='add'){$('err').textContent=err;$('err').hidden=false}else toast(err)}}
}
