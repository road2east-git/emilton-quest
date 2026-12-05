window.curriculumDays = [];
const course = (() => {
  const books = {
    reading:['리딩 본책','Into Reading myBook 3'], comp:['독해 워크북','Vocabulary & Comprehension Workbook'],
    writing:['쓰기 워크북','Writing Workbook'], vocab:['어휘 본책','Vocabulary Workshop (Level Purple)'],
    vocabwb:['어휘 워크북','Vocabulary Workshop Workbook'], grammar:['문법 본책','Grammar Now 1 Student Book'],
    grammarwb:['문법 워크북','Grammar Now 1 Workbook'], novel:['소설 원서','Flat Stanley: His Original Adventure!'],
    novelwb:['소설 워크북','Novel Workbook'], log:['독서 기록장','1000+ Reading Log'], report:['독서 보고서','Book Report'], supplies:['활동 준비물','활동 준비물']
  };
  const date = d => '2026-12-'+String(d.day).padStart(2,'0');
  const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const next = () => curriculumDays.find(d=>date(d)>=today());
  const label = d => '12월 '+d.day+'일 ('+('일월화수목금토'[new Date(date(d)+'T12:00:00Z').getUTCDay()])+'), '+d.week+'주차';
  let selected, lastDate;
  function image(book) {
    return book==='supplies' ? '<span class="supply">✂</span>' : '<img class="book-cover" src="./covers/'+book+'.webp" alt="'+books[book][0]+' 표지">';
  }
  function guide(task){
    if(task.id==='definition-56')return '워크북에서 두 쪽을 펼쳐 D 칸을 찾아요. 단어 뜻만 그 칸에 직접 쓰고 질문 칸은 비워 두세요.';
    if(task.text.includes('두 번 읽'))return '종이책에서 시작 쪽과 끝 쪽을 찾아요. 처음에는 이야기를 따라 읽고, 두 번째에는 누가 무엇을 했는지 떠올리며 다시 읽어요.';
    if(task.text.includes('공부하기'))return '책에서 단어와 뜻을 한 번 읽어요. 손으로 뜻을 가리고 기억나는 뜻을 말해 보세요. 어려웠던 단어만 다시 확인해요.';
    if(task.text.includes('미완성분'))return '지정된 쪽을 펼쳐 쓰다 만 곳을 찾아요. 남은 부분만 책에 마저 쓰세요. 이미 마쳤다면 다음 숙제로 넘어가요.';
    if(task.book==='novelwb'){
      const wordPage=parseInt(task.text,10)-1;
      return '영어 뜻풀이를 하나 읽고 중요한 말에 밑줄을 그어요. 바로 앞 '+wordPage+'쪽 단어표에서 뜻이 맞는 단어를 찾아요. 철자를 확인하고 숙제 쪽 빈칸에 직접 써요.';
    }
    if(task.book==='grammarwb')return '책에서 지시문과 보기를 읽어요. 각 문장을 끝까지 읽고 이번 단원의 문법을 떠올린 뒤, 책에 직접 표시하거나 써요.';
    if(task.book==='comp')return '워크북의 지시문을 먼저 읽어요. 헷갈리면 본책에서 관련된 장면이나 단어를 찾아보고, 워크북에 직접 답을 표시하거나 써요.';
    return '워크북의 지시문과 보기를 먼저 읽어요. 빈칸에 쓸지, 보기에서 고를지 확인하고 워크북에 직접 풀어요.';
  }
  function guideButton(t){
    if(t.cancelled||t.id.startsWith('bring-')||t.book==='supplies')return '';
    return '<button type="button" class="task-guide" data-guide="'+esc(t.id)+'">어떻게 해요?</button>';
  }
  function showGuide(id){
    const task=curriculumDays.find(d=>d.day===selected)?.tasks.find(t=>t.id===id);
    if(!task)return;
    document.querySelector('#meaning').innerHTML='<h2>책에서 하는 방법</h2><small>'+esc(books[task.book][1])+'</small><h3>'+esc(task.text)+'</h3><p>'+esc(guide(task))+'</p>'+(task.note?'<p>'+esc(task.note)+'</p>':'');
    dialog.showModal();
  }
  function checklist(d){
    const tasks = d.tasks.map(t=>{
      const id = date(d)+':'+t.id;
      const done = homework.done(id,t.initialDone);
      return '<li>'+image(t.book)+'<div><small>'+esc(books[t.book][1])+'</small><strong>'+esc(t.text)+'</strong>'+(t.note?'<p>'+esc(t.note)+'</p>':'')+guideButton(t)+'</div><button data-initial="'+!!t.initialDone+'" data-task="'+id+'" aria-pressed="'+done+'" '+(homework.parent()||t.cancelled?'disabled':'')+'>'+ (t.cancelled?'취소':homework.unknown()?'확인 중':done?'✓ 숙제 끝':'숙제 해야함')+'</button></li>';
    });
    return '<ul class="due-list">'+tasks.join('')+'</ul>';
  }
  function toolsBar(){
    return '<div class="course-foot"><small id="hw-status" aria-live="polite">'+esc(homework.status())+'</small><button class="minor" onclick="homework.settings()">숙제 공유 설정</button></div>';
  }
  function summary(){
    const d=next();
    const grouped=new Map();
    for(const task of d?.tasks||[]){
      if(task.cancelled||homework.done(date(d)+':'+task.id,task.initialDone))continue;
      const actions=grouped.get(task.book)||[];
      actions.push(task.id.startsWith('bring-')?'챙기기':task.text.replace(' 미완성분이 있으면 마치기',' 미완성분 마치기'));
      grouped.set(task.book,actions);
    }
    const rows=Array.from(grouped,([book,actions])=>'<li><span class="brief-cover">'+image(book)+'</span><div class="brief-copy"><b>'+esc(books[book][1])+'</b><p>'+esc(actions.join(', '))+'</p></div></li>').join('');
    const heading=d?(date(d)===today()?'오늘 제출할 숙제':'다음 등원일 숙제'):'다음 등원일';
    const header=d?'<div class="brief-date"><small>12월</small><strong>'+d.day+'</strong></div><div><h2>'+heading+'</h2><small>'+d.week+'주차 '+(new Date(date(d)+'T12:00:00Z').getUTCDay()===2?'화요일':'목요일')+' 제출</small></div>':'<h2>'+heading+'</h2>';
    return '<button class="course-open" onclick="course.open()"><strong>커리큘럼</strong><span>전체 일정 보기　→</span></button><section class="course-brief"><header class="brief-head">'+header+'</header>'+(rows?'<ul>'+rows+'</ul>':'<p class="brief-empty">'+(d?'숙제를 모두 마쳤어요.':'등록된 다음 등원일이 없어요.')+'</p>')+'</section>';

  }
  function detail(){
    const d=curriculumDays.find(x=>x.day===selected);
    return '<div class="course-head"><small class="course-label">2026년 12월</small><h1>커리큘럼</h1><label>등원일 <select id="class-date">'+curriculumDays.map(x=>'<option value="'+x.day+'" '+(selected===x.day?'selected':'')+'>'+label(x)+'</option>').join('')+'</select></label></div>'+
      '<section aria-labelledby="classes-title"><h2 id="classes-title">당일 수업</h2>'+
      d.classes.map(c=>'<article class="lesson-card"><h3>'+esc(c.title)+'</h3><p>'+esc(c.activity)+'</p><div class="book-row">'+c.books.map(b=>'<div>'+image(b)+'<span>'+esc(books[b][1])+'</span></div>').join('')+'</div></article>').join('')+'</section>'+
      '<section aria-labelledby="quizzes-title"><h2 id="quizzes-title">당일 퀴즈</h2>'+
      (d.classes.filter(c=>c.quiz).map(c=>'<p class="quiz-line">'+esc(c.quiz)+'</p>').join('')||'<p>일정표에 기재된 퀴즈가 없어요.</p>')+'</section>'+
      '<section class="due-box" aria-labelledby="due-title"><h2 id="due-title">당일 제출할 숙제와 준비물</h2><p class="task-instruction">숙제는 실제 책에 해요.</p>'+checklist(d)+toolsBar()+'</section>'+
      (d.week===5?'<p class="date-note">원본의 월 표기는 November입니다. 날짜와 요일에 따라 12월 5주차로 표시했습니다.</p>':'')+'<section><h2>이날의 예습</h2>'+prep.entry(d.day)+'</section>';
  }
  function open(day){selected=(curriculumDays.find(x=>x.day===day)||next()||curriculumDays.at(-1)).day;shell('curriculum',selected);app.innerHTML='<div class="course-return"><button type="button" onclick="home()">← 첫 화면으로</button></div><div id="course-detail"></div>';refresh()}
  function refresh(){
    if(view==='home'){const el=document.querySelector('#course-home');if(el)el.innerHTML=summary()}
    if(view==='curriculum')document.getElementById('course-detail').innerHTML=detail();
  }
  document.addEventListener('change',e=>{if(e.target.id==='class-date'){selected=Number(e.target.value);appNavigation.visit('curriculum',selected,true);refresh()}});
  document.addEventListener('click',e=>{const help=e.target.closest('[data-guide]');if(help){showGuide(help.dataset.guide);return}const btn=e.target.closest('[data-task]');if(btn&&!btn.disabled)homework.toggle(btn.dataset.task,btn.dataset.initial==="true")});
  function tick(){const current=today();if(current!==lastDate){lastDate=current;if(view==="home")home();else refresh()}}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
  setInterval(tick,60000);
  return {summary,open,refresh,next,label,date,bookTitle: key => books[key][1]};
})();
