const study = (() => {
  // Independent practice, with page references for finding evidence in the book.
  const comprehension = [
    [
      [19,'Rafael이 조립 세트를 받고 기뻐한 이유는 무엇일까요?','설명서를 잘 따라 할 수 있어서','이미 경주에서 이겨서','precise instructions 다음에 자신의 장점을 말해요.'],
      [21,'Maya가 바로 대답하지 않은 까닭은 무엇일까요?','새를 관찰하고 그리는 데 집중했어요.','연필을 잃어버렸어요.','intent와 sketching이 행동을 설명해요.'],
      [29,'다른 참가자들이 놀란 이유를 보여 주는 말은 무엇일까요?','into the air','finish line','다른 참가자들이 위를 본 장면과 연결해요.']
    ],
    [
      [42,'어린 Wilma의 몸 상태를 알려 주는 단서는 무엇일까요?','often sick','gold medal','자주 아팠다는 말로 어린 시절을 설명해요.'],
      [46,'relay는 어떤 경주일까요?','팀원이 이어서 달리는 경주','혼자 멀리 뛰는 경기','teammates라는 말이 단서예요.'],
      [47,'동메달을 딴 뒤 Wilma가 한 일은 무엇일까요?','새 목표를 세우고 계속 훈련했어요.','바로 운동을 그만뒀어요.','set goals 뒤에 이어지는 시간을 확인해요.']
    ],
    [
      [59,'두 학생은 어떤 글을 부탁받았나요?','지도자에 관한 의견 글','운동 경기 규칙','opinions는 자기 생각을 나타내요.'],
      [62,'John이 Abigail의 생각을 존중한 행동을 골라요.','결정할 때 조언을 받아들였어요.','혼자서만 결정했어요.','take her advice의 뜻을 생각해요.'],
      [68,'role model은 어떤 사람일까요?','행동을 본받고 싶은 사람','이름을 모르는 사람','다른 사람에게 보여 준 좋은 변화를 떠올려요.']
    ],
    [
      [78,'in charge of a group은 어떤 역할일까요?','모임을 책임져요.','모임을 떠나요.','사람들을 이끄는 역할을 설명해요.'],
      [79,'미국의 법을 만드는 사람들은 누구인가요?','members of Congress','scouts','make laws의 주어를 찾아요.'],
      [81,'시장이 함께 일하는 곳은 어디인가요?','city council','school newspaper','works with 뒤를 읽어 봐요.']
    ],
    [
      [107,'햇빛으로 따뜻해진 공기는 어떻게 움직이나요?','위로 올라가요.','땅속으로 들어가요.','rises가 방향을 알려 줘요.'],
      [112,'meteorologists가 하는 일은 무엇인가요?','날씨를 연구하고 예측해요.','바람을 멈춰요.','study와 predict를 나란히 읽어요.'],
      [121,'허리케인의 눈은 주변과 어떻게 다른가요?','바람이 약하거나 잔잔해요.','바람이 가장 강해요.','in the eye 다음에 나오는 calm이 단서예요.']
    ],
    [
      [134,'몸이 작아서 Cloudette가 할 수 있었던 일은 무엇일까요?','좁은 틈을 지나갈 수 있었어요.','혼자 커다란 폭풍을 일으켰어요.','tight spaces는 비좁은 곳이에요.'],
      [140,'feeling blue는 여기서 어떤 마음일까요?','자신이 필요 없는 것 같아 울적해요.','파란색이 되어 신나요.','139쪽에서 아무도 도움이 필요하지 않았던 일을 떠올려요.'],
      [144,'개구리에게 필요한 것을 짐작하게 하는 말은 무엇일까요?','a puddle of mud','a cold front','연못에 진흙 웅덩이만 남아 있었어요.'],
      [147,'Cloudette가 비를 내린 뒤 무엇이 달라졌나요?','웅덩이가 연못이 되었어요.','연못이 말라 버렸어요.','puddle에서 pond로 바뀌는 순서를 따라가요.'],
      [148,'exhausted, but happy에서 함께 느낀 감정은 무엇인가요?','지쳤지만 기뻐요.','겁나고 화가 나요.','힘을 다 썼지만 누군가를 도왔어요.']
    ],
    [
      [161,'사람들이 일기예보를 확인하는 이유는 무엇일까요?','날씨에 맞게 하루를 계획하려고','날씨를 바꾸려고','plan their days를 찾아요.'],
      [162,'번개가 칠 때 눈으로 확인하는 것은 무엇일까요?','flash','rumble','빛과 소리를 구분해요.'],
      [163,'천둥소리가 들리면 어느 곳이 더 안전할까요?','건물 안','탁 트인 들판','indoors가 가리키는 장소를 떠올려요.'],
      [165,'눈보라가 지난 뒤 길을 치우는 데 쓰는 것은 무엇일까요?','snowplows','sand clouds','clear the roads 앞에서 주어를 찾아요.'],
      [167,'모래 폭풍이 불 때 창문은 어떻게 해야 할까요?','닫아요.','활짝 열어요.','windows shut은 창문을 닫은 상태예요.']
    ],
    [
      [178,'dot을 여러 번 소리 내어 읽으면 무엇이 떠오르나요?','유리창을 두드리는 빗방울','고요한 밤하늘','짧게 되풀이되는 소리에 귀를 기울여요.'],
      [179,'어떤 단어가 미끄러지는 움직임을 나타내나요?','glide','puddle','장소를 나타내는 명사와 움직임을 나타내는 동사를 비교해요.'],
      [180,'유리와 구름의 공통점은 무엇일까요?','무언가를 덮어요.','모두 창문을 깨요.','covers와 cover가 반복돼요.'],
      [181,'시의 화자가 잠들면 무엇이 화자를 덮나요?','blankets','windows','me를 덮는 주어를 찾아요.'],
      [182,'Cloud Dragons에서 질문에 대한 답이 달라지는 이유는 무엇일까요?','구름에서 여러 모습을 상상해요.','하늘을 보지 못해요.','용과 작은 말의 움직임을 비교해요.']
    ]
  ];
  const novels = [
    ['Chapter 1–2','The Big Bulletin Board / Being Flat','1–22',
      '1~7쪽에서 밤사이 달라진 점을 찾아요. 8~22쪽에서는 그 변화 덕분에 가능해진 일과 불편해진 일을 하나씩 짚어요.',
      'get used to|익숙해지다,jealous|질투하는,remark|한마디 말,lower|아래로 내리다,pretend|~인 척하다,hasty|성급한,envelope|봉투,overheat|몹시 흥분하다,valuable|귀중한,fragile|깨지기 쉬운',
      ['Stanley의 몸이 납작해진 원인은 무엇인가요?','커다란 게시판이 떨어졌어요.','연줄에 걸렸어요.','첫 장에서 형제가 잠든 방을 살펴봐요.'],
      ['봉투에 들어갈 수 있는 이유를 설명하는 특징은 무엇인가요?','몸이 아주 얇아요.','몸이 아주 뜨거워요.','물건의 두께와 봉투 입구를 비교해요.']],
    ['Chapter 3','Stanley the Kite','23–37',
      '처음 놀이를 시작할 때와 줄을 놓친 뒤의 마음을 비교해요. Arthur가 사과하기 전까지의 일을 순서대로 말해 봐요.',
      'jostle|밀치다,parcel|소포,manage|관리하다,gust|갑자기 부는 강한 바람,soar|높이 날아오르다,swoop|휙 내려오다,be stuck in|~에 끼어 꼼짝 못 하다,realize|깨닫다,climb up|기어오르다,apologize|사과하다',
      ['Stanley가 연처럼 떠오르는 데 도움이 된 것은 무엇인가요?','바람','박물관 조명','gust가 나오는 장면을 확인해요.'],
      ['Stanley가 나무에 걸린 뒤 필요한 행동은 무엇일까요?','위로 올라가 구해 주기','더 높이 날려 보내기','36~37쪽에서 climb up을 찾아요.']],
    ['Chapter 4','The Museum Thieves','38–59',
      '박물관에서 사라진 물건과 Stanley가 세운 계획을 구분해요. 그림처럼 보이려면 어떤 준비가 필요했는지 찾아요.',
      'ordinarily|보통은,permission|허락,disguise|변장하다,ringlets|고리 모양 곱슬머리,fierce|사나운,creaking|삐걱거리는 소리,suspect|의심하다,frighten|겁주다,be supposed to|~하기로 되어 있다,lead away|데리고 가다',
      ['Stanley가 변장한 목적은 무엇인가요?','도둑에게 들키지 않고 지켜보려고','연처럼 날려고','도둑의 눈에 그림처럼 보이는 것이 중요했어요.'],
      ['누군가 다가오는지 귀로 알아차릴 수 있는 단서는 무엇일까요?','creaking','ringlets','소리를 나타내는 명사를 찾아요.']],
    ['Chapter 5','Arthur’s Good Idea','60–72',
      'Stanley가 어떤 점을 힘들어하는지 읽고 Arthur의 해결 방법을 찾아요. 독서 보고서에는 가장 기억에 남은 장면과 그 이유를 자기 말로 정리해요.',
      'rummage|뒤지며 찾다,escape|빠져나가다,wiggle|꼼지락거리다,burst|터지다,swell|부풀다,stride|큰 걸음,ought to|~해야 한다,occasion|특별한 날,toast|건배,cleverness|기발한 생각을 해내는 능력',
      ['Arthur가 형을 돕는 데 사용한 도구는 무엇인가요?','공기 펌프','그림 액자','공기를 넣었을 때 일어나는 변화를 떠올려요.'],
      ['마지막 장면에서 toast는 어떤 뜻인가요?','기쁜 일을 축하하는 건배','구운 빵','가족이 무엇을 축하하는지 찾아요.']]
  ];
  const lessons = {};
  comprehension.forEach((questions,i) => {
    const range = ['','','','','62~66','75~79','88~92','102~106'][i];
    lessons['reading'+i] = {
      title:bookLessons[i].title, section:'r', back:'myBook.workbook('+i+')',
      subtitle:'Lesson '+(i+1)+(range?' / 독해 워크북 '+range+'쪽 대비':' / 본문 독해'),
      guide:'먼저 스스로 고른 뒤 본문에서 근거를 찾아보세요. 실제 워크북 문제는 책에 풀어요.',
      questions:questions.map(([page,...q]) => ({page,lesson:i,q}))
    };
  });
  novels.forEach(([chapter,name,range,guide,terms,...questions],i) => {
    const first = 19+i*4;
    const words = terms.split(',').map(term=>term.split('|'));
    lessons['novel'+i] = {
      section:'r',back:'stanley.open('+i+',true)',title:name,guide,words,
      subtitle:'Flat Stanley / '+chapter+' / 원서 '+range+'쪽 / Novel Workbook '+first+'~'+(first+3)+'쪽',
      questions:questions.map(q=>({q}))
    };
  });
  const practice = [
    ['52~53','Unit 7A & 7B','빈칸 앞뒤에서 사물인지 행동인지 먼저 판단해요. 실제 책에서는 시제와 복수형도 확인해요.'],
    ['54~55','Unit 7 Review','보기에서 뜻이 맞는 말을 찾고, 처음부터 다시 읽어 문맥을 확인해요.'],
    ['56, 58','Unit 7 Writing Practice','plant와 safe는 품사에 따라 뜻이 달라져요. 15일 숙제는 실물 책의 D 칸에 뜻만 쓰고 질문에는 답하지 않아요.'],
    ['56~59','Unit 7 Final Review','56쪽과 58쪽에서 미완성인 부분을 먼저 마쳐요. 57쪽과 59쪽은 다시 쓰기를 생략해요.']
  ];
  practice.forEach(([pages,title,guide],i)=>{
    const words = units[6].words.map(w=>[w.en,w.ko]);
    const questions = () => units[6].words.map((w,index)=>{
      const blank = w.example.replace(new RegExp('\\b'+w.en+'\\b','i'),'_____');
      if (i===2 || (i===3 && index%2===0)) {
        const other = shuffled(words.filter(([en])=>en!==w.en)).slice(0,2);
        return {q:[w.en,w.ko,...other.map(([,ko])=>ko),w.why],translation:w.ko};
      }
      const prompt = (i===0 || i===3) && blank!==w.example ? blank : w.clue;
      return {q:[prompt,w.en,...shuffled(words.filter(([en])=>en!==w.en)).slice(0,2).map(([en])=>en),w.why],translation:prompt===blank?w.translation:w.clueKo};
    });
    const extra = i>=2 ? [
        ['a safe place에서 safe는 어떤 뜻인가요?','안전한','금고','place를 꾸미는 형용사예요.'],
        ['open the safe에서 safe는 어떤 뜻인가요?','금고','안전한','열 수 있는 물건을 가리켜요.'],
        ['plant bulbs에서 plant는 어떤 뜻인가요?','심다','식물','구근을 땅에 넣는 행동이에요.'],
        ['a tiny plant에서 plant는 어떤 뜻인가요?','식물','심다','tiny가 꾸미는 명사예요.']
      ].map(q=>({q})) : [];
    lessons['vocab'+i]={section:'v',back:"study.menu('vocabwb')",title,guide,words,questions:()=>questions().concat(extra),subtitle:'Vocabulary Workshop Workbook / '+pages+'쪽'};
  });
  const workbookPages = [[4,12],[8,16],[20,28],[24,32],[36,44],[40,48],[52,56]];
  workbookPages.slice(0,6).forEach(([first,writing],i)=>{
    const words = units[i].words;
    lessons['workshop'+i] = {
      section:'v',back:"study.menu('vocabwb')",title:'Unit '+(i+1),
      subtitle:'Vocabulary Workshop Workbook / '+first+'~'+(first+3)+'쪽, '+writing+'~'+(writing+3)+'쪽',
      guide:'A와 B의 단어를 빈칸에 넣고 뜻을 복습해요. 쓰기 연습은 책에서 품사를 확인하고 자기 문장을 만들어 보세요.',
      words:words.map(w=>[w.en,w.ko]),
      questions:()=>words.flatMap(w=>{
        const others=shuffled(words.filter(x=>x!==w)).slice(0,2);
        const blank=w.example.replace(new RegExp('\\b'+w.en+'\\b','i'),'_____');
        return [
          {q:[blank,w.en,...others.map(x=>x.en),w.why],translation:w.translation},
          {q:[w.clue,w.en,...others.map(x=>x.en),w.why],translation:w.clueKo}
        ];
      })
    };
  });
  grammarLessons.forEach((lesson,i)=>{
    const first=4+i*2;
    lessons['grammarwb'+i]={
      section:'g',back:"study.menu('grammarwb')",title:grammarTitles[i],
      subtitle:'Grammar Now 1 Workbook / Unit '+(i+1)+' / '+first+'~'+(first+1)+'쪽',
      guide:lesson.rule,
      questions:()=>lesson.scenes.map(scene=>{
        const others=shuffled(lesson.scenes.filter(x=>x.en!==scene.en)).slice(0,2);
        return {q:[scene.ko,scene.en,...others.map(x=>x.en),scene.why]};
      })
    };
  });
  function link(key,label) {
    return '<button class="book-link" onclick="study.open(&quot;'+key+'&quot;)">'+esc(label)+'　›</button>';
  }
  const books = [
    ['reading','Lesson 1–8','listR()'],['comp','Into Reading / Lesson 1–8','myBook.menu(true)'],
    ['vocab','Unit 1–14','listV()'],['vocabwb','Volume 1 / Unit 1–7'],
    ['grammar','Unit 1–20','listGrammar()'],['grammarwb','Unit 1–20'],
    ['novel','Chapter 1–5'],['novelwb','Flat Stanley / Unit 1–4']
  ];
  function shelf(){
    return '<div class="cards shelf">'+books.map(([id,range,action])=>
      '<button class="card" data-book="'+id+'" onclick="'+(action || "study.menu('"+id+"')")+'">'+
      '<img class="book-cover" src="./covers/'+id+'.webp" alt=""><span><strong>'+esc(course.bookTitle(id)).replace('Grammar Now 1','Grammar Now&nbsp;1').replace('Vocabulary Workshop','Vocabulary&nbsp;Workshop')+
      '</strong><small>'+range+'</small></span><span aria-hidden="true">›</span></button>'
    ).join('')+'</div>';
  }
  function library(){
    shell('books');
    app.innerHTML='<section class="sectiontitle"><h1>교재별 예습</h1></section>'+shelf();
  }
  function menu(id){
    const section={vocabwb:'v',grammarwb:'g',novel:'r',novelwb:'r'}[id];
    if (!section) return home();
    shell(section,id,'book-list');
    let body='';
    if (id==='vocabwb') {
      body='<p class="book-hint">Volume 1 / 실물 워크북을 펴고 연습해요.</p>';
      workbookPages.forEach(([first,writing],i)=>{
        if (i===6) {
          body+='<h2 id="workshop-seven">Unit 7'+lessonDates('vocab',7)+'</h2>'+
            practice.map(([pages,name],j)=>link('vocab'+j,name+' ('+pages+'쪽)')).join('');
        } else {
          body+=link('workshop'+i,'Unit '+(i+1)+'　'+first+'–'+(first+3)+'쪽, '+writing+'–'+(writing+3)+'쪽');
        }
      });
      body+='<button class="minor" onclick="listV()">Level Purple 본책 보기</button>';
    } else if (id==='grammarwb') {
      body=grammarTitles.map((title,i)=>'<button class="book-choice" onclick="study.open(&quot;grammarwb'+i+'&quot;)"><small>Unit '+(i+1)+lessonDates('grammar',i+1)+'</small><strong>'+esc(title)+'</strong><span>'+(4+2*i)+'–'+(5+2*i)+'쪽</span></button>').join('');
    } else {
      body=novels.map(([chapter,name,range],i)=>{
        const first=19+i*4;
        const date=lessonDates('novel',i+1);
        const book=id==='novel';
        return '<button class="book-choice" onclick="stanley.open('+i+','+(!book)+')"><small>'+(book?chapter:'Unit '+(i+1))+date+'</small><strong>'+esc(name)+'</strong><span>'+(book?range:first+'–'+(first+3))+'쪽　›</span></button>';
      }).join('');
    }
    app.innerHTML='<section class="panel book-menu"><button class="minor" onclick="study.library()">‹ 교재별 예습</button><h1>'+esc(course.bookTitle(id)).replace('Grammar Now 1','Grammar Now&nbsp;1').replace('Vocabulary Workshop','Vocabulary&nbsp;Workshop')+'</h1>'+body+'</section>';
  }
  function dateLinks(day){
    const schedule = {
      8:['reading5'],10:['reading5','vocab0'],15:['reading5','reading6','vocab1','vocab2'],
      17:['reading6'],22:['reading6','reading7','novel0'],24:['reading7','novel0','novel1'],
      29:['reading7','novel1','novel2'],31:['novel2','novel3','vocab3']
    };
    const keys=schedule[day];
    if (!keys) return '';
    const reviews={15:'reading5',22:'reading6',24:'novel0',29:'novel1',31:'novel2'};
    return '<details class="workshop-list"><summary>워크북과 소설 연습</summary>'+keys.map(key=>{
      const lesson=lessons[key];
      const label=key.startsWith('novel')?'Flat Stanley '+novels[Number(key.at(-1))][0]:lesson.subtitle;
      return link(key,(reviews[day]===key?'퀴즈 준비 / ':'')+label);
    }).join('')+'</details>';
  }
  function open(key) {
    const lesson=lessons[key];
    if (!lesson) return home();
    shell(lesson.section,key,'study');
    const progress=state.study ||= {};
    const tasks=typeof lesson.questions === 'function' ? lesson.questions() : lesson.questions.slice();
    if (key.startsWith('novel')) {
      for (const [en,ko] of lesson.words) {
        const other=shuffled(lesson.words.filter(([word])=>word!==en)).slice(0,2);
        tasks.push({q:[en,ko,...other.map(([,meaning])=>meaning),en+'의 뜻은 '+ko+'예요.']});
      }
    }
    // Keep the same word sequence when returning from a book or reopening the app.
    const orders = state.studyOrder ||= {};
    function newOrder() {
      const indexes = tasks.map((_,i)=>i);
      if (key.startsWith('reading')) return indexes;
      const fixed = key.startsWith('novel') ? 2 : 0;
      return indexes.slice(0,fixed).concat(shuffled(indexes.slice(fixed)));
    }
    if (orders[key]?.length !== tasks.length) orders[key]=newOrder();
    const panel=document.createElement('section');
    panel.className='panel book-reader';
    panel.innerHTML='<button class="minor" onclick="'+lesson.back+'">‹ '+(key.startsWith('reading')?'워크북 단어':key.startsWith('novel')?'워크북 읽기':'교재 목록')+'</button><p class="book-hint">'+esc(lesson.subtitle)+'</p><h1>'+esc(lesson.title)+'</h1><p>'+esc(lesson.guide)+'</p>';
    if (lesson.words) {
      panel.insertAdjacentHTML('beforeend','<details><summary>단어 살펴보기 ('+lesson.words.length+')</summary><dl class="book-glossary">'+lesson.words.map(([en,ko])=>'<div><dt>'+esc(en)+'</dt><dd>'+esc(ko)+'</dd></div>').join('')+'</dl></details>');
    }
    const area=document.createElement('div');
    panel.append(area);
    app.replaceChildren(panel);
    function render(){
      const pos=progress[key] || 0;
      locked=false;
      popup=[];
      if (pos>=tasks.length) {
        area.innerHTML='<h2>연습 완료</h2><p>'+tasks.length+'문제를 모두 풀었어요.</p><button class="primary">다시 연습하기</button>';
        area.querySelector('button').onclick=()=>{progress[key]=0;orders[key]=newOrder();save();render();};
        return;
      }
      const {q,page,lesson:book,translation}=tasks[orders[key][pos]];
      const [prompt,correct,...rest]=q;
      const why=rest.pop();
      const options=shuffled([correct,...rest]);
      area.innerHTML=bar(pos,tasks.length)+'<small>연습 문제 '+(pos+1)+' / '+tasks.length+'</small><h2>'+esc(prompt)+'</h2>'+
        (page?'<button class="minor" onclick="myBook.open('+book+','+(page-bookLessons[book].start)+')">본문 '+page+'쪽에서 찾기</button>':'')+
        (translation?'<button class="minor" id="study-listen">영어 듣기</button>':'')+
        '<div id="answers"></div><div id="fb" aria-live="polite"></div>';
      if (translation) area.querySelector('#study-listen').onclick=()=>speak(prompt.replace('_____','...'),'en-US');
      quizOptions(options.map(value=>[value]),options.indexOf(correct),why,()=>{
        progress[key]=pos+1;
        save();
        render();
        area.scrollIntoView({block:'nearest'});
      },()=>{},translation?[prompt,translation]:null);
    }
    render();
  }
  function novelInfo(i){
    const [chapter,name,range,guide]=novels[i];
    return {chapter,name,range,guide,words:lessons['novel'+i].words};
  }
  return {open,link,dateLinks,shelf,menu,library,novelInfo};
})();
