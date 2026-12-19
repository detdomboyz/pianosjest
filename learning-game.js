(function(){
  'use strict';
  const {trainerUrl,homeView}=window.MelodiaRoutes;
  const query=new URLSearchParams(location.search);
  if(window.PBT_RUNTIME?.serviceVersion!==1||['privateMelody','publication','section','lesson'].some(key=>query.has(key))){location.replace(trainerUrl(query,location.hash));return;}
  const $=id=>document.getElementById(id),R=window.LessonRating;
  window.MelodiaNavigation?.mount('home');
  let course=null,learning=null,chapter='',shown=20,selected=null,myRating=null,detailRequest=0,ratingRequest=0,historyRequest=0;
  let lessonsById=new Map(),routeOrder=new Map();
  const commentPages=new Map();
  function element(tag,text,attributes={}){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;for(const [key,value]of Object.entries(attributes))node.setAttribute(key,String(value));return node;}
  function commentEmojiPreview(input){
    const preview=element('div',undefined,{class:'comment-emoji-preview',hidden:'','aria-hidden':'true'});
    input.after(preview);
    const update=()=>window.MelodiaEmoji?.render(preview,input.value,{preview:true});
    input.addEventListener('input',update);
    update();
  }
  function message(text,bad=false){$('page-status').textContent=text;$('page-status').style.color=bad?'var(--coral)':'var(--mint)';}
  const client=window.MelodiaService.create({fetch:window.fetch.bind(window),storage:window.localStorage,locks:navigator.locks,
    channelFactory:typeof BroadcastChannel==='function'?()=>new BroadcastChannel('melodiajest-auth-v1'):null,
    onAccountChange(){
      learning=null;
      historyRequest++;
      $('history-list').replaceChildren();
      for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
      renderProgress();renderRoute();
      if(homeView(location.hash)==='progress')void loadHistory();
      message('Аккаунт изменился. Перезагрузи страницу, чтобы продолжить в новом аккаунте.',true);
    }});
  const signedIn=()=>Boolean(client.status().user&&!client.status().locked);
  const row=id=>lessonsById.get(id);
  const progressFor=item=>learning?.progress.find(value=>value.lessonId===item.id&&value.musicVersion===item.musicVersion);
  const passed=item=>Boolean(progressFor(item));
  function available(item){if(!item.challengeReady)return false;if(!signedIn())return false;if(learning?.preferences.courseMode==='free')return true;return passed(item)||item.id===learning?.nextLessonId;}
  const playUrl=item=>trainerUrl(available(item)?{lesson:item.id,challenge:'1'}:{lesson:item.id});
  const plural=(n,one,few,many)=>n%100>=11&&n%100<=14?many:n%10===1?one:n%10>=2&&n%10<=4?few:many;
  const average=value=>value?new Intl.NumberFormat('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2}).format(value.decimalTen)+' / 10 · '+value.count+' '+plural(value.count,'оценка','оценки','оценок'):'Пока без оценок';
  async function busy(form,fn,statusId){const buttons=[...form.querySelectorAll('button')];buttons.forEach(button=>button.disabled=true);form.setAttribute('aria-busy','true');try{await fn();}catch(error){if(statusId)$(statusId).textContent=error.message;else message(error.message,true);}finally{buttons.forEach(button=>button.disabled=false);form.removeAttribute('aria-busy');}}
  function renderProgress(){
    const user=client.status().user,level=learning?.experience.portal.level;
    const linked=learning?.experience.portal.totalXp!=null;
    window.MelodiaNavigation?.account(signedIn(),client.status().permissions?.chiefAdmin);
    $('account-link-label').textContent=signedIn()?user.displayName:'Войти';
    $('account-link').href=signedIn()?'/account#profile':'/account';
    $('account-link').querySelector('use').setAttribute('href','stickers.svg#'+(signedIn()?'user':'login'));
    $('guest-practice').hidden=signedIn();$('studio-account').hidden=!signedIn();
    $('studio-title').textContent=signedIn()?'Продолжить курс':'Проверь свой ритм';
    $('studio-lead').textContent=signedIn()?'Открой следующий урок или вернись к знакомому фрагменту.':'Послушай четыре ноты и повтори их в такт. Затем открой первый урок и потренируй ровный пульс.';
    $('studio-memory').textContent=learning?'Сыграно из памяти: '+(learning.memoryCompleted??learning.progress.filter(item=>item.memoryPassedAt).length):'Загружаем результаты…';
    $('level-kind').textContent=linked?'LVL':'XP';
    $('music-level').textContent=linked?String(level):'';
    $('music-level').hidden=!linked;
    $('music-level-sticker').toggleAttribute('hidden',linked);
    if(learning){
      const portal=learning.experience.portal;$('xp-heading').textContent=linked?'Общий опыт портала':'Твой музыкальный вклад';$('xp-total').textContent=(linked?portal.totalXp:learning.experience.musicXp)+' XP';$('xp-progress').hidden=!linked;
      if(linked)$('xp-progress').value=window.PortalExperience.level(portal.totalXp).progress;
      $('xp-caption').textContent=linked?'Последнее подтверждение общего уровня: '+new Date(portal.checkedAt).toLocaleString('ru-RU'):'Опыт начисляется за подтверждённое исполнение и улучшение результата.';
      $('completed-count').textContent=learning.completed+' / '+learning.total;$('completed-caption').textContent='шагов пройдено';
      $('mode-description').textContent=learning.preferences.courseMode==='free'?'Свободный маршрут: выбирай нужный навык.':'По порядку: каждый шаг готовит следующий.';
    }else{$('xp-heading').textContent='Твоя музыкальная история';$('xp-total').textContent='Прогресс в аккаунте';$('xp-progress').hidden=true;$('xp-caption').textContent='Войди: сохраняй результаты, возвращайся к ним с другого устройства.';$('completed-count').textContent='—';$('completed-caption').textContent='шагов пройдено';}
    const next=row(learning?.nextLessonId||course?.route[0]);
    if(next){
      $('continue-link').href=playUrl(next);
      $('continue-link-label').textContent=signedIn()?(learning&&!learning.nextLessonId?'Повторить курс':'Продолжить урок'):'Открыть первый урок';
      $('hero-foot').textContent=next.title+' · '+(next.bpm||'—')+' BPM';
    }
  }
  function matchingLessons(){
    const search=$('catalog-search').value.trim().toLocaleLowerCase('ru-RU');
    const catalog=search||$('catalog-filter').value==='all'?course.lessons:course.route.map(row);
    if(search)return catalog.filter(item=>[item.title,item.stageTitle,item.goal].some(value=>String(value||'').toLocaleLowerCase('ru-RU').includes(search)));
    return catalog.filter(item=>item.stage===chapter);
  }
  function renderRoute(){
    if(!course)return;
    const lessons=matchingLessons(),first=lessons[0],list=$('route-list'),searching=Boolean($('catalog-search').value.trim());
    list.replaceChildren();
    $('chapter-title').textContent=searching?'Результаты поиска':first?.stageTitle?.replace(/^\d+\.\s*/,'')||'Уроки главы';
    $('chapter-number').textContent=lessons.length+' '+plural(lessons.length,'урок','урока','уроков');
    if(!lessons.length)list.append(element('li','Уроки не найдены.',{class:'form-note'}));
    for(const item of lessons.slice(0,shown)){
      const progress=progressFor(item),complete=Boolean(progress),current=item.id===learning?.nextLessonId||(!learning&&item.id===course.route[0]),open=available(item),index=routeOrder.get(item.id);
      const li=element('li',undefined,{class:'route-step '+(complete?'passed':current?'current':'available')});if(current)li.setAttribute('aria-current','step');
      const symbol=complete?'✓':index?String(index):'♪';li.append(element('span',symbol,{class:'route-note','aria-hidden':'true'}));
      const card=element('article',undefined,{class:'route-card'}),copy=element('div'),title=element('h3'),detail=element('button',item.title,{type:'button',class:'lesson-detail-button'});detail.onclick=()=>void openLesson(item);title.append(detail);copy.append(title);
      const meta=element('div',undefined,{class:'route-meta'});meta.append(element('span',item.bpm+' BPM'),element('span',progress?.memoryPassedAt?'Из памяти':complete?'Зачёт':current?'Следующий урок':open?'Есть испытание':'Практика'),element('span',item.rating?average(item.rating):'Без оценок'));copy.append(meta);card.append(copy);
      const play=element('a',complete?'Повторить':open?'Испытание':'Играть',{class:'route-play with-sticker',href:playUrl(item)});
      play.prepend(window.MelodiaStickers.create(complete?'repeat':'play'));
      card.append(play);
      li.append(card);list.append(li);
    }
    $('route-more').hidden=shown>=lessons.length;
  }
  function populateChapters(){
    const seen=new Set();$('chapter-select').replaceChildren();
    for(const item of course.lessons){if(seen.has(item.stage))continue;seen.add(item.stage);$('chapter-select').append(element('option',item.stageTitle,{value:item.stage}));}
    chapter=chapter||row(learning?.nextLessonId||course.route[0]).stage;$('chapter-select').value=chapter;
    $('course-count').textContent=course.counts.learning+' '+plural(course.counts.learning,'урок','урока','уроков')+' в курсе · '+course.counts.graded+' MIDI-испытаний';
  }
  async function refresh(){
    const [catalog]=await Promise.all([client.api('/course',{publicRequest:true}),client.init()]);course=catalog;
    lessonsById=new Map(course.lessons.map(item=>[item.id,item]));routeOrder=new Map(course.route.map((id,index)=>[id,index+1]));
    learning=signedIn()?await client.api('/learning/state'):null;populateChapters();renderProgress();renderRoute();
  }
  async function showSettings(){
    if(!signedIn()){location.href='/account';return;}
    const prefs=learning.preferences;$('settings-form').elements.courseMode.value=prefs.courseMode;$('rating-system').value=prefs.ratingSystem;$('settings-status').textContent='';$('settings-dialog').showModal();
  }
  function showRatingInput(){
    const system=learning?.preferences.ratingSystem||'ten',meta=R.META[system],value=R.valueFor(myRating?.rating,system);let input;
    if(meta.values){input=element('select',undefined,{id:'rating-value',name:'value',required:''});input.append(element('option','Выбери оценку',{value:''}));for(const v of meta.values)input.append(element('option',R.format(system,v),{value:v}));}
    else input=element('input',undefined,{id:'rating-value',name:'value',type:'number',min:meta.min,max:meta.max,step:meta.step,required:'',inputmode:system==='ten_decimal'?'decimal':'numeric'});
    input.value=value===null?'':String(value);input.disabled=!signedIn();$('rating-input-wrap').replaceChildren(input);
    for(const button of $('rating-form').querySelectorAll('button'))button.disabled=!signedIn();$('rating-remove').disabled=!myRating?.rating||!signedIn();
  }
  async function openLesson(item){
    selected=item;myRating=null;const request=++detailRequest;$('detail-title').textContent=item.title;$('detail-goal').textContent=item.goal||item.description;$('detail-average').textContent=average(item.rating);$('lesson-social-status').textContent='';
    const open=available(item),progress=progressFor(item);
    $('detail-play').href=playUrl(item);
    $('detail-state').textContent=progress?.memoryPassedAt?'Зачёт из памяти подтверждён.':progress?'Урок зачтён. Повтор приносит XP за улучшение.':open?'Условия MIDI-испытания видны в тренажёре.':'Открыта практика. Зачёт доступен после подтверждённого исполнения в испытании.';
    showRatingInput();$('lesson-comment-form').hidden=!signedIn();$('lesson-comments').replaceChildren();if(!$('lesson-dialog').open)$('lesson-dialog').showModal();
    try{
      const [rating]=await Promise.all([signedIn()?client.api('/lessons/'+encodeURIComponent(item.id)+'/rating'):null,loadComments('lesson',item.id,true)]);
      if(request!==detailRequest)return;myRating=rating;showRatingInput();
    }catch(error){if(request===detailRequest)$('lesson-social-status').textContent=error.message;}
  }
  async function saveRating(remove=false){
    if(!selected||!signedIn()||!myRating)throw Error('Сначала дождись загрузки своей оценки.');
    const item=selected,system=learning.preferences.ratingSystem,input=$('rating-value'),value=remove?null:input.value;
    const saved=await client.api('/lessons/'+encodeURIComponent(item.id)+'/rating',{method:'PUT',data:{editionVersion:item.editionVersion,expectedRevision:myRating.revision,system,value,operationId:crypto.randomUUID()}});
    item.rating=saved.average;renderRoute();if(location.hash==='#ratings')renderRankedLessons();
    if(selected?.id!==item.id)return;myRating=saved;$('detail-average').textContent=average(saved.average);$('lesson-social-status').textContent=remove?'Оценка убрана. История сохранена.':'Оценка сохранена.';showRatingInput();
  }
  function commentCard(item,topic){
    const card=element('article',undefined,{class:'comment-card'}),meta=element('div',undefined,{class:'comment-meta'});meta.append(element('strong',item.author),element('time',new Date(item.createdAt).toLocaleString('ru-RU'),{datetime:new Date(item.createdAt).toISOString()}));if(item.revision>1)meta.append(element('span',item.deleted?'Удалён':'Изменён'));card.append(meta);if(item.parentId)card.append(element('span','Ответ в обсуждении',{class:'reply-label'}));
    const body=element('p',item.body);
    window.MelodiaEmoji?.render(body,item.body);
    card.append(body);
    if(item.mine&&signedIn()&&!item.deleted){const actions=element('div',undefined,{class:'small-actions'}),edit=element('button','Изменить',{type:'button',class:'quiet-action'}),remove=element('button','Удалить',{type:'button',class:'quiet-action'});actions.append(edit,remove);card.append(actions);
      edit.onclick=()=>{
        const form=element('form'),label=element('label','Редакция комментария'),input=element('textarea',undefined,{maxlength:4000,rows:3,required:'','aria-label':'Новый текст комментария'}),save=element('button','Сохранить',{type:'submit',class:'small-action'}),cancel=element('button','Отмена',{type:'button',class:'quiet-action'});input.value=item.body;form.append(label,input,save,cancel);card.append(form);commentEmojiPreview(input);actions.hidden=true;input.focus();cancel.onclick=()=>{form.remove();actions.hidden=false;edit.focus();};form.onsubmit=event=>{event.preventDefault();void busy(form,async()=>{await updateComment(item,input.value,false,topic);});};
      };
      remove.onclick=()=>{if(confirm('Удалить свой комментарий из обсуждения? История редакций сохранится.'))void busy(actions,()=>updateComment(item,'',true,topic));};
    }
    return card;
  }
  async function updateComment(item,body,deleted,topic){await client.api('/comments/'+item.id,{method:'PUT',data:{body,deleted,expectedRevision:item.revision,operationId:crypto.randomUUID()}});await loadComments(topic.scope,topic.lessonId,true);}
  async function loadComments(scope,lessonId='',reset=false){
    const key=scope+':'+lessonId,container=scope==='global'?$('global-comments'):$('lesson-comments'),more=scope==='global'?$('global-more'):$('lesson-comments-more'),page=reset?{cursor:null}:commentPages.get(key)||{cursor:null};
    const result=await client.api('/comments?scope='+scope+'&lessonId='+encodeURIComponent(lessonId)+(page.cursor?'&cursor='+encodeURIComponent(page.cursor):''),{publicRequest:true});
    if(scope==='lesson'&&selected?.id!==lessonId)return;
    if(reset)container.replaceChildren();for(const item of result.items)container.append(commentCard(item,{scope,lessonId}));if(!container.childNodes.length)container.append(element('p','Пока тихо. Начни разговор с вопроса или своим открытием.',{class:'form-note'}));commentPages.set(key,{cursor:result.nextCursor});more.hidden=!result.nextCursor;
  }
  async function postComment(scope){
    client.requireUser();const lessonId=scope==='lesson'?selected.id:'',input=scope==='lesson'?$('lesson-comment-body'):$('global-comment-body'),text=input.value;
    await client.api('/comments',{method:'POST',data:{scope,lessonId,parentId:null,body:text,operationId:crypto.randomUUID()}});
    if(input.value===text){input.value='';input.dispatchEvent(new Event('input'));}
    await loadComments(scope,lessonId,true);
    if(scope==='lesson')$('lesson-social-status').textContent='Комментарий опубликован.';else $('global-comment-note').textContent='Комментарий опубликован.';
  }
  async function loadHistory(){
    const request=++historyRequest,list=$('history-list'),status=$('history-status'),retry=$('history-retry');
    const authenticated=signedIn();
    list.replaceChildren();retry.hidden=true;
    $('history-guest').hidden=authenticated;
    status.hidden=!authenticated;
    if(!authenticated)return;
    status.textContent='Загружаем историю…';
    try{
      const {items}=await client.api('/learning/history');
      if(request!==historyRequest||!signedIn())return;
      status.hidden=items.length>0;
      if(!items.length)status.textContent='Пока нет попыток. Открой первый урок, чтобы начать.';
      for(const item of items){
        const card=element('article',undefined,{class:'history-item'});
        const outcome=item.result?.cancelled?'Отменена':item.status==='passed'?'Чистая попытка':item.status==='issued'?'Не завершена':'Нужен повтор';
        card.append(element('h3',row(item.lessonId)?.title||item.lessonId),element('p',new Date(item.startedAt).toLocaleString('ru-RU')+' · '+outcome));
        if(item.result?.metrics){
          const metrics=item.result.metrics;
          card.append(element('p','Ноты '+metrics.notes+'% · пульс '+metrics.pulse+'% · удержания '+metrics.holds+'%'));
        }
        if(item.result?.xp){
          card.append(element('span','+'+item.result.xp.earned+' XP',{class:'earned'}),
            element('a','Открыть результат',{class:'text-link',href:trainerUrl({lesson:item.lessonId,attempt:item.id})}));
        }
        list.append(card);
      }
    }catch{
      if(request!==historyRequest||!signedIn())return;
      status.textContent='Не удалось загрузить историю. Попробуй ещё раз.';
      retry.hidden=false;
    }
  }
  function renderRankedLessons(){
    const list=$('lesson-ranks');
    const ranked=(course?.lessons||[]).filter(item=>item.rating?.count>0)
      .sort((a,b)=>b.rating.decimalTen-a.rating.decimalTen||b.rating.count-a.rating.count||a.title.localeCompare(b.title,'ru')).slice(0,12);
    list.replaceChildren();
    for(const item of ranked){
      const entry=element('li'),copy=element('div'),button=element('button',item.title,{type:'button',class:'lesson-detail-button'});
      button.onclick=()=>void openLesson(item);
      copy.append(button,element('small',item.rating.count+' '+plural(item.rating.count,'оценка','оценки','оценок')));
      entry.append(copy,element('strong',item.rating.decimalTen.toLocaleString('ru-RU',{maximumFractionDigits:2})));
      list.append(entry);
    }
    if(!ranked.length)list.append(element('li','Уроки появятся здесь после первых оценок.'));
  }
  async function loadPlayerRanks(){
    const request=++ratingRequest,list=$('player-ranks'),status=$('leaderboard-status');
    status.textContent='Загружаем рейтинг…';list.replaceChildren();
    try {
      const result=await client.api('/leaderboard?period='+$('leaderboard-period').value,{publicRequest:true});
      if(request!==ratingRequest||location.hash!=='#ratings')return;
      for(const row of result.items){
        const entry=element('li');entry.append(element('span',row.rank+'. '+row.displayName),element('strong',row.xp+' XP'));list.append(entry);
      }
      status.textContent=result.items.length?'':'За этот период пока нет участников с начисленным опытом.';
    }catch(error){if(request===ratingRequest)status.textContent='Рейтинг сейчас недоступен. Повтори загрузку страницы.';}
  }
  async function loadPublicationRanks(){
    const list=$('publication-ranks');
    try {
      const result=await client.api('/publication-ranks',{publicRequest:true});
      if(location.hash!=='#ratings')return;
      list.replaceChildren();
      for(const row of result.items){
        const entry=element('li');
        entry.append(element('a',row.title,{href:trainerUrl({publication:row.id})}),element('strong',String(row.likes)));
        list.append(entry);
      }
      if(!result.items.length)list.append(element('li','Рейтинг появится после первых отметок «Нравится».'));
    }catch{list.replaceChildren(element('li','Публикации пока не удалось загрузить.'));}
  }
  function setSection(load=true){
    const view=homeView(location.hash),home=view==='home',coursePage=view==='course',progress=view==='progress';
    const community=view==='community',ratings=view==='ratings';
    $('course-view').hidden=community||ratings;$('community-view').hidden=!community;$('ratings-view').hidden=!ratings;
    $('home-intro').hidden=!home;
    $('course').hidden=!(home||coursePage);$('course-heading').hidden=!coursePage;
    $('progress').hidden=!(home||progress);$('progress-heading').hidden=$('progress-history').hidden=!progress;
    $('history-open').hidden=progress;
    for(const [id,active]of [['nav-course',!community&&!ratings],['nav-community',community]]){
      if(active)$(id).setAttribute('aria-current','page');else $(id).removeAttribute('aria-current');
    }
    if(!progress)historyRequest++;
    if(load){
      if(progress)void loadHistory();
      if(community)void loadComments('global','',true).catch(error=>message(error.message,true));
      if(ratings){renderRankedLessons();void loadPlayerRanks();void loadPublicationRanks();}
    }
    if(!home){
      const id=community?'community-view':view;
      requestAnimationFrame(()=>$(id)?.scrollIntoView({block:'start'}));
    }
  }
  for(const system of R.SYSTEMS)$('rating-system').append(element('option',R.META[system].label,{value:system}));
  for(const button of document.querySelectorAll('[data-close]'))button.onclick=()=>$(button.dataset.close).close();
  $('settings-open').onclick=()=>void showSettings();$('history-retry').onclick=()=>void loadHistory();
  $('updates-open').onclick=()=>window.MelodiaNavigation?.openNotifications();
  $('leaderboard-period').onchange=()=>void loadPlayerRanks();
  for(const id of ['catalog-filter','catalog-search'])$(id).addEventListener(id==='catalog-search'?'input':'change',()=>{shown=20;renderRoute();});
  $('chapter-select').onchange=event=>{chapter=event.target.value;shown=20;renderRoute();};$('route-more').onclick=()=>{shown+=20;renderRoute();};
  $('settings-form').onsubmit=event=>{event.preventDefault();void busy(event.currentTarget,async()=>{const prefs=await client.api('/learning/preferences',{method:'PUT',data:{courseMode:event.target.elements.courseMode.value,ratingSystem:$('rating-system').value,expectedRevision:learning.preferences.revision,operationId:crypto.randomUUID()}});learning.preferences=prefs;$('settings-status').textContent='Сохранено в аккаунте.';renderProgress();renderRoute();},'settings-status');};
  $('rating-form').onsubmit=event=>{event.preventDefault();void busy(event.currentTarget,()=>saveRating(false),'lesson-social-status');};$('rating-remove').onclick=()=>void busy($('rating-form'),()=>saveRating(true),'lesson-social-status');
  for(const scope of ['global','lesson'])commentEmojiPreview($(scope+'-comment-body'));
  $('global-comment-form').onsubmit=event=>{event.preventDefault();void busy(event.currentTarget,()=>postComment('global'));};$('lesson-comment-form').onsubmit=event=>{event.preventDefault();void busy(event.currentTarget,()=>postComment('lesson'),'lesson-social-status');};
  $('global-more').onclick=()=>void loadComments('global').catch(error=>message(error.message,true));$('lesson-comments-more').onclick=()=>void loadComments('lesson',selected.id).catch(error=>{$('lesson-social-status').textContent=error.message;});
  window.addEventListener('hashchange',()=>setSection());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void client.checkSession();});
  setSection(false);
  void refresh().then(()=>{$('global-comment-form').hidden=!signedIn();$('global-comment-note').textContent=signedIn()?'Публичный комментарий от '+client.status().user.displayName+'.':'Для комментария нужно войти в аккаунт.';setSection();const discussion=row(query.get('lessonDiscussion'));if(discussion)void openLesson(discussion);if(query.get('settings')==='1')void showSettings();}).catch(error=>{message(error.message+' Обнови страницу, чтобы повторить загрузку.',true);setSection();});
})();
