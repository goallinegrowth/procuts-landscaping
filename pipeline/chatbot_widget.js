(function () {
  const PRIMARY = '#1A3A1A';
  const BG = '#0D1F0D';
  const TEXT = '#F8FAF5';
  const ACCENT = '#6B9E2A';
  const HEADING_FONT = 'Oswald, sans-serif';
  const BODY_FONT = 'Nunito, sans-serif';
  const CLIENT_NAME = "5S Landscaping";
  const WA_NUMBER = '4849401922';

  const FAQS = [
    { keywords: ['price', 'cost', 'how much', 'quote', 'estimate', 'mow', 'mowing'], answer: 'Weekly mowing starts at $50/week! We also offer free estimates — fill out our quote form or call (484) 940-1922 and we\'ll get back to you within 24 hours.' },
    { keywords: ['services', 'what do you do', 'offer'], answer: 'We offer lawn mowing, edging & trimming, new grass installation, snow removal, mulching, and property cleanup — all across Pennsylvania!' },
    { keywords: ['area', 'location', 'where', 'serve', 'city'], answer: 'We cover Amity Gardens, Lehigh County, Bucks County, Montgomery County, Berks County, and surrounding areas in Pennsylvania.' },
    { keywords: ['commercial', 'business', 'school', 'government'], answer: 'Yes! We serve commercial properties across Pennsylvania. Call (484) 940-1922 to get started with a free estimate.' },
    { keywords: ['insured', 'licensed', 'certified'], answer: 'We\'re fully insured for all project types — residential and commercial.' },
    { keywords: ['hours', 'open', 'available', 'schedule'], answer: 'Call (484) 940-1922 or use our quote form and we\'ll schedule a time that works for you.' },
    { keywords: ['about', 'history', 'how long', 'years', 'family'], answer: '5S Landscaping is a local Pennsylvania company — fast, affordable, and reliable. 100% of our customers recommend us!' },
    { keywords: ['snow', 'winter', 'removal'], answer: 'Yes — we offer snow removal to keep your property clear and safe all winter. Call (484) 940-1922 for a free estimate.' },
    { keywords: ['grass', 'sod', 'installation', 'seed', 'lawn install'], answer: 'We install new grass for homes and businesses — fresh soil, grading, and beautiful new turf. Ask for a free estimate!' },
    { keywords: ['mulch', 'mulching', 'cleanup', 'leaf'], answer: 'We do mulching and full property cleanups. Fresh mulch adds curb appeal and keeps weeds down. Get a free quote!' },
  ];
  const FALLBACK = 'Great question! For the best answer, reach out to our team directly. We\'d love to help.';

  let fallbackCount = 0;
  let panelOpen = false;
  let launcher, panel, messagesEl, inputEl;

  function matchFaq(text) {
    const lower = text.toLowerCase();
    for (const faq of FAQS) {
      if (faq.keywords.some(k => lower.includes(k))) return faq.answer;
    }
    return null;
  }

  function waUrl(msg) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  function addMsg(text, isUser) {
    const bubble = document.createElement('div');
    bubble.style.cssText = `
      max-width:80%;padding:0.6rem 1rem;border-radius:1.2rem;font-family:${BODY_FONT};
      font-size:0.875rem;line-height:1.5;word-break:break-word;
      ${isUser
        ? `background:${ACCENT};color:#fff;align-self:flex-end;border-bottom-right-radius:0.3rem;`
        : `background:rgba(255,255,255,0.1);color:${TEXT};align-self:flex-start;border-bottom-left-radius:0.3rem;`
      }
    `;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return bubble;
  }

  function addWaButton() {
    const btn = document.createElement('a');
    btn.href = waUrl('Hi, I have a question about your lawn care services.');
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.textContent = 'Connect on WhatsApp';
    btn.style.cssText = `
      display:inline-flex;align-items:center;gap:0.5rem;
      padding:0.5rem 1rem;border-radius:9999px;
      background:#25D366;color:#fff;font-family:${BODY_FONT};font-size:0.8rem;font-weight:700;
      text-decoration:none;cursor:pointer;align-self:flex-start;margin-top:0.25rem;
      transition:transform 0.2s,opacity 0.2s;
    `;
    btn.addEventListener('mouseenter', () => { btn.style.transform = 'scale(1.04)'; });
    btn.addEventListener('mouseleave', () => { btn.style.transform = 'scale(1)'; });
    messagesEl.appendChild(btn);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function handleSend() {
    const text = inputEl.value.trim();
    if (!text) return;
    inputEl.value = '';
    addMsg(text, true);
    setTimeout(() => {
      const answer = matchFaq(text);
      if (answer) {
        fallbackCount = 0;
        addMsg(answer, false);
      } else {
        fallbackCount++;
        addMsg(FALLBACK, false);
        if (fallbackCount >= 2) {
          addWaButton();
          fallbackCount = 0;
        }
      }
    }, 400);
  }

  function openPanel() {
    panelOpen = true;
    panel.style.display = 'flex';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      panel.style.transform = 'translateY(20px) scale(0.97)';
      panel.style.opacity = '0';
      requestAnimationFrame(() => {
        panel.style.transition = 'transform 280ms cubic-bezier(0.34,1.56,0.64,1), opacity 280ms ease';
        panel.style.transform = 'translateY(0) scale(1)';
        panel.style.opacity = '1';
      });
    } else {
      panel.style.opacity = '1';
      panel.style.transform = 'none';
    }
    launcher.setAttribute('aria-expanded', 'true');
    if (messagesEl.children.length === 0) {
      setTimeout(() => addMsg('Hi! I\'m the 5S Landscaping assistant. How can we help with your lawn or landscaping today?', false), 400);
    }
    inputEl.focus();
  }

  function closePanel() {
    panelOpen = false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      panel.style.transition = 'transform 200ms ease, opacity 200ms ease';
      panel.style.transform = 'translateY(20px) scale(0.97)';
      panel.style.opacity = '0';
      setTimeout(() => { panel.style.display = 'none'; }, 200);
    } else {
      panel.style.display = 'none';
    }
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  }

  function buildWidget() {
    const isMobile = () => window.innerWidth < 640;

    launcher = document.createElement('button');
    launcher.setAttribute('aria-label', 'Open chat');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.style.cssText = `
      position:fixed;bottom:1.5rem;right:1.5rem;
      width:60px;height:60px;border-radius:9999px;border:none;
      background:${PRIMARY};cursor:pointer;z-index:9998;
      display:flex;align-items:center;justify-content:center;
      box-shadow:0 4px 12px rgba(0,0,0,0.3),0 2px 4px rgba(0,0,0,0.2);
      transition:transform 0.25s cubic-bezier(0.25,0.46,0.45,0.94);
    `;
    launcher.innerHTML = `<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
    launcher.addEventListener('mouseenter', () => { launcher.style.transform = 'scale(1.08)'; });
    launcher.addEventListener('mouseleave', () => { launcher.style.transform = 'scale(1)'; });
    launcher.addEventListener('mousedown', () => { launcher.style.transform = 'scale(0.96)'; });
    launcher.addEventListener('mouseup', () => { launcher.style.transform = 'scale(1.08)'; });
    launcher.addEventListener('click', () => { panelOpen ? closePanel() : openPanel(); });

    panel = document.createElement('div');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Chat with us');
    panel.style.cssText = `
      position:fixed;bottom:5rem;right:1.5rem;
      width:min(360px,calc(100vw - 2rem));max-height:min(520px,calc(100dvh - 6rem));
      background:${BG};border:1px solid rgba(255,255,255,0.1);border-radius:1.5rem;
      box-shadow:0 24px 48px rgba(0,0,0,0.4),0 8px 16px rgba(0,0,0,0.2);
      display:none;flex-direction:column;overflow:hidden;z-index:9999;
    `;

    const header = document.createElement('div');
    header.style.cssText = `
      background:${PRIMARY};padding:1rem 1.2rem;
      display:flex;align-items:center;justify-content:space-between;flex-shrink:0;
    `;
    const headerLeft = document.createElement('div');
    headerLeft.style.cssText = 'display:flex;align-items:center;gap:0.75rem;';
    const avatar = document.createElement('div');
    avatar.style.cssText = `
      width:38px;height:38px;border-radius:9999px;
      background:${ACCENT};display:flex;align-items:center;justify-content:center;
      font-family:${HEADING_FONT};font-weight:700;font-size:1.1rem;color:#fff;flex-shrink:0;
    `;
    avatar.textContent = 'P';
    const nameEl = document.createElement('span');
    nameEl.style.cssText = `color:#fff;font-family:${HEADING_FONT};font-size:1rem;font-weight:600;`;
    nameEl.textContent = CLIENT_NAME;
    headerLeft.appendChild(avatar);
    headerLeft.appendChild(nameEl);
    const closeBtn = document.createElement('button');
    closeBtn.setAttribute('aria-label', 'Close chat');
    closeBtn.style.cssText = `
      background:none;border:none;cursor:pointer;color:rgba(255,255,255,0.7);
      font-size:1.4rem;line-height:1;padding:0.2rem;
      transition:color 0.2s;border-radius:4px;
    `;
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', closePanel);
    closeBtn.addEventListener('mouseenter', () => { closeBtn.style.color = '#fff'; });
    closeBtn.addEventListener('mouseleave', () => { closeBtn.style.color = 'rgba(255,255,255,0.7)'; });
    header.appendChild(headerLeft);
    header.appendChild(closeBtn);

    messagesEl = document.createElement('div');
    messagesEl.style.cssText = `
      flex:1;overflow-y:auto;padding:1rem;
      display:flex;flex-direction:column;gap:0.75rem;
      scrollbar-width:thin;scrollbar-color:rgba(255,255,255,0.15) transparent;
    `;

    const inputArea = document.createElement('div');
    inputArea.style.cssText = `
      padding:0.75rem 1rem;border-top:1px solid rgba(255,255,255,0.08);
      display:flex;gap:0.5rem;align-items:center;flex-shrink:0;background:${BG};
    `;
    inputEl = document.createElement('input');
    inputEl.type = 'text';
    inputEl.placeholder = 'Type a message...';
    inputEl.setAttribute('aria-label', 'Chat message input');
    inputEl.style.cssText = `
      flex:1;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);
      border-radius:9999px;padding:0.5rem 1rem;color:${TEXT};font-family:${BODY_FONT};
      font-size:0.875rem;outline:none;
      transition:border-color 0.2s,box-shadow 0.2s;
    `;
    inputEl.addEventListener('focus', () => {
      inputEl.style.borderColor = ACCENT;
      inputEl.style.boxShadow = `0 0 0 2px ${ACCENT}40`;
    });
    inputEl.addEventListener('blur', () => {
      inputEl.style.borderColor = 'rgba(255,255,255,0.12)';
      inputEl.style.boxShadow = 'none';
    });
    inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') handleSend(); });

    const sendBtn = document.createElement('button');
    sendBtn.setAttribute('aria-label', 'Send message');
    sendBtn.style.cssText = `
      width:40px;height:40px;border-radius:9999px;border:none;
      background:${ACCENT};cursor:pointer;flex-shrink:0;
      display:flex;align-items:center;justify-content:center;
      transition:transform 0.2s,background 0.2s;
    `;
    sendBtn.innerHTML = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
    sendBtn.addEventListener('click', handleSend);
    sendBtn.addEventListener('mouseenter', () => { sendBtn.style.transform = 'scale(1.08)'; });
    sendBtn.addEventListener('mouseleave', () => { sendBtn.style.transform = 'scale(1)'; });
    sendBtn.addEventListener('mousedown', () => { sendBtn.style.transform = 'scale(0.95)'; });

    inputArea.appendChild(inputEl);
    inputArea.appendChild(sendBtn);

    panel.appendChild(header);
    panel.appendChild(messagesEl);
    panel.appendChild(inputArea);

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && panelOpen) closePanel();
    });

    function updateMobileLayout() {
      if (isMobile()) {
        panel.style.cssText = `
          position:fixed;bottom:0;left:0;right:0;width:100%;
          max-height:min(520px,calc(100dvh - 6rem));
          background:${BG};border:1px solid rgba(255,255,255,0.1);
          border-radius:1.5rem 1.5rem 0 0;
          box-shadow:0 -8px 32px rgba(0,0,0,0.4);
          display:${panelOpen ? 'flex' : 'none'};flex-direction:column;overflow:hidden;z-index:9999;
        `;
        launcher.style.bottom = '5rem';
      } else {
        panel.style.cssText = `
          position:fixed;bottom:5rem;right:1.5rem;
          width:min(360px,calc(100vw - 2rem));max-height:min(520px,calc(100dvh - 6rem));
          background:${BG};border:1px solid rgba(255,255,255,0.1);border-radius:1.5rem;
          box-shadow:0 24px 48px rgba(0,0,0,0.4),0 8px 16px rgba(0,0,0,0.2);
          display:${panelOpen ? 'flex' : 'none'};flex-direction:column;overflow:hidden;z-index:9999;
        `;
        launcher.style.bottom = '1.5rem';
      }
    }

    window.addEventListener('resize', updateMobileLayout);
    updateMobileLayout();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildWidget);
  } else {
    buildWidget();
  }
})();
