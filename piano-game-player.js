(function(root){
  'use strict';
  const sticker=name=>root.MelodiaStickers?.markup(name)||'';
  function create({client,readTrainer,prepareTrainer,onCatalogOpen,onOutcome,onCourseProgress}){
    let course=null,learning=null,result=null,submittedResult=null,notice='',preparing=false,focusResult=false;
    let resultGeneration=0;
    const routes=root.MelodiaRoutes;
    const openingQuery=routes?.trainerQuery(root.location)??new URLSearchParams(root.location.search);
    let catalogVisible=!openingQuery.has('lesson')&&openingQuery.get('challenge')!=='1'&&!/^[a-f0-9-]{36}$/.test(openingQuery.get('attempt')||''),advancedOpen=false;
    const capture=root.MelodiaLearning.create({client,requireLocks:true,onChange(){mount();}}),escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const current=()=>course?.lessons.find(row=>row.id===readTrainer().lessonId);
    function active(){const saved=capture.status().pending,t=readTrainer();return capture.status().ready&&saved?.attempt.lessonId===t.lessonId&&saved.attempt.gradeFingerprint===t.fingerprint;}
    async function load(selectOpeningLesson){
      const signedIn=Boolean(client.status().user);
      [course,learning]=await Promise.all([client.api('/course',{publicRequest:true}),signedIn?client.api('/learning/state'):null]);
      selectOpeningLesson?.();
      if(signedIn&&!client.status().locked){
        try{
          capture.read();
          const id=new URLSearchParams(root.location.search).get('attempt');
          if(id&&/^[a-f0-9-]{36}$/.test(id)){
            const saved=await client.api('/learning/attempts/'+id);
            if(saved.lessonId===readTrainer().lessonId&&saved.result)result=saved.result;
          }
        }catch(error){notice=error.message;}
      }
      root.document.body.classList.add('game-player');
      mount();
    }
    async function setCourseMode(mode){
      if(!learning)throw Error('Настройки курса пока не загрузились. Попробуй ещё раз.');
      const {ratingSystem,revision}=learning.preferences;
      try{
        const preferences=await client.api('/learning/preferences',{method:'PUT',data:{
          courseMode:mode,ratingSystem,expectedRevision:revision,operationId:crypto.randomUUID()
        }});
        learning={...learning,preferences};
      }catch(error){
        if(error.code==='REVISION_CONFLICT'){
          learning=await client.api('/learning/state');
          onCourseProgress?.();
        }
        throw error;
      }
    }
    async function start(){
      if(preparing)return;
      if(!client.status().user){root.location.href='/account';return;}
      if(capture.status().pending){notice='Есть предыдущая запись. Проверь сохранение или отмени незавершённую попытку.';mount();return;}
      if(!readTrainer().midiConnected)throw Error('Подключи MIDI-пианино для испытания. Виртуальные клавиши доступны для предварительного разбора.');
      const row=current(),trainer=readTrainer();if(trainer.openResponse===true||!row?.challengeReady)throw Error('Этот материал пока доступен для практики.');if(row.gradeFingerprint!==trainer.fingerprint)throw Error('В личной редакции изменены ноты или учебные параметры. Для XP открой исходный урок из маршрута.');
      const lessonId=trainer.lessonId,generation=resultGeneration;
      preparing=true;notice='Открываем попытку на сервере…';mount();
      try{
        const attempt=await capture.start(row,trainer.mode==='memory'?'memory':'challenge');
        if(generation!==resultGeneration||readTrainer().lessonId!==lessonId){
          await capture.cancel();
          notice='Попытка предыдущего урока закрыта.';
          return;
        }
        result=null;
        prepareTrainer(attempt);
        notice='Готово. Первая нота запускает пульс. После фразы дождись сохранения.';
      }
      finally{preparing=false;mount();}
    }
    async function complete(input){
      if(!active())return null;notice='Проверяем запись и сохраняем результат…';mount();
      const generation=resultGeneration;
      try{
        const saved=await capture.submit(input);
        if(resultGeneration===generation){result=submittedResult=saved;focusResult=true;}
        notice='Результат сохранён в аккаунте.';
        try{learning=await client.api('/learning/state');onCourseProgress?.();}catch{notice='Результат сохранён. Обновление маршрута пока недоступно.';}
        return saved;
      }
      catch(error){notice=error.message+' Запись сохранена для повтора отправки.';throw error;}finally{mount();}
    }
    function resetLocal(){
      resultGeneration++;
      result=null;
      if(preparing||!capture.status().ready)return;
      notice='Незавершённая попытка отменяется…';void capture.cancel().then(()=>{notice='Можно открыть новую попытку.';mount();}).catch(error=>{notice=error.message;mount();});
    }
    function retryResult(){
      if(result?.lessonId!==readTrainer().lessonId||!readTrainer().midiConnected||!client.status().user||capture.status().pending)return false;
      if(preparing)return true;
      if(current()?.gradeFingerprint!==readTrainer().fingerprint)return false;
      void start().catch(error=>{notice=error.message;mount();});
      return true;
    }
    async function recover(){const restored=await capture.recover();if(restored?.result){result=restored.result;focusResult=true;notice='Сохранение подтверждено сервером.';learning=await client.api('/learning/state');onCourseProgress?.();}else if(restored?.expired){notice='Срок попытки закончился; сервер подтвердил, что результата нет. Можно скачать запись и отменить попытку.';}else if(restored?.attempt){const t=readTrainer();if(restored.attempt.lessonId===t.lessonId&&restored.attempt.gradeFingerprint===t.fingerprint){preparing=true;try{prepareTrainer(restored.attempt);}finally{preparing=false;}notice='Попытка восстановлена. Начни фразу сначала.';}else notice='Незавершённая попытка относится к другому уроку. Можно отменить её.';}mount();}
    function exportCopy(){const text=capture.exportPending(),url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='melodiajest-private-attempt.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
    function resultDetails(row){
      const xp=result.xp,metrics=result.metrics,passed=result.passed;
      let html='<div class="result-summary"><h2 class="result-heading with-sticker" id="game-result-title" tabindex="-1">'+sticker(passed?'check':'repeat')+(passed?'Урок зачтён':result.cancelled?'Попытка отменена':'Нужен повтор')+'</h2><p class="reward-number">'+(xp.earned>0?'+':'')+escape(xp.earned)+' XP</p>'+
        (passed&&Number.isFinite(result.quality)?'<p class="result-quality" title="Качество исполнения">'+escape(result.quality)+' из 100</p>':'')+'</div>';
      if(metrics)html+='<div class="result-metrics">'+[['Ноты',metrics.notes],['Пульс',metrics.pulse],['Удержания',metrics.holds]].map(([title,value])=>'<div><span>'+title+'</span><strong>'+escape(value)+'%</strong></div>').join('')+'</div>';
      if(row&&result.musicVersion!==row.musicVersion)html+='<p class="result-note">Результат относится к прежней музыкальной редакции. История и полученный опыт сохранены.</p>';
      const reasons=result.assessment?.reasons;
      if(reasons?.length)html+='<ul class="result-reasons">'+reasons.map(reason=>'<li>'+escape(reason)+'</li>').join('')+'</ul>';
      else html+='<p class="result-note">'+(xp.earned?'Новый лучший результат по этому навыку.':result.cancelled?'Можно начать новую попытку.':'Опыт начисляется за улучшение лучшего результата.')+'</p>';
      if(metrics)html+='<details class="xp-details"><summary>Как посчитан результат</summary><p>Качество чистой попытки складывается из пульса (45%), удержаний (45%) и одновременности аккордов (10%). Эта попытка набрала '+escape(result.quality)+' из 100.</p><p>За чистый дубль начисляется 60 XP плюс 40% от качества с округлением. За повтор в профиль попадает разница с прежним лучшим результатом. Лучший результат по навыку: '+escape(xp.bestForGoal)+' XP.</p></details>';
      return html;
    }
    function resultLinks(t){
      const next=learning?learning.nextLessonId:result.nextLessonId;
      return (result.passed&&next?'<a class="with-sticker" href="'+escape(routes.trainerUrl({lesson:next,challenge:'1'}))+'">'+sticker('next')+'Продолжить зачётный маршрут</a>':'')+
        '<a class="with-sticker" href="/?lessonDiscussion='+encodeURIComponent(t.lessonId)+'">'+sticker('chat')+'Оценить и обсудить урок</a>';
    }
    function panelHtml(portal){
      const t=readTrainer(),row=current(),pending=capture.status().pending,working=preparing||capture.status().busy,blind=t.mode==='memory'&&!t.completed,openResponse=t.openResponse===true;
      let html='<a class="player-course-return with-sticker" href="/#course">'+sticker('back')+'К маршруту курса</a>';
      if(!portal&&result&&result.lessonId===t.lessonId){
        html+='<section class="game-result" aria-labelledby="game-result-title">'+resultDetails(row)+'<div class="result-actions">'+
          '<button type="button" class="small-action with-sticker" id="game-try-again">'+sticker('repeat')+'Сыграть ещё раз</button>'+resultLinks(t)+'</div></section>';
      }else if(row){
        html+='<section class="game-status-panel" aria-label="Условия зачёта"><div><h2 class="with-sticker">'+sticker(row.challengeReady?'midi':'book')+(openResponse?'Свой музыкальный ответ':blind?'Игра из памяти':row.challengeReady?'Испытание на MIDI':'Практика')+'</h2><p>'+escape(notice||(openResponse?'Придумай свой ответ и сверь пульс, окончание и удобство самостоятельно.':row.challengeReady?'Темп '+row.bpm+' BPM. Для зачёта нужны точные ноты, ритм и удержания.':'Для этого материала ещё готовится автоматическая проверка.'))+'</p></div>';
        if(row.challengeReady&&!openResponse&&!active())html+='<button type="button" class="'+(readTrainer().midiConnected?'primary-action':'small-action')+' with-sticker" id="game-start" '+(working||pending||client.status().user&&!readTrainer().midiConnected?'disabled':'')+'>'+sticker(client.status().user?'play':'login')+(client.status().user?'Начать испытание':'Войти для испытания')+'</button>';
        if(active())html+='<span class="form-note">'+(blind?'Запись из памяти готова':'Серверная попытка открыта')+'</span>';
        if(!blind&&!openResponse&&row.gradeFingerprint!==t.fingerprint)html+='<a class="with-sticker" href="'+escape(routes.trainerUrl({lesson:t.lessonId,challenge:'1'}))+'">'+sticker('course')+'Открыть исходную учебную редакцию</a>';
        html+='</section>';
      }
      if(pending&&!active())html+='<section class="game-status-panel"><div><h2>Есть незавершённая запись</h2><p>'+escape(notice||'Проверь результат до новой попытки. Смена аккаунта не переносит запись другому пользователю.')+'</p></div><div class="small-actions"><button type="button" id="game-recover" class="small-action with-sticker" '+(working?'disabled':'')+'>'+sticker('history')+'Проверить / восстановить</button><button type="button" id="game-export" class="quiet-action with-sticker">'+sticker('download')+'Скачать запись</button>'+(pending.kind!=='submitting'||pending.expiredConfirmed?'<button type="button" id="game-cancel" class="quiet-action" '+(working?'disabled':'')+'>Отменить попытку</button>':'')+'</div></section>';
      return html;
    }
    function mount(){
      const status=client.status();
      root.MelodiaNavigation?.account(Boolean(status.user&&!status.locked),status.permissions?.chiefAdmin);
      const main=document.querySelector('main.main');if(!main)return;
      const portalHost=document.getElementById('portal-practice-game');
      if(portalHost){
        const t=readTrainer(),row=current();
        const match=status.user&&!status.locked&&result?.lessonId===t.lessonId;
        onOutcome?.(match?{
          id:result,details:resultDetails(row),links:resultLinks(t),
          celebrate:result.passed&&result===submittedResult,
          recap:Boolean(result.passed&&row&&t.fingerprint===row.gradeFingerprint&&
            result.musicVersion===row.musicVersion&&result.editionVersion===row.editionVersion)
        }:null);
      }
      if(!course)return;
      const layout=document.querySelector('.layout');
      if(!document.querySelector('[data-portal-page="trainer"] .portal-menu-bar')){
        let bar=document.getElementById('player-site-head');
        if(!bar){bar=document.createElement('header');bar.id='player-site-head';bar.className='site-head';
          bar.innerHTML='<a href="/" class="melodia-brand" translate="no">melodiajest</a><a href="/#course">Маршрут</a><a href="/account">Мой аккаунт</a>';
          document.body.prepend(bar);}
        const sidebar=document.querySelector('.sidebar');
        if(sidebar){sidebar.id='player-catalog';sidebar.hidden=!catalogVisible;}
        layout?.classList.toggle('catalog-closed',!catalogVisible);
        let toggle=document.getElementById('player-catalog-toggle');
        if(!toggle){toggle=document.createElement('button');toggle.type='button';toggle.id='player-catalog-toggle';toggle.className='quiet-action with-sticker portal-link';toggle.setAttribute('aria-controls','player-catalog');toggle.innerHTML=sticker('book')+'Каталог';bar.append(toggle);}
        toggle.setAttribute('aria-expanded',String(catalogVisible));toggle.onclick=()=>{
          catalogVisible=!catalogVisible;
          mount();
          if(catalogVisible)onCatalogOpen?.();
        };
      }
      const account=document.querySelector(portalHost?'#app .catalog-save-notice':'#app > .catalog-save-notice');if(account)account.hidden=!status.pending&&!status.locked&&(!status.notice||status.notice==='Сохранено в аккаунте');
      let settings=document.getElementById('player-advanced');if(!portalHost&&!settings){settings=document.createElement('details');settings.id='player-advanced';settings.className='player-advanced';settings.open=advancedOpen;settings.innerHTML='<summary>Звук, MIDI и внешний вид тренажёра</summary>';settings.ontoggle=()=>{advancedOpen=settings.open;};for(const section of Array.from(main.children).filter(child=>child.matches('section.box')))settings.append(section);(layout||main).append(settings);}
      let node=document.getElementById('game-player-root');
      if(!node){
        node=document.createElement('div');node.id='game-player-root';
        const lessonHeader=main.querySelector('.hero');
        if(portalHost)portalHost.append(node);
        else if(lessonHeader)lessonHeader.after(node);
        else main.prepend(node);
      }
      node.innerHTML=panelHtml(Boolean(portalHost));
      // Keep the existing live region and aria-describedby target in the visible
      // player, outside the legacy account panel that may be hidden after saving.
      const accountStatus=document.getElementById('service-account-status');
      if(accountStatus){
        accountStatus.classList.add('player-account-status');accountStatus.setAttribute('aria-atomic','true');
        accountStatus.setAttribute('data-state',status.locked?'locked':status.pending?'pending':status.notice==='Сохранено в аккаунте'?'saved':'info');
        const message=status.notice||(status.user?'Настройки и личные правки сохраняются в аккаунте.':'Войди, чтобы сохранять результаты и настройки.');
        if(accountStatus.textContent!==message)accountStatus.textContent=message;
        const host=portalHost||main;
        if(accountStatus.parentNode!==host||node.nextSibling!==accountStatus)host.insertBefore(accountStatus,node.nextSibling);
      }
      if(!readTrainer().midiConnected&&!readTrainer().completed){const target=node.querySelector('.game-status-panel');if(target&&!document.getElementById('game-midi-connect')){const button=document.createElement('button');button.type='button';button.id='game-midi-connect';button.className='primary-action with-sticker';button.innerHTML=sticker('midi')+'Подключить MIDI';target.append(button);button.onclick=()=>document.getElementById('midi-btn')?.click();}}
      function bind(id,fn){const button=document.getElementById(id);if(button)button.onclick=()=>void Promise.resolve().then(fn).catch(error=>{notice=error.message;mount();});}
      bind('game-start',start);bind('game-try-again',async()=>{result=null;await start();});bind('game-recover',recover);bind('game-export',exportCopy);bind('game-cancel',async()=>{const saved=await capture.cancel();if(saved?.result){result=saved.result;focusResult=true;}notice=saved?.result?.passed?'Результат уже был сохранён сервером.':'Незавершённая попытка отменена.';mount();});
      if(focusResult&&!portalHost){document.getElementById('game-result-title')?.focus({preventScroll:true});focusResult=false;}
    }
    return {load,mount,active,complete,resetLocal,retryResult,setCourseMode,invalidateAccount:()=>capture.releaseOwnership(),status:()=>({course,learning,result,pending:capture.status().pending}),start};
  }
  root.PianoGamePlayer={create};
})(typeof window==='object'?window:globalThis);
