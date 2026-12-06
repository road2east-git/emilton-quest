const myBook = (() => {
  const token = /[A-Za-z]+(?:[’'-][A-Za-z]+)*/g;
  const normalize = word => word.toLowerCase().replaceAll('’', "'");
  function menu() {
    shell('r');
    const groups = ['Lead the Way', 'Weather Wise'];
    app.innerHTML = '<section class="panel book-menu"><small>Reading</small><h1>Into Reading myBook 3</h1><p class="book-hint">단원을 열어 본문을 읽고 워크북 단어를 익혀요.</p>' +
      groups.map((name, group) => '<h2>Module ' + (5 + group) + '　' + name + '</h2>' +
        bookLessons.slice(group * 4, group * 4 + 4).map((book, index) => {
          const id = group * 4 + index;
          return '<button class="book-choice" onclick="myBook.open('+id+')"><small>Lesson '+(id+1)+lessonDates('reading',id+1)+'</small><strong>'+esc(book.title)+'</strong><span>'+book.start+'–'+(book.start+book.pages.length-1)+'쪽　›</span></button>';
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
        } else if (cls.books.includes('grammar') && grammarLessons[n-1]) {
          action = 'grammar'; label = 'Grammar　Unit ' + n;
        } else if (cls.books.includes('vocab') && units[n-1]) {
          action = 'vocab'; label = 'Vocabulary　Unit ' + n;
        } else continue;
        links.add('<button class="book-link" onclick="'+action+'('+(n-1)+')">'+esc(label)+'　›</button>');
      }
    }
    return [...links].join('');
  }
  function lessonHeader(id, isWorkbook) {
    const choices = [
      ['본문 읽기', 'reading', 'open', !isWorkbook],
      ['워크북 단어', 'comp', 'workbook', isWorkbook]
    ];
    return '<button class="minor" onclick="listR()">‹ 단원 목록</button><p>Into Reading myBook 3 / Lesson '+(id+1)+lessonDates('reading',id+1)+'</p><h1>'+esc(bookLessons[id].title)+'</h1>'+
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
    app.innerHTML = '<section class="panel book-reader">'+lessonHeader(id,true)+
      '<p class="book-hint">영어를 보고 뜻을 떠올린 뒤 단어를 눌러 확인해요.</p>'+pages+'</section>';
  }
  function open(id, offset) {
    const book = bookLessons[id];
    if (!book) return menu();
    const key = 'mybook-page-' + id;
    const pos = Math.max(0,Math.min(book.pages.length-1,Number(offset ?? localStorage.getItem(key) ?? (id === 2 ? 0 : 1)) || 0));
    localStorage.setItem(key,pos);
    shell('r',id,'mybook');
    const page = book.pages[pos];
    const wordButton = word => '<button class="book-word" data-word="'+esc(normalize(word))+'">'+esc(word)+'</button>';
    const body = page.en.split(/([A-Za-z]+(?:[’'-][A-Za-z]+)*)/).map((part,i)=>i%2 ? wordButton(part) : esc(part)).join('');
    const words = [...new Set(book.pages.flatMap(p=>(p.en.match(token)||[]).map(normalize)))].sort();
    const gloss = word => id === 5 && word === 'front' ? '전선 (찬 공기와 따뜻한 공기가 만나는 경계)' : bookGloss[word];
    const glossary = list => '<dl class="book-glossary">'+list.map(w=>'<div><dt>'+esc(w)+'</dt><dd>'+esc(gloss(normalize(w)))+'</dd></div>').join('')+'</dl>';
    app.innerHTML = '<section class="panel book-reader">'+lessonHeader(id,false)+
      '<label class="book-select">교재 쪽수 <select id="book-page">'+book.pages.map((_,i)=>'<option value="'+i+'" '+(i===pos?'selected':'')+'>'+(book.start+i)+'쪽</option>').join('')+'</select></label>'+
      '<p class="book-hint">궁금한 단어를 눌러 뜻을 확인해요.</p><div class="book-text" lang="en">'+body+'</div>'+
      '<details><summary>이 쪽 내용 살펴보기</summary><p>'+esc(page.ko)+'</p></details>'+
      '<div class="book-turn"><button '+(!pos?'disabled':'')+' onclick="myBook.open('+id+','+(pos-1)+')">‹ 이전 쪽</button><button '+(pos===book.pages.length-1?'disabled':'')+' onclick="myBook.open('+id+','+(pos+1)+')">다음 쪽 ›</button></div>'+
      '<h2>단원 핵심 단어</h2>'+glossary(book.keys)+'<details><summary>본문 전체 단어 ('+words.length+')</summary>'+glossary(words)+'</details></section>';
    document.querySelector('#book-page').onchange = e => open(id,Number(e.target.value));
    document.querySelector('.book-text').onclick = e => {
      const button = e.target.closest('[data-word]');
      if (!button) return;
      const word = button.dataset.word;
      const pageNumber = book.start + pos;
      const phrase = id === 5 && word === 'blue' && pageNumber === 140
        ? 'feeling blue는 마음이 울적하다는 뜻이에요.'
        : id === 5 && ['cats','dogs'].includes(word) && pageNumber === 141
        ? 'like cats and dogs는 이 문장에서 비가 억수같이 쏟아지는 모습을 나타내요.'
        : gloss(word);
      meaning(button.textContent,phrase);
    };
  }
  return {menu,open,workbook,entries};
})();
