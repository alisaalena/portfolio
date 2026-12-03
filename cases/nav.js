/* Переходы внизу страницы кейса: «Следующий кейс», «Все кейсы», «Полное портфолио».
   Порядок — как карточки на посадочной (/about/). Новый кейс: добавить строку сюда
   и подключить на странице кейса <script src="../nav.js" defer></script>. */
(function () {
  var KEJSY = [
    ['tasty-coffee', 'Tasty Coffee'],
    ['ekran-rukovoditelya', 'Сводка руководителя'],
    ['rabochaya-sreda', 'Рабочая среда на одной странице'],
    ['ctr', 'Мониторинг CTR на маркетплейсах'],
    ['portal-ozon', 'Портал конкурентного анализа Ozon'],
    ['sajt-tz-podryadchik', 'Сайт: от трёх исследований к ТЗ'],
    ['smyslovoe-yadro', 'Смысловое ядро: от ТЗ к прототипу'],
    ['prioritet-skladov', 'Приоритет складов Ozon'],
    ['hh-rynok', 'Рынок вакансий hh.ru и бланк интервью'],
    ['parsery-ili-servis', 'Свои парсеры или готовый сервис'],
    ['etalony-api', 'Эталоны API маркетплейсов и справки'],
    ['biznes-analitika-issledovaniya', 'Бизнес-аналитика: визуализация исследований'],
    ['fotografiya-dnya', 'Фотография рабочего дня'],
    ['kalkulyator-yunit-ekonomiki', 'Калькулятор юнит-экономики на Ozon']
  ];
  var parts = location.pathname.replace(/\/index\.html$/, '/').split('/').filter(Boolean);
  var slug = parts[parts.length - 1];
  var i = KEJSY.findIndex(function (k) { return k[0] === slug; });
  if (i < 0) return;
  var next = KEJSY[(i + 1) % KEJSY.length];
  var css = document.createElement('style');
  css.textContent =
    '.kejs-nav{max-width:1100px;margin:48px auto 72px;padding:0 16px;font:inherit;box-sizing:border-box}' +
    '.kejs-nav div{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;border-top:1px solid currentColor;border-top-color:color-mix(in srgb,currentColor 18%,transparent);padding-top:20px}' +
    '.kejs-nav a{color:inherit;text-underline-offset:.2em}' +
    '.kejs-nav .kejs-next{display:inline-block;padding:10px 18px;border-radius:999px;border:1px solid currentColor;text-decoration:none;font-weight:600;margin-right:auto}' +
    '.kejs-nav .kejs-next:hover,.kejs-nav .kejs-next:focus-visible{background:color-mix(in srgb,currentColor 10%,transparent)}';
  document.head.appendChild(css);
  var nav = document.createElement('nav');
  nav.className = 'kejs-nav';
  nav.setAttribute('aria-label', 'Другие кейсы');
  nav.innerHTML = '<div><a class="kejs-next" href="../' + next[0] + '/">Следующий кейс: ' + next[1] + ' →</a>' +
    '<a href="../">Все кейсы</a><a href="../../">Полное портфолио</a></div>';
  document.body.appendChild(nav);
})();
