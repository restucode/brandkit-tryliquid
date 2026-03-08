(function () {
  const $ = id => document.getElementById(id);
  const app = $('app-sections');
  const DL = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
  const EYE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;

  function assetCard(path, name) {
    return `<div class="asset-card fade-in">
    <div class="preview" data-fullview="${path}"><img src="${path}" alt="${name}" loading="lazy"></div>
    <div class="info"><span class="name" title="${name}">${name}</span>
      <div class="actions">
        <button class="btn-icon" data-fullview="${path}" title="Full View">${EYE}</button>
        <a href="${path}" download class="btn-icon" title="Download">${DL}</a>
      </div>
    </div>
  </div>`;
  }

  function emojiCard(path, name) {
    return `<div class="emoji-card fade-in">
    <div class="preview" data-fullview="${path}"><img src="${path}" alt="${name}" loading="lazy"></div>
    <div class="overlay-actions">
      <button class="btn-icon" data-fullview="${path}" title="Full View">${EYE}</button>
      <a href="${path}" download class="btn-icon" title="Download">${DL}</a>
    </div>
  </div>`;
  }

  function stickerCard(path, name) {
    return `<div class="sticker-card fade-in">
    <div class="preview" data-fullview="${path}"><img src="${path}" alt="${name}" loading="lazy"></div>
    <div class="overlay-actions">
      <button class="btn-icon" data-fullview="${path}" title="Full View">${EYE}</button>
      <a href="${path}" download class="btn-icon" title="Download">${DL}</a>
    </div>
  </div>`;
  }

  function masonryItem(path, name) {
    return `<div class="masonry-item fade-in">
    <img src="${path}" alt="${name}" data-fullview="${path}" loading="lazy">
    <div class="overlay-actions">
      <button class="btn-icon" data-fullview="${path}" title="Full View">${EYE}</button>
      <a href="${path}" download class="btn-icon" title="Download">${DL}</a>
    </div>
  </div>`;
  }

  const logoFiles = ['Favicon1', 'Favicon2', 'Full-Logo-Offblack', 'Full-Logo-Offwhite', 'Icon-Offblack', 'Icon-Offwhite'];
  const sizes = [
    { folder: '4K-3840w', suffix: '4K', label: '4K — 3840w' },
    { folder: 'XLarge-2048w', suffix: 'XLarge', label: 'XLarge — 2048w' },
    { folder: 'Large-1024w', suffix: 'Large', label: 'Large — 1024w' },
    { folder: 'Medium-800w', suffix: 'Medium', label: 'Medium — 800w' },
    { folder: 'Small-256w', suffix: 'Small', label: 'Small — 256w' },
  ];

  let html = `<section class="section" id="logos"><div class="section-header fade-in"><div class="section-title">Official Brand Kit Logo</div><p class="section-subtitle">Download logos in multiple sizes</p></div>`;
  sizes.forEach(s => {
    html += `<div class="size-badge fade-in">${s.label}</div>`;
    html += `<div class="asset-grid">`;
    logoFiles.forEach(f => {
      const name = `${f}-${s.suffix}.png`;
      const path = `official-brandkit/PNG/${s.folder}/${name}`;
      html += assetCard(path, name);
    });
    html += `</div><div style="height:40px"></div>`;
  });
  html += `</section>`;

  const colors = [
    { hex: '#121217', label: 'Primary Dark' },
    { hex: '#EBEBFF', label: 'Primary Light' },
    { hex: '#212126', label: 'Card Background' },
    { hex: '#F5F5FF', label: 'Accent Light' },
  ];
  html += `<section class="section" id="colors">
  <div class="section-header fade-in"><div class="section-title">Liquid - Color Palette</div>
  <p class="section-subtitle">Brand colors for consistent use across all media</p></div>
  <div class="palette-grid">`;
  colors.forEach(c => {
    const isDark = ['#121217', '#212126'].includes(c.hex);
    const textCol = isDark ? '#EBEBFF' : '#121217';
    html += `<div class="palette-card fade-in">
    <div class="palette-swatch" style="background:${c.hex}"></div>
    <div class="palette-info">
      <div><div class="hex">${c.hex}</div><div class="label">${c.label}</div></div>
      <button class="btn-copy" data-copy="${c.hex}">Copy</button>
    </div>
  </div>`;
  });
  html += `</div></section>`;

  html += `<section class="section" id="emoji">
  <div class="section-header fade-in"><div class="section-title">Liquid Emoji</div>
  <p class="section-subtitle">21 custom emoji for your community</p></div>
  <div class="emoji-grid">`;
  for (let i = 1; i <= 21; i++) {
    const path = `emoticon/${i}.webp`;
    html += emojiCard(path, `Emoji ${i}`);
  }
  html += `</div></section>`;

  const stickerFiles = [];
  for (let i = 1; i <= 22; i++) {
    const ext = [1, 3, 13, 16, 21, 22].includes(i) ? 'gif' : 'webp';
    stickerFiles.push({ path: `sticker/${i}.${ext}`, name: `Sticker ${i}` });
  }
  html += `<section class="section" id="stickers">
  <div class="section-header fade-in"><div class="section-title">Liquid Sticker</div>
  <p class="section-subtitle">22 stickers including animated GIFs</p></div>
  <div class="sticker-grid">`;
  stickerFiles.forEach(s => { html += stickerCard(s.path, s.name); });
  html += `</div></section>`;

  html += `<section class="section" id="spotlight">
  <div class="section-header fade-in"><div class="section-title">Liquid Spotlight</div>
  <p class="section-subtitle">High-resolution showcase images</p></div>
  <div class="masonry">`;
  for (let i = 1; i <= 10; i++) {
    html += masonryItem(`spotlight/${i}.png`, `Spotlight ${i}`);
  }
  html += `</div></section>`;

  app.innerHTML = html;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  const lightbox = $('lightbox'), lbImg = $('lightbox-img');
  document.querySelectorAll('[data-fullview]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      lbImg.src = el.getAttribute('data-fullview');
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  $('lightbox-close').addEventListener('click', closeLB);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLB(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });
  function closeLB() { lightbox.classList.remove('active'); document.body.style.overflow = ''; setTimeout(() => lbImg.src = '', 300); }

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const hex = btn.getAttribute('data-copy');
      navigator.clipboard.writeText(hex).then(() => {
        btn.textContent = 'Copied!'; btn.classList.add('copied');
        showToast(`Copied ${hex}`);
        setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1500);
      });
    });
  });
  function showToast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2000); }

})();
