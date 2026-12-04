/* Shared standalone badge, independent of lesson runtimes. */
(function () {
  'use strict';
  const label = '50% OFF — ask about offer eligibility';
  function install() {
    if (document.querySelector('[data-ai-slingshot]')) return;
    const link = document.createElement('a');
    link.className = 'ai-slingshot-offer';
    link.dataset.aiSlingshot = 'true';
    link.href = '/request-callback?course=50%25%20OFF%20Offer';
    link.setAttribute('aria-label', label); link.title = label;
    const picture = document.createElement('picture');
    const still = document.createElement('source');
    still.media = '(prefers-reduced-motion: reduce)'; still.srcset = '/offers/ai-slingshot-static.svg';
    const image = document.createElement('img');
    image.src = '/offers/ai-slingshot.svg'; image.alt = ''; image.width = 164; image.height = 102;
    picture.append(still, image); link.append(picture);
    const sql = document.querySelector('.sql-header-actions');
    if (sql) { sql.closest('.sql-header-row')?.classList.add('ai-offer-sql-row'); sql.insertBefore(link, sql.firstChild); return; }
    const header = document.querySelector('.master-top-nav-inner') || document.querySelector('#tinitiate-static-nav') || document.querySelector('.top-nav .nav-inner, .nav-actions, .header-actions');
    if (header) { header.classList.add('ai-offer-academy-host'); header.append(link); return; }
    // A few labs have no website header. Keep the badge in-flow, never over the lesson.
    const fallback = document.createElement('div'); fallback.className = 'ai-offer-fallback'; fallback.append(link); const outer = document.querySelector('body > header'); if (outer) outer.append(fallback); else document.body.prepend(fallback);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once:true}); else install();
})();
