window.grammarLessons = [];
const grammarPhases = ['그림 실험', '그림에 맞는 영어', '영어에 맞는 그림', '문장 조립'];
const grammarStickers = Array.from('🍎📦🔎🐶🎤🎭🪄🎟️🎁🔭🏪🎒🗺️🗓️🕵️🧺🤖🐧🎨🥚'.replaceAll('️',''));
const grammarPages = [8,12,16,20,24,32,36,40,44,52,56,60,68,72,76,80,88,92,96,100];
const grammarTitles = [
  'A/An + Nouns','Plural Nouns','A/An vs. The','Proper Nouns','Subject Pronouns',
  'The Verb Be: Positive','The Verb Be: Negative','The Verb Be: Yes/No Questions','The Verb Be: Wh- Questions',
  'This vs. That: Positive & Negative','This vs. That: Yes/No Questions','Possessives',
  'Have/Has: Positive & Negative','Verbs: Positive & Negative','Verbs: Yes/No Questions','Verbs: Wh- Questions',
  'Can (Ability): Positive & Negative','Can (Ability): Yes/No Questions','Adjectives','Prepositions of Place'
];
function listGrammar() {
  shell('g');
  const cards = grammarLessons.map((lesson,i) => {
    const p = state.g[i];
    const status = p?.done ? '★ 스티커 획득, 다시 놀기' : p ? (p.awarded?'★ ':'')+grammarPhases[p.pos]+' 이어하기' : '탐험 시작';
    return '<button onclick="grammar('+i+')"><small>'+ (i+1)+'단원'+lessonDates('grammar',i+1)+' / 교재 '+grammarPages[i]+'쪽</small><strong>'+esc(grammarTitles[i])+'</strong>'+esc(lesson.name)+'<small>'+status+'</small></button>';
  });
  app.innerHTML = '<h1>Grammar Now 1</h1><p>단원을 골라 그림으로 문법을 살펴보고 문장을 조립해요.</p><button class="book-link" onclick="whLesson.open()">별첨　의문사 7개와 선 긋기　›</button>'+[[0,5,'Nouns'],[5,9,'The Verb Be'],[9,12,'Demonstratives & Others'],[12,16,'Verbs'],[16,20,'Helping Verbs & Others']].map(([start,end,title])=>'<section class="grammar-group"><h2>'+esc(title)+'</h2><div class="grammar-menu">'+cards.slice(start,end).join('')+'</div></section>').join('');

}
function grammar(i) {
  start('g',i);
  const lesson=grammarLessons[i], p=prog('g',i);
  if(!p.route){p.route=shuffled(lesson.scenes.map((_,j)=>j));save()}
  if(p.done)return grammarReward(i);
  const stage=p.pos;
  app.innerHTML='<section class="panel grammar-panel">'+prep.grammarBack(i)+'<button class="back" onclick="listGrammar()">‹ 문법 단원 목록</button><div class="grammar-meta"><strong>Unit '+(i+1)+'</strong><span>'+esc(grammarTitles[i])+'</span></div><small class="grammar-status">'+grammarPhases[stage]+'</small><h1>'+esc(lesson.mission)+'</h1>'+bar(stage,4)+'<div id="activity"></div><div id="gFeedback" class="grammar-feedback" aria-live="polite"></div><div id="gNext"></div></section>';
  if(stage===0) return grammarExplore(i,p.seen?.at(-1)??0);
  if(stage===3) return grammarBuild(i);
  grammarMatch(i,stage);
}
function grammarScene(i,j,transfer=false) {
  const scene=grammarLessons[i].scenes[j];
  return '<figure>'+grammarArt(i+1,j,scene,transfer)+'<figcaption>'+esc(transfer?['고양이가 안락의자에 폭 파묻혀 있어요.','고양이가 의자 위에 있어요.','고양이가 의자 밑에 있어요.','고양이가 의자 옆에 있어요.'][j]:scene.caption)+'</figcaption></figure>';
}
function grammarExplore(i,j) {
  const lesson=grammarLessons[i],p=prog('g',i),scene=lesson.scenes[j];
  p.seen ||= [];
  if(!p.seen.includes(j)){p.seen.push(j);save()}
  const act=document.querySelector('#activity');
  act.innerHTML='<p>'+esc(lesson.rule)+'</p><div class="grammar-tabs">'+lesson.scenes.map((s,k)=>'<button aria-pressed="'+(j===k)+'" onclick="grammarExplore('+i+','+k+')">'+(p.seen.includes(k)?'✓ ':'')+esc(s.label)+'</button>').join('')+'</div><div class="grammar-stage">'+grammarScene(i,j)+'<div class="scene-example">'+hint(scene.en,scene.ko)+' <button class="help" id="say">♫ 영어 듣기</button></div><p class="scene-translation">'+esc(scene.ko)+'</p><aside class="scene-rule"><strong>기억하기</strong><p>'+esc(scene.why)+'</p></aside></div><small>그림을 두 가지 이상 눌러 비교해요.</small>';
  if(i===19) {
    act.insertAdjacentHTML('afterbegin','<div class="grammar-atlas">'+lesson.scenes.map((v,k)=>'<button aria-pressed="'+(k===j)+'" onclick="grammarExplore('+i+','+k+')">'+grammarArt(20,k,v)+'<b>'+['in','on','under','next to'][k]+'</b>, '+esc(v.label)+'</button>').join('')+'</div>');
  }
  if(i===7 || i===14) {
    const forms=i===7?[['She','is','a pilot.'],['Is','she','a pilot?']]:[['Mina','swims.'],['Does','Mina','swim?']];
    const korean=i===7?['그녀는 조종사예요.','그녀는 조종사인가요?']:['미나는 수영해요.','미나는 수영하나요?'];
    const explain=i===7?'is가 맨 앞으로 이동해요.':'Does를 앞에 세우면 swims의 끝 s가 사라져요.';
    act.insertAdjacentHTML('beforeend','<div class="transform"><strong>문장의 변신</strong><div id="transformWords"></div><button class="minor" id="flipSentence"></button><p id="transformWhy"></p></div>');
    let form=0;
    function paint(){
      const line=forms[form].join(' ');
      act.querySelector('#transformWords').innerHTML=hint(line,korean[form]);
      const sentence=act.querySelector('#transformWords .eng');
      sentence.innerHTML=forms[form].map(token=>'<span class="moving-word">'+esc(token)+'</span>').join(' ');
      act.querySelector('#transformWhy').textContent=form?explain:'지금은 사실을 알려 주는 문장이에요.';
      act.querySelector('#flipSentence').textContent=form?'소개 문장으로 돌리기':'질문으로 바꾸기';
    }
    act.querySelector('#flipSentence').onclick=()=>{form=1-form;paint()};paint();
  }
  act.querySelector('#say').onclick=()=>speak(scene.en,'en-US');
  if(p.seen.length>=2)grammarNext(i,'탐험 시작');
}
function grammarNext(i,label='다음 활동') {
  const box=document.querySelector('#gNext');
  box.innerHTML='<button class="next">'+label+'　→</button>';
  box.firstChild.onclick=()=>{
    const p=prog('g',i);
    p.pos++;
    if(p.pos===4){p.done=true;if(!p.awarded){state.stars+=5;p.awarded=true}}
    save();grammar(i);
  };
}
function grammarMatch(i,stage) {
  const lesson=grammarLessons[i],p=prog('g',i),target=p.route[stage-1],s=lesson.scenes[target];
  const indices=shuffled([target,...shuffled(p.route.filter(k=>k!==target)).slice(0,2)]);
  const act=document.querySelector('#activity');
  const prompt=stage===1?grammarScene(i,target):hint(s.en,s.ko);
  act.innerHTML='<h3>'+(stage===1?'이 장면에 어울리는 영어는?':'이 영어에 어울리는 장면은?')+'</h3><div class="grammar-stage">'+prompt+'</div>'+indices.map(k=>{
    const opt=lesson.scenes[k];
    return '<div class="grammar-answer"><button data-scene="'+k+'">'+(stage===1?esc(opt.en):grammarScene(i,k))+'</button>'+(stage===1?'<button class="help" onclick="show('+(popup.push([opt.en,opt.ko])-1)+')">뜻</button>':'')+'</div>';
  }).join('');
  act.querySelectorAll('[data-scene]').forEach(btn=>btn.onclick=()=>{
    const k=Number(btn.dataset.scene),fb=document.querySelector('#gFeedback');
    if(k===target){
      act.querySelectorAll('[data-scene]').forEach(b=>b.disabled=true);
      fb.innerHTML='<b>⭐ 찾았어요!</b> '+esc(s.why);
      grammarNext(i);return;
    }
    btn.disabled=true;
    fb.innerHTML='<b>내가 고른 장면</b>'+grammarScene(i,k)+hint(lesson.scenes[k].en,lesson.scenes[k].ko)+'<p>'+esc(lesson.scenes[k].why)+'</p><b>다시 볼 단서</b> '+esc(s.caption);
  });
}
function grammarBuild(i) {
  const lesson=grammarLessons[i],j=lesson.scenes.length-1,s=lesson.scenes[j];
  const act=document.querySelector('#activity'),order=shuffled(lesson.tiles.map((_,k)=>k)),picked=[];
  act.innerHTML='<h3>단어 타일을 눌러 문장을 만들어요</h3><div class="grammar-stage">'+grammarScene(i,j)+'</div><p>'+esc(s.ko)+'</p><div class="tile-line" aria-live="polite">여기에 문장을 만들어요.</div><div class="tile-tray">'+order.map(k=>'<span><button class="grammar-tile" data-tile="'+k+'">'+esc(lesson.tiles[k])+'</button> <button class="help" onclick="show('+(popup.push([lesson.tiles[k],lesson.tileKo[k]])-1)+')">뜻</button></span>').join('')+'</div><button class="minor" id="undo">한 칸 되돌리기</button>';
  const fb=document.querySelector('#gFeedback'),undo=act.querySelector('#undo');
  function refresh(){
    act.querySelector('.tile-line').textContent=picked.map(k=>lesson.tiles[k]).join(' ')||'여기에 문장을 만들어요.';
    act.querySelectorAll('[data-tile]').forEach(b=>b.disabled=picked.includes(+b.dataset.tile));
    undo.disabled=!picked.length;
  }
  act.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.tile;
    if(lesson.tiles[k]!==lesson.tiles[picked.length]){
      fb.textContent='현재 자리에는 '+lesson.tileKo[picked.length]+'에 해당하는 말이 와요. '+s.why;return;
    }
    picked.push(k);fb.textContent='';refresh();
    if(picked.length===order.length){
      undo.disabled=true;fb.innerHTML='⭐ '+hint(s.en,s.ko)+'<p>'+esc(s.why)+'</p>';grammarNext(i,'스티커 받기');
    }
  });
  undo.onclick=()=>{picked.pop();fb.textContent='';refresh()};refresh();
}
function grammarReward(i) {
  const lesson=grammarLessons[i];
  app.innerHTML='<section class="panel grammar-panel">'+prep.grammarBack(i)+'<span class="grammar-star">'+grammarStickers[i]+'</span><h1>'+esc(lesson.mission)+' 완료!</h1><p>탐험 스티커를 모았어요. 첫 완료 보상은 별 5개예요.</p><div id="bonus"></div><div class="grammar-actions"><button class="primary" onclick="listGrammar()">단원 지도</button><button class="minor" id="practice">다시 연습</button></div></section>';
  document.querySelector('#practice').onclick=()=>{const p=prog('g',i);p.pos=0;p.done=false;p.seen=[];delete p.route;save();grammar(i)};
  if(i===19)grammarHide();
  if(i===17)grammarRecruit(i);
}
function grammarHide(){
  const box=document.querySelector('#bonus'),scenes=grammarLessons[19].scenes;
  box.innerHTML='<h2>내가 알을 숨길 차례!</h2><p>자리를 골라 단서를 만들고, 친구에게 알을 찾아 달라고 해요.</p><div class="grammar-tabs">'+scenes.map((s,k)=>'<button data-hide="'+k+'">'+esc(s.label)+'</button>').join('')+'</div><div id="hideScene"></div>';
  box.querySelectorAll('[data-hide]').forEach(b=>b.onclick=()=>{
    const k=+b.dataset.hide,s=scenes[k],zone=document.querySelector('#hideScene');
    zone.innerHTML='<p>알을 숨겼어요. 단서를 읽고 찾아보세요.</p>'+hint(s.en,s.ko)+' <button class="help" id="listenClue">♫ 단서 듣기</button><div class="grammar-tabs">'+shuffled([0,1,2,3]).map(n=>'<button data-find="'+n+'">'+esc(scenes[n].label)+' 찾기</button>').join('')+'</div><div id="found" aria-live="polite"></div>';
    zone.querySelector('#listenClue').onclick=()=>speak(s.en,'en-US');
    zone.querySelectorAll('[data-find]').forEach(btn=>btn.onclick=()=>{
      const n=+btn.dataset.find,ok=n===k;
      zone.querySelector('#found').innerHTML=ok?'<b>🥚 찾았다!</b>'+grammarScene(19,k)+'<p>이제 고양이와 의자에서 같은 위치를 찾아봐요.</p><div class="grammar-atlas">'+shuffled([1,2,3,0]).map(t=>'<button data-cat="'+t+'">'+grammarArt(20,t,scenes[t],true)+'</button>').join('')+'</div><p id="catResult"></p>':'<p>'+esc(scenes[n].label)+'에는 알이 없어요. 영어 단서를 다시 들어봐요.</p>';
      if(ok)zone.querySelectorAll('[data-find]').forEach(opt=>opt.disabled=true);
      zone.querySelectorAll('[data-cat]').forEach(cat=>cat.onclick=()=>{
        zone.querySelector('#catResult').textContent=+cat.dataset.cat===k?'🐈 같은 위치를 찾았어요!':'상자와 알이 있던 자리를 다시 비교해요.';
      });
    });
  });
}
function grammarRecruit(i){
  const box=document.querySelector('#bonus');
  box.innerHTML='<h2>구조대 출동</h2><p>물에 빠진 알을 구할 대원을 뽑아요.</p>'+hint('Can you swim?','너는 수영할 수 있니?')+'<div class="grammar-tabs"><button>펭귄에게 묻기</button><button>종이 로봇에게 묻기</button></div><div id="crew"></div>';
  box.querySelectorAll('.grammar-tabs button').forEach((b,k)=>b.onclick=()=>{
    document.querySelector('#crew').innerHTML=(k?'🤖　💧　':'🐧　🌊　🥚　')+hint(k?'No, I can’t.':'Yes, I can.',k?'아니, 못해.':'응, 할 수 있어.')+'<p>'+(k?'종이가 물에 젖으면 안 돼요. 다른 대원에게 물어봐요.':'펭귄이 헤엄쳐 알을 구했어요!')+'</p>';
  });
}
