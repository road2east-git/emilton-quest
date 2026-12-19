const notebook = (() => {
  const identity = (en, ko) => JSON.stringify([en.trim().toLowerCase(), ko.trim()]);
  let review = null;
  function collect(en, ko, lesson, page) {
    const id = identity(en, ko);
    const words = state.bookNotes ||= [];
    if (state.noteEdits?.[id]?.removed) delete state.noteEdits[id];
    if (!words.some(n => identity(n.en,n.ko) === id)) {
      words.unshift({en,ko,lesson,page,date:dateKey()});
    }
    save();
  }
  function entries() {
    const rows = [...(state.bookNotes || []), ...state.notes, ...(state.prepNotes || [])];
    rows.sort((a,b) => b.date.localeCompare(a.date));
    const distinct = new Map();
    for (const n of rows) {
      const id = identity(n.en,n.ko);
      const edit = state.noteEdits?.[id];
      if (edit?.removed || distinct.has(id)) continue;
      const source = n.page ? (n.lesson==='novel'?'Flat Stanley':n.lesson==='novelwb'?'Novel Workbook':bookLessons[n.lesson].title)+' '+n.page+'쪽'
        : n.day ? (n.book || 'Cloudette')+' ('+n.day+'일 예습)' : readings[n.lesson]?.ko || 'Reading';
      distinct.set(id,{id,en:edit?.en ?? n.en,ko:edit?.ko ?? n.ko,source});
    }
    return [...distinct.values()];
  }
  function edit(row) {
    const root = document.querySelector('#meaning');
    root.innerHTML = '<form id="word-editor"><h2>단어 편집</h2><label>영어 단어<input name="en" required></label><label>뜻<input name="ko" required></label><button class="primary">저장</button> <button type="button" class="minor" data-remove>단어 삭제</button></form>';
    const form = root.firstElementChild;
    form.elements.en.value = row.en;
    form.elements.ko.value = row.ko;
    function commit(value) {
      (state.noteEdits ||= {})[row.id] = value;
      save();dialog.close();notes();
    }
    form.onsubmit = e => {
      e.preventDefault();
      const en = form.elements.en.value.trim(), ko = form.elements.ko.value.trim();
      if (en && ko) commit({en,ko});
    };
    form.querySelector('[data-remove]').onclick = () => {
      if (window.confirm(row.en+' 단어를 삭제할까요?')) commit({removed:true});
    };
    dialog.showModal();
  }
  function list() {
    review = null;
    shell('notes');
    const rows = entries();
    app.innerHTML = '<section class="panel notebook"><h1>내 단어장</h1>'+
      (rows.length ? '<button class="primary" id="start-review">카드로 복습하기</button><h2>전체 목록 <small>'+rows.length+'개</small></h2>'+
        rows.map((r,i)=>'<article class="note-row"><div><strong lang="en">'+esc(r.en)+'</strong><p>'+esc(r.ko)+'</p><small>'+esc(r.source)+'</small></div><button class="minor" data-edit="'+i+'" aria-label="'+esc(r.en)+' 편집">편집</button></article>').join('')
        : '<p>Reading 본문에서 단어를 눌러 첫 복습 카드를 담아 보세요.</p><button class="primary" onclick="listR()">Reading 열기</button>')+'</section>';
    if (!rows.length) return;
    app.querySelector('#start-review').onclick = start;
    app.querySelector('.notebook').onclick = e => {
      if (e.target.matches('[data-edit]')) edit(rows[Number(e.target.dataset.edit)]);
    };
  }
  function start() {
    const rows = entries();
    if (!rows.length) return list();
    review = {rows,index:0};
    shell('notes',null,'word-review');
    card();
  }
  function attachCover(label) {
    const cover = app.querySelector('#flip-card'), answer = app.querySelector('#card-answer');
    let opened = false, gesture = null, skipClick = false;
    const travel = () => Math.max(1,cover.offsetHeight - 44);
    function settle(value) {
      opened = value;
      cover.style.removeProperty('transform');
      cover.classList.toggle('lowered',value);
      cover.setAttribute('aria-expanded',String(value));
      answer.setAttribute('aria-hidden',String(!value));
      cover.textContent = value ? '↑ 다시 가리기' : '↓ '+label;
    }
    settle(false);
    cover.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      skipClick = false;
      gesture = {id:e.pointerId, y:e.clientY, offset:opened ? travel() : 0};
      cover.setPointerCapture(e.pointerId);
    };
    cover.onpointermove = e => {
      if (gesture?.id !== e.pointerId) return;
      const dy = e.clientY - gesture.y;
      if (!skipClick && Math.abs(dy)<5) return;
      skipClick = true;
      cover.style.transform = 'translateY('+Math.max(0,Math.min(travel(),gesture.offset+dy))+'px)';
    };
    cover.onpointerup = e => {
      if (gesture?.id !== e.pointerId) return;
      if (skipClick) settle(gesture.offset + e.clientY - gesture.y > travel()/2);
      gesture = null;
    };
    cover.onpointercancel = () => { gesture = null;settle(opened); };
    cover.onclick = e => {
      if (!skipClick || !e.detail) settle(!opened);
      skipClick = false;
    };
  }
  function card() {
    const {rows,index} = review;
    if (index === rows.length) {
      app.innerHTML = '<section class="panel"><h1>복습 완료</h1><p>단어 '+rows.length+'개를 모두 봤어요.</p><button class="primary" onclick="notebook.start()">다시 복습</button> <button class="minor" onclick="notes()">전체 목록</button></section>';
      return;
    }
    const first = state.reviewFirst === 'ko' ? 'ko' : 'en';
    const word = rows[index], other = first === 'en' ? 'ko' : 'en';
    const form = reviewVerbForm(word.en);
    app.innerHTML = '<section class="panel notebook"><button class="minor" onclick="notes()">‹ 전체 목록</button><h1>단어 복습</h1>'+
      '<div class="reading-modes" role="group" aria-label="카드 앞면">'+[['en','영어 먼저'],['ko','뜻 먼저']].map(([key,label])=>'<button data-side="'+key+'" aria-pressed="'+(first===key)+'">'+label+'</button>').join('')+'</div>'+
      '<p class="review-position">'+(index+1)+' / '+rows.length+'</p><div class="study-card"><strong lang="'+first+'">'+esc(word[first])+'</strong>'+
      '<div class="review-pocket"><div id="card-answer" aria-hidden="true"><p lang="'+other+'">'+esc(word[other])+'</p>'+(form?'<small>'+esc(form)+'</small>':'')+'</div>'+
      '<button id="flip-card" aria-controls="card-answer"></button></div></div><small class="review-help">가림막을 아래로 내리거나 눌러서 확인해요.</small>'+
      '<div class="book-turn"><button id="prev-card" '+(index===0?'disabled':'')+'>‹ 이전</button><button id="next-card">'+(index+1===rows.length?'복습 마치기':'다음 카드 ›')+'</button></div></section>';
    for (const button of app.querySelectorAll('[data-side]')) button.onclick = () => {
      state.reviewFirst = button.dataset.side;save();card();
    };
    attachCover(other==='ko'?'뜻 보기':'영어 보기');
    app.querySelector('#prev-card').onclick = () => {review.index--;card();};
    app.querySelector('#next-card').onclick = () => {review.index++;card();};
  }
  return {collect,entries,list,start};
})();
