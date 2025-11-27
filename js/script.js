// script.js - maneja menu móvil, dropdowns y likes (persistidos en localStorage)
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggles for any hamburger buttons
  document.querySelectorAll('.hamburger').forEach(btn => {
    btn.addEventListener('click', () => {
      // find nearest nav (assumes id pattern or sibling)
      const nav = btn.nextElementSibling || document.querySelector('.nav');
      if (!nav) return;
      nav.style.display = (nav.style.display === 'block') ? '' : 'block';
    });
  });

  // Dropdowns: make them activate on click for mobile friendliness
  document.querySelectorAll('.dropdown .dropbtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const parent = btn.parentElement;
      const content = parent.querySelector('.dropdown-content');
      if (!content) return;
      // toggle
      const isOpen = content.style.display === 'block';
      // close any other open dropdowns
      document.querySelectorAll('.dropdown-content').forEach(dc => dc.style.display = '');
      content.style.display = isOpen ? '' : 'block';
    });
  });

  // Close dropdowns when clicking elsewhere
  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-content').forEach(dc => { dc.style.display = ''; });
  });

  // Like buttons logic with localStorage to persist counts and state
  function loadLikes() {
    let data = {};
    try { data = JSON.parse(localStorage.getItem('likes_v1') || '{}'); } catch(e){ data = {}; }
    return data;
  }
  function saveLikes(obj) {
    try { localStorage.setItem('likes_v1', JSON.stringify(obj)); } catch(e){}
  }

  const likesData = loadLikes();

  // initialize counts display
  document.querySelectorAll('.like-count').forEach(span => {
    const id = span.getAttribute('data-id');
    const baseId = id.replace('-count','');
    const count = (likesData[baseId] && likesData[baseId].count) ? likesData[baseId].count : 0;
    span.textContent = count;
  });

  // initialize liked state
  document.querySelectorAll('.like-btn').forEach(btn => {
    const id = btn.getAttribute('data-id');
    const stored = likesData[id];
    if (stored && stored.liked) btn.classList.add('liked');
    btn.setAttribute('aria-pressed', stored && stored.liked ? 'true' : 'false');

    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      const countSpan = document.querySelector('.like-count[data-id="' + id + '-count"]');
      let item = likesData[id] || {count:0, liked:false};
      // toggle
      if (item.liked) {
        item.liked = false;
        item.count = Math.max(0, item.count - 1);
      } else {
        item.liked = true;
        item.count = (item.count || 0) + 1;
      }
      likesData[id] = item;
      // update UI
      if (item.liked) btn.classList.add('liked'); else btn.classList.remove('liked');
      btn.setAttribute('aria-pressed', item.liked ? 'true' : 'false');
      if (countSpan) countSpan.textContent = item.count;
      saveLikes(likesData);
    });
  });

});
