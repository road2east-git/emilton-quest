const myBook = (() => {
  const token = /[A-Za-z]+(?:[’'-][A-Za-z]+)*/g;
  const normalize = word => word.toLowerCase().replaceAll('’', "'");
  function menu(workbookFirst = false) {
    shell('r',null,workbookFirst ? 'reading-list' : 'r');
    const groups = ['Lead the Way', 'Weather Wise'];
    app.innerHTML = '<section class="panel book-menu"><small>Reading</small><h1>'+course.bookTitle(workbookFirst?'comp':'reading')+'</h1><p class="book-hint">단원을 열어 본문을 읽고 워크북 단어를 익혀요.</p>' +
      groups.map((name, group) => '<h2>Module ' + (5 + group) + '　' + name + '</h2>' +
        bookLessons.slice(group * 4, group * 4 + 4).map((book, index) => {
          const id = group * 4 + index;
          const first = workbookFirst ? readingWorkbooks[id].start : book.start;
          const last = first + (workbookFirst ? 2 : book.pages.length-1);
          return '<button class="book-choice" onclick="myBook.'+(workbookFirst?'workbook':'open')+'('+id+')"><small>Lesson '+(id+1)+lessonDates('reading',id+1)+'</small><strong>'+esc(book.title)+'</strong><span>'+first+'–'+last+'쪽　›</span></button>';
        }).join('')).join('') + '</section>';
  }
  function entries(day, book) {
    const links = new Set();
    for (const cls of curriculumDays.find(row => row.day === day)?.classes || []) {
      if (book && !cls.books.includes(book)) continue;
      const match = cls.title.match(/(?:Unit|Lesson) (\d+)(?:[–-](\d+))?/);
      if (!match) continue;
      const first = Number(match[1]), last = Number(match[2] || first);
      for (let n = first; n <= last; n++) {
        let action, label;
        if (cls.books.includes('reading') && bookLessons[n-1]) {
          action = 'myBook.open'; label = 'Reading　' + bookLessons[n-1].title;
          if (!cls.title.toLowerCase().includes(bookLessons[n-1].title.toLowerCase())) label += ' (Lesson '+n+' 본문)';
        } else if (cls.books.includes('novel')) {
          action = 'stanley.open'; label = 'Flat Stanley　'+study.novelInfo(n-1).chapter;
        } else if (cls.books.includes('grammar') && grammarLessons[n-1]) {
          action = 'grammar'; label = 'Grammar　Unit ' + n;
        } else if (cls.books.includes('vocab') && units[n-1]) {
          action = 'vocab'; label = 'Vocabulary　Unit ' + n;
        } else continue;
        links.add('<button class="book-link" onclick="'+action+'('+(n-1)+')">'+esc(label)+'　›</button>');
      }
    }
    return [...links].join('') + (book ? '' : study.dateLinks(day));
  }
  function lessonHeader(id, isWorkbook) {
    const choices = [
      ['본문 읽기', 'reading', 'open', !isWorkbook],
      ['워크북 단어', 'comp', 'workbook', isWorkbook]
    ];
    return '<button class="minor" onclick="myBook.menu('+isWorkbook+')">‹ 단원 목록</button><p>Into Reading myBook 3 / Lesson '+(id+1)+lessonDates('reading',id+1)+'</p><h1>'+esc(bookLessons[id].title)+'</h1>'+
      '<div class="reading-modes" role="group" aria-label="학습 선택">'+choices.map(([label, cover, action, active]) =>
        '<button aria-pressed="'+active+'" onclick="myBook.'+action+'('+id+')"><img src="./covers/'+cover+'.webp" alt="">'+label+'</button>'
      ).join('')+'</div>';
  }
  function workbook(id) {
    const unit = readingWorkbooks[id];
    if (!unit) return menu();
    shell('r',id,'reading-workbook');
    let pages = '';
    for (let offset = 0; offset < unit.words.length; offset += 5) {
      const cards = unit.words.slice(offset, offset + 5).map(([en, ko]) =>
        '<details><summary lang="en">'+esc(en)+'</summary><p>'+esc(ko)+'</p></details>'
      ).join('');
      pages += '<section><h2>워크북 '+(unit.start + offset / 5)+'쪽</h2><div class="workbook-cards">'+cards+'</div></section>';
    }
    app.innerHTML = '<section class="panel book-reader">'+lessonHeader(id,true)+study.link('reading'+id,'독해 연습')+
      '<p class="book-hint">영어를 보고 뜻을 떠올린 뒤 단어를 눌러 확인해요.</p>'+pages+'</section>';
  }
  function open(id, offset) {
    const book = bookLessons[id];
    if (!book) return menu();
    const key = id === 7 ? 'mybook-page-7-from176' : 'mybook-page-' + id;
    if (id === 7 && localStorage.getItem(key) === null && localStorage.getItem('mybook-page-7') !== null) {
      localStorage.setItem(key,Number(localStorage.getItem('mybook-page-7'))+1);
    }
    const previousPage = Number(localStorage.getItem(key));
    const pos = Math.max(0,Math.min(book.pages.length-1,Number(offset ?? localStorage.getItem(key) ?? (id === 2 ? 0 : 1)) || 0));
    localStorage.setItem(key,pos);
    const turning = history.state?.eggScreen?.section === 'mybook' && history.state.eggScreen.item === id && offset !== undefined;
    const scroll = window.scrollY;
    if (!turning) shell('r',id,'mybook');
    const page = book.pages[pos];
    const wordButton = word => '<button class="book-word" data-word="'+esc(normalize(word))+'">'+esc(word)+'</button>';
    const body = page.en.split(/([A-Za-z]+(?:[’'-][A-Za-z]+)*)/).map((part,i)=>i%2 ? wordButton(part) : esc(part)).join('');
    const words = [...new Set(book.pages.flatMap(p=>(p.en.match(token)||[]).map(normalize)))].sort();
    const gloss = word => id === 5 && word === 'front' ? '전선 (찬 공기와 따뜻한 공기가 만나는 경계)' : bookGloss[word];
    const pageNumber = book.start + pos;
    const pageGloss = word => {
      if (id === 5 && word === 'blue' && pageNumber === 140) return 'feeling blue는 마음이 울적하다는 뜻이에요.';
      if (id === 5 && ['cats','dogs'].includes(word) && pageNumber === 141) return 'like cats and dogs는 이 문장에서 비가 억수같이 쏟아지는 모습을 나타내요.';
      return gloss(word);
    };
    const glossary = (list, lookup = gloss) => '<dl class="book-glossary">'+list.map(w=>'<div><dt>'+esc(w)+'</dt><dd>'+esc(lookup(normalize(w)))+'</dd></div>').join('')+'</dl>';
    app.innerHTML = '<section class="panel book-reader">'+lessonHeader(id,false)+
      '<div class="page-strip" role="group" aria-label="교재 쪽수">'+book.pages.map((_,i)=>'<button aria-label="'+(book.start+i)+'쪽" '+(i===pos?'aria-current="page"':'')+' data-page="'+i+'">'+(book.start+i)+'</button>').join('')+'</div>'+
      '<p class="book-hint">좌우로 밀어 쪽을 넘겨요. 단어를 누르면 뜻을 보고 단어장에 담을 수 있어요.</p><div class="book-text" lang="en">'+body+'</div>'+
      '<details><summary>이 쪽 내용 살펴보기</summary><p>'+esc(page.ko)+'</p></details>'+
      '<div class="book-turn"><button '+(!pos?'disabled':'')+' onclick="myBook.open('+id+','+(pos-1)+')">‹ 이전 쪽</button><button '+(pos===book.pages.length-1?'disabled':'')+' onclick="myBook.open('+id+','+(pos+1)+')">다음 쪽 ›</button></div>'+
      '<h2>'+pageNumber+'쪽 핵심 단어</h2>'+glossary(page.keys,pageGloss)+'<details><summary>본문 전체 단어 ('+words.length+')</summary>'+glossary(words)+'</details></section>';
    const strip = app.querySelector('.page-strip');
    const current = strip.querySelector('[aria-current]');
    strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
    strip.onclick = e => {
      if (!e.target.matches('[data-page]')) return;
      open(id,Number(e.target.dataset.page));
      app.querySelector('.page-strip [aria-current]').focus({preventScroll:true});
    };
    if (turning) window.scrollTo(0,scroll);
    const text = app.querySelector('.book-text');
    if (turning && pos !== previousPage && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      text.animate([{opacity:0.5, transform:'translateX('+(pos > previousPage ? 18 : -18)+'px)'},{opacity:1, transform:'translateX(0)'}],{duration:180,easing:'ease-out'});
    }
    let start;
    text.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
    text.ontouchcancel = () => { start = null; };
    text.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)*1.5) return;
      e.preventDefault();
      const next = pos + (dx < 0 ? 1 : -1);
      if (book.pages[next]) open(id,next);
    }, {passive:false});
    text.onclick = e => {
      const button = e.target.closest('[data-word]');
      if (!button) return;
      const word = button.dataset.word;
      const phrase = pageGloss(word);
      notebook.collect(button.textContent,phrase,id,pageNumber);
      meaning(button.textContent,phrase);
    };
  }
  return {menu,open,workbook,entries};
})();
