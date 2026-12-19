const stanley = (() => {
  const starts = [1,23,38,60];
  const ends = [22,37,59,72];
  function restore(item) {
    open(item % 4, item >= 4);
  }
  function open(unit, workbook=false) {
    if (!Number.isInteger(unit) || unit<0 || unit>3) return study.menu('novel');
    const book = workbook ? 'novelwb' : 'novel';
    const info = study.novelInfo(unit);
    const first = workbook ? 19+unit*4 : starts[unit];
    const last = workbook ? first+3 : ends[unit];
    const key = 'stanley-'+book+'-'+unit;
    const saved = Number(localStorage.getItem(key));
    let page = saved>=first && saved<=last ? saved : first;
    shell('r',unit+(workbook?4:0),'stanley');
    const title = workbook ? 'Unit '+(unit+1) : info.chapter;
    app.innerHTML = '<section class="panel book-reader stanley-reader">'+
      '<button class="minor" id="novel-list">‹ 단원 목록</button><p class="book-hint">Flat Stanley / '+title+lessonDates('novel',unit+1)+'</p>'+
      '<h1>'+esc(info.name)+'</h1><div class="reading-modes">'+
      '<button aria-pressed="'+(!workbook)+'" onclick="stanley.open('+unit+')"><img src="./covers/novel.webp" alt="">원서 읽기</button>'+
      '<button aria-pressed="'+workbook+'" onclick="stanley.open('+unit+',true)"><img src="./covers/novelwb.webp" alt="">워크북 읽기</button></div>'+
      '<div class="page-strip" role="group" aria-label="교재 쪽수"></div>'+
      '<div class="scan-tools"><strong aria-live="polite"></strong><button class="minor" id="mark-words" aria-pressed="false">단어 표시</button><button class="minor" id="zoom-page">확대</button></div>'+
      '<div class="scan-window"><div class="scan-sheet"></div></div>'+
      '<div class="book-turn"><button id="page-back">‹ 이전 쪽</button><button id="page-next">다음 쪽 ›</button></div>'+
      '<p class="book-hint">좌우로 밀어 쪽을 넘겨요. 단어 표시를 켜면 뜻을 볼 수 있는 낱말이 보여요.</p>'+
      (workbook?'<p>숙제는 실물 워크북에 직접 풀어요.</p>':'<p>'+esc(info.guide)+'</p>')+
      study.link('novel'+unit,'Unit '+(unit+1)+' 단어와 독해 연습')+
      '<details><summary>워크북 핵심 단어 10개</summary><dl class="book-glossary">'+info.words.map(([en,ko])=>'<div><dt>'+esc(en)+'</dt><dd>'+esc(ko)+'</dd></div>').join('')+'</dl></details></section>';
    app.querySelector('#novel-list').onclick=()=>study.menu(book);
    const strip=app.querySelector('.page-strip');
    const viewport=app.querySelector('.scan-window');
    const sheet=app.querySelector('.scan-sheet');
    const zoom=app.querySelector('#zoom-page');
    const marks=app.querySelector('#mark-words');
    marks.onclick=()=>marks.setAttribute('aria-pressed',String(sheet.classList.toggle('marked')));
    const back=app.querySelector('#page-back'), next=app.querySelector('#page-next');
    for (let n=first;n<=last;n++) {
      const button=document.createElement('button');
      button.textContent=n;
      button.setAttribute('aria-label',n+'쪽');
      button.onclick=()=>turn(n);
      strip.append(button);
    }
    function magnify(on) {
      viewport.classList.toggle('magnified',on);
      zoom.textContent=on?'축소':'확대';
      zoom.setAttribute('aria-pressed',String(on));
      viewport.scrollTo(0,0);
    }
    zoom.onclick=()=>magnify(!viewport.classList.contains('magnified'));
    function turn(n) {
      if (n<first || n>last) return;
      page=n;
      localStorage.setItem(key,page);
      const number=workbook ? page+100 : page;
      const selected=strip.children[page-first];
      strip.querySelector('[aria-current]')?.removeAttribute('aria-current');
      selected.setAttribute('aria-current','page');
      strip.scrollLeft=selected.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2;
      back.disabled=page===1 || (workbook && page===19);
      next.disabled=page===(workbook?34:72);
      app.querySelector('.scan-tools strong').textContent=(workbook?'워크북 ':'Ch. '+(unit===0 && page<8?1:unit+2)+' / ')+page+'쪽';
      magnify(false);
      const img=new Image();
      img.alt=course.bookTitle(book)+' '+page+'쪽';
      img.src='./stanley/'+number+'.webp';
      sheet.replaceChildren(img);
      for (const [word,x,y,right,bottom] of stanleyBoxes[number]) {
        const hit=document.createElement('button');
        hit.className='scan-word';
        hit.setAttribute('aria-label',word);
        hit.style.cssText='left:'+x/10+'%;top:'+y/10+'%;width:'+(right-x)/10+'%;height:'+(bottom-y)/10+'%';
        hit.onclick=()=>{
          const en=word.toLowerCase();
          const ko=stanleyGloss[en] || bookGloss[en];
          notebook.collect(word,ko,book,page);
          meaning(word,ko);
        };
        sheet.append(hit);
      }
    }
    function move(delta) {
      const target=page+delta;
      if (target>=first && target<=last) return turn(target);
      const adjacent=unit+delta;
      if (adjacent<0 || adjacent>3) return;
      localStorage.setItem('stanley-'+book+'-'+adjacent,target);
      open(adjacent,workbook);
    }
    back.onclick=()=>move(-1);
    next.onclick=()=>move(1);
    let origin;
    viewport.ontouchstart=e=>{
      origin=e.touches.length===1 && !viewport.classList.contains('magnified') ? e.touches[0] : null;
    };
    viewport.ontouchcancel=()=>{origin=null;};
    viewport.addEventListener('touchend',e=>{
      if (!origin) return;
      const dx=e.changedTouches[0].clientX-origin.clientX;
      const dy=e.changedTouches[0].clientY-origin.clientY;
      origin=null;
      if (Math.abs(dx)<45 || Math.abs(dx)<Math.abs(dy)*1.5) return;
      e.preventDefault();
      move(dx<0?1:-1);
    },{passive:false});
    turn(page);
  }
  return {open,restore};
})();
