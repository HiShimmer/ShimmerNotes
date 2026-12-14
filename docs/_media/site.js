(() => {
  const language = document.getElementById('language');
  const theme = document.getElementById('theme');
  language.setAttribute('aria-checked', english);
  language.title = english ? '切换到中文' : 'Switch to English';
  language.setAttribute('aria-label', language.title);
  language.onclick = () => {
    localStorage.setItem('notes.lang', english ? 'zh' : 'en');
    const url = new URL(location.href);
    url.hash = url.hash.split('?')[0];
    location.replace(url);
    location.reload();
  };
  function syncTheme() {
    theme.setAttribute('aria-checked', root.dataset.theme === 'dark');
    theme.title = english ? 'Dark mode' : '夜间模式';
    theme.setAttribute('aria-label', theme.title);
  }
  syncTheme();
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('notes.theme', root.dataset.theme);
    syncTheme();
  };
  const timeZone = 'Asia/Tokyo';
  const clockFormat = new Intl.DateTimeFormat(english ? 'en-GB' : 'zh-CN', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
  const hourFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone, hour: '2-digit', hourCycle: 'h23',
  });

  function updateWelcome() {
    const now = new Date();
    const hour = Number(hourFormat.format(now));
    const greeting = hour < 5 ? '夜深了' : hour < 11 ? '早上好'
      : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
    const greetingElement = document.getElementById('site-greeting');
    const clockElement = document.getElementById('site-clock');
    const salutation = hour < 5 ? 'Good night' : hour < 12 ? 'Good morning'
      : hour < 18 ? 'Good afternoon' : 'Good evening';
    if (greetingElement) greetingElement.textContent = english
      ? `${salutation}, Shimmer` : `Hi, Shimmer · ${greeting}`;
    if (clockElement) {
      clockElement.textContent = clockFormat.format(now);
      clockElement.dateTime = now.toISOString();
    }
  }

  window.$docsify.plugins = (window.$docsify.plugins || []).concat((hook) => {
    hook.doneEach(updateWelcome);
  });
  updateWelcome();
  window.setInterval(updateWelcome, 1000);
  document.addEventListener('visibilitychange', updateWelcome);
})();
