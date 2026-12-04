window.curriculumDays = [];
const course = (() => {
  const books = {
    reading:['리딩 본책','Into Reading myBook 3'], comp:['독해 워크북','Vocabulary & Comprehension Workbook'],
    writing:['쓰기 워크북','Writing Workbook'], vocab:['어휘 본책','Vocabulary Workshop Purple'],
    vocabwb:['어휘 워크북','Vocabulary Workshop Workbook'], grammar:['문법 본책','Grammar Now 1 Student Book'],
    grammarwb:['문법 워크북','Grammar Now 1 Workbook'], novel:['소설 원서','Flat Stanley: His Original Adventure!'],
    novelwb:['소설 워크북','Novel Workbook'], log:['독서 기록장','1000+ Reading Log'], report:['독서 보고서','Book Report'], supplies:['활동 준비물','활동 준비물']
  };
  const date = d => '2026-12-'+String(d.day).padStart(2,'0');
  const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const next = () => curriculumDays.find(d=>date(d)>=today());
  const label = d => '12월 '+d.day+'일 ('+('일월화수목금토'[new Date(date(d)+'T12:00:00Z').getUTCDay()])+') · '+d.week+'주차';
  let selected, lastDate;
  function image(book) {
    return book==='supplies' ? '<span class="supply">✂</span>' : '<img class="book-cover" src="./covers/'+book+'.webp" alt="'+books[book][0]+' 표지">';
  }
  function checklist(d){
    const tasks = d.tasks.map(t=>{
      const id = date(d)+':'+t.id;
      const done = homework.done(id,t.initialDone);
      return '<li>'+image(t.book)+'<div><small>'+esc(books[t.book][1])+'</small><strong>'+esc(t.text)+'</strong>'+(t.note?'<p>'+esc(t.note)+'</p>':'')+'</div><button data-initial="'+!!t.initialDone+'" data-task="'+id+'" aria-pressed="'+done+'" '+(homework.parent()||t.cancelled?'disabled':'')+'>'+ (t.cancelled?'취소':homework.unknown()?'확인 중':done?'✓ 숙제 끝':'숙제 해야함')+'</button></li>';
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
    const rows=Array.from(grouped,([book,actions])=>'<li><b>'+esc(books[book][1])+'</b> '+esc(actions.join(' · '))+'</li>').join('');
    return '<button class="course-open" onclick="course.open()">📅　커리큘럼 <span>전체 일정 보기　›</span></button><section class="course-brief"><strong>'+(d?label(d)+' 제출':'등록된 다음 등원일이 없어요')+'</strong>'+(d?(rows?'<ul>'+rows+'</ul>':'<p>숙제를 모두 마쳤어요.</p>'):'')+'</section>';

  }
  function detail(){
    const d=curriculumDays.find(x=>x.day===selected);
    return '<div class="course-head"><small class="course-label">2026년 12월</small><h1>커리큘럼</h1><label>등원일 <select id="class-date">'+curriculumDays.map(x=>'<option value="'+x.day+'" '+(selected===x.day?'selected':'')+'>'+label(x)+'</option>').join('')+'</select></label></div>'+
      '<section class="due-box"><small class="course-label">'+label(d)+'</small><h2>당일 제출할 숙제와 준비물</h2>'+checklist(d)+toolsBar()+'</section><h2>당일 수업 · 교재 · 퀴즈</h2>'+
      d.classes.map(c=>'<section class="lesson-card"><small class="course-label">'+c.subject+'</small><h3>'+esc(c.title)+'</h3><p>'+esc(c.activity)+'</p><div class="book-row">'+c.books.map(b=>'<div>'+image(b)+'<span>'+esc(books[b][1])+'<small>'+books[b][0]+'</small></span></div>').join('')+'</div><div class="quiz-line">퀴즈　'+esc(c.quiz||'시간표에 기재 없음')+'</div></section>').join('')+
      (d.week===5?'<p class="date-note">원본의 월 표기는 November입니다. 날짜와 요일에 따라 12월 5주차로 표시했습니다.</p>':'');
  }
  function open(){shell('curriculum');selected=(next()||curriculumDays.at(-1)).day;app.innerHTML='<div class="course-return"><button type="button" onclick="home()">← 첫 화면으로</button></div><div id="course-detail"></div>';refresh()}
  function refresh(){
    if(view==='home'){const el=document.querySelector('#course-home');if(el)el.innerHTML=summary()}
    if(view==='curriculum')document.getElementById('course-detail').innerHTML=detail();
  }
  document.addEventListener('change',e=>{if(e.target.id==='class-date'){selected=Number(e.target.value);refresh()}});
  document.addEventListener('click',e=>{const btn=e.target.closest('[data-task]');if(btn&&!btn.disabled)homework.toggle(btn.dataset.task,btn.dataset.initial==="true")});
  function tick(){const current=today();if(current!==lastDate){lastDate=current;refresh()}}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
  setInterval(tick,60000);
  return {summary,open,refresh};
})();
