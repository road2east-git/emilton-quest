const whLesson = (() => {
  const words = [
    ['What','무엇','🏷️','빈 이름표에 무엇을 쓸까?','What is your name?','이름이 뭐니?','My name is Mina.','이름표의 빈칸에 들어갈 내용을 물어요.'],
    ['When','언제','⏰','일어난 순간의 시계를 봐요.','When did you get up?','언제 일어났니?','At seven.','몇 시인지, 어느 날인지 시간으로 답해요.'],
    ['Where','어디','📍','지도에 손가락으로 콕 찍어요.','Where is my bag?','내 가방은 어디에 있니?','Under the chair.','가방을 찾을 수 있는 장소를 말해요.'],
    ['Why','왜','🌧️ ☂️','우산을 편 까닭을 떠올려요.','Why do you have an umbrella?','왜 우산을 가지고 있니?','Because it is raining.','왜 그랬는지 이유를 말해요. Because는 이유를 알려 주는 말이에요.'],
    ['Who','누구','👤','문을 두드린 사람의 얼굴을 떠올려요.','Who is at the door?','문 앞에 누가 있니?','My sister.','사람의 이름이나 나와 어떤 사이인지 말해요.'],
    ['Which','어느 것','🔴 🔵','두 공 중 하나를 콕 골라요.','Which ball do you want?','어느 공을 원하니?','The blue one.','눈앞에 놓인 선택지 중 하나를 골라요.'],
    ['How','어떻게','🚶 🚌','학교까지 가는 모습을 몸으로 보여 줘요.','How do you get to school?','학교에 어떻게 가니?','By bus.','이 질문에서는 걸어가는지 버스를 타는지 방법을 말해요.']
  ];
  function open() {
    shell('g',null,'wh');
    app.innerHTML='<section class="panel"><button class="minor" onclick="listGrammar()">‹ Grammar Now 1</button><p>별첨 단원</p><h1>의문사 7개</h1><div class="wh-tabs" aria-label="학습할 의문사"></div><article id="wh-card"></article><h2>영어와 뜻 연결하기</h2><p>영어에서 뜻까지 선을 그어 보세요. 양쪽을 차례로 눌러도 돼요.</p><div id="wh-board"></div><p id="wh-feedback" role="status"></p><button class="minor" id="wh-replay">다시 섞어 연습하기</button></section>';
    const tabs = app.querySelector('.wh-tabs');
    words.forEach(([word],i)=>{
      const btn=document.createElement('button');
      btn.className='minor';btn.textContent=word;btn.onclick=()=>card(i);tabs.append(btn);
    });
    function card(i){
      const [word,ko,icon,hint,example,translation,answer,explain]=words[i];
      [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
      document.querySelector('#wh-card').innerHTML='<span aria-hidden="true">'+icon+'</span><h2>'+word+'　'+ko+'</h2><p>'+hint+'</p><strong lang="en">'+example+'</strong><p>'+translation+'</p><b lang="en">'+answer+'</b><p>'+explain+'</p>';
    }
    card(0);
    document.querySelector('#wh-replay').onclick=round;
    round();
  }
  function round() {
    const board=document.querySelector('#wh-board'), feedback=document.querySelector('#wh-feedback');
    const ids=words.map((_,i)=>i), left=shuffled(ids), right=shuffled(ids);
    if(left.every((id,i)=>right[i]===id))right.push(right.shift());
    const column=(order,side)=>'<div class="wh-col">'+order.map(i=>'<button data-side="'+side+'" data-id="'+i+'">'+words[i][side==='left'?0:1]+'</button>').join('')+'</div>';
    board.innerHTML=column(left,'left')+'<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>'+column(right,'right');
    const svg=board.querySelector('svg');
    let selected=null, count=0, origin=null;
    feedback.textContent='0 / 7 연결';
    function choose(b) {
      if(!b || b.disabled)return;
      if(selected && selected.dataset.side!==b.dataset.side) {
        if(selected.dataset.id!==b.dataset.id){
          feedback.textContent='다시 생각해 봐요. '+words[Number((selected.dataset.side==='left'?selected:b).dataset.id)][3];
        } else {
          const id=Number(b.dataset.id),line=document.createElementNS('http://www.w3.org/2000/svg','line');
          for(const [attr,v] of Object.entries({x1:0,x2:100,y1:(left.indexOf(id)+.5)*100/7,y2:(right.indexOf(id)+.5)*100/7}))line.setAttribute(attr,v);
          svg.append(line);b.disabled=selected.disabled=true;count++;
          feedback.textContent=words[id][0]+' = '+words[id][1]+'! '+count+' / 7 연결'+(count===7?' 완료. 다시 섞어서 도전해 보세요.':'');
        }
        selected.removeAttribute('aria-pressed');selected=null;return;
      }
      selected?.removeAttribute('aria-pressed');selected=b;b.setAttribute('aria-pressed','true');
    }
    board.onclick=e=>choose(e.target.closest('button'));
    board.onpointerdown=e=>{origin=e.target.closest('button:not(:disabled)')};
    board.onpointercancel=()=>{origin=null};
    board.onpointerup=e=>{
      const end=document.elementFromPoint(e.clientX,e.clientY)?.closest('#wh-board button:not(:disabled)');
      if(origin && end && origin.dataset.side!==end.dataset.side){
        selected?.removeAttribute('aria-pressed');selected=null;choose(origin);choose(end);
        // A touch drag may also synthesize a click on its starting button.
        board.onclick=()=>{};setTimeout(()=>{board.onclick=ev=>choose(ev.target.closest('button'))},0);
      }
      origin=null;
    };
  }
  return {open};
})();
