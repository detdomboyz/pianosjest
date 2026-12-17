(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  window.MelodiaNavigation?.mount('account');
  const accountSections=['profile','library','preferences','security','feedback'];
  const managementSections=['admin','marketing'];
  const autoSsoKey='melodiajest-auto-sso-v1';
  const ssoLaunchKey='melodiajest-sso-launch-v1';
  let providerIntent=0;
  const items=new Map();let authKind='login',editing=null,draftEntry=null,imported=null,publishItem=null,dirty=false,recoveryCode='',publicOffset=0,preferenceBase=null,profileBase=null,publicLoaded=false,publicLoading=false,loadedAccount=null,workspaceReady=false,melodyOperation=crypto.randomUUID(),feedbackOperation=crypto.randomUUID();
  const authViews={
    login:{title:'Войти в melodiajest',lead:'Продолжи с того места, где остановился.',action:'Войти по логину',icon:'login'},
    register:{title:'Создать аккаунт',lead:'Сохраняй прогресс, настройки и свои мелодии.',action:'Вступить',icon:'join'},
    recover:{title:'Восстановить доступ',lead:'Введи логин и резервный код, чтобы задать новый пароль.',action:'Сохранить новый пароль',icon:'key'}
  };
  let captchaBundle, captchaWidget, captchaProof='', captchaMode='', captchaRevision=0;
  let adminLessons=null,adminSelected=null,adminLimit=24,adminDirty=false,adminOperation=null,adminLoading=false,adminSaving=false,
    adminAccess=false,marketingRequest=0,marketingPeriod=null;
  const client=window.MelodiaService.create({fetch:window.fetch.bind(window),storage:window.localStorage,locks:navigator.locks,channelFactory:typeof BroadcastChannel==='function'?()=>new BroadcastChannel('melodiajest-auth-v1'):null,
    onStatus:s=>{
      if(s.notice)message(s.notice);
      $('pending-export').hidden=!s.pending||s.locked;
      if(adminAccess!==s.permissions.chiefAdmin){
        adminAccess=s.permissions.chiefAdmin;
        if(!adminAccess)clearAdministration();
        window.MelodiaNavigation?.account(Boolean(s.user&&!s.locked),adminAccess);
        if(loadedAccount!==null)renderWorkspace();
      }
    },onAccountChange:()=>{
      $('private-workspace').hidden=true;$('recovery-result').hidden=true;$('recovery-code').value='';
      $('auth').hidden=false;$('logout').hidden=true;$('account-intro').hidden=true;$('pieces-nav').hidden=true;
      window.MelodiaNavigation?.account(false);workspaceReady=false;
      $('admin-workspace').hidden=true;clearAdministration();
      setAuth('login');message('Аккаунт в другой вкладке изменился. Войди заново.');clearPrivateView();loadedAccount=null;
    }});
  function element(tag,text,attrs={}){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;for(const[key,value]of Object.entries(attrs)){if(key==='class')node.className=value;else node.setAttribute(key,String(value));}return node;}
  function stickerControl(tag, text, icon, attrs) {
    const control = element(tag, text, {...attrs,class:'with-sticker'});
    control.prepend(window.MelodiaStickers.create(icon));
    return control;
  }
  function message(text,error=false){
    const guest=!$('auth').hidden,feedback=$(guest?'auth-status':'status');
    $(guest?'status':'auth-status').textContent='';
    feedback.textContent=text;feedback.classList.toggle('error',error);
    return feedback;
  }
  function errorMessage(error){message(error.message||'Не удалось выполнить действие. Попробуй ещё раз.',true).focus();}
  async function busy(form,fn){const buttons=[...form.querySelectorAll('button')];buttons.forEach(x=>x.disabled=true);form.setAttribute('aria-busy','true');try{await fn();}catch(error){errorMessage(error);}finally{buttons.forEach(x=>x.disabled=false);form.removeAttribute('aria-busy');}}
  function download(name,text){const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=element('a',undefined,{href:url,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function showRecovery(code){if(!code)return;recoveryCode=code;$('recovery-code').value=code;$('recovery-result').hidden=false;$('recovery-title').setAttribute('tabindex','-1');$('recovery-title').focus();}
  function setPasswordVisible(visible){
    const toggle=$('toggle-password');
    $('password').type=visible?'text':'password';
    const label=visible?'Скрыть':'Показать';
    $('password-toggle-label').textContent=label;toggle.setAttribute('aria-label',label+' пароль');
    toggle.querySelector('use').setAttribute('href','stickers.svg#'+(visible?'eye-closed':'eye'));
  }
  function providerVisibility(state){
    const guest=authKind!=='recover'&&!state.user&&!state.locked;
    const network=guest&&state.sso.network?.enabled;
    const choices=guest&&$('network-choices').childElementCount>0;
    const social=guest&&state.sso.enabled;
    const visible=network||choices||social;
    $('network-sign-in').hidden=!network||choices;
    $('network-choices').hidden=!choices;
    $('google-sign-in').hidden=$('yandex-sign-in').hidden=!social;
    $('portal-login').hidden=$('auth-divider').hidden=!visible;
    $('portal-link-hint').hidden=!visible||authKind!=='login';
    $('auth').dataset.providers=visible?'available':'hidden';
  }
  function autoSsoAllowed(){
    try {
      const last=localStorage.getItem(autoSsoKey);
      const elapsed=Date.now()-Number(last);
      return last!=='signed-out'&&(elapsed<0||elapsed>=5*60*1000);
    }catch{return false;}
  }
  function rememberSso(automatic){
    try {
      localStorage.setItem(autoSsoKey,String(Date.now()));
      sessionStorage.setItem(ssoLaunchKey,automatic?'automatic':'manual');
    }catch{}
  }
  function manualSsoNavigation(){
    try{return sessionStorage.getItem(ssoLaunchKey)==='manual';}catch{return false;}
  }
  async function launchNetwork(automatic){
    const button=$('network-sign-in');
    if(button.disabled||dirty)return;
    const intent=++providerIntent;
    button.disabled=true;
    rememberSso(automatic);
    if(!automatic)message('Проверяем действующий сеанс…');
    try {
      const result=await client.beginNetwork(automatic);
      if(intent!==providerIntent)return;
      if(automatic&&(authKind!=='login'||document.activeElement?.closest('#auth-form')||$('username').value||$('password').value))return;
      if(result.url){window.location.assign(result.url);return;}
      if(!automatic)message('Сейчас не удалось проверить сеанс. Выбери способ входа.');
    }catch(error){if(!automatic&&intent===providerIntent)errorMessage(error);}
    finally{button.disabled=false;}
  }
  async function showNetworkChoices(){
    const panel=$('network-choices'),{choices}=await client.networkChoices();
    const multiple=choices.length>1;
    panel.replaceChildren();
    for(const choice of choices){
      const name=choice.name&&choice.name!=='Музыкант'?choice.name:'';
      const label=multiple?[name,choice.entry].filter(Boolean).join(' · '):name?'Продолжить как '+name:'Продолжить';
      const button=stickerControl('button',label,'login',{type:'button'});
      button.addEventListener('click',()=>void busy(panel,async()=>{
        const destination=await client.chooseNetwork(choice.entry);
        window.location.assign(destination.url);
      }));
      panel.append(button);
    }
    providerVisibility(client.status());
    message(multiple?'Выбери профиль, в который хочешь войти.':'Подтверди вход в найденный профиль.').focus();
  }
  function resetCaptcha(){
    captchaRevision++;captchaMode='';captchaProof='';captchaWidget=null;
    $('auth-captcha-widget').replaceChildren();$('auth-captcha').hidden=true;
  }
  function loadCaptcha(){
    const state=client.status();
    if(!state.captchaEnabled||$('auth').hidden||captchaMode===authKind)return;
    captchaMode=authKind;
    const revision=++captchaRevision;
    $('auth-captcha').hidden=false;
    const status=$('auth-captcha-status');
    status.hidden=false;status.textContent='Загружаем проверку…';
    captchaBundle??=import('./altcha-3.2.2.min.js').then(()=>import('./altcha-ru-3.2.2.js'));
    void captchaBundle.then(()=>{
      if(revision!==captchaRevision)return;
      const widget=document.createElement('altcha-widget');
      captchaWidget=widget;
      widget.setAttribute('configuration',JSON.stringify({challenge:'/api/service/v1/auth/challenge?purpose='+captchaMode,
        language:'ru',name:'captcha',credentials:'same-origin',hideLogo:true,hideFooter:true,
        humanInteractionSignature:false,disableAutoFocus:true,workers:2}));
      widget.setAttribute('theme','dark');
      widget.addEventListener('statechange',event=>{
        if(captchaWidget!==widget)return;
        captchaProof=event.detail?.state==='verified'&&typeof event.detail.payload==='string'?event.detail.payload:'';
      });
      $('auth-captcha-widget').replaceChildren(widget);status.hidden=true;
    }).catch(()=>{
      if(revision===captchaRevision)status.textContent='Проверка не загрузилась. Обнови страницу.';
    });
  }
  function setAuth(kind,{navigate=false}={}){
    authKind=kind;
    const {title,lead,action,icon}=authViews[kind],login=kind==='login',register=kind==='register',recover=kind==='recover';
    $('auth-title').textContent=title;$('auth-lead').textContent=lead;$('auth-submit-label').textContent=action;
    $('auth-submit').querySelector('use').setAttribute('href','stickers.svg#'+icon);
    document.title=login?title:title+' — melodiajest';
    $('show-login').setAttribute('aria-pressed',String(login));
    $('show-register').setAttribute('aria-pressed',String(register));
    $('show-recover').hidden=!login;
    $('name-label').hidden=!register;$('display-name').required=register;
    $('recovery-label').hidden=!recover;$('recovery-input').required=recover;
    $('registration-note').hidden=!register;$('username-help').hidden=!register;$('password-help').hidden=login;
    if(register)$('username').setAttribute('aria-describedby','username-help');else $('username').removeAttribute('aria-describedby');
    if(login)$('password').removeAttribute('aria-describedby');else $('password').setAttribute('aria-describedby','password-help');
    $('password-label').textContent=recover?'Новый пароль':'Пароль';
    $('password').autocomplete=login?'current-password':'new-password';$('password').minLength=login?1:15;
    if(navigate){
      $('password').value='';$('recovery-input').value='';message('');
      const url=new URL(location.href);
      if(login)url.searchParams.delete('mode');else url.searchParams.set('mode',kind);
      history.replaceState(null,'',url.pathname+url.search+url.hash);
      window.MelodiaNavigation?.refreshIdentity();
      $('auth-title').focus();
    }
    setPasswordVisible(false);providerVisibility(client.status());resetCaptcha();
    if(!login)loadCaptcha();
  }
  function clearPrivateView(){items.clear();$('melody-list').replaceChildren();$('feedback-list').replaceChildren();$('feedback-form').reset();$('password-form').reset();$('preferences-form').reset();$('profile-form').reset();$('profile-form').hidden=$('profile-numbers').hidden=true;$('profile-status').textContent='';clearEditor();$('composer').hidden=true;preferenceBase=profileBase=null;publicLoaded=false;}
  function clearAdministration(){
    adminLessons=adminSelected=adminOperation=null;
    adminLimit=24;adminDirty=adminLoading=adminSaving=false;marketingPeriod=null;marketingRequest++;
    $('admin-lesson-search').value='';
    $('admin-lesson-list').replaceChildren();$('admin-lesson-form').reset();$('admin-lesson-form').hidden=true;
    $('marketing-metrics').replaceChildren();$('marketing-metrics').hidden=true;
    $('marketing-days').replaceChildren();$('marketing-registrations').hidden=true;
  }
  function canManage(owner=client.status().user?.id){
    const state=client.status();
    return Boolean(owner&&state.user?.id===owner&&!state.locked&&state.permissions.chiefAdmin);
  }
  function renderAdminLessons(){
    const query=$('admin-lesson-search').value.trim().toLocaleLowerCase('ru-RU');
    const list=$('admin-lesson-list');
    const lessons=(adminLessons||[]).filter(lesson=>[lesson.title,lesson.stageTitle,lesson.id].join(' ').toLocaleLowerCase('ru-RU').includes(query));
    list.replaceChildren(...lessons.slice(0,adminLimit).map(lesson=>{
      const button=element('button',undefined,{type:'button','aria-pressed':String(lesson.id===adminSelected?.id)});
      button.append(element('strong',lesson.title),element('small',lesson.stageTitle,{class:'help'}));
      button.onclick=()=>{
        if(adminSaving||lesson.id===adminSelected?.id)return;
        if(adminDirty&&!confirm('Открыть другой урок и удалить несохранённые правки текста?'))return;
        selectAdminLesson(lesson);renderAdminLessons();$('admin-lesson-title').focus();
      };
      const row=element('li');row.append(button);return row;
    }));
    $('admin-course-status').textContent=lessons.length?'Найдено уроков '+lessons.length:'Уроки не найдены.';
    $('admin-lesson-more').hidden=lessons.length<=adminLimit;
  }
  function selectAdminLesson(lesson){
    adminSelected=lesson;
    adminDirty=false;adminOperation=null;
    $('admin-lesson-form').hidden=false;$('admin-publish-text').disabled=true;
    $('admin-reload-editor').hidden=true;$('admin-text-status').textContent='';
    $('admin-lesson-editor-title').textContent=lesson.title;
    $('admin-lesson-edition').textContent=lesson.publishedAt
      ? 'Опубликовано '+new Date(lesson.publishedAt).toLocaleString('ru-RU') : 'Редакция курса из сборки';
    $('admin-lesson-title').value=lesson.title;
    $('admin-lesson-goal').value=lesson.goal||'';
    $('admin-lesson-description').value=lesson.description||'';
    const url=window.MelodiaRoutes.trainerUrl({section:'learning',lesson:lesson.id});
    $('admin-lesson-preview').href=url+'?editor=review';
    $('admin-lesson-notes').href=url+'?editor=lesson';
  }
  async function loadAdminCourse({reload=false}={}){
    const owner=client.status().user?.id;
    if(!canManage(owner)||adminLoading||adminLessons&&!reload)return;
    adminLoading=true;
    $('admin-course-status').textContent='Загружаем уроки…';
    try{
      const {lessons}=await client.api('/admin/course');
      if(!canManage(owner))return;
      const selected=lessons.find(item=>item.id===adminSelected?.id)||lessons[0];
      adminLessons=lessons;
      if(selected)selectAdminLesson(selected);
      renderAdminLessons();
    }catch(error){if(canManage(owner))$('admin-course-status').textContent=error.message;}
    finally{if(canManage(owner))adminLoading=false;}
  }
  async function loadMarketing(){
    const owner=client.status().user?.id;
    const days=$('marketing-period').value;
    if(!canManage(owner)||marketingPeriod===days)return;
    marketingPeriod=days;
    const request=++marketingRequest;
    const status=$('marketing-status');
    status.textContent='Загружаем статистику…';
    $('marketing-metrics').hidden=$('marketing-registrations').hidden=true;
    try{
      const report=await client.api('/admin/marketing?days='+days);
      if(request!==marketingRequest||!canManage(owner))return;
      const format=new Intl.NumberFormat('ru-RU');
      const metrics=[
        ['Новые аккаунты',report.registrations],['Пользователи с MIDI-попытками',report.activeLearners],
        ['Зачтённые попытки',report.passedAttempts],['Новые открытые мелодии',report.publications]
      ];
      $('marketing-metrics').replaceChildren(...metrics.map(([label,count])=>{
        const group=element('div');group.append(element('dt',label),element('dd',format.format(count)));return group;
      }));
      $('marketing-metrics').hidden=false;
      const max=Math.max(1,...report.daily.map(day=>day.registrations));
      $('marketing-days').replaceChildren(...report.daily.slice().reverse().map(day=>{
        const row=element('li'),date=element('time',day.date.slice(8)+'.'+day.date.slice(5,7),{datetime:day.date});
        const track=element('span',undefined,{class:'management-bar','aria-hidden':'true'}),bar=element('span');
        bar.style.width=(day.registrations/max*100)+'%';
        track.append(bar);
        row.append(date,track,element('span',format.format(day.registrations)));
        return row;
      }));
      $('marketing-registrations').hidden=report.registrations===0;
      status.textContent=report.registrations?'Даты регистрации показаны по UTC.':'За этот период новых аккаунтов нет.';
    }catch(error){
      if(request===marketingRequest&&canManage(owner)){marketingPeriod=null;status.textContent=error.message;}
    }
  }
  function showAdministration(view,signedIn){
    $('admin-workspace').hidden=!view||!signedIn;
    if(!view||!signedIn)return;
    const permitted=canManage();
    $('admin-denied').hidden=permitted;
    $('admin-tabs').hidden=!permitted;
    for(const id of managementSections)$(id).hidden=!permitted||view!==id;
    for(const tab of $('admin-tabs').querySelectorAll('a')){
      if(tab.hash==='#'+view)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current');
    }
    if(permitted){
      if(view==='admin')void loadAdminCourse();
      else void loadMarketing();
    }
  }
  function renderWorkspace(){
    const state=client.status(),signedIn=Boolean(state.user)&&!state.locked,showPublic=location.hash==='#public-music';
    const destination=location.hash.slice(1),section=accountSections.includes(destination)?destination:'profile';
    const administration=managementSections.includes(destination)?destination:null;
    $('auth').hidden=signedIn||showPublic;
    $('account-intro').hidden=!signedIn||showPublic||Boolean(administration);
    $('private-workspace').hidden=!signedIn||!workspaceReady||showPublic||Boolean(administration);
    $('public-music').hidden=!showPublic;
    for(const id of accountSections)$(id).hidden=id!==section;
    for(const tab of document.querySelectorAll('[data-workspace-tabs] a')){
      if(tab.hash==='#'+section)tab.setAttribute('aria-current','page');
      else tab.removeAttribute('aria-current');
    }
    showAdministration(administration,signedIn);
    if(showPublic)document.title='Мелодии сообщества — melodiajest';
    else if(administration&&signedIn)document.title=(administration==='admin'?'Администрирование':'Маркетинг')+' — melodiajest';
    else if(signedIn)document.title='Мой аккаунт — melodiajest';
    else document.title=authKind==='login'?authViews.login.title:authViews[authKind].title+' — melodiajest';
    providerVisibility(state);
    if(signedIn||showPublic)resetCaptcha();else if(authKind!=='login')loadCaptcha();
    if(showPublic&&!publicLoaded&&!publicLoading){
      publicLoading=true;void loadPublic(true).catch(errorMessage).finally(()=>{publicLoading=false;});
    }
  }
  async function workspace(){const state=client.status(),signedIn=Boolean(state.user)&&!state.locked;
    $('auth-wait').hidden=true;workspaceReady=false;
    $('logout').hidden=$('pieces-nav').hidden=!signedIn;
    $('identity').textContent=signedIn?state.user.displayName:'';
    window.MelodiaNavigation?.account(signedIn,state.permissions.chiefAdmin);
    $('libreta-link').hidden=!state.sso.enabled||state.sso.linked||state.locked;
    $('libreta-linked').hidden=!state.sso.linked;
    $('praicer-link').hidden=!state.sso.praicer?.enabled||state.sso.praicer.linked||state.locked;
    $('praicer-linked').hidden=!state.sso.praicer?.linked;
    $('password-form').hidden=!state.passwordEnabled;
    if(loadedAccount!==(state.user?.id||null)){clearPrivateView();clearAdministration();loadedAccount=state.user?.id||null;}
    renderWorkspace();
    if(signedIn){
      const results=await Promise.allSettled([loadLibrary(),loadFeedback(),loadPreferences(),loadProfile(state.user.id)]);
      if(client.status().locked||client.status().user?.id!==state.user.id)return;
      workspaceReady=true;renderWorkspace();
      const failed=results.find(result=>result.status==='rejected');
      if(failed)message(failed.reason.message,true);
    }
  }
  async function loadLibrary(){const result=await client.api('/library');items.clear();$('melody-list').replaceChildren();for(const item of result.items){items.set(item.id,item);$('melody-list').append(melodyCard(item));}
    if(!result.items.length)$('melody-list').append(element('p','Пока нет своих мелодий. Добавь короткую фразу или перенеси запись из JSON каталога.'));
  }
  function action(text,icon,fn){const button=stickerControl('button',text,icon,{type:'button'});button.addEventListener('click',()=>void Promise.resolve().then(fn).catch(errorMessage));return button;}
  function melodyCard(item){const entry=item.data.entry,card=element('article',undefined,{class:'melody'});card.append(element('h3',entry.title));card.append(element('p',entry.description));
    card.append(element('p',item.publication?.visible?'Опубликована версия '+item.publication.melodyRevision+(item.publication.melodyRevision!==item.revision?' · есть новые личные правки':''):'Личная мелодия · версия '+item.revision,{class:'meta'}));
    const actions=element('div',undefined,{class:'actions'});actions.append(stickerControl('a','Играть','play',{href:window.MelodiaRoutes.trainerUrl({privateMelody:item.id})}),action('Редактировать','edit',()=>openEditor(item)),action('Скачать JSON','download',()=>download('melodiajest-melody-'+item.id+'.json',JSON.stringify({version:1,kind:'melodiajest-private-melody',data:item.data},null,2)+'\n')),
      action(item.publication?.visible?'Обновить публикацию':'Опубликовать для всех','send',()=>openPublish(item)));
    if(item.publication?.visible)actions.append(action('Снять публикацию','lock',async()=>{
      if(!confirm('Снять эту мелодию с общего доступа? Личная мелодия и история сохранятся.'))return;
      await client.api('/library/'+item.id+'/unpublish',{method:'POST',data:{expectedPublicationRevision:item.publication.revision}});await loadLibrary();await loadPublic(true);message('Публикация снята. Личная мелодия сохранена.');
    }));card.append(actions);return card;
  }
  function clearEditor(){editing=null;draftEntry=null;imported=null;melodyOperation=crypto.randomUUID();dirty=false;$('melody-form').reset();$('replace-notes-label').hidden=true;$('import-choice').replaceChildren();$('import-choice-label').hidden=true;$('use-import').hidden=true;}
  function openEditor(item=null){if(dirty&&!confirm('Оставить текущий черновик? Сначала можно скачать его JSON.'))return;clearEditor();editing=item;draftEntry=item?JSON.parse(JSON.stringify(item.data.entry)):null;
    $('composer-title').textContent=item?'Редактировать личную мелодию':'Новая мелодия';$('melody-title').value=draftEntry?.title||'';$('melody-description').value=draftEntry?.description||'';$('melody-pattern').value=draftEntry?.pattern||'';
    $('melody-origin').value=item?.data.origin||'original';$('melody-source').value=item?.data.source||'';$('composer').hidden=false;$('melody-title').focus();
  }
  function collectDraft({allowUnconfirmed=false}={}){
    const pattern=$('melody-pattern').value,changed=Boolean(draftEntry&&pattern!==draftEntry.pattern);
    if(changed&&!$('replace-notes').checked&&!allowUnconfirmed)throw Error('Подтверди замену нот без прежнего ритма и аппликатуры или верни исходные ноты.');
    let entry=draftEntry?JSON.parse(JSON.stringify(draftEntry)):{id:crypto.randomUUID(),themeId:'personal-melodies',contentKind:'piece',order:1,timeLimit:90,maxErrors:3,exam:false};
    if(changed){for(const key of ['rhythm','fingeringSpec','fingeringPlan','guide','learning','lessonReview'])delete entry[key];}
    Object.assign(entry,{title:$('melody-title').value.trim(),description:$('melody-description').value,pattern,contentKind:'piece'});
    return {entry,origin:$('melody-origin').value,source:$('melody-source').value};
  }
  function openPublish(item){publishItem=item;$('publication-preview').textContent=JSON.stringify(item.data,null,2);$('publication-rights').value='';$('publication-confirm').checked=false;$('publish-status').textContent='';$('publish-dialog').showModal();}
  async function loadPreferences(){const saved=await client.getObject('preferences');preferenceBase=saved;let raw={};try{raw=JSON.parse(saved.raw||'{}');}catch{}
    $('material-mode').value=['compact','expanded','hidden'].includes(raw.learningMaterialMode)?raw.learningMaterialMode:'compact';
    $('keyboard-size-pref').value=[61,76,88].includes(Number(raw.keyboardSize))?String(raw.keyboardSize):'61';
    $('keyboard-view-pref').value=raw.keyboardView==='focus'?'focus':'full';
    $('keyboard-labels-pref').value=raw.showNotes===false?(raw.showQwerty===false?'none':'qwerty'):(raw.showQwerty===false?'notes':'both');
    $('keyboard-fingers-pref').checked=raw.showFingers!==false;
  }
  async function loadProfile(owner){
    const [stats,profile]=await Promise.allSettled([client.api('/learning/state'),client.api('/learning/profile')]);
    if(client.status().locked||client.status().user?.id!==owner)return;
    if(stats.status==='fulfilled'){
      const value=stats.value;
      $('profile-xp').textContent=value.experience.musicXp+' XP';
      $('profile-steps').textContent=String(value.verifiedCompleted??value.completed);
      $('profile-memory').textContent=String(value.memoryCompleted??value.progress.filter(x=>x.memoryPassedAt).length);
      $('profile-numbers').hidden=false;
    }
    if(profile.status==='fulfilled'){
      profileBase=profile.value;$('profile-name').value=profileBase.displayName;
      $('profile-ranking').checked=profileBase.leaderboardVisible;
      $('profile-form').hidden=false;$('profile-status').textContent='';
    }else $('profile-status').textContent='Редактирование профиля сейчас недоступно.';
  }
  async function loadFeedback(){const result=await client.api('/feedback');$('feedback-list').replaceChildren();for(const item of result.items){const entry=element('article',undefined,{class:'feedback-entry'});entry.append(element('h3',item.title),element('p',({received:'Получено',reviewing:'На проверке',resolved:'Исправлено',declined:'Отклонено'})[item.status]||'Получено'),element('p',item.body));$('feedback-list').append(entry);}}
  async function loadPublic(reset=false){if(reset){publicOffset=0;$('public-list').replaceChildren();}const result=await client.api('/publications?offset='+publicOffset,{publicRequest:true});
    if(reset&&!result.items.length)$('public-list').append(element('p','Пока нет опубликованных мелодий. Первые авторские версии появятся здесь.'));
    let reactions=new Map();
    if(result.items.length){
      try{
        const visible=await client.api('/publication-reactions?ids='+encodeURIComponent(result.items.map(item=>item.id).join(',')),{publicRequest:true});
        reactions=new Map(visible.items.map(row=>[row.id,row]));
      }catch{ /* The public music stays readable during an API update. */ }
    }
    for(const item of result.items){
      const card=element('article',undefined,{class:'melody'}),buttons=element('div',undefined,{class:'actions'});
      card.append(element('h3',item.data.entry.title),element('p','Опубликовал: '+item.author,{class:'meta'}),element('p',item.data.entry.description));
      buttons.append(stickerControl('a','Открыть и играть','play',{href:window.MelodiaRoutes.trainerUrl({publication:item.id})}));
      let reaction=reactions.get(item.id);
      if(reaction){
        if(client.status().user&&!client.status().locked){
          const button=stickerControl('button','','star',{type:'button'});
          const label=element('span');button.append(label);
          const sync=()=>{label.textContent='Нравится · '+reaction.likes;button.setAttribute('aria-pressed',String(reaction.liked));button.setAttribute('aria-label',(reaction.liked?'Убрать отметку':'Отметить «Нравится»')+' — '+item.data.entry.title+'. Отметок: '+reaction.likes);};
          sync();
          button.addEventListener('click',async()=>{
            button.disabled=true;
            try{
              reaction=await client.api('/publications/'+encodeURIComponent(item.id)+'/like',{method:'PUT',data:{liked:!reaction.liked,expectedRevision:reaction.revision,operationId:crypto.randomUUID()}});
              sync();
            }catch(error){errorMessage(error);}finally{button.disabled=false;}
          });
          buttons.append(button);
        }else buttons.append(element('span','Нравится · '+reaction.likes,{class:'help'}));
      }
      card.append(buttons);$('public-list').append(card);
    }
    publicOffset=result.nextOffset;$('more-public').hidden=result.items.length<20;publicLoaded=true;
  }
  for(const kind of ['login','register','recover'])$('show-'+kind).addEventListener('click',()=>{if(kind!==authKind)setAuth(kind,{navigate:true});});
  $('toggle-password').addEventListener('click',()=>setPasswordVisible($('password').type==='password'));
  $('auth-form').addEventListener('focusin',()=>loadCaptcha());
  $('network-sign-in').addEventListener('click',()=>void launchNetwork(false));
  const providerButtons=[...document.querySelectorAll('[data-libreta-mode],[data-praicer-mode]')];
  const providerLabels=providerButtons.map(button=>button.querySelector('[data-label]').cloneNode(true));
  function resetProviderButtons(){
    providerButtons.forEach((button,index)=>{button.disabled=false;button.querySelector('[data-label]').replaceWith(providerLabels[index].cloneNode(true));});
  }
  window.addEventListener('pageshow',resetProviderButtons);
  for(const choice of providerButtons)choice.addEventListener('click',async event=>{
    const button=event.currentTarget;
    const intent=++providerIntent;
    for(const choice of providerButtons)choice.disabled=true;
    button.querySelector('[data-label]').textContent='Открываем…';
    try{
      if(dirty)throw Error('Сначала сохрани мелодию или скачай её JSON.');
      const location=button.dataset.praicerMode
        ? await client.beginPraicer(button.dataset.praicerMode)
        : await client.beginLibreta(button.dataset.libretaMode,button.dataset.provider);
      if(intent===providerIntent)window.location.assign(location);
      else resetProviderButtons();
    }catch(error){resetProviderButtons();if(intent===providerIntent)errorMessage(error);}
  });
  $('auth-form').addEventListener('submit',event=>{event.preventDefault();void busy(event.currentTarget,async()=>{
    const kind=authKind;
    const data={username:$('username').value,password:$('password').value};
    if(kind==='register')data.displayName=$('display-name').value;
    if(kind==='recover')data.recoveryCode=$('recovery-input').value;
    if(client.status().captchaEnabled){
      if(!captchaProof){loadCaptcha();message('Пройди проверку безопасности.');$('auth-captcha').focus();return;}
      data.captcha=captchaProof;
    }
    let result;
    try {result=await client.auth(kind,data);}
    catch(error){resetCaptcha();loadCaptcha();throw error;}
    $('password').value='';$('recovery-input').value='';setPasswordVisible(false);
    showRecovery(result.recoveryCode);await workspace();message(kind==='register'?'Аккаунт создан. Сохрани резервный код.':'Вход выполнен.');
  });});
  const logout=()=>void busy($('auth-form'),async()=>{
    if(dirty)throw Error('Сначала сохрани или скачай черновик мелодии.');
    if(adminDirty)throw Error('У текста урока есть несохранённые правки. Сохрани их в разделе администрирования.');
    await client.logout();recoveryCode='';$('recovery-result').hidden=true;$('recovery-code').value='';clearEditor();$('composer').hidden=true;await workspace();setAuth('login',{navigate:true});message('Вы вышли из аккаунта.');
    try{localStorage.setItem(autoSsoKey,'signed-out');}catch{}
  });
  $('logout').addEventListener('click',logout);$('workspace-logout').addEventListener('click',logout);
  $('admin-lesson-search').addEventListener('input',()=>{if(canManage()&&adminLessons){adminLimit=24;renderAdminLessons();}});
  $('admin-lesson-more').addEventListener('click',()=>{if(canManage()&&adminLessons){adminLimit+=24;renderAdminLessons();}});
  $('admin-lesson-form').addEventListener('input',()=>{
    if(!adminSelected||!canManage())return;
    adminDirty=$('admin-lesson-title').value.trim()!==adminSelected.title||
      $('admin-lesson-goal').value.trim()!==(adminSelected.goal||'')||
      $('admin-lesson-description').value.trim()!==(adminSelected.description||'');
    adminOperation=null;
    $('admin-publish-text').disabled=!adminDirty;
  });
  $('admin-reload-editor').addEventListener('click',()=>{
    if(!adminDirty||confirm('Загрузить опубликованный текст и удалить несохранённые правки?'))void loadAdminCourse({reload:true});
  });
  $('admin-lesson-form').addEventListener('submit',async event=>{
    event.preventDefault();
    const form=event.currentTarget,fields=[...form.querySelectorAll('input,textarea')];
    const owner=client.status().user?.id,lesson=adminSelected,save=$('admin-publish-text'),status=$('admin-text-status');
    if(!canManage(owner)||!lesson||!adminDirty||save.disabled)return;
    adminOperation??=crypto.randomUUID();
    save.disabled=adminSaving=true;
    for(const field of fields)field.readOnly=true;
    form.setAttribute('aria-busy','true');
    status.textContent='Публикуем текст…';
    try{
      const updated=await client.api('/admin/course/'+encodeURIComponent(lesson.id),{method:'PUT',data:{
        title:$('admin-lesson-title').value,goal:$('admin-lesson-goal').value,description:$('admin-lesson-description').value,
        expectedRevision:lesson.textRevision,operationId:adminOperation
      }});
      if(!canManage(owner))return;
      adminLessons=adminLessons.map(item=>item.id===updated.id?updated:item);
      if(adminSelected?.id===updated.id){selectAdminLesson(updated);status.textContent='Текст опубликован в курсе.';}
      renderAdminLessons();
    }catch(error){
      if(!canManage(owner)||adminSelected?.id!==lesson.id)return;
      status.textContent=error.message;
      $('admin-reload-editor').hidden=error.code!=='REVISION_CONFLICT';
    }finally{
      adminSaving=false;
      form.removeAttribute('aria-busy');
      for(const field of fields)field.readOnly=false;
      if(canManage(owner))save.disabled=!adminDirty;
    }
  });
  $('marketing-period').addEventListener('change',()=>void loadMarketing());
  $('download-recovery').addEventListener('click',()=>download('melodiajest-recovery.txt','melodiajest\nЛогин: '+client.status().user.username+'\nРезервный код: '+recoveryCode+'\nНе публикуйте этот файл.\n'));
  $('recovery-done').addEventListener('click',()=>{$('recovery-result').hidden=true;$('recovery-code').value='';recoveryCode='';});
  $('new-melody').addEventListener('click',()=>openEditor());$('cancel-melody').addEventListener('click',()=>{if(dirty&&!confirm('Закрыть черновик? Несохранённое можно сначала скачать в JSON.'))return;clearEditor();$('composer').hidden=true;$('new-melody').focus();});
  $('melody-form').addEventListener('input',()=>{dirty=true;$('replace-notes-label').hidden=!draftEntry||$('melody-pattern').value===draftEntry.pattern;});
  $('melody-form').addEventListener('submit',event=>{event.preventDefault();void busy(event.currentTarget,async()=>{
    const data=collectDraft();const saved=await client.api(editing?'/library/'+editing.id:'/library',{method:editing?'PUT':'POST',data:editing?{expectedRevision:editing.revision,data}:{data,operationId:melodyOperation}});
    dirty=false;editing=saved;draftEntry=JSON.parse(JSON.stringify(saved.data.entry));$('replace-notes').checked=false;$('replace-notes-label').hidden=true;await loadLibrary();message('Личная мелодия сохранена в аккаунте. Публикация — отдельное действие.');
  });});
  $('export-draft').addEventListener('click',()=>{try{download('melodiajest-private-draft.json',JSON.stringify({version:1,kind:'melodiajest-private-melody',data:collectDraft({allowUnconfirmed:true})},null,2)+'\n');}catch(error){errorMessage(error);}});
  $('catalog-file').addEventListener('change',()=>void busy($('melody-form'),async()=>{
    const file=$('catalog-file').files[0];if(!file)return;if(file.size>5*1024*1024)throw Error('Для импорта одной мелодии выбери JSON до 5 МБ.');const text=await file.text();let value;
    try{value=JSON.parse(text);}catch{throw Error('Файл не удалось прочитать как JSON.');}
    if(value.kind==='melodiajest-private-melody'&&value.version===1&&value.data?.entry){imported=[value.data];}
    else{const catalog=window.CatalogTransfer.read(text);imported=catalog.lessons.map(entry=>({entry,origin:'adaptation',source:'Импорт из личной копии каталога. Уточни исходный источник перед публикацией.'}));}
    $('import-choice').replaceChildren();imported.forEach((item,index)=>$('import-choice').append(element('option',item.entry.title,{value:index})));$('import-choice-label').hidden=false;$('use-import').hidden=false;
  }));
  $('use-import').addEventListener('click',()=>{const value=imported?.[Number($('import-choice').value)];if(!value)return;if(editing){errorMessage(Error('Импорт открывается как новая личная мелодия. Нажми «Добавить мелодию».'));return;}
    draftEntry=JSON.parse(JSON.stringify(value.entry));draftEntry.contentKind='piece';$('melody-title').value=draftEntry.title;$('melody-description').value=draftEntry.description;$('melody-pattern').value=draftEntry.pattern;$('melody-origin').value=value.origin;$('melody-source').value=value.source;dirty=true;message('Запись вставлена в черновик. Проверь её перед сохранением.');
  });
  $('publish-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;void busy(form,async()=>{
    const item=publishItem;if(!item)return;try{await client.api('/library/'+item.id+'/publish',{method:'POST',data:{expectedRevision:item.revision,expectedPublicationRevision:item.publication?.revision||0,rightsConfirmed:$('publication-confirm').checked,rights:$('publication-rights').value}});}
    catch(error){$('publish-status').textContent=error.message;throw error;}
    $('publish-dialog').close();await loadLibrary();await loadPublic(true);message('Мелодия опубликована для всех.');
  });});$('cancel-publish').addEventListener('click',()=>$('publish-dialog').close());
  $('preferences-form').addEventListener('submit',event=>{event.preventDefault();void busy(event.currentTarget,async()=>{
    const value=JSON.parse(preferenceBase?.raw||'{}'),labels=$('keyboard-labels-pref').value;
    Object.assign(value,{learningMaterialMode:$('material-mode').value,keyboardSize:Number($('keyboard-size-pref').value),keyboardView:$('keyboard-view-pref').value,
      showNotes:labels==='both'||labels==='notes',showQwerty:labels==='both'||labels==='qwerty',showFingers:$('keyboard-fingers-pref').checked});
    preferenceBase=await client.saveObject('preferences',JSON.stringify(value));
    if(profileBase)profileBase.revision=preferenceBase.revision;
    message('Настройки сохранены в аккаунте.');
  });});
  $('profile-form').addEventListener('submit',event=>{event.preventDefault();void busy(event.currentTarget,async()=>{
    if(!profileBase)throw Error('Сначала дождись загрузки профиля.');
    profileBase=await client.api('/learning/profile',{method:'PUT',data:{displayName:$('profile-name').value,leaderboardVisible:$('profile-ranking').checked,expectedRevision:profileBase.revision,operationId:crypto.randomUUID()}});
    $('identity').textContent=$('profile-name').value=profileBase.displayName;
    $('profile-ranking').checked=profileBase.leaderboardVisible;
    $('profile-status').textContent='Профиль сохранён.';
    preferenceBase=await client.getObject('preferences');
    await client.checkSession();
  });});
  $('feedback-form').addEventListener('submit',event=>{event.preventDefault();void busy(event.currentTarget,async()=>{
    await client.api('/feedback',{method:'POST',data:{title:$('feedback-title-input').value,body:$('feedback-body').value,target:$('feedback-target').value,operationId:feedbackOperation}});feedbackOperation=crypto.randomUUID();$('feedback-form').reset();await loadFeedback();message('Предложение получено. Оно доступно тебе и очереди проверки.');
  });});
  $('password-form').addEventListener('submit',event=>{event.preventDefault();void busy(event.currentTarget,async()=>{
    const result=await client.auth('password',{currentPassword:$('current-password').value,password:$('new-password').value});$('password-form').reset();showRecovery(result.recoveryCode);message('Пароль изменён. Старые сеансы завершены; сохрани новый резервный код.');
  });});
  $('more-public').addEventListener('click',()=>void loadPublic().catch(errorMessage));
  $('pending-export').addEventListener('click',()=>download('melodiajest-private-pending.json',client.pendingExport()));
  window.addEventListener('beforeunload',event=>{if(dirty||adminDirty||client.status().pending){event.preventDefault();event.returnValue='';}});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void client.checkSession();});
  window.addEventListener('hashchange',renderWorkspace);
  (async()=>{
    const address=new URL(window.location.href),entry=address.searchParams.has('network')?'network':address.searchParams.has('praicer')?'praicer':'libreta';
    const result=address.searchParams.get(entry);
    const mode=address.searchParams.get('mode');
    setAuth(mode==='register'||mode==='recover'?mode:'login');
    if(result){address.searchParams.delete(entry);history.replaceState(null,'',address.pathname+address.search+address.hash);}
    const notices=new Map([
      ['signed-in',`Вход через ${entry} выполнен.`],['linked',`Аккаунт ${entry} привязан.`],['cancelled',`Вход через ${entry} отменён.`],
      ['expired',`Запрос на вход устарел. Начни вход через ${entry} заново.`],['conflict','Этот аккаунт уже связан с другим профилем.'],
      ['closed','Регистрация пока закрыта. Можно войти в уже связанный аккаунт.'],['unavailable',`Не удалось подтвердить вход через ${entry}. Попробуй ещё раз.`]
    ]);
    try{
      const state=await client.init();await workspace();
      if(state.user&&(result==='signed-in'||result==='linked'))client.announceSessionChange();
      if(entry==='network'&&result){
        if(result==='signed-in')return;
        if(result==='choose'&&!state.user)await showNetworkChoices();
        else if(result==='no-session'||result==='unavailable'){
          if(manualSsoNavigation()){
            message(result==='no-session'?'Активный сеанс не найден. Выбери способ входа.':'Сейчас не удалось проверить сеанс. Выбери способ входа.');
          }
        }else if(notices.has(result))message(result==='expired'?'Проверка сеанса устарела. Начни вход заново.':notices.get(result),true);
        return;
      }
      if(notices.has(result))message(notices.get(result),!['signed-in','linked','cancelled'].includes(result));
      if(!result&&!state.user&&!state.locked&&authKind==='login'&&state.sso.network?.enabled&&autoSsoAllowed())void launchNetwork(true);
    }catch(error){$('auth-wait').hidden=true;$('auth').hidden=false;errorMessage(error);}
  })();
})();
