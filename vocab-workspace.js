// Presentation only: reuse existing nodes and handlers; never migrate study data.
(function(){
  const page=document.querySelector('#page-vocab');if(!page)return;
  const get=id=>document.getElementById(id);
  const header=document.createElement('div');header.className='vocab-workspace-header';
  header.innerHTML='<div class="eyebrow">YOUR WORDS, ONE STEP AT A TIME</div><h2>词汇学习</h2><p class="sub">选一本词库，接着上次进度学。认识、会拼、听得出，分开练习。</p><nav class="vocab-workspace-tabs" aria-label="词汇学习栏目"><button type="button" data-workspace="home">我的词库</button><button type="button" data-workspace="dictation">例句听写</button><button type="button" data-workspace="manage">管理与设置</button></nav>';
  page.prepend(header);
  const panes={};for(const name of ['home','dictation','manage']){const pane=document.createElement('div');pane.className='vocab-workspace-pane';pane.dataset.workspacePane=name;panes[name]=pane;page.append(pane)}
  const hero=page.querySelector('.vocab-hero'),importCard=hero.children[0],settingsCard=hero.children[1];
  const customList=get('vocabDeckList'),metrics=settingsCard.querySelector('.grid3');
  panes.manage.append(importCard,settingsCard);hero.remove();
  const resume=document.createElement('article');resume.className='card vocab-resume';
  resume.innerHTML='<div><div class="eyebrow">CONTINUE LEARNING</div><h3 id="workspaceResumeTitle">继续学习</h3><p class="sub">四选一筛选 → 错词强化 → 拼写或听写 → 到期复习</p></div><button class="btn primary" type="button" id="workspaceContinue">继续学习 →</button>';
  panes.home.append(resume,metrics,get('ieltsListeningWords'),customList,page.querySelector('.builtin-wrap'));
  const banner=page.querySelector('.vocab-feature-banner');panes.manage.append(banner);
  panes.dictation.append(get('vocabDictation'));
  const audioSettings=document.createElement('details');audioSettings.className='workspace-audio-settings';audioSettings.innerHTML='<summary>声音与离线音频</summary>';
  const dictation=get('vocabDictation');dictation.insertBefore(audioSettings,get('dictationPackStatus'));
  audioSettings.append(dictation.querySelector('.dictation-audio-options'),get('dictationPackStatus'));
  // Put only the active exercise in the focused area, not below the catalog.
  const focus=document.createElement('div');focus.className='vocab-workspace-focus';
  const back=document.createElement('button');back.className='btn workspace-back';back.type='button';back.textContent='← 返回词库';focus.append(back);
  const trainers={choice:get('vocabTrainer'),quick:get('vocabQuickTrainer'),browse:get('vocabBrowser'),dictation:get('dictationTrainer')};
  Object.values(trainers).forEach(node=>focus.append(node));page.append(focus);
  let tab='home',lastFocus='';
  const requestedId=new URLSearchParams(location.search).get('deck'),requestedDeck=BUILTIN_VOCAB[requestedId];
  function choose(name){tab=name;sync()}
  function sync(){
    const active=['dictation','quick','browse','choice'].find(name=>{const node=trainers[name];return !node.hidden&&node.style.display!=='none'})||'';
    if(lastFocus==='dictation'&&!active)tab='dictation';
    page.dataset.exercise=active;
    header.hidden=!!active;focus.hidden=!active;
    for(const [name,pane]of Object.entries(panes))pane.hidden=!!active||name!==tab;
    for(const [name,node]of Object.entries(trainers))node.classList.toggle('workspace-active-exercise',name===active);
    header.querySelectorAll('[data-workspace]').forEach(button=>{const selected=button.dataset.workspace===tab;button.classList.toggle('selected',selected);button.setAttribute('aria-current',selected?'page':'false')});
    const deck=typeof activeVocabDeck==='function'?activeVocabDeck():null;
    get('workspaceResumeTitle').textContent=requestedDeck?.title||deck?.title||'从雅思听力 300 开始';
    if(active&&active!==lastFocus&&page.classList.contains('active'))page.scrollIntoView({block:'start'});
    lastFocus=active;
  }
  header.querySelectorAll('[data-workspace]').forEach(button=>button.onclick=()=>choose(button.dataset.workspace));
  back.onclick=()=>{const exits={choice:'exitVocabTrain',quick:'exitVocabQuick',browse:'closeVocabBrowser',dictation:'dictationExit'};get(exits[page.dataset.exercise])?.click();sync()};
  get('workspaceContinue').onclick=async()=>{
    const button=get('workspaceContinue');button.disabled=true;
    try{const id=requestedDeck?.id||state.vocab.activeDeck||'ielts_listening_300';const deck=state.vocab.decks.find(item=>item.id===id)||builtinDeckCache.get(id)||await ensureBuiltinDeck(id);if(deck)startVocabContinue(deck.id)}catch{toast('暂时无法载入词库，请联网后重试')}finally{button.disabled=false;sync()}
  };
  if(typeof openVocabDictation==='function'){const original=openVocabDictation;openVocabDictation=function(...args){choose('dictation');return original(...args)}}
  if(new URLSearchParams(location.search).get('practice')==='dictation')tab='dictation';
  function tidyCards(){
    for(const card of get('builtinVocabList').children){
      if(card.querySelector('.workspace-card-more'))continue;
      const more=document.createElement('details');more.className='workspace-card-more';more.innerHTML='<summary>练习方式与学习详情</summary>';
      [...card.children].filter(node=>node.matches('.source,.vocab-deck-progress,.row:not(.between)')).forEach(node=>more.append(node));
      const primary=document.createElement('button');primary.type='button';primary.className='btn primary workspace-card-start';primary.textContent='开始 / 继续学习';
      primary.onclick=()=>{const original=card.querySelector('[data-vcontinue]')||card.querySelector('[data-builtin-screen]');original?.click()};
      card.append(primary,more);
    }
  }
  new MutationObserver(tidyCards).observe(get('builtinVocabList'),{childList:true});
  tidyCards();
  const observer=new MutationObserver(sync);Object.values(trainers).forEach(node=>observer.observe(node,{attributes:true,attributeFilter:['style','hidden']}));
  observer.observe(page,{attributes:true,attributeFilter:['class']});
  // Consolidate the training catalog without removing existing destinations.
  const catalog=get('page-training')?.querySelector('.training-grid');
  if(catalog){
    const vocabButtons=catalog.querySelectorAll('[data-go-page="vocab"]');
    if(vocabButtons[0]){vocabButtons[0].querySelector('b').textContent='词汇学习';vocabButtons[0].querySelector('p').textContent='选词库，继续筛词、错词强化、拼写和听写。'}
    const extras=document.createElement('details');extras.className='training-secondary';extras.innerHTML='<summary>更多专项练习</summary><div class="training-grid"></div>';
    const target=extras.querySelector('div');catalog.querySelectorAll('[data-vocab-quick-entry],[data-go-page="ielts-custom"],[data-go-page="cambridge-ielts"],[data-go-page="exam"],[data-go-page="review"]').forEach(node=>target.append(node));
    if(vocabButtons[1])target.append(vocabButtons[1]);catalog.after(extras);
  }
  sync();
  if(new URLSearchParams(location.search).get('practice')==='vocab')nav('vocab');
})();
