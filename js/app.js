/* ANA SUNUM MOTORU: Akıllı Resim Yükleyici, Slayt Akışı, Prezi Kamera & 2.2× Mercek */
(function () {
  const CFG = window.PRESENTATION_CONFIG;
  const slides = Array.from(document.querySelectorAll('.slide'));
  let current = 0;

  // 1. Akıllı Resim Yükleyici (.png / .jpg / .JPG farkını otomatik çözer)
  window.loadSmartImg = function (img, baseName, pref = 'jpg') {
    const exts = pref === 'png'
      ? ['png', 'jpg', 'JPG', 'PNG', 'jpeg']
      : ['jpg', 'JPG', 'png', 'PNG', 'jpeg'];
    let idx = 0;
    const tryNext = () => {
      if (idx >= exts.length) return;
      img.src = `assets/${baseName}.${exts[idx++]}`;
    };
    img.onerror = tryNext;
    tryNext();
  };

  function hydrateAllImages() {
    document.querySelectorAll('img[data-base]').forEach(img => {
      window.loadSmartImg(img, img.dataset.base, img.dataset.pref || 'jpg');
    });
  }

  // 2. Harita Üstü Yanıp Sönen Noktalar
  function initMarkers() {
    const layer = document.getElementById('markers-layer');
    layer.innerHTML = CFG.mapMarkers.map(m => `
      <div class="map-pin" data-id="${m.id}" style="left:${m.x / 10}%; top:${m.y / 10}%; --pin-color:${m.color}">
        <span class="pin-dot"></span>
        <span class="pin-label">${m.label}</span>
      </div>
    `).join('');
  }

  // 3. Slayta Geçiş + Harita Prezi Zoom
  function goTo(index, broadcast = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    document.body.classList.remove('map-peek');

    const meta = CFG.slides[current];
    const cam = document.getElementById('map-camera');
    cam.style.transform = `scale(${meta.camera.scale}) translate(${meta.camera.tx}%, ${meta.camera.ty}%)`;
    document.getElementById('map-dimmer').style.opacity = meta.camera.dim;

    // Odak noktalarını parlat
    document.querySelectorAll('.map-pin').forEach(p => {
      const focused = meta.focus.includes(p.dataset.id);
      p.classList.toggle('is-focus', focused);
      p.style.opacity = meta.focus.length === 0 ? 0.35 : (focused ? 1 : 0.45);
    });

    // HUD & İlerleme Çubuğu
    document.getElementById('hud-counter').textContent =
      `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    document.getElementById('hud-speaker').textContent = `${meta.speaker} · ${meta.q} — ${meta.title}`;
    document.getElementById('progress-bar').style.width = `${((current + 1) / slides.length) * 100}%`;

    // Slayt 10'a girince 500 SOW animasyonunu başlat (bir kez oynar, 500'de sabit kalır)
    if (current === 9 && window.Interactives) window.Interactives.playSowOnce();

    if (broadcast && window.RemoteSync) window.RemoteSync.sendState(current, meta);
  }

  // 4. Paper Büyüteç Modalı + 2.2× Dairesel Mercek
  function bindLightbox() {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const loupe = document.getElementById('loupe');
    const stage = document.getElementById('lightbox-stage');

    document.querySelectorAll('[data-zoom-base]').forEach(el => {
      el.addEventListener('click', () => {
        document.getElementById('lightbox-title').textContent = `${el.dataset.zoomTitle} · Move mouse to magnify (2.2×)`;
        window.loadSmartImg(lbImg, el.dataset.zoomBase, 'png');
        lb.classList.add('open');
      });
    });

    const close = () => { lb.classList.remove('open'); loupe.style.display = 'none'; };
    document.getElementById('btn-close-lb').onclick = close;
    lb.addEventListener('click', e => { if (e.target === lb) close(); });

    stage.addEventListener('mousemove', e => {
      const r = lbImg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        loupe.style.display = 'none'; return;
      }
      const zoom = 2.2;
      const x = e.clientX - r.left, y = e.clientY - r.top;
      loupe.style.display = 'block';
      loupe.style.left = `${e.clientX - 90}px`;
      loupe.style.top  = `${e.clientY - 90}px`;
      loupe.style.backgroundImage = `url('${lbImg.src}')`;
      loupe.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
      loupe.style.backgroundPosition = `${-(x * zoom - 90)}px ${-(y * zoom - 90)}px`;
    });
    stage.addEventListener('mouseleave', () => { loupe.style.display = 'none'; });
    window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  // 5. Klavye ve Butonlar
  function bindControls() {
    document.getElementById('btn-next').onclick = () => goTo(current + 1);
    document.getElementById('btn-prev').onclick = () => goTo(current - 1);
    document.getElementById('btn-peek').onclick = () => document.body.classList.toggle('map-peek');
    document.getElementById('btn-fs').onclick = () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    };
    window.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); goTo(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
      if (e.key.toLowerCase() === 'm') document.body.classList.toggle('map-peek');
      if (e.key.toLowerCase() === 'f') document.getElementById('btn-fs').click();
    });
  }

  window.Deck = {
    goTo,
    next: () => goTo(current + 1),
    prev: () => goTo(current - 1),
    togglePeek: () => document.body.classList.toggle('map-peek')
  };

  window.addEventListener('DOMContentLoaded', () => {
    hydrateAllImages();
    initMarkers();
    bindLightbox();
    bindControls();
    if (window.Interactives) window.Interactives.initAll();
    if (window.RemoteSync) window.RemoteSync.initHost();
    goTo(0);
  });
})();