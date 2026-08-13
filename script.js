/* ============================================================
   DESA CIKAROYA - SCRIPT FINAL
   Semua fungsi dalam satu file, terorganisir
   ============================================================ */

// ---------- LOADING ----------
window.addEventListener('load', function() {
  const spinner = document.getElementById('loading-spinner');
  if (spinner) {
    spinner.style.opacity = '0';
    setTimeout(function() { spinner.style.display = 'none'; }, 500);
  }
  initPage();
});

// ---------- MOBILE MENU ----------
function toggleMenu() {
  const nav = document.getElementById('navLinks');
  if (nav) nav.classList.toggle('active');
}

// ---------- INIT ----------
function initPage() {
  if (document.querySelector('.hero .slide')) startHero();
  if (document.querySelector('.counter')) startCounters();
  if (document.getElementById('waterChart')) initChart();
  initTabs();
  initDarkMode();
  handleSearch();
}

// ---------- HERO CAROUSEL ----------
function startHero() {
  const slides = document.querySelectorAll('.hero .slide');
  const dots = document.querySelectorAll('.hero .dots span');
  if (!slides.length) return;
  let current = 0;
  
  function goTo(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    current = index;
  }
  
  dots.forEach((dot, i) => {
    dot.addEventListener('click', function() {
      goTo(i);
      resetInterval();
    });
  });
  
  let interval = setInterval(function() {
    goTo((current + 1) % slides.length);
  }, 5000);
  
  function resetInterval() {
    clearInterval(interval);
    interval = setInterval(function() {
      goTo((current + 1) % slides.length);
    }, 5000);
  }
}

// ---------- COUNTER ----------
function startCounters() {
  document.querySelectorAll('.counter').forEach(function(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    let count = 0;
    const speed = Math.ceil(target / 60);
    function update() {
      count += speed;
      if (count < target) { el.textContent = count; requestAnimationFrame(update); }
      else { el.textContent = target; }
    }
    update();
  });
}

// ---------- TABS ----------
function initTabs() {
  document.querySelectorAll('.tabs-nav').forEach(function(nav) {
    const btns = nav.querySelectorAll('button');
    const parent = nav.parentElement;
    const contents = parent.querySelectorAll('.tab-content');
    
    btns.forEach(function(btn, i) {
      btn.addEventListener('click', function() {
        btns.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        if (contents[i]) contents[i].classList.add('active');
      });
    });
  });
}

// ---------- ACCORDION ----------
function toggleAccordion(header) {
  const item = header.parentElement;
  const all = document.querySelectorAll('.accordion-item');
  all.forEach(function(i) {
    if (i !== item) i.classList.remove('active');
  });
  item.classList.toggle('active');
}

// ---------- COPY ----------
function copyText(text) {
  navigator.clipboard.writeText(text).then(function() {
    alert('Nomor berhasil disalin: ' + text);
  });
}

// ---------- CHART ----------
function initChart() {
  const ctx = document.getElementById('waterChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Sumur Galir', 'Sumur Bor', 'PDAM'],
      datasets: [{
        label: 'Pengguna (KK)',
        data: [781, 632, 862],
        backgroundColor: ['#C69E3A', '#DDB856', '#8B7A3A'],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

// ---------- LIGHTBOX ----------
function openLightbox(src) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  if (!modal || !img) return;
  modal.style.display = 'flex';
  img.src = src;
}
function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  if (modal) modal.style.display = 'none';
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
});

// ---------- NEWS ----------
const newsData = {
  1: {
    title: 'Peluncuran Website Resmi Desa Cikaroya',
    date: '12 Agustus 2026',
    img: 'images/berita-launching.jpg',
    body: 'Desa Cikaroya resmi memiliki website resmi yang diluncurkan oleh Tim KKN SISDAMAS Kelompok 265 UIN Sunan Gunung Djati Bandung. Peluncuran berlangsung di Aula Balai Desa dan dihadiri oleh Kepala Desa H. Encep Mahmudin, perangkat desa, dan tokoh masyarakat.'
  },
  2: {
    title: 'Karang Taruna Gelar Lomba HUT RI ke-81',
    date: '10 Agustus 2026',
    img: 'images/berita-karangtaruna.jpg',
    body: 'Karang Taruna Desa Cikaroya menggelar lomba tradisional dalam rangka HUT RI ke-81. Ratusan warga antusias mengikuti lomba panjat pinang, tarik tambang, dan balap karung. Kegiatan juga diramaikan dengan bazar UMKM lokal.'
  },
  3: {
    title: 'PKK Gelar Pelatihan Kerajinan Tangan',
    date: '05 Agustus 2026',
    img: 'images/berita-pkk.jpg',
    body: 'Tim PKK Desa Cikaroya mengadakan pelatihan kerajinan tangan dari bahan daur ulang. Kegiatan ini diikuti 30 ibu rumah tangga untuk meningkatkan ekonomi kreatif dan mengurangi sampah plastik.'
  }
};

function openNews(id) {
  const data = newsData[id];
  if (!data) return;
  const detail = document.getElementById('newsDetail');
  const list = document.getElementById('newsList');
  if (!detail || !list) return;
  
  document.getElementById('detailTitle').textContent = data.title;
  document.getElementById('detailDate').textContent = data.date;
  document.getElementById('detailImg').src = data.img;
  document.getElementById('detailBody').innerHTML = '<p>' + data.body + '</p>';
  
  const url = window.location.href;
  document.getElementById('shareWa').href = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(data.title + ' - ' + url);
  document.getElementById('shareFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
  
  list.style.display = 'none';
  detail.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeNews() {
  document.getElementById('newsDetail').style.display = 'none';
  document.getElementById('newsList').style.display = 'block';
}

// ---------- SEARCH ----------
function searchWebsite(q) {
  if (q.length < 2) return;
  window.location.href = 'berita.html?search=' + encodeURIComponent(q);
}

function handleSearch() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('search');
  if (q && window.location.pathname.includes('berita.html')) {
    document.querySelector('.section-header h2').textContent = 'Hasil: "' + q + '"';
    document.querySelectorAll('.news-grid .card').forEach(function(card) {
      const title = card.querySelector('h3');
      if (title && !title.textContent.toLowerCase().includes(q.toLowerCase())) {
        card.style.display = 'none';
      }
    });
  }
}

// ---------- DARK MODE ----------
function initDarkMode() {
  const theme = localStorage.getItem('theme');
  if (theme === 'dark') {
    document.body.classList.add('dark');
    const icon = document.querySelector('.dark-toggle i');
    if (icon) icon.className = 'fa-regular fa-sun';
  }
}

function toggleDark() {
  document.body.classList.toggle('dark');
  const icon = document.querySelector('.dark-toggle i');
  if (icon) {
    if (document.body.classList.contains('dark')) {
      icon.className = 'fa-regular fa-sun';
      localStorage.setItem('theme', 'dark');
    } else {
      icon.className = 'fa-regular fa-moon';
      localStorage.setItem('theme', 'light');
    }
  }
}