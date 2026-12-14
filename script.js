/* ==========================================================================
   Our First Anniversary — Shared Interactivity (script.js)
   1. Gentle fade-in reveal as you scroll
   2. Memories Page: Clickable Photo Lightbox
   3. Date Invite Page: Cute Avatar Reactions + Playful Yes/No + Celebration
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initMemoriesLightbox();
  initDateProposal();
});

/* --------------------------------------------------------------------------
   1. Gentle Scroll Reveal (soft fade-up for cards)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealItems = document.querySelectorAll('.reveal');
  if (!revealItems.length) return;

  // If the browser prefers reduced motion or lacks IntersectionObserver, show immediately
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   2. Memories Page: Clickable Photo Lightbox
   -------------------------------------------------------------------------- */
function initMemoriesLightbox() {
  const lightbox = document.getElementById('lightbox');
  const triggers = Array.from(document.querySelectorAll('.gallery-trigger'));
  if (!lightbox || !triggers.length) return;

  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = (index + triggers.length) % triggers.length;
    const trigger = triggers[currentIndex];
    const thumb = trigger.querySelector('img');

    imgEl.src = thumb.getAttribute('src');
    imgEl.alt = thumb.getAttribute('alt') || 'Anniversary memory';
    captionEl.textContent = trigger.getAttribute('data-caption') || '';

    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index));
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => openLightbox(currentIndex - 1));
  nextBtn.addEventListener('click', () => openLightbox(currentIndex + 1));

  // Close when clicking the dark backdrop outside the photo
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation (Escape, Left Arrow, Right Arrow)
  document.addEventListener('keydown', (event) => {
    if (lightbox.classList.contains('hidden')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (event.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   3. Date Invite Page: Cute Avatar + Playful Yes/No + Celebration
   -------------------------------------------------------------------------- */
function initDateProposal() {
  const avatarImg = document.getElementById('invite-avatar');
  const btnYes = document.getElementById('btn-yes');
  const btnNo = document.getElementById('btn-no');
  const noFeedback = document.getElementById('no-feedback');
  const proposalContent = document.getElementById('proposal-content');
  const celebrationCard = document.getElementById('celebration-card');
  const burstContainer = document.getElementById('celebration-burst');

  if (!avatarImg || !btnYes || !btnNo) return;

  const playfulMessages = [
    'Are you sure? Think about how adorable we are!',
    'Wait—The Lake House is calling our names...',
    'Nice try, husband! The No button is officially retiring.'
  ];

  let noClicks = 0;

  btnNo.addEventListener('click', () => {
    // Switch avatar to pleading state (avatar_2.avif)
    const pleadSrc = avatarImg.getAttribute('data-plead');
    if (pleadSrc) {
      avatarImg.src = pleadSrc;
      avatarImg.alt = 'Cute character pleading with Vijay to say yes';
    }

    // Add a tiny playful bounce on the avatar
    avatarImg.classList.remove('avatar-pop');
    void avatarImg.offsetWidth; // trigger reflow so animation replays
    avatarImg.classList.add('avatar-pop');

    // Show the next playful message
    const msgIndex = Math.min(noClicks, playfulMessages.length - 1);
    noFeedback.textContent = playfulMessages[msgIndex];
    noFeedback.classList.add('is-shown');

    noClicks += 1;

    // Make the "Yes" button slightly bigger & more inviting each time
    const yesScale = 1 + noClicks * 0.08;
    btnYes.style.transform = `scale(${yesScale})`;

    // Gently shrink and retire the "No" button on the 3rd click
    if (noClicks === 1) {
      btnNo.style.transform = 'scale(0.92)';
    } else if (noClicks === 2) {
      btnNo.style.transform = 'scale(0.84)';
    } else {
      btnNo.classList.add('is-retired');
      btnNo.disabled = true;
    }
  });

  btnYes.addEventListener('click', () => {
    // Switch avatar to happy celebration state (avatar_3.avif)
    const happySrc = avatarImg.getAttribute('data-happy');
    if (happySrc) {
      avatarImg.src = happySrc;
      avatarImg.alt = 'Happy celebrating anniversary character';
    }

    avatarImg.classList.remove('avatar-pop');
    void avatarImg.offsetWidth;
    avatarImg.classList.add('avatar-pop');

    // Swap proposal prompt for The Lake House, Pune date details card
    proposalContent.classList.add('hidden');
    celebrationCard.classList.remove('hidden');

    // Launch soft pastel petals & hearts
    launchCelebrationBurst(burstContainer);
  });
}

function launchCelebrationBurst(container) {
  if (!container) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  container.innerHTML = '';
  const colors = ['#C98A95', '#B8CBB8', '#C8DAE6', '#E5B8C0', '#D9A7B0'];
  const symbols = ['\u2665', '\u273F', '\u2726', '\u2665'];

  for (let i = 0; i < 24; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = symbols[i % symbols.length];
    piece.style.left = `${8 + Math.random() * 84}%`;
    piece.style.color = colors[i % colors.length];
    piece.style.fontSize = `${14 + Math.random() * 14}px`;
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    piece.style.animationDuration = `${2.2 + Math.random() * 1.4}s`;
    container.appendChild(piece);
  }
}
