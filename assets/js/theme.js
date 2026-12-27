// 화면 테마: 기기 설정 → 라이트 → 다크 순서로 바뀐다. 고른 값은 브라우저에 저장된다.
// 화면이 깜빡이지 않도록 head에서 바로 실행한다.
(() => {
  const root = document.documentElement;
  const order = ['system', 'light', 'dark'];
  const text = root.lang === 'ko'
    ? { system: '화면 테마: 기기 설정', light: '화면 테마: 라이트', dark: '화면 테마: 다크' }
    : { system: 'Theme: system', light: 'Theme: light', dark: 'Theme: dark' };
  let now = 'system';
  try { now = localStorage.getItem('theme') || 'system'; } catch {}
  if (!order.includes(now)) now = 'system';
  const apply = () => {
    root.dataset.theme = now;
    const button = document.querySelector('.theme');
    if (button) { button.title = text[now]; button.setAttribute('aria-label', text[now]); }
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelector('.theme')?.addEventListener('click', () => {
      now = order[(order.indexOf(now) + 1) % order.length];
      try { localStorage.setItem('theme', now); } catch {}
      apply();
    });
  });
  addEventListener('storage', e => {
    if (e.key === 'theme') { now = order.includes(e.newValue) ? e.newValue : 'system'; apply(); }
  });
})();
