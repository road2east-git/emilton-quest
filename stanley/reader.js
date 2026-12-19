const stanley = (() => {
  const starts = [1,23,38,60];
  const ends = [22,37,59,72];
  const illustrationKeys = {
    5:'examined doctor',6:'measurements tall wide',9:'door slide crack',12:'lace shaft ring',
    15:'ring grating',19:'envelope fit',20:'mailed envelope',24:'parcel carrying',
    29:'soaked rain',30:'piled volumes',39:'elevator gloomy',45:'painting violin couch',
    48:'disguise wig frame',57:'shouted thieves',61:'famous pointed',65:'tears friends',
    68:'pump buttons burst'
  };
  const context = {
    2:{lay:'가로놓여 있었다'},7:{foot:'피트 (길이 단위)',take:'치수를 재다'},
    8:{used:'got used to는 ~에 익숙해졌다',got:'~하게 되었다'},
    13:{ran:'길게 이어져 있었다'},18:{room:'남는 공간',fit:'크기가 꼭 맞았다'},
    21:{fit:'통과할 수 있게 맞다'},22:{age:'시대'},25:{mind:'꺼리다, 싫어하다'},
    33:{manage:'능숙하게 해내다, 몸을 조절하다'},34:{against:'~을 배경으로',figure:'figure eights는 8자 모양'},
    35:{left:'남겨 두었다',grew:'점점 ~해졌다'},37:{cross:'화가 난, 심통이 난'},
    40:{paper:'신문'},42:{park:'주차하다'},43:{lines:'선들, 빛줄기'},
    46:{disguise:'변장, 변장할 옷'},47:{disguise:'변장, 변장할 옷',pointed:'끝이 뾰족한'},
    48:{disguise:'변장, 변장할 옷'},49:{disguise:'변장, 변장할 옷',fit:'꼭 맞는 크기'},
    50:{left:'남겨진'},53:{held:'held very still은 꼼짝하지 않고 있었다'},
    58:{rest:'휴식'},59:{led:'led away는 끌려갔다는 뜻이에요'},
    62:{mind:'신경 쓰다, 마음에 걸리다'},64:{dried:'닦았다'},67:{pump:'공기 펌프, 공기를 넣다'},
    69:{working:'효과가 있는, 잘되는'},70:{match:'크기나 모양이 같아지다',used:'used to be는 예전에 그랬다'},
    71:{blew:'blew him up은 공기를 넣어 부풀렸다는 뜻이에요'}
  };
  function renderText(page,container,glossary) {
    const data=stanleyText[page];
    const keys=data ? data.keys : illustrationKeys[page].split(' ');
    const lookup=word=>{
      const key=word.toLowerCase().replaceAll('’',"'");
      return context[page]?.[key] || novelGloss[key] || stanleyGloss[key] || bookGloss[key];
    };
    if (data) {
      const parts=data.en.split(/([A-Za-z]+(?:[’'-][A-Za-z]+)*)/);
      container.innerHTML='<div class="book-text" lang="en">'+parts.map((part,i)=>
        i%2 ? '<button class="book-word">'+esc(part)+'</button>' : esc(part)
      ).join('')+'</div>';
    } else {
      container.innerHTML='<img class="novel-art" src="./stanley/'+page+'.webp" alt="Flat Stanley '+page+'쪽 삽화">';
    }
    glossary.innerHTML='<h2>'+page+'쪽 '+(data?'핵심 단어':'그림과 관련된 단어')+'</h2><dl class="book-glossary">'+
      keys.map(word=>'<div><dt><button lang="en" class="book-word">'+esc(word)+'</button></dt><dd>'+esc(lookup(word))+'</dd></div>').join('')+'</dl>';
    container.onclick=glossary.onclick=e=>{
      const button=e.target.closest('.book-word');
      if (!button) return;
      const word=button.textContent,ko=lookup(word);
      notebook.collect(word,ko,'novel',page);
      meaning(word,ko);
    };
  }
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
      '<div class="scan-tools"><strong aria-live="polite"></strong>'+(workbook?'<button class="minor" id="mark-words" aria-pressed="false">단어 표시</button><button class="minor" id="zoom-page">확대</button>':'<small>단어를 누르면 뜻이 보여요.</small>')+'</div>'+
      (workbook?'<div class="scan-window"><div class="scan-sheet"></div></div>':'<div class="novel-page"></div>')+
      '<div class="book-turn"><button id="page-back">‹ 이전 쪽</button><button id="page-next">다음 쪽 ›</button></div>'+
      (workbook?'<p class="book-hint">좌우로 밀어 쪽을 넘겨요. 단어 표시를 켜면 뜻을 볼 수 있는 낱말이 보여요.</p>':'<div id="novel-keys"></div>')+
      (workbook?'<p>숙제는 실물 워크북에 직접 풀어요.</p>':'<p>'+esc(info.guide)+'</p>')+
      study.link('novel'+unit,'Unit '+(unit+1)+' 단어와 독해 연습')+
      '<details><summary>워크북 핵심 단어 10개</summary><dl class="book-glossary">'+info.words.map(([en,ko])=>'<div><dt>'+esc(en)+'</dt><dd>'+esc(ko)+'</dd></div>').join('')+'</dl></details></section>';
    app.querySelector('#novel-list').onclick=()=>study.menu(book);
    const strip=app.querySelector('.page-strip');
    const viewport=app.querySelector('.scan-window, .novel-page');
    const sheet=app.querySelector('.scan-sheet');
    const zoom=app.querySelector('#zoom-page');
    const marks=app.querySelector('#mark-words');
    if (workbook) marks.onclick=()=>marks.setAttribute('aria-pressed',String(sheet.classList.toggle('marked')));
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
    if (workbook) zoom.onclick=()=>magnify(!viewport.classList.contains('magnified'));
    function turn(n) {
      if (n<first || n>last) return;
      page=n;
      localStorage.setItem(key,page);
      const selected=strip.children[page-first];
      strip.querySelector('[aria-current]')?.removeAttribute('aria-current');
      selected.setAttribute('aria-current','page');
      strip.scrollLeft=selected.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2;
      back.disabled=page===1 || (workbook && page===19);
      next.disabled=page===(workbook?34:72);
      app.querySelector('.scan-tools strong').textContent=(workbook?'워크북 ':'Ch. '+(unit===0 && page<8?1:unit+2)+' / ')+page+'쪽';
      if (!workbook) {
        renderText(page,viewport,app.querySelector('#novel-keys'));
        return;
      }
      const number=page+100;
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
      if (target>=first && target<=last) {
        turn(target);
        if (strip.getBoundingClientRect().top<0) strip.scrollIntoView({block:'start'});
        return;
      }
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
