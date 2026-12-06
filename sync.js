const sheetSync = (() => {
  const endpoint = 'https://script.google.com/macros/s/AKfycbxx7eFh59NmjqqYYUOEX1ZNDR7qZf2tXdII8CZ-NnWnuC05Nulr_GxNfN6T0HpiYrnNjw/exec';
  const settingsKey = 'egg-island-sheet-v1';
  let cfg = JSON.parse(localStorage.getItem(settingsKey) || '{"code":"","versions":{}}');
  let timer, busy = false, status = cfg.code ? '연결 확인 중' : '자녀 기기 연결';
  let signatures = {}, dirty = false, retry = 2000, generation = 0;
  const kinds = ['v','r','g'];
  function settings(){localStorage.setItem(settingsKey,JSON.stringify(cfg))}
  function message(text){
    status=text;
    const button=document.querySelector('#syncStatus');
    if(button){button.textContent='☁ '+text;button.title=text;button.setAttribute('aria-label','학습 기록: '+text)}
    const live=document.querySelector('#syncMessage');
    if(live)live.textContent=text;
  }
  function progress(){
    const records=[];
    for(const k of kinds)for(const [idx,p] of Object.entries(state[k]||{})){
      if(!p.pos && !p.done && !p.route && !p.order && !p.seen?.length && !(state.last?.kind===k && state.last.i===Number(idx))) continue;
      const data={pos:p.pos,done:!!p.done};
      for(const field of ['miss','order','seen','route','awarded'])if(p[field]!==undefined)data[field]=p[field];
      records.push({k,i:Number(idx),data,time:cfg.versions[k+idx]||1});
    }
    return records;
  }
  function remember(){
    const values={};
    for(const x of progress())values[x.k+x.i]=JSON.stringify(x.data);
    values.notes=JSON.stringify(state.notes);
    return values;
  }
  function schedule(delay){clearTimeout(timer);timer=setTimeout(sync,delay)}
  function changed(){
    if(!cfg.code)return;
    const values=remember();
    if(Object.keys(values).every(k=>values[k]===signatures[k]))return;
    for(const [k,v] of Object.entries(values))if(k!=='notes' && v!==signatures[k])cfg.versions[k]=Math.max(Date.now(),(cfg.versions[k]||0)+1);
    signatures=values;settings();dirty=true;message('저장 대기');schedule(650);
  }
  function merge(reply){
    for(const x of reply.progress){
      if(!kinds.includes(x.k)||!Number.isInteger(x.i)||!Number.isInteger(x.data?.pos))continue;
      const id=x.k+x.i;
      if(x.time>=(cfg.versions[id]||0)){
        const current=state[x.k][x.i] || (state[x.k][x.i]={});
        for(const field of ['order','route','seen','awarded'])if(!(field in x.data))delete current[field];
        Object.assign(current,{miss:[]},x.data);
        cfg.versions[id]=x.time;
      }
    }
    const id=n=>JSON.stringify([n.date,n.lesson,n.line,n.en]);
    const present=new Set(state.notes.map(id));
    for(const n of reply.notes)if(!present.has(id(n))&&readings[n.lesson]?.lines[n.line]){
      state.notes.push(n);present.add(id(n));
    }
    state.notes.sort((a,b)=>b.date.localeCompare(a.date));
    if(!state.last){const latest=reply.progress.slice().sort((a,b)=>b.time-a.time)[0];if(latest)state.last={kind:latest.k,i:latest.i}}
    localStorage.setItem(key,JSON.stringify(state));settings();signatures=remember();
    if(view==='home')home();else if(history.state?.eggScreen?.section==='notes' && !dialog.open)notes();
  }
  async function sync(){
    if(busy||!cfg.code)return;
    busy=true;dirty=false;const session=generation;
    message('저장 중');
    try{
      const response=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({code:cfg.code,progress:progress(),notes:state.notes}),signal:AbortSignal.timeout(45000)});
      const reply=await response.json();
      if(session!==generation)return;
      if(reply.error==='code'){cfg.code='';settings();message('연결 코드 확인');return}
      if(!reply.ok||!Array.isArray(reply.progress)||!Array.isArray(reply.notes))throw Error('save');
      merge(reply);retry=2000;message(dirty?'저장 대기':'자동 저장됨');
    }catch{
      if(session===generation){message('기기에 저장됨, 재시도 대기');retry=Math.min(retry*2,60000);schedule(retry)}
    }finally{
      busy=false;
      if(cfg.code&&(dirty||session!==generation))schedule(350);
    }
  }
  function detach(){generation++;cfg={code:"",versions:{}};settings();clearTimeout(timer);message("자녀 기기 연결")}
  function open(){
    if(homework.parent()){homework.settings();return}
    const root=document.querySelector('#meaning');
    root.innerHTML='<h2>자녀 학습 기록</h2><p id="syncMessage"></p>';
    const form=document.createElement('div');
    root.append(form);message(status);
    if(cfg.code){
      form.innerHTML='<p>이 기기의 진도와 단어장을 부모님 시트에 자동 저장해요.</p><button class="minor" id="syncNow">지금 저장</button> <button class="minor" id="disconnect">이 기기 연결 해제</button>';
      form.querySelector('#syncNow').onclick=sync;
      form.querySelector('#disconnect').onclick=()=>{detach();dialog.close();course.refresh()};
    }else{
      form.innerHTML='<p>자녀가 공부하는 기기에서만 부모님 시트의 ‘연결’ 탭 B2 코드를 입력하세요. 이 기기에 있는 진도와 단어장도 함께 저장합니다.</p><label>학습 코드 <input type="password" autocomplete="off" maxlength="38" id="pairCode"></label> <button class="minor" id="pair">연결하고 복원</button>';
      form.querySelector('#pair').onclick=()=>{
        const code=form.querySelector('#pairCode').value.trim().toLowerCase();
        if(!/^[a-f0-9]{32}$/.test(code)){message('32자리 연결 코드를 확인해 주세요');return}
        generation++;cfg={code,versions:{}};settings();signatures=remember();dialog.close();sync();homework.queue(0);
      };
    }
    dialog.showModal();
  }
  function init(){
    const button=document.querySelector('#syncStatus');button.onclick=open;message(status);
    signatures=remember();
    if(cfg.code)schedule(250);
    window.addEventListener('online',sync);
    document.addEventListener('visibilitychange',()=>{if(cfg.code&&!document.hidden)sync()});
  }
  async function homeworkRequest(code,changes){
    const response=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({feature:'homework',code,changes}),signal:AbortSignal.timeout(45000)});
    return response.json();
  }
  return {init,changed,open,detach,childCode:()=>cfg.code,homeworkRequest};
})();
