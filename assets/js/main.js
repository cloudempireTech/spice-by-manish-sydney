document.addEventListener('DOMContentLoaded', () => {
  const glideEls = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); obs.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    glideEls.forEach((el) => obs.observe(el));
  } else { glideEls.forEach((el) => el.classList.add('in-view')); }

  document.querySelectorAll('.stat-counter').forEach((el) => {
    const target = parseFloat(el.dataset.target || '0');
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let cur = 0; const inc = target / 24;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= target) { el.textContent = Math.round(target).toLocaleString() + suffix; clearInterval(t); }
      else { el.textContent = Math.floor(cur).toLocaleString() + suffix; }
    }, 34);
  });

  const tw = document.querySelector('.dynamic-typewriter');
  if (tw) {
    const words = (tw.dataset.words || 'Indian Fusion,Tandoori Starters,Wedding Buffets').split(',');
    let wi = 0, ci = words[0].length, del = false;
    setInterval(() => {
      const w = words[wi];
      if (!del) { if (ci < w.length) { ci++; tw.textContent = w.slice(0, ci); } else del = true; }
      else { if (ci > 0) { ci--; tw.textContent = w.slice(0, ci); } else { del = false; wi = (wi + 1) % words.length; } }
    }, 130);
  }

  const hb = document.getElementById('hamburgerBtn');
  const dr = document.getElementById('mobileDrawer');
  if (hb && dr) {
    hb.addEventListener('click', () => {
      const open = dr.classList.toggle('open');
      hb.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  const video = document.getElementById('heroVideo');
  const vBtn = document.getElementById('videoToggle');
  if (video && vBtn) {
    vBtn.addEventListener('click', () => {
      if (video.paused) { video.play(); vBtn.textContent = '❚❚'; }
      else { video.pause(); vBtn.textContent = '▶'; }
    });
  }

  const filterBtns = document.querySelectorAll('.filter-pill');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      galleryItems.forEach((item) => { item.style.display = (cat === 'all' || item.dataset.category === cat) ? 'block' : 'none'; });
    });
  });

  const modal = document.getElementById('lightboxModal');
  const mImg = document.getElementById('lightboxImg');
  const mCap = document.getElementById('lightboxCap');
  if (modal && mImg && mCap) {
    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img'); const cap = item.querySelector('.gallery-caption');
        if (!img) return; mImg.src = img.src; mCap.textContent = cap ? cap.textContent : img.alt; modal.classList.add('open');
      });
    });
    document.getElementById('lightboxClose')?.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  }

  const form = document.getElementById('cateringQuoteForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('catName')?.value || '').trim();
      const guests = (document.getElementById('catGuests')?.value || '').trim();
      const date = (document.getElementById('catDate')?.value || '').trim();
      const venue = (document.getElementById('catVenue')?.value || '').trim();
      const evType = document.getElementById('catType')?.value || 'Birthday / Family Party';
      const menu = Array.from(document.querySelectorAll('input[name="dish"]:checked')).map(el => el.value).join(', ') || 'Chef Selection Mix';

      const msg = [
        'Hi Manish! I would like a catering quote from Spice By Manish:',
        name ? `• Organizer: ${name}` : null,
        guests ? `• Guest Count: ${guests}` : null,
        date ? `• Event Date: ${date}` : null,
        venue ? `• Sydney / Parramatta Venue: ${venue}` : null,
        `• Occasion: ${evType}`,
        `• Selected Dishes: ${menu}`
      ].filter(Boolean).join('\n');

      // Corrected international Australian WhatsApp link (+61449881068)
      window.open(`https://wa.me/61449881068?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }
});
