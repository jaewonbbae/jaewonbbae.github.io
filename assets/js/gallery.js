// 사진을 누르면 크게 보여 준다. 스크립트가 꺼져 있으면 사진 파일이 그대로 열린다.
(() => {
  const links = [...document.querySelectorAll('.gallery a')];
  const box = document.querySelector('.viewer');
  if (!links.length || !box || !box.showModal) return;
  const img = box.querySelector('img');
  const cap = box.querySelector('p');
  let now = 0;
  const show = i => {
    now = (i + links.length) % links.length;
    const thumb = links[now].querySelector('img');
    img.src = links[now].href;
    img.alt = thumb.alt;
    cap.textContent = thumb.alt;
  };
  links.forEach((a, i) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
    box.showModal();
  }));
  box.querySelector('.prev').addEventListener('click', () => show(now - 1));
  box.querySelector('.next').addEventListener('click', () => show(now + 1));
  box.querySelector('.close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(now - 1);
    if (e.key === 'ArrowRight') show(now + 1);
  });
})();
