// ================================================
//   RPJMD KOTA YOGYAKARTA 2025-2029
//   JavaScript — Interactions & Animations
// ================================================

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

function closeMenu() {
  navMenu.classList.remove('open');
}

// ===== PARTICLE ANIMATION =====
function createParticles() {
  const container = document.getElementById('particles');
  const count = 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random() * 100 + '%';
    p.style.width = (Math.random() * 4 + 1) + 'px';
    p.style.height = p.style.width;
    p.style.animationDuration = (Math.random() * 10 + 8) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.opacity = Math.random() * 0.5 + 0.1;
    container.appendChild(p);
  }
}
createParticles();

// ===== THEORY OF CHANGE TABS =====
function showToc(id) {
  document.querySelectorAll('.toc-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.toc-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('toc-' + id).classList.add('active');
  event.target.classList.add('active');
}

// ===== PROGRAM FILTER =====
function filterProgram(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Tampilkan/sembunyikan kartu
  const cards = document.querySelectorAll('.prog-card');
  cards.forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.style.display = '';
      card.style.animation = 'fadeInUp 0.4s ease both';
    } else {
      card.style.display = 'none';
    }
  });

  // Tampilkan/sembunyikan divider misi
  const dividers = document.querySelectorAll('.prog-divider');
  dividers.forEach(div => {
    if (cat === 'all' || div.dataset.divider === cat) {
      div.style.display = '';
    } else {
      div.style.display = 'none';
    }
  });
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.isu-card, .problem-item, .misi-card, .prog-card, .bar-item, .sasaran-card, .logic-box').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== ANIMATE BAR FILLS =====
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.bar-fill');
      fills.forEach(fill => {
        const targetWidth = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => {
          fill.style.width = targetWidth;
        }, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const budgetSection = document.getElementById('anggaran');
if (budgetSection) barObserver.observe(budgetSection);

// ===== COUNTER ANIMATION =====
function animateCount(el, target, duration = 1500) {
  const start = Date.now();
  const update = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const val = parseInt(num.textContent);
        if (!isNaN(val)) animateCount(num, val);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statObserver.observe(heroStats);

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active-nav');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active-nav');
        }
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => navObserver.observe(s));

// Add active nav style dynamically
const style = document.createElement('style');
style.textContent = `.nav-link.active-nav { color: #fff !important; background: rgba(255,255,255,0.12) !important; }`;
document.head.appendChild(style);

// ===== DONUT CHART TOOLTIP =====
const segs = document.querySelectorAll('.donut-seg');
// Label sesuai data Tabel 182 RPJMD (Pagu Indikatif 2025)
const labels = [
  'M1 – SDM: Pendidikan & Kesehatan (45% | ±Rp 991 M)',
  'M2 – Infrastruktur & Lingkungan (22% | ±Rp 487 M)',
  'M4 – Tata Kelola & Birokrasi (16% | ±Rp 339 M)',
  'M3 – Sosial & PMKS (4% | ±Rp 38 M)',
  'M3 – Ekonomi & UMKM (8% | ±Rp 175 M)',
  'M5 – Keistimewaan & Lainnya (5% | ±Rp 113 M)'
];

segs.forEach((seg, i) => {
  seg.style.cursor = 'pointer';
  seg.addEventListener('mouseenter', function () {
    this.style.strokeWidth = '34';
    const tooltip = document.getElementById('donut-tooltip');
    if (tooltip) {
      tooltip.textContent = labels[i] || '';
      tooltip.style.display = 'block';
    }
  });
  seg.addEventListener('mouseleave', function () {
    this.style.strokeWidth = '28';
    const tooltip = document.getElementById('donut-tooltip');
    if (tooltip) tooltip.style.display = 'none';
  });
});

// ===== CARD TILT EFFECT =====
document.querySelectorAll('.isu-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('✅ RPJMD Kota Yogyakarta 2025–2029 | Web App Loaded');


// ================================================
//   DYNAMIC DATA FETCH & RENDER (JSON)
// ================================================
let rpjmdData = {};

document.addEventListener('DOMContentLoaded', () => {
  fetch('data.json')
    .then(response => response.json())
    .then(data => {
      rpjmdData = data;
      renderIsu(data.isu_strategis);
      renderPermasalahan(data.permasalahan);
      renderMisi(data.misi);
      renderProgram(data.program);

      renderCharts(data);
      renderIndikatorMakro(data.indikator_makro);
      renderTableTahunan(data.anggaran.tahunan);
      initMap();
      // Re-apply scroll reveal to newly created elements
      if (typeof revealObserver !== 'undefined') {
        setTimeout(() => {
          document.querySelectorAll('.isu-card, .problem-item, .misi-card, .prog-card').forEach(el => {
            el.classList.add('reveal');
            revealObserver.observe(el);
          });
        }, 100);
      }
    })
    .catch(error => console.error('Gagal memuat data JSON:', error));
});

function renderIsu(data) {
  const container = document.getElementById('isu-container');
  if (!container) return;
  const colors = ['blue', 'green', 'purple', 'orange', 'red', 'teal'];
  container.innerHTML = data.map((item, i) => `
    <div class="isu-card" data-color="${colors[i % colors.length]}">
        <div class="isu-icon"><i class="${item.icon}"></i></div>
        <div class="isu-num">Isu ${i + 1}</div>
        <h3 class="isu-title">${item.title}</h3>
        <p class="isu-desc">${item.desc}</p>
    </div>
  `).join('');
}

function renderPermasalahan(data) {
  const container = document.getElementById('problems-container');
  if (!container) return;

  container.innerHTML = data.map((item, i) => `
    <div class="problem-item">
        <div class="problem-icon"><i class="fas fa-exclamation-circle" style="color:#d97706;"></i></div>
        <div class="problem-content">
            <h3 style="margin:0 0 5px 0; font-size:1.1rem; color:#0f172a;">Masalah Prioritas ${i + 1}</h3>
            <p style="margin:0; color:#475569; font-size:0.95rem; line-height:1.5;">${item.title}</p>
        </div>
    </div>
  `).join('');
}

function renderMisi(data) {
  const container = document.getElementById('misi-container');
  if (!container) return;
  container.innerHTML = data.map((item, i) => `
    <div class="misi-card">
        <div class="misi-number">0${i + 1}</div>
        <div class="misi-text">${item.text}</div>
    </div>
  `).join('');
}

function renderProgram(data) {
  const container = document.getElementById('program-container');
  if (!container) return;

  // Group programs by mission
  const grouped = data.reduce((acc, curr) => {
    if (!acc[curr.misi]) acc[curr.misi] = [];
    acc[curr.misi].push(curr);
    return acc;
  }, {});

  let html = '';
  Object.keys(grouped).sort().forEach(misi => {
    html += `<div class="prog-divider" data-divider="misi${misi}"><div class="prog-divider-content"><span>Misi ${misi}</span></div></div>`;
    html += `<div class="program-grid" style="margin-bottom: 30px;">`;
    grouped[misi].forEach(prog => {
      html += `
        <div class="prog-card" data-cat="misi${misi}">
            <div class="prog-badge">Misi ${prog.misi} • S${prog.sasaran.replace('S', '')}</div>
            <h3>${prog.nama}</h3>
            <p>${prog.desc}</p>
            <div class="prog-meta">
                <span class="prog-opd"><i class="fas fa-building"></i> ${prog.opd}</span>
                <span class="prog-pagu"><i class="fas fa-wallet"></i> ${prog.pagu}</span>
            </div>
        </div>
      `;
    });
    html += `</div>`;
  });

  container.innerHTML = html;
}

// ================================================
//   GLOBAL SEARCH LOGIC
// ================================================
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchInput && searchResults) {
  // Simple CSS for search results box injected dynamically
  const style = document.createElement('style');
  style.innerHTML = `
    .search-container { background: #0f172a; padding: 15px 0; border-bottom: 2px solid #2563eb; position: relative; z-index: 99; margin-top: 64px; }
    .search-wrapper { max-width: 800px; margin: 0 auto; position: relative; }
    .search-wrapper input { width: 100%; padding: 12px 20px 12px 45px; border-radius: 30px; border: none; outline: none; font-size: 1rem; }
    .search-wrapper .search-icon { position: absolute; left: 15px; top: 14px; color: #64748b; }
    .search-results-container { max-width: 800px; margin: 5px auto 0; background: white; border-radius: 8px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); max-height: 400px; overflow-y: auto; position: absolute; left: 0; right: 0; }
    .search-item { padding: 12px 15px; border-bottom: 1px solid #e2e8f0; cursor: pointer; transition: background 0.2s; }
    .search-item:hover { background: #f8fafc; }
    .search-item-title { font-weight: 600; color: #0f172a; margin-bottom: 4px; }
    .search-item-desc { font-size: 0.85rem; color: #475569; }
    .search-item-badge { background: #dbeafe; color: #1e3a8a; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem; margin-left: 8px; }
  `;
  document.head.appendChild(style);

  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();

    if (!rpjmdData.program) return;

    if (val.length < 2) {
      searchResults.style.display = 'none';
      return;
    }

    // Search across Program, Isu, and Permasalahan
    let html = '';
    let count = 0;

    // 1. Search Program
    const matchProg = rpjmdData.program.filter(p =>
      p.nama.toLowerCase().includes(val) ||
      p.desc.toLowerCase().includes(val) ||
      p.opd.toLowerCase().includes(val)
    );

    if (matchProg.length > 0) {
      html += `<div style="padding: 8px 15px; background: #f1f5f9; font-size: 0.8rem; font-weight: bold; color: #475569;">PROGRAM & KEGIATAN</div>`;
      matchProg.forEach(p => {
        html += `
          <div class="search-item" onclick="document.getElementById('program').scrollIntoView({behavior:'smooth'})">
            <div class="search-item-title">${p.nama} <span class="search-item-badge">Misi ${p.misi}</span></div>
            <div class="search-item-desc">${p.opd} — ${p.desc}</div>
          </div>
        `;
      });
      count += matchProg.length;
    }

    // 2. Search Isu Strategis
    const matchIsu = rpjmdData.isu_strategis.filter(i =>
      i.title.toLowerCase().includes(val) ||
      i.desc.toLowerCase().includes(val)
    );
    if (matchIsu.length > 0) {
      html += `<div style="padding: 8px 15px; background: #f1f5f9; font-size: 0.8rem; font-weight: bold; color: #475569;">ISU STRATEGIS</div>`;
      matchIsu.forEach(i => {
        html += `
          <div class="search-item" onclick="document.getElementById('isu').scrollIntoView({behavior:'smooth'})">
            <div class="search-item-title">${i.title}</div>
            <div class="search-item-desc">${i.desc}</div>
          </div>
        `;
      });
      count += matchIsu.length;
    }

    if (count > 0) {
      searchResults.style.display = 'block';
      searchResults.innerHTML = html;
    } else {
      searchResults.style.display = 'block';
      searchResults.innerHTML = '<div style="padding: 15px; text-align: center; color: #64748b;">Tidak ada hasil ditemukan.</div>';
    }
  });

  // Hide search when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.style.display = 'none';
    }
  });
}


// ================================================
//   CHART.JS & LEAFLET.JS VISUALIZATIONS
// ================================================

function initMap() {
  const mapEl = document.getElementById('map-container');
  if (!mapEl) return;

  // Inisiasi koordinat pusat: Kota Yogyakarta
  const map = L.map('map-container', { scrollWheelZoom: false }).setView([-7.8014, 110.3644], 13);

  // Style Basemap modern & bersih (Carto Light)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://osm.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }).addTo(map);

  // Dummy Data Kemantren untuk keperluan purwarupa (Prototype)
  const kemantren = [
    { name: "Jetis", lat: -7.7828, lng: 110.3644, issue: "Fokus Penanganan Stunting Terpadu" },
    { name: "Gondomanan", lat: -7.8032, lng: 110.3678, issue: "Sentra Ekonomi & Pariwisata Budaya" },
    { name: "Umbulharjo", lat: -7.8183, lng: 110.3842, issue: "Pengelolaan Sampah Terpadu kota" },
    { name: "Kraton", lat: -7.8071, lng: 110.3614, issue: "Pelestarian Kawasan Sumbu Filosofis" },
    { name: "Kotagede", lat: -7.8282, lng: 110.3956, issue: "Pengembangan Ekonomi Kreatif (Perak)" }
  ];

  kemantren.forEach(k => {
    const marker = L.circleMarker([k.lat, k.lng], {
      radius: 8,
      fillColor: "#0d9488",
      color: "#ffffff",
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9
    }).addTo(map);
    marker.bindPopup(`<strong style="font-size:1.1rem; color:#0f172a;">Kemantren ${k.name}</strong><br><span style="color:#64748b; font-size:0.9rem;">Isu Strategis: ${k.issue}</span>`);
  });
}

function renderCharts(data) {
  if (!data.anggaran || typeof Chart === 'undefined') return;

  // 1. Chart Pies Jenis Belanja
  const ctxJenis = document.getElementById('jenisBelanjaChart');
  if (ctxJenis) {
    new Chart(ctxJenis, {
      type: 'doughnut',
      data: {
        labels: data.anggaran.jenis_belanja.map(j => j.persen + '% ' + j.nama),
        datasets: [{
          data: data.anggaran.jenis_belanja.map(j => j.nilai),
          backgroundColor: data.anggaran.jenis_belanja.map(j => j.warna),
          borderWidth: 2,
          borderColor: '#ffffff',
          hoverOffset: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { position: 'right', labels: { font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: function (context) {
                return " " + data.anggaran.jenis_belanja[context.dataIndex].nilai_str;
              }
            }
          }
        }
      }
    });
  }

  // 2. Chart Bar Pagu Misi
  const ctxMisi = document.getElementById('paguMisiChart');
  if (ctxMisi) {
    const pallete = ['#1e3a8a', '#0d9488', '#0f172a', '#d97706', '#dc2626'];
    new Chart(ctxMisi, {
      type: 'bar',
      data: {
        labels: data.anggaran.pagu_misi.map(m => m.misi.substring(0, 6)), // 'Misi 1', 'Misi 2'...
        datasets: [{
          label: 'Pagu 2025',
          data: data.anggaran.pagu_misi.map(m => m.nilai),
          backgroundColor: pallete,
          borderRadius: 6,
          barPercentage: 0.6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            padding: 10,
            titleFont: { size: 13 },
            callbacks: {
              title: function (context) { return data.anggaran.pagu_misi[context[0].dataIndex].misi; },
              label: function (context) { return " Pagu: " + data.anggaran.pagu_misi[context.dataIndex].nilai_str; }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { borderDash: [4, 4], color: '#e2e8f0' },
            ticks: {
              callback: function (value) {
                if (value >= 1e12) return (value / 1e12).toFixed(1) + ' T';
                if (value >= 1e9) return Math.round(value / 1e9) + ' M';
                return value;
              }
            }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }
}


// ================================================
//   RENDER INDIKATOR MAKRO & TABEL APBD
// ================================================

function renderIndikatorMakro(data) {
  const container = document.getElementById('makro-container');
  if(!container || !data) return;

  const icons = ['fas fa-chart-line', 'fas fa-arrow-down', 'fas fa-arrow-up', 'fas fa-balance-scale', 'fas fa-child'];
  let html = '';
  
  data.forEach((item, i) => {
    html += `
      <div class="makro-card">
        <div class="makro-icon"><i class="${icons[i % icons.length]}"></i></div>
        <div class="makro-title">${item.indikator}</div>
        <div class="makro-target">
           <span class="makro-awal">Awal: ${item.awal} ${item.satuan}</span>
           <i class="fas fa-long-arrow-alt-right makro-arrow"></i>
           <span class="makro-akhir">Target 2029: <strong>${item.target_2029} ${item.satuan}</strong></span>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

function renderTableTahunan(data) {
  const tbody = document.getElementById('tahunan-tbody');
  if(!tbody || !data) return;

  let html = '';
  data.forEach(item => {
    // format to Triliun / Miliar (e.g. 1.82 T)
    const formatRp = (val) => {
        if(val === 0) return "-";
        const isNeg = val < 0;
        const absVal = Math.abs(val);
        if(absVal >= 1e12) return (isNeg?"-":"") + (absVal/1e12).toFixed(2) + ' T';
        if(absVal >= 1e9) return (isNeg?"-":"") + (absVal/1e9).toFixed(1) + ' M';
        return val;
    };

    html += `
      <tr>
        <td style="font-weight:700; color:#1e293b; text-align:center;">${item.tahun}</td>
        <td style="color:#0d9488; font-weight:600;">Rp ${formatRp(item.pendapatan)}</td>
        <td style="color:#ef4444; font-weight:600;">Rp ${formatRp(item.belanja)}</td>
        <td style="color:${item.defisit < 0 ? '#d97706' : '#1e293b'}; font-weight:700;">
           ${item.defisit < 0 ? '(' + formatRp(Math.abs(item.defisit)) + ')' : formatRp(item.defisit)}
        </td>
      </tr>
    `;
  });
  
  tbody.innerHTML = html;
}
