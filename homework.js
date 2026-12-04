const homework = (() => {
  const key='egg-island-homework-v1';
  const load=()=>JSON.parse(localStorage.getItem(key)||'{"local":{},"pending":{},"remote":{},"viewer":""}');
  let data=load(), busy=false, timer, msg='', verified=false;
  const persist=()=>localStorage.setItem(key,JSON.stringify(data));
  const parent=()=>!!data.viewer;
  const code=()=>data.viewer||sheetSync.childCode();
  const done=(k,initial=false)=>(parent()?data.remote[k]:data.pending[k]||data.local[k])?.done??!!initial;
  const status=()=>msg||(parent()?'부모용 · 조회 중':code()?'자녀 기기 · 연결 확인 중':'이 기기에 저장 중 · 공유하려면 연결하세요');
  function refresh(){course.refresh()}
  function queue(ms=300){clearTimeout(timer);timer=setTimeout(sync,ms)}
  async function sync(){
    const token=code(), viewer=parent();
    if(!token||busy)return;
    busy=true;
    const changes=viewer?[]:Object.values(data.pending);
    try{
      const reply=await sheetSync.homeworkRequest(token,changes);
      if(token!==code()||viewer!==parent())return;
      if(reply.error==='code'){msg='연결 코드를 확인해 주세요';refresh();return}
      if(!reply.ok||!Array.isArray(reply.items))throw Error('sync');
      const results=Object.fromEntries(reply.items.map(x=>[x.key,x]));
      if(viewer){data.remote=results;verified=true}
      else{
        for(const x of changes)if(data.pending[x.key]?.time===x.time&&results[x.key]?.time>=x.time)delete data.pending[x.key];
        data.local={...results,...data.pending};
      }
      data.checked=new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'});
      msg=(viewer?'부모용 · 확인 ':'숙제 자동 저장됨 · ')+data.checked;
      persist();refresh();queue(!viewer&&Object.keys(data.pending).length?350:45000);
    }catch{if(token===code()){msg=(viewer?'최근 조회 실패':'기기에 저장됨')+' · 연결 재시도 중';refresh();queue(12000)}}
    finally{busy=false;if(token!==code()||viewer!==parent())queue()}
  }
  function toggle(k,initial){
    if(parent())return;
    const x={key:k,done:!done(k,initial),time:Math.max(Date.now(),(data.local[k]?.time||0)+1)};
    data.local[k]=data.pending[k]=x;persist();msg=code()?'숙제 저장 대기':'이 기기에 저장됨 · 공유하려면 연결하세요';refresh();queue();
    document.querySelector('[data-task="'+k+'"]')?.focus({preventScroll:true});
  }
  function settings(){
    const el=document.getElementById('meaning');
    el.innerHTML='<h2>숙제 공유 설정</h2><p>부모님 시트의 ‘연결’ 탭 B2에 있는 코드를 기기마다 처음 한 번 입력하세요.</p>'+
      (parent()?'<p>부모용 · 자녀의 숙제 상태를 볼 수 있어요.</p><button class="minor" id="hw-stop">부모용 연결 해제</button>': '<button class="minor" id="hw-child">자녀 휴대폰 연결</button><h3>부모 휴대폰에서 확인</h3><label>연결 코드 <input id="hw-token" type="password" maxlength="32" autocomplete="off"></label> <button class="minor" id="hw-view">조회 전용 연결</button><p id="hw-error"></p>');
    if(parent())el.querySelector('#hw-stop').onclick=()=>{data.viewer='';data.remote={};verified=false;persist();msg='';dialog.close();refresh();queue()};
    else{
      el.querySelector('#hw-child').onclick=()=>{dialog.close();sheetSync.open()};
      el.querySelector('#hw-view').onclick=()=>{
        const token=el.querySelector('#hw-token').value.trim().toLowerCase();
        if(!/^[a-f0-9]{32}$/.test(token)){el.querySelector('#hw-error').textContent='32자리 연결 코드를 확인하세요.';return}
        sheetSync.detach();data.viewer=token;data.remote={};delete data.checked;verified=false;persist();msg='부모용 · 자녀 기록 확인 중';dialog.close();refresh();queue(0);
      };
    }
    dialog.showModal();
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue(0)});
  window.addEventListener('online',()=>queue(0));
  window.addEventListener('load',()=>queue(0));
  return {done,parent,status,toggle,settings,queue,unknown:()=>parent()&&!verified&&!data.checked};
})();
