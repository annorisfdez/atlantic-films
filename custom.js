(() => {
  const ready = fn => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn, {once:true}) : fn();
  ready(() => {
    const projects = [...document.querySelectorAll('.home__hero__projects-list-item')];
    const hero = document.querySelector('.home__hero');
    const bg = document.querySelector('img.home__hero__video');
    let current = 0;
    function show(index) {
      if (!projects.length) return;
      current = (index + projects.length) % projects.length;
      const item = projects[current];
      const name = [...item.children].filter(e=>e.tagName==='DIV').at(-1)?.textContent.trim() || 'Selected production';
      projects.forEach((e,i)=> {e.classList.toggle('selected', i===current);e.setAttribute('aria-pressed',String(i===current));});
      if (bg) {bg.src=item.dataset.photo; bg.classList.add('is-active');bg.loading='eager';}
      const title = document.querySelector('.home__hero__projects-current-right h4');
      if (title) title.textContent = name;
      const by = document.querySelector('.home__hero__projects-current__made-by');
      const dir = document.querySelector('.home__hero__projects-current__director');
      if (by) by.textContent = item.dataset.madeBy || 'Atlantic Films';
      if (dir) dir.textContent = item.dataset.director || 'Creative studio';
      const next = document.querySelector('img.home__hero__next-video-preview');
      if (next) next.src = projects[(current+1)%projects.length].dataset.photo;
    }
    projects.forEach((item,i)=>{
      item.setAttribute('role','button');item.tabIndex=0;
      item.addEventListener('click',()=>show(i));
      item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i);}});
    });
    document.querySelectorAll('.home__projects-nav-item').forEach(button=>{
      button.setAttribute('role','button');button.tabIndex=0;
      const run=()=>show(current+(button.getAttribute('go')==='back'?-1:1));
      button.addEventListener('click',run);button.addEventListener('keydown',e=>{if(e.key==='Enter')run();});
    });
    const preview=document.querySelector('.home__hero__next-video-preview-frame');
    preview?.addEventListener('click',()=>show(current+1));
    if (hero) {hero.classList.add('hero-intro-complete'); show(0);}
    // A single image viewer also serves project contact sheets.
    const dialog=document.createElement('dialog');dialog.className='af-viewer';
    dialog.innerHTML='<button class="af-viewer-close" aria-label="Close image viewer">CLOSE ×</button><img alt=""><div class="af-viewer-caption"></div><div class="af-viewer-controls"><button data-dir="-1" aria-label="Previous image">← PREVIOUS</button><span></span><button data-dir="1" aria-label="Next image">NEXT →</button></div>';
    document.body.append(dialog);
    let gallery=[], active=0;
    const paint=()=>{
      const item=gallery[active];
      dialog.querySelector('img').src=item.src;dialog.querySelector('img').alt=item.title;
      dialog.querySelector('.af-viewer-caption').textContent=item.title;
      dialog.querySelector('.af-viewer-controls span').textContent=`${String(active+1).padStart(2,'0')} / ${String(gallery.length).padStart(2,'0')}`;
    };
    const open=(items,index)=>{gallery=items;active=index;paint();dialog.showModal();};
    dialog.querySelector('.af-viewer-close').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();const dir=e.target.closest('[data-dir]');if(dir){active=(active+Number(dir.dataset.dir)+gallery.length)%gallery.length;paint();}});
    dialog.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){active=(active+(e.key==='ArrowRight'?1:-1)+gallery.length)%gallery.length;paint();}});
    const cards=[...document.querySelectorAll('.work__gallery__item, .long-format__gallery-item')];
    const cardImages=cards.map(el=>({src:el.dataset.photo||el.querySelector('img')?.src,title:el.querySelector('h3,.long-format__gallery-item__title')?.textContent.trim()||'Selected work'}));
    cards.forEach((el,i)=>{
      el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','View '+cardImages[i].title);
      el.addEventListener('click',()=>open(cardImages,i));el.addEventListener('keydown',e=>{if(e.key==='Enter')open(cardImages,i);});
    });
    document.querySelectorAll('.work__switcher .switcher__button, .gallery__nav .switcher__button').forEach((button,i)=>{
      button.tabIndex=0;button.setAttribute('role','button');
      button.addEventListener('click',()=>{
        if(i===1&&cards.length){open(cardImages,0);return;}
        document.querySelector('.work__gallery')?.classList.toggle('af-large-grid');
      });
    });
    // Local contact panel: no messages leave this browser.
    const contact=document.createElement('dialog');contact.className='af-contact';
    contact.innerHTML='<button class="af-contact-close" aria-label="Close contact">CLOSE ×</button><p>ATLANTIC FILMS / LET’S TALK</p><h2>Your next story<br>starts here.</h2><form><label>Your name<input name="name" autocomplete="name" required placeholder="Name"></label><label>Your email<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label><label>Your brief<textarea name="brief" required placeholder="Tell us what you have in mind…" rows="3"></textarea></label><button type="submit">SAVE YOUR BRIEF ↗</button><small>Local preview · Your brief stays in this browser.</small><output aria-live="polite"></output></form>';
    document.body.append(contact);contact.querySelector('.af-contact-close').onclick=()=>contact.close();
    contact.querySelector('form').addEventListener('submit',e=>{
      e.preventDefault();const data=Object.fromEntries(new FormData(e.target));localStorage.setItem('atlantic-films.brief',JSON.stringify(data));contact.querySelector('output').textContent='Brief saved locally. Thank you, '+data.name+'.';
    });
    document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.getAttribute('href')?.startsWith('mailto:')){e.preventDefault();e.stopImmediatePropagation();contact.showModal();}},true);
    const badge=document.createElement('button');badge.className='af-preview';badge.textContent='AF® / LOCAL PREVIEW';badge.onclick=()=>contact.showModal();document.body.append(badge);
    // Show the portfolio submenu for keyboard users, too.
    document.querySelectorAll('.header a[href="#"]').forEach(a=>{
      if(a.textContent.includes('WORK'))a.setAttribute('href','/work');
      if(a.textContent.includes('ENG')){a.removeAttribute('href');a.setAttribute('aria-label','English');}
    });
    document.querySelectorAll('form:not(.af-contact form)').forEach(form=>form.addEventListener('submit',e=>e.preventDefault()));
    document.documentElement.classList.remove('home-intro-pending');
  });
})();
