import {contactMarkup,footerMarkup} from './site-chrome.mjs';
// Chrome only. Do not alter Academy navigation, modules, dashboard links, scripts or access.
function mount(){
 if(!document.body)return;
 if(!document.getElementById('tia-contact-strip')){
  const bar=document.createElement('div');bar.id='tia-contact-strip';bar.innerHTML=contactMarkup();
  const legacy=document.querySelector('.sql-contact-strip, .master-contact-strip, .master-contact-bar');
  if(legacy)legacy.replaceWith(bar);else document.body.prepend(bar);
 }
 if(!document.getElementById('tia-site-footer')){
  const footer=document.createElement('footer');footer.id='tia-site-footer';footer.innerHTML=footerMarkup();
  const sql=document.getElementById('sql-site-footer');
  if(sql){sql.replaceChildren(footer);return;}
  const legacy=document.querySelector('footer.site-footer, footer.sql-footer, footer:has([data-footer-phones])');
  if(legacy)legacy.replaceWith(footer);else document.body.append(footer);
 }
}
// Wait for the legacy SQL/Python chrome and other deferred scripts to initialize.
if(document.readyState==='complete')mount();else window.addEventListener('load',mount,{once:true});

// TinitiateAI Curriculum Fiddle Integration
function mountCurriculumFiddles() {
  if (!/^\/masterclasses\/(?:index\.html)?$/.test(location.pathname)) {
    return;
  }

  const subjects = [
    ['python', 'Python Fiddle'],
    ['sql', 'SQL Fiddle']
  ];

  for (const [subject, label] of subjects) {
    const original = document.querySelector(
      `.mega-category-list > a.mega-category-item[href="foundational/${subject}/index.html"]`
    );

    if (!original) continue;

    if (original.parentElement.querySelector(
      `[data-tia-fiddle="${subject}"]`
    )) continue;

    const link = original.cloneNode(true);
    const name = link.querySelector('.mega-item-name');

    if (!name) continue;

    link.href = `/fiddles/${subject}.html`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = `${label} (opens in a new tab)`;
    link.dataset.tiaFiddle = subject;
    link.setAttribute('aria-label', link.title);

    name.textContent = label;

    const arrow = link.querySelector('.mega-item-arrow');

    if (arrow) {
      arrow.textContent = '\u2197';
      arrow.setAttribute('aria-hidden', 'true');
    }

    original.after(link);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener(
    'DOMContentLoaded',
    mountCurriculumFiddles,
    { once: true }
  );
} else {
  mountCurriculumFiddles();
}

window.addEventListener(
  'load',
  mountCurriculumFiddles,
  { once: true }
);
