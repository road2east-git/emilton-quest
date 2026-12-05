const app=document.querySelector('#app'), dialog=document.querySelector('#gloss');
const key='egg-island-v1';
let state=JSON.parse(localStorage.getItem(key)||'null')||{v:{},r:{},notes:[],stars:0,last:null};
state.g ||= {};
let view='', active=0, popup=[], choices=[], locked=false, miniTimer;
function save(){localStorage.setItem(key,JSON.stringify(state));document.querySelector('#score').textContent='★ '+state.stars+' 별';sheetSync.changed()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function hint(en,ko){
  const label=esc(en).replace('_____', '<span class="answer-blank" role="img" aria-label="빈칸"></span>');
  const i=popup.push([en,ko])-1;
  return '<button class="eng" onclick="show('+i+')">'+label+'</button>'}
function show(i){meaning(...popup[i])}
function meaning(en,ko){document.querySelector('#meaning').innerHTML='<h2>'+esc(en)+'</h2><p>'+esc(ko)+'</p>';dialog.showModal()}
function shell(section,item=null,screen=section){appNavigation.visit(screen,item);clearTimeout(miniTimer);view=section;popup=[];locked=false;const nav=document.querySelector('nav');
  if(!nav.children.length){
    const tabs=[['home','홈',home],['v','단어 퀘스트',listV],['r','리딩 탐험',listR],['g','문법 놀이터',listGrammar],['notes','내 단어장',notes]];
    for(const [id,label,go] of tabs){
      const button=document.createElement('button');
      button.type='button';button.dataset.section=id;button.textContent=label;
      button.addEventListener('click',go);nav.append(button);
    }
  }
  for(const button of nav.children){
    const current=button.dataset.section===section;
    button.classList.toggle('active',current);
    if(current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  }
  window.scrollTo(0,0)}
function prog(kind,i){const bag=state[kind];return bag[i]||(bag[i]={pos:0,miss:[],done:false})}
function bar(n,total){return '<div class="bar"><i style="width:'+Math.min(100,n/total*100)+'%"></i></div>'}
function resume(){const last=state.last;if(!last)return vocab(0);if(last.kind==='g')return grammar(last.i);last.kind==='v'?vocab(last.i):read(last.i)}
function home(){shell('home');app.innerHTML='<section class="hero"><article><div class="badge">✦ &nbsp; 오늘의 모험</div><h1>에그 아일랜드</h1><p>탐험 가방을 챙겨! 오늘의 영어 예습을 시작해요.</p>'+prep.homePicker()+'</article><img src="./island.png" alt="구름 위에 떠 있는 달걀 탐험가의 섬"></section><div id="course-home">'+course.summary()+'</div><div class="sectiontitle"><h2>교재별 예습</h2></div><div class="cards"><button class="card" onclick="listV()"><img class="book-cover" src="./covers/vocab.webp" alt=""><span><strong>Vocabulary</strong><small>Vocabulary Workshop Level Purple</small></span>❯</button><button class="card" onclick="listR()"><img class="book-cover" src="./covers/reading.webp" alt=""><span><strong>Reading</strong><small>Into Reading myBook 3</small></span>❯</button><button class="card" onclick="listGrammar()"><img class="book-cover" src="./covers/grammar.webp" alt=""><span><strong>Grammar</strong><small>Grammar Now 1</small></span>❯</button></div><div class="sectiontitle"><h2>나의 탐험 기록</h2></div><div class="card"><span class="icon">🎒</span><div><strong>완료한 모험 '+[...Object.values(state.v),...Object.values(state.r),...Object.values(state.g)].filter(p=>p.done).length+'개</strong><small>단어장에서 다시 볼 수 있는 기록 '+(state.notes.length+(state.prepNotes?.length||0))+'개</small></div><button class="minor" onclick="notes()">열기</button></div>'}
function lessonList(kind,items){shell(kind);const v=kind==='v';app.innerHTML='<section class="panel"><h1>'+(v?'Vocabulary Workshop Level Purple':'📖 리딩 탐험')+'</h1><p>'+(v?'단어 10개를 세 가지 방법으로 익혀요. 유닛당 약 10분이에요.':'교재 주제에 맞춘 창작 예습 지문이에요. 궁금한 단어를 눌러 보세요.')+'</p>'+items.map((s,i)=>{const p=prog(kind,i),total=v?30:s.lines.length+1;return '<div class="pick">'+hint(s.title,s.ko)+'<strong>'+esc(s.ko)+'</strong><small>'+(v?'어휘 유닛 '+(i+1):hint(s.page,['5단원, 새로운 곳으로, 14쪽부터','6단원, 스스로를 보호해요, 172~173쪽','1장, 커다란 게시판, 1쪽부터','3장, 연이 된 스탠리, 23쪽부터'][i]))+'</small>'+bar(p.done?total:p.pos,total)+'<button class="minor" onclick="'+(v?'vocab':'read')+'('+i+')">'+(p.done?'완료 기록 보기':p.pos?'이어서 하기':'시작하기')+'　›</button></div>'}).join('')+'</section>'}
function listV(){lessonList('v',units);bookSchedule('vocab')}function listR(){myBook.menu();bookSchedule('reading')}
function start(kind,i){shell(kind,i);active=i;state.last={kind,i};save()}
function finish(kind,i){let p=prog(kind,i);if(!p.done){p.done=true;state.stars+=5;save()}app.innerHTML='<section class="panel"><div class="big">🏆 탐험 완료!</div><p>끝까지 해냈어요. 완료 보상은 별 5개예요.</p><button class="primary" onclick="'+(kind==='v'?'listV()':'listR()')+'">다른 모험 고르기</button> <button class="minor" onclick="replay()">다시 연습</button></section>'}
function replay(){const p=prog(view,active);p.pos=0;p.miss=[];p.done=false;if(view==='v')delete p.order;save();view==='v'?vocab(active):read(active)}
function shuffled(a){let r=[...a];for(let i=r.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
function speak(text,lang){if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.86;speechSynthesis.speak(u)}}
function quizOptions(opts,correct,why,after,miss,example){choices=opts;const box=document.querySelector('#answers');box.innerHTML=opts.map(([en,ko],j)=>'<div class="optrow"><button class="option" data-choice="'+j+'">'+esc(en)+'</button>'+(ko?'<button class="help" onclick="show('+(popup.push([en,ko])-1)+')">뜻</button>':'')+'</div>').join('');box.querySelectorAll('.option').forEach((b,j)=>b.onclick=()=>{if(locked)return;const ok=j===correct;b.classList.add(ok?'correct':'wrong');b.disabled=true;const fb=document.querySelector('#fb');fb.innerHTML='<div class="feedback"><b>'+(ok?'⭐ 맞았어요!':'🍀 다시 골라 봐요.')+'</b><p>'+esc(why)+'</p><button class="minor" id="listen">해설 듣기 ♫</button></div>';if(example)fb.querySelector('p').insertAdjacentHTML('beforeend','<br>'+hint(example[0],example[1]));document.querySelector('#listen').onclick=()=>speak(why,'ko-KR');if(!ok){miss();return}locked=true;const n=document.createElement('button');n.className='next';n.textContent='다음　→';n.onclick=()=>{n.disabled=true;after()};fb.append(n)})}
function vocabularyChoices(words, answer) {
  // These near-synonyms can both complete sentences about shaking.
  const shaking = ['shiver', 'tremble'];
  const distractors = words.filter(word =>
    word !== answer && !(shaking.includes(answer.en) && shaking.includes(word.en))
  );
  return shuffled([answer, ...shuffled(distractors).slice(0, 2)]);
}
function vocabularyOrder(progress, words) {
  if (progress.order) return progress.order;
  const indices = words.map((_, index) => index);
  const order = [];
  for (let round = 0; round < 3; round++) {
    // Keep the previously encountered prefix when upgrading an existing lesson.
    const started = progress.pos > 0 && progress.pos >= round * words.length;
    const keep = started ? Math.min(words.length, progress.pos - round * words.length + 1) : 0;
    const prior = indices.slice(0, keep).map(index => (index + round * 3) % words.length);
    order.push(...prior, ...shuffled(indices.filter(index => !prior.includes(index))));
  }
  progress.order = order;
  save();
  return order;
}
function vocab(i){start('v',i);const u=units[i],p=prog('v',i);if(p.done||(p.pos>=30&&!p.miss.length))return finish('v',i);const review=p.pos>=30,stage=review?2:Math.floor(p.pos/10),wi=review?p.miss[0]:vocabularyOrder(p,u.words)[p.pos],w=u.words[wi];const prompt=[w.en,w.clue,w.example.replace(new RegExp('\\b'+w.en+'\\b','i'),'_____')][stage];app.innerHTML='<section class="panel"><button class="back" onclick="listV()">‹ 단어 퀘스트</button><div>유닛 '+(i+1)+', '+(review?'다시 도전':[ '뜻 알아보기','단서로 찾기','문장 완성하기'][stage])+'</div>'+bar(p.pos,30)+'<small>'+(review?'복습 '+p.miss.length+'개 남음':(p.pos+1)+' / 30')+'</small><div class="big">'+hint(prompt,[w.ko,w.clueKo,w.translation][stage])+'</div><p>'+['이 단어의 뜻은 무엇일까요?','설명을 읽고 알맞은 단어를 찾아요.','빈칸에 들어갈 단어를 골라요.'][stage]+'</p><button class="help" id="audio">♫ 영어 듣기</button><div id="answers"></div><div id="fb" aria-live="polite"></div></section>';document.querySelector('#audio').onclick=()=>speak(stage===2?w.example:prompt,'en-US');const opts=vocabularyChoices(u.words,w);quizOptions(opts.map(x=>stage?[x.en,x.ko]:[x.ko,null]),opts.indexOf(w),w.why+' '+w.translation,()=>{if(review)p.miss.shift();else {p.pos++;if(p.pos===30)p.miss=shuffled(p.miss)}save();if(!review&&[10,20].includes(p.pos))arcade(i);else vocab(i)},()=>{if(!p.miss.includes(wi)){p.miss.push(wi);save()}},[w.example,w.translation])}
function arcade(i){shell('v',i,'arcade');const target=Math.floor(Math.random()*6);app.innerHTML='<section class="panel"><h1>🏝️ 보너스 섬</h1><p id="gameText">황금 알의 자리를 기억해요!</p><div class="egggrid">'+Array.from({length:6},(_,j)=>'<button disabled aria-label="'+(j+1)+'번 둥지">'+(j===target?'🌟':'🪺')+'</button>').join('')+'</div><br><button class="minor" onclick="vocab('+i+')">퀘스트로 돌아가기</button></section>';const buttons=[...app.querySelectorAll('.egggrid button')];miniTimer=setTimeout(()=>{document.querySelector('#gameText').textContent='황금 알이 어디에 숨었을까요?';buttons.forEach((b,j)=>{b.textContent='🪺';b.disabled=false;b.onclick=()=>{buttons.forEach(x=>x.disabled=true);buttons[target].textContent='🌟';document.querySelector('#gameText').textContent=j===target?'찾았다! 별 하나를 얻었어요.':'여기 숨어 있었어요!';if(j===target){state.stars++;save()}}})},1800)}
function dateKey(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date())}
function wordAt(j){const s=readings[active],p=prog('r',active),line=s.lines[p.pos],en=line.en.split(/\s+/)[j].replace(/^[^a-z]+|[^a-z]+$/gi,''),ko=line.words[j],date=dateKey();if(!state.notes.some(n=>n.date===date&&n.lesson===active&&n.line===p.pos&&n.en.toLowerCase()===en.toLowerCase()))state.notes.unshift({en,ko,date,lesson:active,line:p.pos});save();meaning(en,ko)}
function read(i){start('r',i);const s=readings[i],p=prog('r',i);if(p.done||p.pos>s.lines.length)return finish('r',i);const line=s.lines[p.pos];app.innerHTML='<section class="panel"><button class="back" onclick="listR()">‹ 리딩 탐험</button><div>'+hint(s.book,s.book==='Flat Stanley'?'납작한 스탠리':'HMH 리딩 교재')+', '+hint(s.title,s.ko)+'</div>'+bar(p.pos,s.lines.length+1)+(line?'<small>문장 '+(p.pos+1)+' / '+s.lines.length+'</small><div class="big">'+line.en.split(/\s+/).map((w,j)=>'<button class="token" onclick="wordAt('+j+')">'+esc(w)+'</button>').join(' ')+'</div><p>모르는 단어를 누르면 뜻이 열리고 단어장에 담겨요.</p><div class="row"><button class="minor" onclick="show('+(popup.push([line.en,line.ko])-1)+')">문장 뜻</button><button class="minor" id="audio">♫ 읽어 주기</button></div><br><button class="primary" id="advance">다음　→</button>':'<h2>탐험 퀴즈</h2><div class="big">'+hint(s.question.en,s.question.ko)+'</div><div id="answers"></div><div id="fb" aria-live="polite"></div>')+'</section>';const next=()=>{p.pos++;save();read(i)};if(line){document.querySelector('#advance').onclick=next;document.querySelector('#audio').onclick=()=>speak(line.en,'en-US')}else quizOptions(s.question.options,s.question.answer,s.question.why,next,()=>{})}
function notes(){shell('notes');let html='<section class="panel"><h1>🎒 내 단어장</h1>';const groups=new Map();for(const n of [...state.notes,...(state.prepNotes||[])].sort((a,b)=>b.date.localeCompare(a.date))){const k=n.date+', '+(n.day?(n.book||'Cloudette')+' (12월 '+n.day+'일 예습)':readings[n.lesson].ko);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(n)}for(const [k,rows] of groups){html+='<h3>'+esc(k)+'</h3>'+rows.map(n=>'<div class="notes">'+hint(n.en,n.ko)+'　'+esc(n.ko)+' <small>문장 '+(n.line+1)+'</small></div>').join('')}app.innerHTML=html+(groups.size?'':'<p>리딩에서 누른 단어가 여기에 모여요.</p><button class="primary" onclick="listR()">리딩 탐험하기</button>')+'</section>'}
appNavigation.init();sheetSync.init();
