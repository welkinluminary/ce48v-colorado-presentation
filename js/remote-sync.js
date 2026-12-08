/* TELEFON KUMANDASI & SANAL LAZER KÖPRÜSÜ (PeerJS WebRTC) */
window.RemoteSync = (function () {
  let conn = null;

  function initHost() {
    const code = 'CRB' + Math.floor(1000 + Math.random() * 9000);
    const label = document.getElementById('room-code-label');
    const status = document.getElementById('remote-status');
    const qrBox = document.getElementById('qr-box');
    if (label) label.textContent = code;

    // QR Kodu oluştur (GitHub Pages'te telefon doğrudan açar)
    const baseUrl = window.location.href.replace(/index\.html.*$/, '').replace(/\?.*$/, '');
    const remoteUrl = `${baseUrl}${baseUrl.endsWith('/') ? '' : '/'}remote.html?room=${code}`;
    if (qrBox && window.QRCode) {
      qrBox.innerHTML = '';
      new QRCode(qrBox, { text: remoteUrl, width: 76, height: 76 });
    }

    if (!window.Peer) return;
    const peer = new Peer(code);
    peer.on('open', () => { if (status) status.textContent = 'Waiting for phone'; });
    peer.on('connection', c => {
      conn = c;
      if (status) { status.textContent = 'Connected ✓'; status.style.color = '#10B981'; }
      conn.on('data', handleCommand);
      conn.on('close', () => { if (status) { status.textContent = 'Disconnected'; status.style.color = '#F97316'; } });
    });
  }

  function handleCommand(msg) {
    if (!msg || !msg.type) return;
    if (msg.type === 'nav')       msg.dir > 0 ? window.Deck.next() : window.Deck.prev();
    if (msg.type === 'peek')      window.Deck.togglePeek();
    if (msg.type === 'mead')      window.Interactives.setMeadElevation(msg.elev);
    if (msg.type === 'pc')        window.Interactives.setPcPhase(msg.phase);
    if (msg.type === 'curtain')   window.Interactives.setCurtain(msg.val);
    if (msg.type === 'sowReplay') window.Interactives.replaySow();
    if (msg.type === 'laser') {
      const dot = document.getElementById('laser-dot');
      if (!dot) return;
      dot.style.opacity = msg.active ? 1 : 0;
      if (msg.active) {
        dot.style.left = `${msg.x * 100}vw`;
        dot.style.top  = `${msg.y * 100}vh`;
      }
    }
  }

  function sendState(index, meta) {
    if (conn && conn.open) conn.send({ type: 'state', index, meta });
  }

  return { initHost, sendState };
})();