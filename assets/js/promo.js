/* =========================================================
   限時活動開關（目前：聖誕夢想限定款）
   ・END：到這個時間後，所有活動區塊、頂部橫幅、訂購表單自動消失
   ・SOLD_OUT：書賣完時把 false 改成 true，各處會改顯示「已售完」
   ========================================================= */
(function () {
  var PROMO = {
    END: '2027-01-01T00:00:00+08:00',
    SOLD_OUT: false,
    URL: 'christmas/',
    BANNER: '🎄 聖誕夢想限定款：兩本夢想書＋品書時間單場 NT$1,000，至 12/31 →'
  };
  window.PROMO = PROMO;
  var expired = Date.now() >= new Date(PROMO.END).getTime();
  var root = (window.SITE && window.SITE.ROOT) || './';

  function run() {
    var html = document.documentElement;
    if (expired) {
      html.classList.add('promo-ended');
      document.querySelectorAll('[data-promo]').forEach(function (el) { el.hidden = true; el.remove(); });
      document.querySelectorAll('[data-promo-ended]').forEach(function (el) { el.hidden = false; });
      return;
    }
    if (PROMO.SOLD_OUT) {
      html.classList.add('promo-sold');
      document.querySelectorAll('[data-promo]').forEach(function (el) { el.classList.add('is-sold'); });
      document.querySelectorAll('[data-promo-go]').forEach(function (el) { el.textContent = '已售完，謝謝大家的支持'; });
      document.querySelectorAll('[data-promo-sold]').forEach(function (el) { el.hidden = false; });
      document.querySelectorAll('[data-promo-live]').forEach(function (el) { el.hidden = true; });
    }
    // 頂部橫幅：活動頁本身不顯示；關閉後這次瀏覽不再出現
    if (document.body.hasAttribute('data-no-promo-banner') || PROMO.SOLD_OUT) return;
    try { if (sessionStorage.getItem('cp-promo-closed')) return; } catch (e) { /* ignore */ }
    var bar = document.createElement('div');
    bar.className = 'top-banner promo-banner';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', '限時活動');
    bar.innerHTML = '<p><a href="' + root + PROMO.URL + '?utm_source=site&amp;utm_medium=banner&amp;utm_campaign=xmas2026" data-track="promo_click" data-label="banner">' + PROMO.BANNER + '</a></p>' +
      '<button class="banner-close" type="button" aria-label="關閉公告">×</button>';
    bar.querySelector('button').addEventListener('click', function () {
      bar.remove();
      try { sessionStorage.setItem('cp-promo-closed', '1'); } catch (e) { /* ignore */ }
    });
    var skip = document.querySelector('.skip');
    if (skip && skip.nextSibling) skip.parentNode.insertBefore(bar, skip.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
