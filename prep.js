// Original practice prompts keyed to the printed December syllabus.
const cloudWords = [
  ['average','보통의','An _____ day at camp starts with breakfast.','캠프의 보통 날은 아침 식사로 시작해요.','특별한 경우를 빼고 평소에 어떤지 떠올려 봐요.'],
  ['advantage','유리한 점','Long legs give the runner an _____.','긴 다리는 달리기 선수에게 유리한 점이에요.','무엇을 할 때 도움이 되는 점이에요.'],
  ['nutty','견과류 맛이 나는','The peanut bread tastes _____.','땅콩빵에서 견과류 맛이 나요.','여기서는 성격이 아니라 음식의 맛을 말해요.'],
  ['crowded','사람이나 물건으로 붐비는','The bus is _____ after school.','방과 후에는 버스가 붐벼요.','자리가 거의 없을 만큼 가득 찬 모습을 떠올려요.'],
  ['sneak','살금살금 움직이다','We _____ past the sleeping cat.','우리는 잠든 고양이 옆을 살금살금 지나가요.','들키지 않으려고 조용히 움직이는 행동이에요.'],
  ['cozy','아늑한','My blanket makes the tent feel _____.','내 담요 덕분에 텐트가 아늑해요.','따뜻해서 편히 쉬고 싶은 느낌이에요.'],
  ['front','기단의 앞 경계','A cold _____ is moving toward our town.','한랭 전선이 우리 마을 쪽으로 다가오고 있어요.','날씨 이야기에서는 찬 공기와 따뜻한 공기가 만나는 경계를 가리켜요.'],
  ['distance','거리','We measure the _____ between two trees.','우리는 나무 두 그루 사이의 거리를 재요.','두 지점이 얼마나 떨어져 있는지 생각해요.'],
  ['brook','작은 시내','A little _____ flows under the bridge.','다리 아래로 작은 시내가 흘러요.','강보다 작은 물줄기예요.'],
  ['babble','졸졸 소리를 내다','We hear the water _____ over the stones.','돌 위를 흐르는 물이 졸졸 소리를 내요.','여기서는 물이 흐르며 내는 소리에 집중해요.'],
  ['realize','깨닫다','I _____ that my map is upside down.','나는 지도가 거꾸로라는 것을 깨달아요.','몰랐던 것을 아하 하고 알아차리는 순간이에요.'],
  ['eager','몹시 하고 싶은','The players are _____ to start.','선수들은 어서 시작하고 싶어요.','활동을 무척 하고 싶어 기다리는 마음이에요.'],
  ['exhausted','기진맥진한','I feel _____ after the long climb.','오래 산을 오른 뒤 힘이 쏙 빠졌어요.','조금 피곤한 것보다 힘이 훨씬 많이 빠진 상태예요.'],
  ['impressed','깊은 인상을 받은','We are _____ by her careful work.','우리는 그 아이의 정성스러운 작품에 깊은 인상을 받았어요.','훌륭하다고 느껴 마음에 오래 남는 상태예요.'],
  ['unison','한목소리로 하는 것','The class sings in _____.','반 친구들이 한목소리로 노래해요.','여러 사람이 동시에 함께 소리를 내는 모습이에요.']
].map(([en,ko,example,translation,why])=>({en,ko,example,translation,why}));

const prepScenes = [
  {en:'Cloudette watches the larger clouds.',ko:'클라우데트가 더 큰 구름들을 바라봐요.',words:['클라우데트','바라봐요','그','더 큰','구름들을'],task:'131~139쪽을 읽으며 클라우데트가 하고 싶어 하는 일을 찾아봐요.'},
  {en:'A storm carries her away.',ko:'폭풍이 클라우데트를 멀리 데려가요.',words:['어떤','폭풍이','데려가요','클라우데트를','멀리'],task:'140~145쪽을 읽으며 장소가 바뀌는 장면을 찾아봐요. 그림에서 어떤 단서를 발견했나요?'},
  {en:'Rain fills the little pond.',ko:'빗물이 작은 연못을 채워요.',words:['빗물이','채워요','그','작은','연못을'],task:'146~150쪽을 읽으며 연못이 어떻게 달라졌는지 살펴봐요.'}
];

const prep = (() => {
  let day, grammarVisit;
  const frameGloss={at:'~에',first:'처음',later:'나중에',i:'나는',can:'~할 수 있어요',prepare:'준비해요',by:'~하는 방법으로',use:'사용해요',this:'이',word:'단어',when:'~할 때',my:'나의',advice:'조언',is:'~이에요',because:'왜냐하면',the:'그',picture:'그림 또는 상상해요',shows:'보여줘요',now:'이제',stanley:'스탠리',think:'생각해요',he:'그가',felt:'느꼈어요',words:'표현들',make:'~하게 해요',me:'나를',imagine:'상상해요',his:'그의',plan:'계획',remember:'기억해요',problem:'문제',changes:'달라져요',recommend:'추천해요',book:'책'};
  function frameWords(s,p){
    const tokens=s.frame.split(' ');
    return tokens.map((en,i)=>{
      if(en==='…')return en;
      return '<button class="token" data-frame="'+i+'">'+esc(en)+'</button>';
    }).join(' ')+' '+hint('문장 뜻',s.translation);
  }
  function saveFrameWord(s,p,i){
    const en=s.frame.split(' ')[i],ko=frameGloss[en.toLowerCase()],book=s.title,date=dateKey();
    const notes=state.prepNotes||=[];
    if(!notes.some(n=>n.date===date&&n.day===day&&n.line===p.step&&n.en===en)){
      notes.unshift({en,ko,date,day,line:p.step,book});save();
    }
    meaning(en,ko);
  }
  function grammarBack(i){
    return grammarVisit?.unit===i?'<button class="back" onclick="prep.open('+grammarVisit.day+')">← 이날 예습으로</button>':'';
  }
  const titles={8:'Cloudette 이야기 탐험',10:'Cloudette 토론과 글감',...Object.fromEntries(Object.entries(latePrep).map(([d,l])=>[d,l.title]))};
  const words=()=>day===8?cloudWords:units[6].words;
  const current=()=>state.prep[day];
  const pickKey='egg-island-prep-date';
  function chosenDay(){
    const saved=sessionStorage.getItem(pickKey);
    const match=curriculumDays.find(d=>saved===dateKey()+'/'+d.day);
    return (match||course.next()||curriculumDays.at(-1)).day;
  }
  function homeAction(d){
    return entry(d)||'<p class="prep-date">이 날짜의 예습은 준비 중이에요.</p><button class="primary" onclick="course.open('+d+')">이날 수업과 숙제 보기　→</button>';
  }
  function homePicker(){
    const d=chosenDay();
    const options=curriculumDays.map(x=>'<option value="'+x.day+'" '+(x.day===d?'selected':'')+'>'+course.label(x)+'</option>').join('');
    return '<label class="prep-picker">예습할 등원일<select id="prep-date" onchange="prep.choose(this.value)">'+options+'</select></label><div id="prep-action" aria-live="polite">'+homeAction(d)+'</div>';
  }
  function choose(value){
    const d=Number(value);
    if(!curriculumDays.some(x=>x.day===d))return;
    sessionStorage.setItem(pickKey,dateKey()+'/'+d);
    appNavigation.rememberHomeDay(d);
    document.querySelector('#prep-action').innerHTML=homeAction(d);
  }
  function entry(d){
    const books=myBook.entries(d);
    if(!titles[d])return books;
    const p=state.prep?.[d];
    return books+'<button class="primary" onclick="prep.open('+d+')">'+(p?.phase==='done'?'완료한 예습 보기':p?'예습 이어하기':'수업 활동 연습')+'　▶</button><small class="prep-date">12월 '+d+'일 '+titles[d]+'</small>';
  }
  function open(d){
    if(!titles[d])return;
    day=d;grammarVisit=null;state.prep||={};
    sessionStorage.setItem(pickKey,dateKey()+'/'+day);
    if(latePrep[d]&&!state.prep[d]){
      state.prep[d]={phase:'missions',step:0,pos:0,route:[],drafts:{},miss:[]};save();
    }
    if(!state.prep[d]){
      const indices=words().map((_,i)=>i);
      const deck=[...shuffled(indices).map(i=>({i,blank:false})),...shuffled(indices).map(i=>({i,blank:true}))];
      state.prep[d]={phase:'words',deck,pos:0,scene:0,miss:[],order:[],picked:[],idea:'',reason:''};save();
    }
    render();
  }
  function panel(title,body){
    shell('prep',day);
    app.innerHTML='<section class="panel prep-panel"><button class="back" onclick="home()">← 첫 화면으로</button><p class="prep-kicker">12월 '+day+'일 예습</p><h1>'+esc(title)+'</h1><div id="prep-body"></div></section>';
    document.querySelector('#prep-body').innerHTML=body();
  }
  function advance(phase){current().phase=phase;save();render()}
  function action(label,fn){const b=document.createElement('button');b.className='primary';b.textContent=label;b.onclick=fn;document.querySelector('#prep-body').append(b)}
  function wordMission(){
    const p=current(), q=p.deck[p.pos], bank=words(), w=bank[q.i];
    const sentence=w.example.includes('_____')?w.example:w.example.replace(new RegExp('\\b'+w.en+'\\b','i'),'_____');
    panel(day===8?'구름 단어 퀘스트':q.blank?'Unit 7B 문맥 연습':'Unit 7A 퀴즈 준비',()=>'<p>'+ (day===8?'독해 워크북 68~70쪽 단어 15개':q.blank?'어휘 본책 81~82쪽을 위한 새 예문':'어휘 본책 78~79쪽 단어 뜻')+' | '+(p.pos+1)+' / '+p.deck.length+'</p>'+bar(p.pos,p.deck.length)+'<div class="big">'+hint(q.blank?sentence:w.en,q.blank?w.translation:w.ko)+'</div><p>'+(q.blank?'빈칸에 들어갈 단어를 골라요.':'뜻을 골라요.')+'</p><div id="answers"></div><div id="fb" aria-live="polite"></div>');
    const opts=shuffled([w,...shuffled(bank.filter(x=>x!==w)).slice(0,2)]);
    quizOptions(opts.map(x=>q.blank?[x.en,x.ko]:[x.ko,null]),opts.indexOf(w),w.why,()=>{
      p.pos++;
      if(p.pos===p.deck.length&&p.miss.length){
        p.deck.push(...shuffled(p.miss).map(i=>({i,blank:!p.deck.filter(q=>q.i===i).at(-1).blank})));p.miss=[];
      }
      if(p.pos===p.deck.length)advance('egg');else{save();render()}
    },()=>{if(!p.miss.includes(q.i)){p.miss.push(q.i);save()}},[sentence.replace('_____',w.en),w.translation]);
  }
  function readScene(){
    const p=current(), s=prepScenes[p.scene];
    panel('책과 함께 읽기',()=>'<p>먼저 종이책 131~150쪽을 한 번 읽어요. 두 번째로 읽을 때는 아래 장면을 찾아요.</p><p class="feedback">'+esc(s.task)+'</p><div class="big">'+s.en.split(' ').map((w,i)=>'<button class="token" data-prep-word="'+i+'">'+esc(w)+'</button>').join(' ')+'</div><p>'+hint('문장 뜻 보기',s.ko)+'</p>');
    document.querySelectorAll('[data-prep-word]').forEach(b=>b.onclick=()=>{
      const j=Number(b.dataset.prepWord),en=s.en.split(' ')[j].replace(/[.!?]/g,''),ko=s.words[j];
      const notes=state.prepNotes||=[],date=dateKey();
      if(!notes.some(n=>n.date===date&&n.day===day&&n.line===p.scene&&n.en===en)){notes.unshift({date,day,line:p.scene,en,ko});save()}
      meaning(en,ko);
    });
    action(p.scene===2?'이야기 미션 시작':'다음 장면 찾기',()=>{if(p.scene===2)advance('plot');else{p.scene++;save();render()}});
  }
  const cards=['큰 구름들이 하는 일을 바라봐요.','폭풍을 만나 낯선 곳으로 가요.','비가 내려 연못에 물이 차요.'];
  function plot(){
    const p=current();
    if(!p.order.length){p.order=shuffled([0,1,2]);save()}
    panel('이야기를 순서대로!',()=>'<p>책을 덮고 '+(p.picked.length+1)+'번째 장면을 골라요.</p>'+p.order.map(i=>'<button class="pick" data-card="'+i+'" '+(p.picked.includes(i)?'disabled':'')+'>'+esc(cards[i])+'</button>').join('')+'<p id="plot-msg" aria-live="polite"></p>');
    document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.card);if(i!==p.picked.length){document.querySelector('#plot-msg').textContent='책의 그림을 앞에서부터 다시 훑어봐요.';return}p.picked.push(i);if(p.picked.length===3)advance('done');else{save();render()}});
  }
  function discuss(){
    const p=current();
    panel('내 생각에 장면 더하기',()=>'<p>131~150쪽을 다시 펼쳐요. 기억에 남는 장면을 손으로 짚고 왜 골랐는지 말해 봐요.</p><p>'+hint('I chose this scene because …','내가 이 장면을 고른 이유는 …이기 때문이에요.')+'</p><label>내가 고른 장면<input id="prep-idea" maxlength="120" value="'+esc(p.idea)+'"></label><label>그 장면을 고른 이유<input id="prep-reason" maxlength="120" value="'+esc(p.reason)+'"></label><p>한국어나 영어로 짧게 남겨요. 다음 쓰기 수업에서 쓸 나만의 글감이에요.</p>');
    for(const k of ['idea','reason'])document.querySelector('#prep-'+k).oninput=e=>{p[k]=e.target.value;save()};
    action('내 글감으로 예습 마치기',()=>{for(const k of ['idea','reason'])if(!p[k].trim()){document.querySelector('#prep-'+k).focus();return}advance('done')});
  }
  function nextMission(){
    const p=current();p.step++;p.route=[];p.pos=0;p.miss=[];
    if(p.step===latePrep[day].steps.length){state.stars+=3;advance('done')}
    else{save();render()}
  }
  function mission(){
    const p=current(),steps=latePrep[day].steps,s=steps[p.step];
    const info=()=>'<p class="prep-kicker">미션 '+(p.step+1)+' / '+steps.length+'</p><p>'+esc(s.range)+'</p>';
    if(s.type==='words'){
      if(!p.route.length){p.route=shuffled(s.words.map((_,i)=>i));save()}
      const index=p.route[p.pos],w=s.words[index];
      const reverse=p.pos>=s.words.length?!s.reverse:s.reverse;
      panel(s.title,()=>info()+bar(p.pos,p.route.length)+'<p>'+(p.pos+1)+' / '+p.route.length+'</p><div class="big">'+hint(w[reverse?1:0],w[reverse?0:1])+'</div><p>짝이 되는 '+(reverse?'영어 단어':'뜻')+'를 골라요.</p><div id="answers"></div><div id="fb" aria-live="polite"></div>');
      const opts=shuffled([w,...shuffled(s.words.filter(x=>x!==w)).slice(0,2)]);
      quizOptions(opts.map(x=>reverse?[x[0],x[1]]:[x[1],null]),opts.indexOf(w),w[0]+'는 '+w[1]+'라는 뜻이에요. '+w[3],()=>{
        p.pos++;
        if(p.pos===p.route.length&&p.miss.length){p.route.push(...shuffled(p.miss));p.miss=[]}
        if(p.pos===p.route.length)nextMission();else{save();render()}
      },()=>{if(!p.miss.includes(index)){p.miss.push(index);save()}},[w[2],w[3]]);
      return;
    }
    if(s.type==='grammar'){
      panel(s.title,()=>info()+'<p>'+esc(s.question)+'</p><div id="answers"></div><div id="fb" aria-live="polite"></div>');
      const opts=shuffled(s.options);
      quizOptions(opts,opts.indexOf(s.options[s.answer]),s.why,nextMission,()=>{});
      const available=day===29?[17,18,19,20]:[s.unit];
      for(const unit of available){
        const link=document.createElement('button');link.className='minor';link.textContent=unit+'단원 그림 연습';link.onclick=()=>{grammarVisit={day,unit:unit-1};grammar(unit-1)};document.querySelector('#prep-body').append(link);
      }
      return;
    }
    panel(s.title,()=>info()+'<p>'+esc(s.instruction)+'</p><div>'+frameWords(s,p)+'</div><label>'+esc(s.prompt)+'<input id="mission-draft" maxlength="180" value="'+esc(p.drafts[p.step]||'')+'"></label><p>한국어나 영어로 내 생각을 남겨요.</p>');
    document.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>saveFrameWord(s,p,Number(b.dataset.frame)));
    const field=document.querySelector('#mission-draft');
    field.oninput=()=>{p.drafts[p.step]=field.value;save()};
    action('글감 저장하고 다음으로',()=>{if(!field.value.trim()){field.focus();return}nextMission()});
  }
  function render(){
    const p=current();
    if(p.phase==='missions')return mission();
    if(p.phase==='words')return wordMission();
    if(p.phase==='read')return readScene();
    if(p.phase==='plot')return plot();
    if(p.phase==='discuss')return discuss();
    if(p.phase==='egg'){
      panel('🥚 단어 알을 발견했어요!',()=>'<p>단어 퀘스트를 마쳤어요. 알을 열어 다음 미션으로 가요.</p>');
      action('알 열기',()=>{state.stars+=3;advance(day===8?'read':'discuss')});return;
    }
    panel('🏆 예습 완료',()=>'<p>12월 '+day+'일 수업을 준비했어요.</p>'+(day===10?'<p>내가 고른 장면: '+esc(p.idea)+'</p><p>내 생각: '+esc(p.reason)+'</p>':'')+(latePrep[day]?latePrep[day].steps.map((s,i)=>p.drafts[i]?'<p><b>'+esc(s.prompt)+'</b><br>'+esc(p.drafts[i])+'</p>':'').join(''):'')+'<p>종이책 숙제를 마치면 커리큘럼에서 직접 체크해요.</p>');
    action('첫 화면으로',home);
  }
  return {entry,homePicker,choose,open,grammarBack,chosenDay};
})();
