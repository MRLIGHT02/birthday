/* ==========================================================================
   Romantic Birthday Page for Shweta - JavaScript Engine
   Features:
   - Web Audio API romantic melody synthesizer & sound effects
   - Canvas rose petal & floating hearts physics engine
   - Interactive candle blowing & smoke physics
   - High-performance confetti & fireworks particle system
   - Responsive Lightbox with swipe/keyboard support
   - Interactive unboxing & love letter
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. DATA: PHOTOS & CAPTIONS
  // ==========================================================================
  const photoData = [
    {
      src: "IMG_1890.JPG.jpeg",
      thumb: "thumbs/IMG_1890.JPG.jpeg",
      title: "Pure Radiance",
      subtitle: "August 2026 • Timeless Beauty",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1894.JPG.jpeg",
      thumb: "thumbs/IMG_1894.JPG.jpeg",
      title: "That Irreplaceable Smile",
      subtitle: "August 2026 • Magic in the Air",
      tag: "Smile",
      orientation: "landscape",
      category: "candid"
    },
    {
      src: "IMG_1896.JPG.jpeg",
      thumb: "thumbs/IMG_1896.JPG.jpeg",
      title: "Poetry in Motion",
      subtitle: "August 2026 • Golden Glow",
      tag: "Memories",
      orientation: "landscape",
      category: "candid"
    },
    {
      src: "IMG_1901.JPG.jpeg",
      thumb: "thumbs/IMG_1901.JPG.jpeg",
      title: "Sunlight & Grace",
      subtitle: "August 2026 • Unmatched Charm",
      tag: "Candid",
      orientation: "landscape",
      category: "candid"
    },
    {
      src: "IMG_1902.JPG.jpeg",
      thumb: "thumbs/IMG_1902.JPG.jpeg",
      title: "A Glimpse of Heaven",
      subtitle: "August 2026 • Pure Joy",
      tag: "Joy",
      orientation: "landscape",
      category: "candid"
    },
    {
      src: "IMG_1903.JPG.jpeg",
      thumb: "thumbs/IMG_1903.JPG.jpeg",
      title: "Naturally Breathtaking",
      subtitle: "August 2026 • Elegant Moments",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1904.JPG.jpeg",
      thumb: "thumbs/IMG_1904.JPG.jpeg",
      title: "Eyes That Speak To My Soul",
      subtitle: "August 2026 • Mesmerizing",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1906.JPG.jpeg",
      thumb: "thumbs/IMG_1906.JPG.jpeg",
      title: "Laughter With You",
      subtitle: "August 2026 • My Favorite Sound",
      tag: "Laughter",
      orientation: "landscape",
      category: "candid"
    },
    {
      src: "IMG_1989.JPG.jpeg",
      thumb: "thumbs/IMG_1989.JPG.jpeg",
      title: "Sweetest Moments",
      subtitle: "August 2026 • Treasured Memory",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1990.JPG.jpeg",
      thumb: "thumbs/IMG_1990.JPG.jpeg",
      title: "Elegance Personified",
      subtitle: "August 2026 • Gentle Heart",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1991.JPG.jpeg",
      thumb: "thumbs/IMG_1991.JPG.jpeg",
      title: "Every Angle Perfection",
      subtitle: "August 2026 • Unstoppable Sparkle",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1992.JPG.jpeg",
      thumb: "thumbs/IMG_1992.JPG.jpeg",
      title: "My Favorite View",
      subtitle: "August 2026 • Warmth & Love",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1993.JPG.jpeg",
      thumb: "thumbs/IMG_1993.JPG.jpeg",
      title: "Heart-Melting Charm",
      subtitle: "August 2026 • Always Glowing",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "IMG_1994.JPG.jpeg",
      thumb: "thumbs/IMG_1994.JPG.jpeg",
      title: "Forever Cherished",
      subtitle: "August 2026 • Unforgettable",
      tag: "Portrait",
      orientation: "portrait",
      category: "portrait"
    },
    {
      src: "img.jpeg",
      thumb: "thumbs/img.jpeg",
      title: "The Queen of My Heart",
      subtitle: "Special Edition • Gorgeous Shweta",
      tag: "Spotlight",
      orientation: "portrait",
      category: "portrait"
    }
  ];

  // ==========================================================================
  // 2. ROMANTIC AUDIO SYNTHESIZER (WEB AUDIO API)
  // ==========================================================================
  let audioCtx = null;
  let isPlayingMusic = false;
  let musicTimer = null;
  let melodyStep = 0;

  // Romantic music chord & melody notes (frequencies in Hz)
  // Canon / Romantic Ballad Progression in D/C major
  const romanticMelody = [
    { note: 523.25, chord: [261.63, 329.63, 392.00] }, // C5 + C maj
    { note: 587.33, chord: [261.63, 329.63, 392.00] }, // D5
    { note: 659.25, chord: [196.00, 246.94, 293.66] }, // E5 + G maj
    { note: 587.33, chord: [196.00, 246.94, 293.66] }, // D5
    { note: 523.25, chord: [220.00, 261.63, 329.63] }, // C5 + Am
    { note: 440.00, chord: [220.00, 261.63, 329.63] }, // A4
    { note: 493.88, chord: [164.81, 196.00, 246.94] }, // B4 + Em
    { note: 392.00, chord: [164.81, 196.00, 246.94] }, // G4
    { note: 440.00, chord: [174.61, 220.00, 261.63] }, // A4 + F maj
    { note: 523.25, chord: [174.61, 220.00, 261.63] }, // C5
    { note: 493.88, chord: [196.00, 246.94, 293.66] }, // B4 + G maj
    { note: 587.33, chord: [196.00, 246.94, 293.66] }, // D5
    { note: 659.25, chord: [261.63, 329.63, 392.00] }, // E5 + C maj
    { note: 783.99, chord: [261.63, 329.63, 392.00] }, // G5
    { note: 659.25, chord: [220.00, 261.63, 329.63] }, // E5 + Am
    { note: 587.33, chord: [196.00, 246.94, 293.66] }  // D5 + G maj
  ];

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Play a soft acoustic/music box tone
  function playTone(freq, time, duration, gainValue = 0.12, type = 'sine') {
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);

      // Warm music box envelope
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {
      console.warn("Audio play error", e);
    }
  }

  // Play celebration harp glissando
  function playMagicalChime() {
    initAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const scale = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    scale.forEach((freq, idx) => {
      playTone(freq, now + idx * 0.09, 0.7, 0.15, 'triangle');
    });
  }

  // Play birthday celebration fanfare
  function playBirthdayFanfare() {
    initAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    // C C D C F E notes
    const notes = [
      { f: 523.25, t: 0, d: 0.25 },
      { f: 523.25, t: 0.28, d: 0.2 },
      { f: 587.33, t: 0.5, d: 0.4 },
      { f: 523.25, t: 0.95, d: 0.4 },
      { f: 698.46, t: 1.4, d: 0.45 },
      { f: 659.25, t: 1.9, d: 0.8 }
    ];
    notes.forEach(n => {
      playTone(n.f, now + n.t, n.d, 0.18, 'triangle');
      // add gentle harmony
      playTone(n.f * 0.5, now + n.t, n.d, 0.1, 'sine');
    });
  }

  function tickMelody() {
    if (!isPlayingMusic || !audioCtx) return;
    const now = audioCtx.currentTime;
    const item = romanticMelody[melodyStep % romanticMelody.length];

    // Play melody note
    playTone(item.note, now, 0.9, 0.14, 'sine');
    playTone(item.note * 2, now + 0.02, 0.4, 0.05, 'triangle');

    // Play soft arpeggiated chord
    item.chord.forEach((chNote, i) => {
      playTone(chNote, now + i * 0.15, 1.2, 0.06, 'sine');
    });

    melodyStep++;
    musicTimer = setTimeout(tickMelody, 800);
  }

  function startBackgroundMusic() {
    initAudio();
    if (isPlayingMusic) return;
    isPlayingMusic = true;
    updateMusicUI(true);
    tickMelody();
  }

  function pauseBackgroundMusic() {
    isPlayingMusic = false;
    if (musicTimer) clearTimeout(musicTimer);
    updateMusicUI(false);
  }

  function toggleMusic() {
    if (isPlayingMusic) {
      pauseBackgroundMusic();
    } else {
      startBackgroundMusic();
    }
  }

  function updateMusicUI(active) {
    const disk = document.querySelector('.music-disk');
    const label = document.querySelector('.music-label');
    if (disk) {
      if (active) {
        disk.classList.add('playing');
        if (label) label.textContent = "Romantic Music: Playing ♫";
      } else {
        disk.classList.remove('playing');
        if (label) label.textContent = "Music: Paused ♫";
      }
    }
  }

  // Music button listener
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }


  // ==========================================================================
  // 3. AMBIENT CANVAS (ROSE PETALS, GLOWING HEARTS, STARDUST)
  // ==========================================================================
  const ambientCanvas = document.getElementById('ambientCanvas');
  const ambientCtx = ambientCanvas.getContext('2d');
  let width = ambientCanvas.width = window.innerWidth;
  let height = ambientCanvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = ambientCanvas.width = window.innerWidth;
    height = ambientCanvas.height = window.innerHeight;
  });

  const petals = [];
  const petalCount = Math.min(35, Math.floor(width / 35));

  for (let i = 0; i < petalCount; i++) {
    petals.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 14 + 10,
      speedX: Math.random() * 1.5 - 0.75,
      speedY: Math.random() * 1.2 + 0.8,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 2,
      opacity: Math.random() * 0.5 + 0.35,
      type: Math.random() > 0.4 ? 'petal' : 'heart'
    });
  }

  function drawPetal(ctx, x, y, size, rotation, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ff758f';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
    ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(ctx, x, y, size, rotation, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ff4d6d';
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
    ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.2, 0, size);
    ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.2, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
    ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
    ctx.fill();
    ctx.restore();
  }

  function animateAmbient() {
    ambientCtx.clearRect(0, 0, width, height);

    for (let p of petals) {
      if (p.type === 'petal') {
        drawPetal(ambientCtx, p.x, p.y, p.size, p.rotation, p.opacity);
      } else {
        drawHeart(ambientCtx, p.x, p.y, p.size * 0.7, p.rotation, p.opacity * 0.8);
      }

      p.x += p.speedX + Math.sin(p.y / 50) * 0.5;
      p.y += p.speedY;
      p.rotation += p.rotSpeed;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
    }

    requestAnimationFrame(animateAmbient);
  }
  requestAnimationFrame(animateAmbient);


  // ==========================================================================
  // 4. CURSOR / TOUCH SPARKLE EFFECT
  // ==========================================================================
  let lastSparkleTime = 0;
  function createSparkle(e) {
    const now = Date.now();
    if (now - lastSparkleTime < 45) return;
    lastSparkleTime = now;

    const x = e.clientX || (e.touches && e.touches[0].clientX);
    const y = e.clientY || (e.touches && e.touches[0].clientY);
    if (!x || !y) return;

    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle-particle';
    const size = Math.random() * 8 + 4;
    const colors = ['#ffd166', '#ff758f', '#ffffff', '#c77dff'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.background = color;
    sparkle.style.boxShadow = `0 0 10px ${color}`;
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty('--x', `${(Math.random() - 0.5) * 35}px`);
    sparkle.style.setProperty('--y', `${Math.random() * 30 + 10}px`);

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 900);
  }

  window.addEventListener('mousemove', createSparkle, { passive: true });
  window.addEventListener('touchmove', createSparkle, { passive: true });


  // ==========================================================================
  // 5. SURPRISE ENTRY UNBOXING
  // ==========================================================================
  const entryOverlay = document.getElementById('entryOverlay');
  const openSurpriseBtn = document.getElementById('openSurpriseBtn');
  const giftBoxWrapper = document.getElementById('giftBoxWrapper');

  function openSurprise() {
    playMagicalChime();
    startBackgroundMusic();
    triggerConfetti(window.innerWidth / 2, window.innerHeight / 2, 80);

    if (entryOverlay) {
      entryOverlay.classList.add('opened');
      setTimeout(() => {
        entryOverlay.style.display = 'none';
      }, 1200);
    }
  }

  if (openSurpriseBtn) openSurpriseBtn.addEventListener('click', openSurprise);
  if (giftBoxWrapper) giftBoxWrapper.addEventListener('click', openSurprise);


  // ==========================================================================
  // 6. CONFETTI GENERATOR (PURE JS & CSS-FREE)
  // ==========================================================================
  function triggerConfetti(originX, originY, count = 60) {
    const colors = ['#ff4d6d', '#ff758f', '#ffd166', '#fff', '#c77dff', '#ffb703'];
    for (let i = 0; i < count; i++) {
      const conf = document.createElement('div');
      const isHeart = Math.random() > 0.6;
      conf.style.position = 'fixed';
      conf.style.left = `${originX}px`;
      conf.style.top = `${originY}px`;
      conf.style.zIndex = '9999';
      conf.style.pointerEvents = 'none';

      if (isHeart) {
        conf.textContent = '💖';
        conf.style.fontSize = `${Math.random() * 16 + 14}px`;
      } else {
        const size = Math.random() * 10 + 6;
        conf.style.width = `${size}px`;
        conf.style.height = `${size * 1.4}px`;
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.borderRadius = '3px';
      }

      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 18 + 8;
      let vx = Math.cos(angle) * velocity;
      let vy = Math.sin(angle) * velocity - 6;
      let posX = originX;
      let posY = originY;
      let rotation = Math.random() * 360;
      let rotSpeed = (Math.random() - 0.5) * 20;
      let opacity = 1;

      document.body.appendChild(conf);

      function updateConf() {
        posX += vx;
        posY += vy;
        vy += 0.45; // gravity
        vx *= 0.96; // air drag
        rotation += rotSpeed;
        opacity -= 0.012;

        conf.style.transform = `translate(${posX - originX}px, ${posY - originY}px) rotate(${rotation}deg)`;
        conf.style.opacity = opacity;

        if (opacity > 0 && posY < window.innerHeight + 50) {
          requestAnimationFrame(updateConf);
        } else {
          conf.remove();
        }
      }
      requestAnimationFrame(updateConf);
    }
  }


  // ==========================================================================
  // 7. INTERACTIVE CAKE CANDLE BLOWING
  // ==========================================================================
  const blowCakeBtn = document.getElementById('blowCakeBtn');
  const relightBtn = document.getElementById('relightBtn');
  const candleFlames = document.querySelectorAll('.candle-flame');
  const candles = document.querySelectorAll('.candle');
  const wishRevealCard = document.getElementById('wishRevealCard');

  let candlesBlown = false;

  function blowCandles() {
    if (candlesBlown) return;
    candlesBlown = true;

    // Extinguish flames
    candleFlames.forEach(flame => flame.classList.add('blown'));
    candles.forEach(candle => candle.classList.add('blown'));

    // Sound and celebration
    playBirthdayFanfare();

    // Rect of cake to trigger confetti from
    const cakeStage = document.querySelector('.cake-stage');
    if (cakeStage) {
      const rect = cakeStage.getBoundingClientRect();
      triggerConfetti(rect.left + rect.width / 2, rect.top + 20, 100);
    }

    // Reveal wish message
    if (wishRevealCard) {
      wishRevealCard.style.display = 'block';
    }

    if (blowCakeBtn) blowCakeBtn.style.display = 'none';
    if (relightBtn) relightBtn.style.display = 'inline-flex';
  }

  function relightCandles() {
    candlesBlown = false;
    candleFlames.forEach(flame => flame.classList.remove('blown'));
    candles.forEach(candle => candle.classList.remove('blown'));

    if (wishRevealCard) wishRevealCard.style.display = 'none';
    if (blowCakeBtn) blowCakeBtn.style.display = 'inline-flex';
    if (relightBtn) relightBtn.style.display = 'none';

    playMagicalChime();
  }

  if (blowCakeBtn) blowCakeBtn.addEventListener('click', blowCandles);
  if (relightBtn) relightBtn.addEventListener('click', relightCandles);

  // Clicking on candle flames directly also blows them
  candleFlames.forEach(flame => {
    flame.addEventListener('click', blowCandles);
  });


  // ==========================================================================
  // 8. INTERACTIVE LOVE LETTER (UNROLL PARCHMENT)
  // ==========================================================================
  const envelopeBox = document.getElementById('envelopeBox');
  const letterPaper = document.getElementById('letterPaper');
  let letterOpen = false;

  if (envelopeBox && letterPaper) {
    envelopeBox.addEventListener('click', () => {
      letterOpen = !letterOpen;
      playMagicalChime();
      if (letterOpen) {
        letterPaper.style.display = 'block';
        envelopeBox.querySelector('.envelope-prompt').textContent = "Letter Opened With Infinite Love ❤️";
        envelopeBox.querySelector('.envelope-subtext').textContent = "Tap to Close Letter";
      } else {
        letterPaper.style.display = 'none';
        envelopeBox.querySelector('.envelope-prompt').textContent = "Tap the Wax Seal to Open Your Letter 💌";
        envelopeBox.querySelector('.envelope-subtext').textContent = "A Personal Message Just For Shweta";
      }
    });
  }


  // ==========================================================================
  // 9. PHOTO GALLERY GENERATION & FILTERING
  // ==========================================================================
  const photoGrid = document.getElementById('photoGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderPhotos(filter = 'all') {
    if (!photoGrid) return;
    photoGrid.innerHTML = '';

    photoData.forEach((item, index) => {
      if (filter !== 'all' && item.category !== filter) return;

      const card = document.createElement('div');
      card.className = 'photo-card';
      const randomRot = ((index % 5) - 2) * 1.5; // slight organic tilt
      card.style.setProperty('--rot', `${randomRot}deg`);
      card.dataset.index = index;

      card.innerHTML = `
        <div class="photo-img-box ${item.orientation}">
          <span class="photo-overlay-tag">${item.tag}</span>
          <img src="${item.thumb}" alt="${item.title}" class="photo-img" loading="lazy" />
        </div>
        <h4 class="photo-caption">${item.title}</h4>
        <p class="photo-subcaption">${item.subtitle}</p>
      `;

      card.addEventListener('click', () => openLightbox(index));
      photoGrid.appendChild(card);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter || 'all';
      renderPhotos(filter);
    });
  });

  renderPhotos('all');


  // ==========================================================================
  // 10. LIGHTBOX MODAL WITH FULL-RES ZOOM & SWIPE
  // ==========================================================================
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentPhotoIndex = 0;

  function openLightbox(index) {
    currentPhotoIndex = index;
    const photo = photoData[currentPhotoIndex];
    if (!photo) return;

    lightboxImg.src = photo.src; // load original full-res
    lightboxTitle.textContent = photo.title;
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${photoData.length} • ${photo.subtitle}`;

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photoData.length;
    openLightbox(currentPhotoIndex);
  }

  function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photoData.length) % photoData.length;
    openLightbox(currentPhotoIndex);
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', nextPhoto);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevPhoto);

  // Close when clicking modal backdrop
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextPhoto();
    if (e.key === 'ArrowLeft') prevPhoto();
  });

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  if (lightboxModal) {
    lightboxModal.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxModal.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) nextPhoto();
      if (touchEndX - touchStartX > 50) prevPhoto();
    }, { passive: true });
  }


  // ==========================================================================
  // 11. GRAND FIREWORKS DISPLAY ENGINE
  // ==========================================================================
  const fireworksCanvas = document.getElementById('fireworksCanvas');
  const fwCtx = fireworksCanvas.getContext('2d');
  let fwWidth = fireworksCanvas.width = window.innerWidth;
  let fwHeight = fireworksCanvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    fwWidth = fireworksCanvas.width = window.innerWidth;
    fwHeight = fireworksCanvas.height = window.innerHeight;
  });

  const fireworkParticles = [];

  class FireworkParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 9 + 3;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.012;
      this.gravity = 0.12;
      this.trail = [];
    }
    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 5) this.trail.shift();
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    }
    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let t of this.trail) {
        ctx.lineTo(t.x, t.y);
      }
      ctx.stroke();

      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function launchFirework(x, y) {
    const colors = ['#ff4d6d', '#ffd166', '#c77dff', '#70e000', '#00f5d4', '#ff758f', '#fff'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 70; i++) {
      fireworkParticles.push(new FireworkParticle(x, y, color));
    }
    playTone(350, audioCtx ? audioCtx.currentTime : 0, 0.4, 0.08, 'triangle');
  }

  let fireworksRunning = false;
  function animateFireworks() {
    if (!fireworksRunning && fireworkParticles.length === 0) {
      fwCtx.clearRect(0, 0, fwWidth, fwHeight);
      return;
    }

    fwCtx.globalCompositeOperation = 'destination-out';
    fwCtx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    fwCtx.fillRect(0, 0, fwWidth, fwHeight);
    fwCtx.globalCompositeOperation = 'lighter';

    for (let i = fireworkParticles.length - 1; i >= 0; i--) {
      const p = fireworkParticles[i];
      p.update();
      p.draw(fwCtx);
      if (p.alpha <= 0) {
        fireworkParticles.splice(i, 1);
      }
    }

    requestAnimationFrame(animateFireworks);
  }

  const launchFireworksBtn = document.getElementById('launchFireworksBtn');
  if (launchFireworksBtn) {
    launchFireworksBtn.addEventListener('click', () => {
      playBirthdayFanfare();
      fireworksRunning = true;
      requestAnimationFrame(animateFireworks);

      // Launch multiple bursts
      for (let i = 0; i < 9; i++) {
        setTimeout(() => {
          const x = Math.random() * (fwWidth * 0.7) + fwWidth * 0.15;
          const y = Math.random() * (fwHeight * 0.5) + fwHeight * 0.15;
          launchFirework(x, y);
          triggerConfetti(x, y, 40);
        }, i * 400);
      }

      setTimeout(() => {
        fireworksRunning = false;
      }, 5500);
    });
  }

  // Reason cards interactive glow
  document.querySelectorAll('.reason-card').forEach(card => {
    card.addEventListener('click', () => {
      playTone(659.25, audioCtx ? audioCtx.currentTime : 0, 0.3, 0.1, 'sine');
      triggerConfetti(
        card.getBoundingClientRect().left + card.offsetWidth / 2,
        card.getBoundingClientRect().top + card.offsetHeight / 2,
        25
      );
    });
  });

});
