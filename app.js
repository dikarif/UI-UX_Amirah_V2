// ---------------------------------------------------------
// 1. MOCK DATA (PACKAGES, VISA, SOCIAL, LEADS, AGENTS, AUDIT LOGS)
// ---------------------------------------------------------
const umrahPackages = [
  {
    id: 'umrah-syawal',
    name: 'Umrah Reguler Syawal 9 Hari',
    month: '2027-04',
    dateText: '12 April 2027',
    duration: 9,
    airline: 'Saudia Airlines (Direct)',
    route: 'CGK → JED / MED → CGK',
    hotelMakkah: 'Hotel Bintang 4 (Dekat Masjidil Haram)',
    hotelMadinah: 'Hotel Bintang 4 (Area Markaziyah)',
    priceQuad: 'Rp 28.500.000',
    priceTriple: 'Rp 30.200.000',
    priceDouble: 'Rp 32.800.000',
    badge: 'Tersedia',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    updatedAt: '20 Des 2026, 14:30 WIB',
    itinerary: [
      'Hari 1: Keberangkatan Jakarta (CGK) menuju Madinah.',
      'Hari 2–4: Ibadah di Masjid Nabawi & ziarah kota Madinah.',
      'Hari 5: Perjalanan menuju Makkah & pelaksanaan Umrah.',
      'Hari 6–8: Ibadah di Masjidil Haram & city tour Makkah.',
      'Hari 9: Kepulangan menuju Jakarta.'
    ],
    included: ['Tiket pesawat PP', 'Visa Umrah', 'Hotel & makan 3x sehari', 'Transportasi bus AC & Muthawwif'],
    excluded: ['Pembuatan paspor', 'Vaksinasi', 'Pengeluaran pribadi']
  },
  {
    id: 'umrah-turki',
    name: 'Umrah Plus Turki 12 Hari',
    month: '2027-05',
    dateText: '20 Mei 2027',
    duration: 12,
    airline: 'Turkish Airlines',
    route: 'CGK → IST → MED / JED → CGK',
    hotelMakkah: 'Hotel Bintang 5 (Ring 1)',
    hotelMadinah: 'Hotel Bintang 5 (Markaziyah)',
    priceQuad: 'Rp 39.900.000',
    priceTriple: 'Rp 42.500.000',
    priceDouble: 'Rp 46.000.000',
    badge: 'Terbatas',
    badgeColor: 'bg-amber-100 text-amber-800',
    updatedAt: '20 Des 2026, 15:10 WIB',
    itinerary: [
      'Hari 1–3: Penerbangan & wisata sejarah Islam di Istanbul.',
      'Hari 4–6: Ibadah & ziarah di Madinah.',
      'Hari 7–11: Pelaksanaan Umrah & ibadah di Makkah.',
      'Hari 12: Kembali ke Jakarta.'
    ],
    included: ['Tiket pesawat PP', 'Visa Umrah & e-Visa Turki', 'Hotel Bintang 5 & konsumsi', 'City tour Istanbul'],
    excluded: ['Paspor', 'Tips guide lokal', 'Pengeluaran pribadi']
  },
  {
    id: 'umrah-februari',
    name: 'Umrah Awal Tahun 9 Hari',
    month: '2027-02',
    dateText: '14 Februari 2027',
    duration: 9,
    airline: 'Garuda Indonesia (Direct)',
    route: 'CGK → JED / MED → CGK',
    hotelMakkah: 'Hotel Bintang 4 (Shuttle/Jalan Kaki)',
    hotelMadinah: 'Hotel Bintang 4 (Area Markaziyah)',
    priceQuad: 'Rp 29.800.000',
    priceTriple: 'Rp 31.400.000',
    priceDouble: 'Rp 34.000.000',
    badge: 'Tersedia',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    updatedAt: '19 Des 2026, 11:00 WIB',
    itinerary: [
      'Hari 1: CGK menuju Jeddah, lanjut ke Makkah.',
      'Hari 2–4: Ibadah di Makkah & ziarah.',
      'Hari 5–8: Menuju Madinah, ibadah & Raudhah.',
      'Hari 9: Kembali ke Tanah Air.'
    ],
    included: ['Tiket pesawat PP', 'Visa Umrah', 'Hotel & makan 3x', 'Perlengkapan ibadah'],
    excluded: ['Paspor', 'Vaksinasi', 'Biaya pribadi']
  }
];

const visaServices = [
  {
    id: 'visa-umrah',
    country: 'Arab Saudi',
    type: 'Visa Umrah',
    serviceFee: 'Rp 450.000',
    officialFee: 'Rp 2.150.000',
    estTime: '3–5 Hari Kerja (estimasi)',
    active: true,
    docs: ['Paspor aktif min. 7 bulan', 'Pasfoto latar putih', 'KTP & KK', 'Bukti vaksinasi']
  },
  {
    id: 'visa-turis',
    country: 'Arab Saudi',
    type: 'Visa Turis (eVisa)',
    serviceFee: 'Rp 350.000',
    officialFee: 'Rp 1.950.000',
    estTime: '1–3 Hari Kerja (estimasi)',
    active: true,
    docs: ['Scan paspor berwarna', 'Pasfoto digital', 'Email & nomor aktif']
  },
  {
    id: 'visa-bisnis',
    country: 'Arab Saudi',
    type: 'Visa Bisnis',
    serviceFee: 'Rp 650.000',
    officialFee: 'Sesuai regulasi kedutaan',
    estTime: '5–10 Hari Kerja (estimasi)',
    active: true,
    docs: ['Paspor asli', 'Surat undangan resmi', 'Surat sponsor perusahaan']
  }
];

const socialLinks = [
  { platform: 'Instagram', url: 'https://instagram.com/amirahtour.official' },
  { platform: 'Threads', url: 'https://threads.net/@amirahtour.official' },
  { platform: 'TikTok', url: 'https://tiktok.com/@amirahtour.official' },
  { platform: 'Facebook', url: 'https://facebook.com/amirahtour.official' },
  { platform: 'YouTube Official', url: 'https://youtube.com/@amirahtour.official' }
];

const state = {
  activeView: 'home',
  crmAuthenticated: false,
  activePkgId: 'umrah-syawal',
  waClicks: 14,
  utmSource: 'direct / organic',
  activeRefAgentId: null,
  leadCounter: 4,
  agentCounter: 15,
  umrahFilterDuration: 'all',
  umrahFilterMonth: 'all',
  auditFilter: 'all',
  leads: [
    {
      leadId: 'LD-2026-001',
      time: '20 Des 2026 09:15',
      name: 'Budi Santoso',
      wa: '0812-3456-7890',
      line: 'Umrah',
      product: 'Umrah Reguler Syawal 9 Hari',
      pax: 2,
      city: 'Jakarta',
      plan: '12 April 2027',
      source: 'tiktok / promo',
      agentId: null,
      sales: 'Sales A',
      status: 'Booking',
      note: 'Sudah pilih kamar Quad untuk 2 orang',
      nextFollowup: '2026-12-23',
      paid: true,
      paidVerifiedAt: '20 Des 2026 14:10'
    },
    {
      leadId: 'LD-2026-002',
      time: '20 Des 2026 11:40',
      name: 'Siti Rahma',
      wa: '0813-9876-5432',
      line: 'Haji Khusus',
      product: 'Haji Khusus Reguler',
      pax: 2,
      city: 'Bandung',
      plan: 'Tahun ini (3–6 bulan)',
      source: 'Agen: AG-014',
      agentId: 'AG-014',
      sales: 'Sales B',
      status: 'Potensial',
      note: 'Menunggu diskusi keluarga terkait setoran awal',
      nextFollowup: '2026-12-24',
      paid: false,
      paidVerifiedAt: null
    },
    {
      leadId: 'LD-2026-003',
      time: '20 Des 2026 16:05',
      name: 'Ahmad Fauzi',
      wa: '0815-2233-4455',
      line: 'Visa',
      product: 'Arab Saudi — Visa Umrah',
      pax: 1,
      city: '-',
      plan: '2027-01-20',
      source: 'google / seo',
      agentId: null,
      sales: 'Admin Visa',
      status: 'Dihubungi',
      note: 'Diminta kirim scan paspor',
      nextFollowup: '2026-12-22',
      paid: false,
      paidVerifiedAt: null
    }
  ],
  agents: [
    {
      id: 'AG-014',
      name: 'Rina Sari',
      city: 'Bandung',
      wa: '0812-7788-9900',
      email: 'rina.sari@contoh.id',
      verified: true,
      contractUntil: '20 Desember 2027',
      status: 'Aktif (Kontrak 12 Bln)'
    }
  ],
  auditLogs: [
    { time: '20 Des 2026 16:05', type: 'LEAD', text: 'Lead ID LD-2026-003 dibuat (Lini: Visa — google / seo, 1 pax).' },
    { time: '20 Des 2026 11:40', type: 'AGENT', text: 'Lead ID LD-2026-002 terhubung dengan Agen AG-014 (2 pax).' },
    { time: '20 Des 2026 14:10', type: 'FINANCE', text: 'Pembayaran LD-2026-001 (Budi Santoso, 2 pax) terverifikasi Finance → Paid Pax.' }
  ]
};

// ---------------------------------------------------------
// 2. HELPERS: ESCAPE, TOAST, TIME, ID, CLIPBOARD, ATTRIBUTION, AUDIT LOG
// ---------------------------------------------------------
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"')
    .replace(/'/g, '"');
}

function escapeJsAttr(str) {
  return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function nowString() {
  const d = new Date();
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' +
    d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function oneYearLaterString() {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
}

function defaultFollowupDate(daysAhead = 2) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  const bg = type === 'success' ? 'bg-deepEmerald border-softGold/60 text-white' :
    type === 'warn' ? 'bg-amber-700 border-amber-300 text-white' :
      'bg-charcoal border-white/20 text-white';
  el.className = `pointer-events-auto rounded-xl border px-4 py-3 text-xs shadow-xl flex items-start gap-2 ${bg}`;
  const dot = document.createElement('span');
  dot.className = 'w-2 h-2 rounded-full bg-softGold shrink-0 mt-1';
  const text = document.createElement('span');
  text.className = 'leading-snug';
  text.textContent = message;
  el.appendChild(dot);
  el.appendChild(text);
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.3s ease';
    setTimeout(() => el.remove(), 300);
  }, 3600);
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    const ok = document.execCommand('copy');
    if (ok) {
      showToast(successMsg, 'success');
    } else {
      showToast('Tidak dapat menyalin otomatis. Silakan salin manual.', 'warn');
    }
  } catch (err) {
    showToast('Tidak dapat menyalin otomatis. Silakan salin manual.', 'warn');
  }
  ta.remove();
}

function copyText(text, successMsg = 'Tautan disalin ke clipboard!') {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(successMsg, 'success'))
      .catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function addAudit(type, text) {
  state.auditLogs.unshift({ time: nowString(), type, text });
  renderAuditLogs();
}

function generateLeadId() {
  const num = String(state.leadCounter++).padStart(3, '0');
  return `LD-2026-${num}`;
}

function generateAgentId() {
  const num = String(state.agentCounter++).padStart(3, '0');
  return `AG-${num}`;
}

function initAttributionFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const ref = (params.get('ref') || '').trim();
  const utmSource = (params.get('utm_source') || '').trim();
  const utmMedium = (params.get('utm_medium') || '').trim();
  const utmCampaign = (params.get('utm_campaign') || '').trim();

  if (ref) {
    state.activeRefAgentId = ref;
    state.utmSource = `Agen: ${ref}`;
    addAudit('AGENT', `Atribusi referral terdeteksi dari URL: ${state.utmSource}.`);
  } else if (utmSource) {
    state.activeRefAgentId = null;
    const secondary = utmCampaign || utmMedium || 'campaign';
    state.utmSource = `${utmSource} / ${secondary}`;
    addAudit('UTM', `Atribusi UTM terdeteksi dari URL: ${state.utmSource}.`);
  } else {
    state.activeRefAgentId = null;
    state.utmSource = 'direct / organic';
  }

  const badge = document.getElementById('active-utm-badge');
  if (badge) badge.textContent = state.utmSource;
}

// ---------------------------------------------------------
// 3. NAVIGATION, LOGIN & VIEW SWITCHING
// ---------------------------------------------------------
const CRM_AUTH = {
  username: 'admin',
  password: 'admin'
};

const CRM_PAGE_META = {
  kpi: { title: 'Dashboard KPI', role: 'Akses: Owner / Manajemen', subtitle: 'Ringkasan performa & operasional berdasarkan data real-time' },
  leads: { title: 'Pipeline Prospek', role: 'Akses: Sales / Admin', subtitle: 'Kelola inquiry masuk, assignment sales, catatan, follow-up & cek duplikat' },
  booking: { title: 'Booking & Pembayaran', role: 'Akses: Finance / Owner', subtitle: 'Pencatatan transaksi, verifikasi pembayaran resmi & refund' },
  portal: { title: 'Agen & Verifikasi', role: 'Akses: Admin Pusat', subtitle: 'Verifikasi pendaftar agen, Agent ID permanen, kontrak 12 bulan & dasar komisi' },
  cms: { title: 'Paket & Layanan', role: 'Akses: Admin Website', subtitle: 'Kelola paket Umrah, program Haji Khusus & layanan Visa tanpa kode' },
  konten: { title: 'Konten Website', role: 'Akses: Admin Website', subtitle: 'Kelola tautan medsos, profil legalitas, banner, SEO, artikel & FAQ' },
  laporan: { title: 'Laporan & Ekspor', role: 'Akses: Owner / Manajemen', subtitle: 'Rekap performa penjualan, sumber UTM, lini bisnis & ekspor laporan' },
  users: { title: 'User & Hak Akses', role: 'Akses: Owner / Super Admin', subtitle: 'Pengaturan akun pribadi, peran staf, MFA & matriks izin modul' },
  audit: { title: 'Audit Log', role: 'Akses: Owner / Super Admin', subtitle: 'Jejak aktivitas penting sistem secara kronologis' }
};

function setCrmChrome(isInsideCrm) {
  document.body.classList.toggle('crm-mode', isInsideCrm);
  ['public-topbar', 'public-header', 'public-footer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', isInsideCrm);
  });
  const fwa = document.getElementById('floating-wa-btn');
  if (fwa) fwa.classList.toggle('hidden', isInsideCrm || state.activeView === 'crm-login');
}

function toggleCrmSidebar(open) {
  const sidebar = document.getElementById('crm-sidebar');
  const backdrop = document.getElementById('crm-sidebar-backdrop');
  if (!sidebar || !backdrop) return;
  sidebar.classList.toggle('-translate-x-full', !open);
  backdrop.classList.toggle('hidden', !open);
}

function backToWebsiteFromCrm() {
  toggleCrmSidebar(false);
  switchView('home');
}

let crmToastTimer;
function showCrmDemoToast(message) {
  const toast = document.getElementById('crm-demo-toast');
  if (!toast) {
    showToast(message, 'info');
    return;
  }
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(crmToastTimer);
  crmToastTimer = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function handleCrmLogin(e) {
  if (e) e.preventDefault();
  const username = (document.getElementById('crm-login-username')?.value || '').trim();
  const password = document.getElementById('crm-login-password')?.value || '';
  const errorEl = document.getElementById('crm-login-error');

  if (username === CRM_AUTH.username && password === CRM_AUTH.password) {
    state.crmAuthenticated = true;
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
    showToast('Login berhasil. Selamat datang, Admin!', 'success');
    addAudit('CRM', 'Admin berhasil login ke Portal Internal.');
    switchView('crm');
  } else {
    if (errorEl) {
      errorEl.textContent = 'Username atau password salah. Gunakan akun demo: admin / admin.';
      errorEl.classList.remove('hidden');
    }
    const passwordInput = document.getElementById('crm-login-password');
    if (passwordInput) {
      passwordInput.focus();
      passwordInput.select();
    }
  }
  return false;
}

function logoutCrm() {
  state.crmAuthenticated = false;
  toggleCrmSidebar(false);
  addAudit('CRM', 'Admin keluar dari Portal Internal.');
  showToast('Anda telah keluar dari Portal Internal.', 'info');
  switchView('home');
}

function switchView(viewId) {
  if (viewId === 'crm' && !state.crmAuthenticated) {
    viewId = 'crm-login';
  }
  state.activeView = viewId;
  document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`view-${viewId}`);
  if (target) target.classList.add('active');

  const activeKey = viewId === 'umrah-detail' ? 'umrah' : (viewId === 'crm-login' ? 'crm' : viewId);

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const key = btn.dataset.nav;
    const isActive = key === activeKey;
    if (key === 'crm') {
      btn.classList.toggle('bg-emeraldBrand/10', isActive);
    } else {
      btn.classList.toggle('bg-lightGreen', isActive);
      btn.classList.toggle('text-deepEmerald', isActive);
      btn.classList.toggle('text-charcoal/80', !isActive);
    }
  });

  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    const key = btn.dataset.mobileNav;
    const isActive = key === activeKey;
    if (key === 'crm') {
      btn.classList.toggle('bg-emeraldBrand/15', isActive);
      btn.classList.toggle('bg-emeraldBrand/5', !isActive);
    } else {
      btn.classList.toggle('bg-lightGreen', isActive);
      btn.classList.toggle('text-deepEmerald', isActive);
      btn.classList.toggle('text-charcoal', !isActive);
    }
  });

  setCrmChrome(viewId === 'crm');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (viewId === 'crm') renderAllCrm();
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');
  if (!menu || !openIcon || !closeIcon) return;
  menu.classList.toggle('hidden');
  openIcon.classList.toggle('hidden');
  closeIcon.classList.toggle('hidden');
}

function focusFormInput(inputId, message) {
  const input = document.getElementById(inputId);
  if (input) {
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => input.focus(), 250);
  }
  if (message) showToast(message, 'info');
}

function openConsultShortcut() {
  if (state.activeView === 'haji') {
    focusFormInput('haji-name', 'Silakan lengkapi formulir konsultasi Haji Khusus.');
  } else if (state.activeView === 'visa') {
    focusFormInput('visa-name', 'Silakan lengkapi formulir pengajuan layanan Visa.');
  } else {
    openPackageDetail(state.activePkgId || umrahPackages[0].id);
    showToast('Silakan lengkapi formulir singkat konsultasi paket.', 'info');
  }
}

function handleQuickSearch(e) {
  e.preventDefault();
  const line = document.getElementById('qs-line').value;
  const month = document.getElementById('qs-month').value;
  if (line === 'umrah') {
    state.umrahFilterDuration = 'all';
    state.umrahFilterMonth = month;
    const monthSelect = document.getElementById('umrah-month-filter');
    if (monthSelect) monthSelect.value = month;
    updateUmrahDurationButtons();
    renderUmrahCatalog();
    switchView('umrah');
    if (month !== 'all') {
      const monthLabel = document.querySelector(`#qs-month option[value="${month}"]`)?.textContent || month;
      showToast(`Menampilkan Paket Umrah untuk ${monthLabel}.`, 'info');
    } else {
      showToast('Menampilkan semua Paket Umrah.', 'info');
    }
  } else {
    switchView(line);
    showToast(`Menampilkan layanan ${line.toUpperCase()}.`, 'info');
  }
}

// ---------------------------------------------------------
// 4. RENDER HERO, PACKAGES, GALLERY & VISA CATALOG
// ---------------------------------------------------------
function renderHeroSchedule() {
  const el = document.getElementById('hero-schedule-list');
  if (!el) return;
  const firstTwo = umrahPackages.slice(0, 2);
  el.innerHTML = firstTwo.map((pkg, idx) => `
        <div class="p-3.5 rounded-xl ${idx === 0 ? 'bg-lightGreen/70' : 'bg-warmWhite'} border border-emeraldBrand/10 flex items-center justify-between gap-3">
          <div>
            <div class="font-heading font-bold text-deepEmerald text-sm flex flex-wrap items-center gap-1.5">
              <span>${escapeHtml(pkg.name)}</span>
              ${pkg.badge !== 'Tersedia' ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${escapeHtml(pkg.badgeColor)}">${escapeHtml(pkg.badge)}</span>` : ''}
            </div>
            <div class="text-xs text-charcoal/70 mt-0.5">${escapeHtml(pkg.dateText)} • ${escapeHtml(pkg.duration)} Hari • ${escapeHtml(pkg.airline.replace(' (Direct)', ''))}</div>
          </div>
          <button onclick="openPackageDetail('${escapeHtml(pkg.id)}')" class="text-xs font-semibold text-emeraldBrand hover:underline shrink-0">Detail →</button>
        </div>
      `).join('') + `
        <div class="p-3.5 rounded-xl bg-warmWhite border border-emeraldBrand/10 flex items-center justify-between gap-3">
          <div>
            <div class="font-heading font-bold text-deepEmerald text-sm">Program Haji Khusus</div>
            <div class="text-xs text-charcoal/70 mt-0.5">Pendaftaran kuota & konsultasi biaya</div>
          </div>
          <button onclick="switchView('haji')" class="text-xs font-semibold text-emeraldBrand hover:underline shrink-0">Info →</button>
        </div>
      `;
}

function createPackageCard(pkg) {
  return `
        <div class="bg-white rounded-2xl overflow-hidden border border-emeraldBrand/10 hover:border-softGold shadow-sm hover:shadow-md transition flex flex-col">
          <div class="bg-deepEmerald geo-pattern p-5 text-white relative">
            <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${escapeHtml(pkg.badgeColor)} mb-2">${escapeHtml(pkg.badge)}</span>
            <h3 class="font-heading font-bold text-lg leading-snug">${escapeHtml(pkg.name)}</h3>
            <div class="text-xs text-white/80 mt-1">${escapeHtml(pkg.dateText)} • ${escapeHtml(pkg.duration)} Hari</div>
          </div>
          <div class="p-5 flex-grow flex flex-col text-xs space-y-2.5">
            <div class="flex justify-between gap-2"><span class="text-charcoal/60">Maskapai</span><span class="font-semibold text-deepEmerald text-right">${escapeHtml(pkg.airline)}</span></div>
            <div class="flex justify-between gap-2"><span class="text-charcoal/60">Hotel Makkah</span><span class="font-semibold text-charcoal text-right">${escapeHtml(pkg.hotelMakkah)}</span></div>
            <div class="flex justify-between gap-2"><span class="text-charcoal/60">Hotel Madinah</span><span class="font-semibold text-charcoal text-right">${escapeHtml(pkg.hotelMadinah)}</span></div>
            <div class="pt-3 mt-auto border-t border-gray-100 flex items-end justify-between">
              <div>
                <div class="text-[11px] text-charcoal/60">Mulai dari (Quad)</div>
                <div class="font-heading font-extrabold text-lg text-emeraldBrand">${escapeHtml(pkg.priceQuad)}</div>
              </div>
              <button onclick="openPackageDetail('${escapeHtml(pkg.id)}')" class="bg-deepEmerald hover:bg-emeraldBrand text-white font-semibold px-4 py-2 rounded-xl transition">Lihat Detail</button>
            </div>
          </div>
        </div>
      `;
}

function renderHomeFeatured() {
  const el = document.getElementById('home-featured-packages');
  if (!el) return;
  el.innerHTML = umrahPackages.map(createPackageCard).join('');
}

// GALERI FOTO — PLACEHOLDER (ganti dengan foto dokumentasi asli)
const galleryPlaceholders = [
  { caption: 'Pelepasan Keberangkatan Jamaah', tone: 'from-deepEmerald to-emeraldBrand' },
  { caption: 'Manasik Umrah Akbar', tone: 'from-emeraldBrand to-deepEmerald' },
  { caption: 'Praktik Thawaf & Sa\u2019i', tone: 'from-softGold/70 to-deepEmerald' },
  { caption: 'Bimbingan di Masjidil Haram', tone: 'from-deepEmerald to-softGold/70' },
  { caption: 'City Tour & Ziarah Sejarah', tone: 'from-emeraldBrand to-softGold/60' },
  { caption: 'Foto Bersama Rombongan', tone: 'from-deepEmerald to-emeraldBrand' },
  { caption: 'Pembagian Perlengkapan Ibadah', tone: 'from-softGold/70 to-emeraldBrand' },
  { caption: 'Sesi Konsultasi Paket', tone: 'from-emeraldBrand to-deepEmerald' }
];

function renderPhotoGallery() {
  const el = document.getElementById('photo-gallery-grid');
  if (!el) return;
  el.innerHTML = galleryPlaceholders.map(g => `
        <div class="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br ${g.tone} group">
          <div class="absolute inset-0 flex items-center justify-center opacity-40">
            <svg class="w-9 h-9 text-white" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
              <circle cx="12" cy="13" r="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/60 to-transparent">
            <span class="text-white text-[11px] font-semibold leading-tight">${escapeHtml(g.caption)}</span>
          </div>
        </div>
      `).join('');
}

function updateUmrahDurationButtons() {
  document.querySelectorAll('.u-filter').forEach(btn => {
    if (btn.dataset.umrahFilter === state.umrahFilterDuration) {
      btn.className = 'u-filter px-4 py-2 rounded-xl text-xs font-semibold bg-deepEmerald text-white';
    } else {
      btn.className = 'u-filter px-4 py-2 rounded-xl text-xs font-semibold bg-lightGreen text-deepEmerald hover:bg-emeraldBrand/15';
    }
  });
}

function renderUmrahCatalog() {
  const grid = document.getElementById('umrah-catalog-grid');
  if (!grid) return;
  const list = umrahPackages.filter(p => {
    const matchDuration = state.umrahFilterDuration === 'all' || String(p.duration) === state.umrahFilterDuration;
    const matchMonth = state.umrahFilterMonth === 'all' || p.month === state.umrahFilterMonth;
    return matchDuration && matchMonth;
  });
  if (!list.length) {
    grid.innerHTML = `
          <div class="sm:col-span-2 lg:col-span-3 bg-white rounded-2xl p-8 border border-emeraldBrand/10 text-center">
            <p class="text-sm font-semibold text-deepEmerald">Belum ada paket untuk kombinasi durasi dan bulan tersebut.</p>
            <button onclick="resetUmrahFilters()" class="mt-3 px-4 py-2 rounded-xl bg-lightGreen hover:bg-emeraldBrand/15 text-deepEmerald text-xs font-semibold transition">Tampilkan Semua Paket</button>
          </div>
        `;
    return;
  }
  grid.innerHTML = list.map(createPackageCard).join('');
}

function filterUmrah(duration) {
  state.umrahFilterDuration = duration;
  updateUmrahDurationButtons();
  renderUmrahCatalog();
}

function filterUmrahByMonth(month) {
  state.umrahFilterMonth = month;
  renderUmrahCatalog();
}

function resetUmrahFilters() {
  state.umrahFilterDuration = 'all';
  state.umrahFilterMonth = 'all';
  const monthSelect = document.getElementById('umrah-month-filter');
  if (monthSelect) monthSelect.value = 'all';
  updateUmrahDurationButtons();
  renderUmrahCatalog();
}

function renderPackageDetailContent(pkgId) {
  const pkg = umrahPackages.find(p => p.id === pkgId) || umrahPackages[0];
  state.activePkgId = pkg.id;
  const container = document.getElementById('umrah-detail-content');
  if (!container) return;
  container.innerHTML = `
        <div class="lg:col-span-7 space-y-6">
          <div class="bg-white rounded-2xl overflow-hidden border border-emeraldBrand/10 shadow-sm">
            <div class="bg-deepEmerald geo-pattern text-white p-6">
              <div class="flex flex-wrap items-center gap-2 mb-2">
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${escapeHtml(pkg.badgeColor)}">${escapeHtml(pkg.badge)}</span>
                <span class="text-[11px] text-white/75">Diperbarui: ${escapeHtml(pkg.updatedAt)}</span>
              </div>
              <h1 class="font-heading font-extrabold text-2xl sm:text-3xl">${escapeHtml(pkg.name)}</h1>
              <p class="text-sm text-white/80 mt-1">${escapeHtml(pkg.dateText)} • ${escapeHtml(pkg.duration)} Hari • ${escapeHtml(pkg.route)}</p>
            </div>
            <div class="p-6">
              <h3 class="font-heading font-bold text-deepEmerald text-sm mb-3">Pilihan Harga per Tipe Kamar</h3>
              <div class="grid grid-cols-3 gap-3 text-center">
                <div class="p-3 rounded-xl bg-lightGreen border border-emeraldBrand/15">
                  <div class="text-[11px] text-charcoal/70">Quad (4 Org)</div>
                  <div class="font-heading font-bold text-deepEmerald text-sm mt-1">${escapeHtml(pkg.priceQuad)}</div>
                </div>
                <div class="p-3 rounded-xl bg-warmWhite border border-gray-200">
                  <div class="text-[11px] text-charcoal/70">Triple (3 Org)</div>
                  <div class="font-heading font-bold text-deepEmerald text-sm mt-1">${escapeHtml(pkg.priceTriple)}</div>
                </div>
                <div class="p-3 rounded-xl bg-warmWhite border border-gray-200">
                  <div class="text-[11px] text-charcoal/70">Double (2 Org)</div>
                  <div class="font-heading font-bold text-deepEmerald text-sm mt-1">${escapeHtml(pkg.priceDouble)}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-2xl p-6 border border-emeraldBrand/10 shadow-sm">
            <h3 class="font-heading font-bold text-deepEmerald text-lg mb-3">Itinerary Perjalanan</h3>
            <ul class="space-y-2.5 text-sm text-charcoal/80">
              ${pkg.itinerary.map(item => `<li class="flex gap-2.5"><span class="text-softGold font-bold">•</span><span>${escapeHtml(item)}</span></li>`).join('')}
            </ul>
          </div>

          <div class="grid sm:grid-cols-2 gap-4 text-xs">
            <div class="bg-white rounded-2xl p-5 border border-emeraldBrand/10">
              <div class="font-heading font-bold text-emeraldBrand text-sm mb-2">Termasuk dalam Paket</div>
              <ul class="space-y-1.5 text-charcoal/80">${pkg.included.map(i => `<li>✓ ${escapeHtml(i)}</li>`).join('')}</ul>
            </div>
            <div class="bg-white rounded-2xl p-5 border border-gray-200">
              <div class="font-heading font-bold text-deepEmerald text-sm mb-2">Belum Termasuk</div>
              <ul class="space-y-1.5 text-charcoal/80">${pkg.excluded.map(i => `<li>– ${escapeHtml(i)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="bg-white rounded-2xl p-6 border border-softGold/50 shadow-md sticky top-24">
            <div class="text-xs font-bold text-emeraldBrand uppercase tracking-wider mb-1">Konsultasi Paket Umrah</div>
            <h3 class="font-heading font-bold text-xl text-deepEmerald">Jadwalkan Konsultasi Paket</h3>
            <p class="text-xs text-charcoal/70 mt-1 mb-4">Paket terpilih otomatis. Submit menghasilkan <strong>Lead ID</strong> dan masuk ke CRM Demo.</p>
            <form onsubmit="submitUmrahForm(event, '${escapeHtml(pkg.id)}')" class="space-y-3.5">
              <div>
                <label class="block text-xs font-semibold text-deepEmerald mb-1">Paket yang Dipilih</label>
                <input readonly value="${escapeHtml(pkg.name)}" class="w-full rounded-xl bg-lightGreen border border-emeraldBrand/20 px-3.5 py-2.5 text-xs font-semibold text-deepEmerald">
              </div>
              <div>
                <label class="block text-xs font-semibold text-deepEmerald mb-1">Nama Lengkap *</label>
                <input required id="umrah-name" type="text" placeholder="Contoh: Dewi Kartika" class="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emeraldBrand focus:outline-none">
              </div>
              <div>
                <label class="block text-xs font-semibold text-deepEmerald mb-1">Nomor WhatsApp *</label>
                <input required id="umrah-wa" type="tel" placeholder="0812xxxxxxxx" class="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emeraldBrand focus:outline-none">
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-deepEmerald mb-1">Jumlah Jamaah</label>
                  <input id="umrah-pax" type="number" min="1" value="2" class="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emeraldBrand focus:outline-none">
                </div>
                <div>
                  <label class="block text-xs font-semibold text-deepEmerald mb-1">Kota Berangkat</label>
                  <input id="umrah-city" type="text" placeholder="Opsional" class="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-emeraldBrand focus:outline-none">
                </div>
              </div>
              <button type="submit" class="w-full bg-emeraldBrand hover:bg-deepEmerald text-white font-semibold py-3 rounded-xl text-sm transition">
                Kirim Permintaan
              </button>
            </form>
            <div id="umrah-confirm" class="hidden mt-4 p-4 rounded-xl bg-lightGreen border border-emeraldBrand/30 text-xs"></div>
          </div>
        </div>
      `;
}

function openPackageDetail(pkgId) {
  renderPackageDetailContent(pkgId);
  switchView('umrah-detail');
}

function renderVisaCatalog() {
  const activeVisas = visaServices.filter(v => v.active);
  const listEl = document.getElementById('visa-catalog-list');
  if (!listEl) return;
  if (!activeVisas.length) {
    listEl.innerHTML = `<div class="bg-white rounded-2xl p-6 border border-emeraldBrand/10 text-xs text-charcoal/70 text-center">Semua layanan visa sedang dinonaktifkan di CMS Admin.</div>`;
  } else {
    listEl.innerHTML = activeVisas.map(v => `
          <div class="bg-white rounded-2xl p-5 border border-emeraldBrand/10 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <div class="text-xs font-semibold text-emeraldBrand">${escapeHtml(v.country)}</div>
                <h3 class="font-heading font-bold text-lg text-deepEmerald">${escapeHtml(v.type)}</h3>
              </div>
              <span class="text-[11px] bg-lightGreen text-deepEmerald px-2.5 py-1 rounded-full font-semibold">${escapeHtml(v.estTime)}</span>
            </div>
            <div class="grid sm:grid-cols-2 gap-3 mb-3 text-xs">
              <div class="p-3 rounded-xl bg-lightGreen/60 border border-emeraldBrand/10">
                <div class="text-charcoal/60">Biaya Jasa Amirah</div>
                <div class="font-heading font-bold text-deepEmerald text-sm mt-0.5">${escapeHtml(v.serviceFee)}</div>
              </div>
              <div class="p-3 rounded-xl bg-warmWhite border border-gray-200">
                <div class="text-charcoal/60">Biaya Resmi (Terpisah)</div>
                <div class="font-heading font-bold text-deepEmerald text-sm mt-0.5">${escapeHtml(v.officialFee)}</div>
              </div>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal/75">
              <span><span class="font-semibold text-deepEmerald">Dokumen utama:</span> ${v.docs.map(escapeHtml).join(', ')}.</span>
              <button type="button" onclick="selectVisaForForm('${escapeJsAttr(v.country + ' — ' + v.type)}')" class="text-emeraldBrand font-semibold hover:underline shrink-0">Ajukan Layanan Ini →</button>
            </div>
          </div>
        `).join('');
  }

  const sel = document.getElementById('visa-type');
  if (sel) {
    const currentVal = sel.value;
    sel.innerHTML = activeVisas.map(v => {
      const val = `${v.country} — ${v.type}`;
      return `<option value="${escapeHtml(val)}">${escapeHtml(val)}</option>`;
    }).join('') || `<option value="">Belum ada layanan aktif</option>`;
    if (activeVisas.some(v => `${v.country} — ${v.type}` === currentVal)) {
      sel.value = currentVal;
    }
  }
}

function selectVisaForForm(val) {
  const sel = document.getElementById('visa-type');
  if (sel) sel.value = val;
  focusFormInput('visa-name', `Layanan "${val}" dipilih pada formulir.`);
}

// ---------------------------------------------------------
// 5. FORM SUBMISSIONS (LIVE STATE TO CRM & AUDIT LOG)
// ---------------------------------------------------------
function submitUmrahForm(e, pkgId) {
  e.preventDefault();
  const pkg = umrahPackages.find(p => p.id === pkgId);
  const pkgName = pkg ? pkg.name : 'Paket Umrah';
  const name = document.getElementById('umrah-name').value.trim();
  const wa = document.getElementById('umrah-wa').value.trim();
  const pax = Math.max(1, parseInt(document.getElementById('umrah-pax').value, 10) || 1);
  const city = document.getElementById('umrah-city').value.trim() || '-';
  const leadId = generateLeadId();
  state.leads.unshift({
    leadId,
    time: nowString(),
    name,
    wa,
    line: 'Umrah',
    product: pkgName,
    pax,
    city,
    plan: pkg ? pkg.dateText : '-',
    source: state.utmSource,
    agentId: state.activeRefAgentId,
    sales: 'Belum Ditugaskan',
    status: 'Baru',
    note: city !== '-' ? `Berangkat dari ${city}` : '',
    nextFollowup: defaultFollowupDate(),
    paid: false,
    paidVerifiedAt: null
  });
  const detailText = `${pax} jamaah${city !== '-' ? `, berangkat dari ${city}` : ''}`;
  addAudit('LEAD', `Lead ID ${leadId} masuk (Umrah: ${pkgName}, ${detailText}) oleh ${name}.`);
  const box = document.getElementById('umrah-confirm');
  box.classList.remove('hidden');
  box.innerHTML = `
        <div class="font-bold text-deepEmerald mb-1">Inquiry Berhasil Dicatat (${escapeHtml(leadId)})</div>
        <p class="text-charcoal/80 mb-2">Data tersimpan di sistem CRM (${escapeHtml(detailText)}). Anda dapat melanjutkan ke WhatsApp resmi kami.</p>
        <div class="flex flex-col gap-2 mb-2">
          <button type="button" id="umrah-wa-btn" class="w-full bg-emeraldBrand text-white font-semibold py-2 rounded-lg">Lanjut Chat WhatsApp (${escapeHtml(leadId)})</button>
          <button type="button" onclick="switchView('crm'); switchCrmTab('leads')" class="w-full bg-white border border-emeraldBrand/30 text-deepEmerald font-semibold py-2 rounded-lg">Lihat di CRM Demo →</button>
        </div>
        <div class="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 p-2 rounded-lg">
          <strong>Catatan:</strong> Klik WhatsApp dicatat sebagai <em>event minat</em>, bukan bukti pesan terkirim.
        </div>
      `;
  const waBtn = document.getElementById('umrah-wa-btn');
  if (waBtn) {
    waBtn.addEventListener('click', () => trackWhatsAppClick(leadId, pkgName));
  }
  showToast(`Inquiry tercatat dengan Lead ID ${leadId}`, 'success');
  e.target.reset();
}

function submitHajiForm(e) {
  e.preventDefault();
  const name = document.getElementById('haji-name').value.trim();
  const wa = document.getElementById('haji-wa').value.trim();
  const program = document.getElementById('haji-program').value;
  const pax = Math.max(1, parseInt(document.getElementById('haji-pax').value, 10) || 1);
  const plan = document.getElementById('haji-plan').value;
  const note = document.getElementById('haji-note').value.trim();
  const leadId = generateLeadId();
  state.leads.unshift({
    leadId,
    time: nowString(),
    name,
    wa,
    line: 'Haji Khusus',
    product: program,
    pax,
    city: '-',
    plan,
    source: state.utmSource,
    agentId: state.activeRefAgentId,
    sales: 'Belum Ditugaskan',
    status: 'Baru',
    note,
    nextFollowup: defaultFollowupDate(),
    paid: false,
    paidVerifiedAt: null
  });
  addAudit('LEAD', `Lead ID ${leadId} masuk (Haji Khusus: ${program}, ${pax} jamaah, ${plan}) oleh ${name}.`);
  const box = document.getElementById('haji-confirm');
  box.classList.remove('hidden');
  box.innerHTML = `
        <div class="font-bold text-deepEmerald">Inquiry Haji Khusus Dicatat (${escapeHtml(leadId)})</div>
        <p class="mt-1 mb-2">Data masuk ke CRM secara real-time (${escapeHtml(pax)} jamaah • ${escapeHtml(plan)}).</p>
        <button type="button" id="haji-wa-btn" class="w-full bg-emeraldBrand text-white font-semibold py-2 rounded-lg mb-2">Lanjut Chat WhatsApp (${escapeHtml(leadId)})</button>
        <button type="button" onclick="switchView('crm'); switchCrmTab('leads')" class="w-full bg-deepEmerald text-white font-semibold py-2 rounded-lg">Buka Pipeline CRM →</button>
      `;
  const hajiWaBtn = document.getElementById('haji-wa-btn');
  if (hajiWaBtn) {
    hajiWaBtn.addEventListener('click', () => trackWhatsAppClick(leadId, program));
  }
  showToast(`Inquiry Haji Khusus tercatat (${leadId})`, 'success');
  e.target.reset();
}

function submitVisaForm(e) {
  e.preventDefault();
  const vType = document.getElementById('visa-type').value;
  if (!vType) {
    showToast('Belum ada layanan visa yang aktif di CMS Admin.', 'warn');
    return;
  }
  const name = document.getElementById('visa-name').value.trim();
  const wa = document.getElementById('visa-wa').value.trim();
  const travelDate = document.getElementById('visa-date').value || '-';
  const pax = Math.max(1, parseInt(document.getElementById('visa-pax').value, 10) || 1);
  const note = document.getElementById('visa-note').value.trim();
  const leadId = generateLeadId();
  state.leads.unshift({
    leadId,
    time: nowString(),
    name,
    wa,
    line: 'Visa',
    product: vType,
    pax,
    city: '-',
    plan: travelDate,
    source: state.utmSource,
    agentId: state.activeRefAgentId,
    sales: 'Admin Visa',
    status: 'Baru',
    note: note || (travelDate !== '-' ? `Rencana berangkat: ${travelDate} (${pax} pemohon)` : ''),
    nextFollowup: defaultFollowupDate(),
    paid: false,
    paidVerifiedAt: null
  });
  const detailText = `${pax} pemohon${travelDate !== '-' ? `, rencana ${travelDate}` : ''}`;
  addAudit('LEAD', `Lead ID ${leadId} masuk (Visa: ${vType}, ${detailText}) oleh ${name}.`);
  const box = document.getElementById('visa-confirm');
  box.classList.remove('hidden');
  box.innerHTML = `
        <div class="font-bold text-deepEmerald">Inquiry Visa Dicatat (${escapeHtml(leadId)})</div>
        <p class="mt-1 mb-2">Petugas Visa akan menindaklanjuti berdasarkan estimasi proses terbaru (${escapeHtml(detailText)}).</p>
        <button type="button" id="visa-wa-btn" class="w-full bg-emeraldBrand text-white font-semibold py-2 rounded-lg mb-2">Lanjut Chat WhatsApp (${escapeHtml(leadId)})</button>
        <button type="button" onclick="switchView('crm'); switchCrmTab('leads')" class="w-full bg-deepEmerald text-white font-semibold py-2 rounded-lg">Buka Pipeline CRM →</button>
      `;
  const visaWaBtn = document.getElementById('visa-wa-btn');
  if (visaWaBtn) {
    visaWaBtn.addEventListener('click', () => trackWhatsAppClick(leadId, vType));
  }
  showToast(`Inquiry Visa tercatat (${leadId})`, 'success');
  e.target.reset();
}

function submitAgentForm(e) {
  e.preventDefault();
  const name = document.getElementById('ag-name').value.trim();
  const wa = document.getElementById('ag-wa').value.trim();
  const email = document.getElementById('ag-email').value.trim();
  const city = document.getElementById('ag-city').value.trim();

  state.agents.unshift({
    id: 'PENDING',
    name,
    wa,
    email,
    city,
    verified: false,
    contractUntil: '-',
    status: 'Pending Verifikasi Admin'
  });
  addAudit('AGENT', `Pendaftaran calon agen baru: ${name} (${city}, ${email}).`);
  const box = document.getElementById('ag-confirm');
  box.classList.remove('hidden');
  box.innerHTML = `
        <div class="font-bold text-deepEmerald mb-1">Pendaftaran Agen Diterima</div>
        <p class="text-charcoal/80 mb-2">Data <strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}) masuk ke daftar <strong>Pending Verifikasi</strong>.</p>
        <button type="button" onclick="switchView('crm'); switchCrmTab('portal')" class="w-full bg-deepEmerald text-white font-semibold py-2 rounded-lg">Buka Tab Agen & Verifikasi →</button>
      `;
  showToast('Pendaftaran agen berhasil diajukan!', 'success');
  e.target.reset();
}

function submitAgentPortalLead(e) {
  e.preventDefault();
  const sel = document.getElementById('portal-agent-select');
  const agentId = sel ? sel.value : '';
  if (!agentId) {
    showToast('Belum ada agen aktif terverifikasi.', 'warn');
    return;
  }
  const name = document.getElementById('ap-name').value.trim();
  const wa = document.getElementById('ap-wa').value.trim();
  const [line, product] = document.getElementById('ap-line').value.split('|');
  const pax = Math.max(1, parseInt(document.getElementById('ap-pax').value, 10) || 1);
  const leadId = generateLeadId();

  state.leads.unshift({
    leadId,
    time: nowString(),
    name,
    wa,
    line,
    product,
    pax,
    city: '-',
    plan: '-',
    source: `Agen: ${agentId}`,
    agentId,
    sales: 'Belum Ditugaskan',
    status: 'Baru',
    note: `Diinput langsung oleh agen ${agentId} melalui Portal Agen.`,
    nextFollowup: defaultFollowupDate(),
    paid: false,
    paidVerifiedAt: null
  });
  addAudit('AGENT', `Agen ${agentId} menginput Lead ${leadId} (${line}: ${product}, ${pax} pax) atas nama ${name}.`);
  renderKpis();
  renderLeadsTable();
  renderPortalPreview();
  showToast(`Lead ${leadId} berhasil dicatat untuk ${agentId}!`, 'success');
  e.target.reset();
}

// ---------------------------------------------------------
// 6. TRACKING EVENTS (WHATSAPP & SOCIAL MEDIA)
// ---------------------------------------------------------
const WA_CONFIG = {
  enableLiveRedirect: false, // Ubah ke true saat nomor resmi sudah siap tayang
  numbers: {
    umum: '6281200000000', // Nomor CS Jamaah (Umrah, Haji Khusus, Visa)
    agen: '6281200000000'  // Nomor CS Keagenan
  }
};

const WA_VIEW_LABELS = {
  home: 'Umrah, Haji Khusus, atau Visa',
  umrah: 'Paket Umrah',
  'umrah-detail': 'Paket Umrah',
  haji: 'Haji Khusus',
  visa: 'Layanan Visa',
  tentang: 'profil & layanan PT Amirah Indonesia Tour',
  agen: 'Kemitraan Agen'
};

function getWaChannel(ref, context) {
  const combined = `${ref} ${context}`;
  return /\b(agen|keagenan)\b/i.test(combined) ? 'agen' : 'umum';
}

function buildWaMessage(ref, context) {
  const channel = getWaChannel(ref, context);
  const label = context === 'umrah-detail'
    ? (umrahPackages.find(p => p.id === state.activePkgId)?.name || 'Paket Umrah')
    : (WA_VIEW_LABELS[context] || context);

  if (channel === 'agen') {
    return "Assalamu'alaikum Admin Keagenan Amirah Tour, saya ingin bertanya seputar program Kemitraan Agen.";
  }
  if (/^LD-/i.test(ref)) {
    return `Assalamu'alaikum Amirah Tour, saya baru mengirim formulir dengan ID ${ref} untuk ${label}. Mohon informasi lebih lanjut.`;
  }
  if (!label || ['Beranda', 'Kontak Resmi', 'crm'].includes(label)) {
    return "Assalamu'alaikum Amirah Tour, saya ingin berkonsultasi mengenai layanan Umrah, Haji Khusus, atau Visa.";
  }
  return `Assalamu'alaikum Amirah Tour, saya ingin berkonsultasi mengenai ${label}.`;
}

function trackWhatsAppClick(ref, context) {
  state.waClicks++;
  addAudit('WA_CLICK', `Klik tombol WhatsApp dicatat sebagai event minat (${ref} — ${context}).`);
  if (state.activeView === 'crm') renderKpis();

  if (WA_CONFIG.enableLiveRedirect) {
    const channel = getWaChannel(ref, context);
    const phone = WA_CONFIG.numbers[channel];
    const msg = encodeURIComponent(buildWaMessage(ref, context));
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
    showToast('Membuka WhatsApp resmi...', 'success');
  } else {
    showToast('Simulasi klik WhatsApp dicatat sebagai event minat (belum membuka nomor asli).', 'warn');
  }
}

function trackSocialClick(platform) {
  const s = socialLinks.find(x => x.platform === platform);
  const urlInfo = s ? ` → ${s.url}` : '';
  addAudit('SOCIAL', `Klik kanal media sosial resmi: ${platform}${urlInfo}.`);
  showToast(`Analytics Event: Klik menuju ${platform} dicatat.`, 'info');
}

// ---------------------------------------------------------
// 7. DEMO SISTEM / CRM (SIDEBAR 9 MENU), PORTAL AGEN, CMS & AUDIT LOG
// ---------------------------------------------------------
function switchCrmTab(tab) {
  document.querySelectorAll('.crm-panel').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById(`crm-panel-${tab}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.crm-tab-btn').forEach(btn => {
    const isActive = btn.dataset.crmTab === tab;
    btn.classList.toggle('bg-deepEmerald', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('font-semibold', isActive);
    btn.classList.toggle('font-medium', !isActive);
    btn.classList.toggle('text-charcoal/80', !isActive);
    btn.classList.toggle('hover:bg-lightGreen', !isActive);
    btn.classList.toggle('hover:text-deepEmerald', !isActive);
    btn.setAttribute('aria-current', isActive ? 'page' : 'false');
  });

  const meta = CRM_PAGE_META[tab] || CRM_PAGE_META.kpi;
  const titleEl = document.getElementById('crm-page-title');
  const roleEl = document.getElementById('crm-page-role');
  const subEl = document.getElementById('crm-page-subtitle');
  if (titleEl) titleEl.textContent = meta.title;
  if (roleEl) roleEl.textContent = meta.role;
  if (subEl) subEl.textContent = meta.subtitle;

  toggleCrmSidebar(false);

  if (tab === 'leads') renderLeadsTable();
  if (tab === 'portal') renderPortalPreview();
}

function switchCrmSubtab(group, tab) {
  document.querySelectorAll(`[data-subtab-panel^="${group}:"]`).forEach(el => {
    el.classList.toggle('hidden', el.dataset.subtabPanel !== `${group}:${tab}`);
  });
  document.querySelectorAll(`[data-subtab-btn^="${group}:"]`).forEach(btn => {
    const active = btn.dataset.subtabBtn === `${group}:${tab}`;
    btn.classList.toggle('bg-deepEmerald', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('bg-white', !active);
    btn.classList.toggle('border', !active);
    btn.classList.toggle('border-gray-200', !active);
    btn.classList.toggle('text-charcoal', !active);
    btn.classList.toggle('hover:bg-lightGreen', !active);
  });
}

function renderKpis() {
  const waEl = document.getElementById('kpi-wa-clicks');
  const inqEl = document.getElementById('kpi-inquiries');
  const crEl = document.getElementById('kpi-contact-rate');
  const qualEl = document.getElementById('kpi-qualified');
  const bookEl = document.getElementById('kpi-booking');
  const paidPaxEl = document.getElementById('kpi-paid-pax');
  const paidLeadsEl = document.getElementById('kpi-paid-leads');
  if (!waEl || !inqEl || !crEl || !qualEl || !bookEl || !paidPaxEl || !paidLeadsEl) return;

  const total = state.leads.length;
  const contacted = state.leads.filter(l => l.status !== 'Baru').length;
  const qualified = state.leads.filter(l => ['Potensial', 'Follow-up', 'Booking', 'Menang'].includes(l.status)).length;
  const booking = state.leads.filter(l => ['Booking', 'Menang'].includes(l.status)).length;
  const paidLeads = state.leads.filter(l => l.paid === true);
  const paidPax = paidLeads.reduce((sum, l) => sum + (Number(l.pax) || 1), 0);

  waEl.textContent = state.waClicks;
  inqEl.textContent = total;
  crEl.textContent = total ? Math.round((contacted / total) * 100) + '%' : '0%';
  qualEl.textContent = qualified;
  bookEl.textContent = booking;
  paidPaxEl.textContent = paidPax;
  paidLeadsEl.textContent = paidLeads.length;

  // Source breakdown
  const srcBox = document.getElementById('kpi-source-breakdown');
  if (srcBox) {
    const srcCounts = {};
    state.leads.forEach(l => {
      const src = String(l.source || '');
      const key = src.startsWith('Agen:') ? 'Agen / Referral' :
        src.toLowerCase().includes('tiktok') ? 'TikTok / Medsos' :
          src.toLowerCase().includes('google') ? 'Google / SEO' :
            (src && src !== 'direct / organic') ? src :
              'Direct / Organik';
      srcCounts[key] = (srcCounts[key] || 0) + 1;
    });
    srcBox.innerHTML = Object.entries(srcCounts).map(([k, v]) => {
      const pct = total ? Math.round((v / total) * 100) : 0;
      return `
            <div>
              <div class="flex justify-between mb-1"><span class="font-medium text-charcoal/80">${escapeHtml(k)}</span><strong class="text-deepEmerald">${v} lead (${pct}%)</strong></div>
              <div class="h-2 rounded-full bg-lightGreen overflow-hidden"><div class="h-full rounded-full bg-emeraldBrand" style="width:${pct}%"></div></div>
            </div>
          `;
    }).join('') || `<p class="text-charcoal/60">Belum ada data prospek.</p>`;
  }

  // Line breakdown
  const lineBox = document.getElementById('kpi-line-breakdown');
  if (lineBox) {
    const lineCounts = { Umrah: 0, 'Haji Khusus': 0, Visa: 0 };
    state.leads.forEach(l => { lineCounts[l.line] = (lineCounts[l.line] || 0) + 1; });
    lineBox.innerHTML = Object.entries(lineCounts).map(([k, v]) => {
      const pct = total ? Math.round((v / total) * 100) : 0;
      return `
            <div>
              <div class="flex justify-between mb-1"><span class="font-medium text-charcoal/80">${escapeHtml(k)}</span><strong class="text-deepEmerald">${v} lead (${pct}%)</strong></div>
              <div class="h-2 rounded-full bg-lightGreen overflow-hidden"><div class="h-full rounded-full bg-deepEmerald" style="width:${pct}%"></div></div>
            </div>
          `;
    }).join('');
  }
}

function updateLeadField(index, field, value) {
  const lead = state.leads[index];
  if (!lead) return;
  lead[field] = value;
  // Penting: status "Menang" TIDAK otomatis mengubah paid / Paid Pax!
  addAudit('CRM', `${lead.leadId}: ${field} diubah → "${value}".`);
  renderKpis();
  renderLeadsTable();
  renderPortalPreview();
  if (field === 'status' && value === 'Menang' && !lead.paid) {
    showToast(`Status ${lead.leadId} → Menang. Klik "Verifikasi Finance" agar terhitung sebagai Paid Pax.`, 'warn');
  } else {
    showToast(`Data ${lead.leadId} diperbarui.`, 'success');
  }
}

function verifyFinance(index) {
  const lead = state.leads[index];
  if (!lead) return;
  lead.paid = true;
  lead.paidVerifiedAt = nowString();
  addAudit('FINANCE', `Pembayaran ${lead.leadId} (${lead.name}, ${lead.pax || 1} pax) terverifikasi Finance → Paid Pax.`);
  renderKpis();
  renderLeadsTable();
  renderPortalPreview();
  showToast(`Pembayaran ${lead.leadId} (${lead.pax || 1} pax) terverifikasi Finance!`, 'success');
}

function refundFinance(index) {
  const lead = state.leads[index];
  if (!lead) return;
  lead.paid = false;
  lead.paidVerifiedAt = null;
  addAudit('FINANCE', `Pembayaran ${lead.leadId} (${lead.name}) ditandai Batal / Refund — Paid Pax disesuaikan.`);
  renderKpis();
  renderLeadsTable();
  renderPortalPreview();
  showToast(`Status pembayaran ${lead.leadId} dikembalikan (Refund/Batal).`, 'warn');
}

function renderLeadsTable() {
  const statuses = ['Baru', 'Dihubungi', 'Potensial', 'Follow-up', 'Booking', 'Menang', 'Tidak Lanjut'];
  const pics = ['Belum Ditugaskan', 'Sales A', 'Sales B', 'Admin Visa'];
  const fLine = document.getElementById('crm-filter-line')?.value || 'all';
  const fStatus = document.getElementById('crm-filter-status')?.value || 'all';

  const filtered = state.leads
    .map((l, idx) => ({ l, idx }))
    .filter(({ l }) => (fLine === 'all' || l.line === fLine) && (fStatus === 'all' || l.status === fStatus));

  const tbody = document.getElementById('crm-leads-tbody');
  const mobileCards = document.getElementById('crm-leads-cards');
  if (!tbody || !mobileCards) return;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="px-4 py-8 text-center text-charcoal/60">Tidak ada prospek sesuai filter.</td></tr>`;
    mobileCards.innerHTML = `<div class="bg-white rounded-2xl p-6 text-center text-xs text-charcoal/60 border border-emeraldBrand/10">Tidak ada prospek sesuai filter.</div>`;
    return;
  }

  tbody.innerHTML = filtered.map(({ l, idx }) => `
        <tr class="hover:bg-lightGreen/40 align-top">
          <td class="px-4 py-3 whitespace-nowrap">
            <div class="font-mono font-bold text-deepEmerald">${escapeHtml(l.leadId)}</div>
            <div class="text-[11px] text-charcoal/60">${escapeHtml(l.time)}</div>
          </td>
          <td class="px-4 py-3 min-w-[160px]">
            <div class="font-semibold text-charcoal">${escapeHtml(l.name)}</div>
            <div class="text-[11px] text-charcoal/60">${escapeHtml(l.wa)}</div>
            <div class="text-[10px] text-emeraldBrand font-semibold mt-0.5">${escapeHtml(l.pax || 1)} pax • Rencana: ${escapeHtml(l.plan || '-')}</div>
            ${l.city && l.city !== '-' ? `<div class="text-[10px] text-charcoal/55">Kota: ${escapeHtml(l.city)}</div>` : ''}
          </td>
          <td class="px-4 py-3 min-w-[170px]">
            <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-lightGreen text-emeraldBrand mb-1">${escapeHtml(l.line)}</span>
            <div class="text-charcoal/85 font-medium">${escapeHtml(l.product)}</div>
            <div class="text-[10px] text-charcoal/55 mt-0.5">Sumber: ${escapeHtml(l.source)}</div>
          </td>
          <td class="px-4 py-3">
            <select onchange="updateLeadField(${idx}, 'sales', this.value)" class="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs text-deepEmerald">
              ${pics.map(p => `<option value="${escapeHtml(p)}" ${l.sales === p ? 'selected' : ''}>${escapeHtml(p)}</option>`).join('')}
            </select>
          </td>
          <td class="px-4 py-3">
            <select onchange="updateLeadField(${idx}, 'status', this.value)" class="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-semibold text-deepEmerald">
              ${statuses.map(s => `<option value="${escapeHtml(s)}" ${l.status === s ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}
            </select>
          </td>
          <td class="px-4 py-3 space-y-1.5 min-w-[215px]">
            <input type="text" value="${escapeHtml(l.note || '')}" onchange="updateLeadField(${idx}, 'note', this.value)" placeholder="Catatan follow-up..." class="w-full rounded-lg border border-gray-200 px-2.5 py-1.5 text-[11px]">
            <div class="flex items-center gap-1.5 text-[10px] text-charcoal/65">
              <span>Follow-up:</span>
              <input type="date" value="${escapeHtml(l.nextFollowup || '')}" onchange="updateLeadField(${idx}, 'nextFollowup', this.value)" class="rounded border border-gray-200 px-1.5 py-0.5 text-[10px]">
            </div>
          </td>
          <td class="px-4 py-3 whitespace-nowrap">
            ${l.paid
      ? `<div class="space-y-1">
                  <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-[11px]">✓ Paid (${escapeHtml(l.pax || 1)} pax)</span>
                  <div class="text-[10px] text-charcoal/50">${escapeHtml(l.paidVerifiedAt || '')}</div>
                  <button type="button" onclick="refundFinance(${idx})" class="text-[10px] text-red-700 hover:underline font-medium">Tandai Refund</button>
                 </div>`
      : `<button type="button" onclick="verifyFinance(${idx})" class="bg-softGold/30 hover:bg-softGold text-deepEmerald font-bold px-3 py-1.5 rounded-lg text-[11px] transition">Verifikasi Finance</button>`
    }
          </td>
        </tr>
      `).join('');

  mobileCards.innerHTML = filtered.map(({ l, idx }) => `
        <div class="bg-white rounded-2xl p-4 border border-emeraldBrand/15 shadow-sm space-y-3 text-xs">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="font-mono font-bold text-deepEmerald text-sm">${escapeHtml(l.leadId)}</div>
              <div class="text-[11px] text-charcoal/60">${escapeHtml(l.time)}</div>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-lightGreen text-emeraldBrand shrink-0">${escapeHtml(l.line)}</span>
          </div>
          <div>
            <div class="font-bold text-charcoal text-sm">${escapeHtml(l.name)} <span class="text-xs font-semibold text-emeraldBrand">(${escapeHtml(l.pax || 1)} pax)</span></div>
            <div class="text-charcoal/70 mt-0.5">${escapeHtml(l.wa)} • ${escapeHtml(l.product)}</div>
            <div class="text-[11px] text-charcoal/60 mt-0.5">Sumber: <strong>${escapeHtml(l.source)}</strong> • Rencana: ${escapeHtml(l.plan || '-')}</div>
          </div>
          <div>
            <label class="block text-[10px] text-charcoal/60 font-semibold mb-1">Catatan Follow-Up</label>
            <input type="text" value="${escapeHtml(l.note || '')}" onchange="updateLeadField(${idx}, 'note', this.value)" placeholder="Tulis catatan follow-up..." class="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs">
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block text-[10px] text-charcoal/60 font-semibold mb-1">Sales PIC</label>
              <select onchange="updateLeadField(${idx}, 'sales', this.value)" class="w-full rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-xs text-deepEmerald">
                ${pics.map(p => `<option value="${escapeHtml(p)}" ${l.sales === p ? 'selected' : ''}>${escapeHtml(p)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[10px] text-charcoal/60 font-semibold mb-1">Next Follow-Up</label>
              <input type="date" value="${escapeHtml(l.nextFollowup || '')}" onchange="updateLeadField(${idx}, 'nextFollowup', this.value)" class="w-full rounded-xl border border-gray-200 px-2 py-2 text-xs">
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <select onchange="updateLeadField(${idx}, 'status', this.value)" class="flex-grow rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-deepEmerald min-w-[130px]">
              ${statuses.map(s => `<option value="${escapeHtml(s)}" ${l.status === s ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}
            </select>
            ${l.paid
      ? `<button type="button" onclick="refundFinance(${idx})" class="px-3 py-2.5 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-[11px] shrink-0">✓ Paid (${escapeHtml(l.pax || 1)} pax) • Refund</button>`
      : `<button type="button" onclick="verifyFinance(${idx})" class="bg-softGold text-deepEmerald font-bold px-3 py-2.5 rounded-xl text-[11px] shrink-0">Verifikasi Finance</button>`
    }
          </div>
        </div>
      `).join('');
}

function renderPortalAgentProductOptions() {
  const sel = document.getElementById('ap-line');
  if (!sel) return;
  const currentVal = sel.value;
  const options = [
    ...umrahPackages.map(p => ({ val: `Umrah|${p.name}`, label: p.name })),
    { val: 'Haji Khusus|Haji Khusus Reguler', label: 'Haji Khusus Reguler' },
    { val: 'Haji Khusus|Haji Khusus VIP', label: 'Haji Khusus VIP' },
    ...visaServices.filter(v => v.active).map(v => ({ val: `Visa|${v.country} — ${v.type}`, label: `${v.country} — ${v.type}` }))
  ];
  sel.innerHTML = options.map(o => `<option value="${escapeHtml(o.val)}">${escapeHtml(o.label)}</option>`).join('');
  if (options.some(o => o.val === currentVal)) sel.value = currentVal;
}

function verifyAgent(idx) {
  const ag = state.agents[idx];
  if (!ag || ag.verified) return;
  const newId = generateAgentId();
  ag.id = newId;
  ag.verified = true;
  ag.contractUntil = oneYearLaterString();
  ag.status = 'Aktif (Kontrak 12 Bln)';
  addAudit('AGENT', `Admin memverifikasi ${ag.name} (${ag.email}) → Agent ID ${newId} diterbitkan.`);
  renderAgentsList();
  renderPortalPreview();
  showToast(`Agen ${ag.name} disetujui dengan Agent ID ${newId}!`, 'success');
}

function renderAgentsList() {
  const listEl = document.getElementById('agents-list');
  if (listEl) {
    listEl.innerHTML = state.agents.map((a, idx) => `
          <div class="p-3.5 rounded-xl bg-lightGreen/60 border border-emeraldBrand/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="min-w-0">
              <div class="font-bold text-deepEmerald">${escapeHtml(a.name)} <span class="font-mono text-emeraldBrand">(${escapeHtml(a.id)})</span></div>
              <div class="text-charcoal/70 mt-0.5 break-all">${escapeHtml(a.city)} • ${escapeHtml(a.wa)}${a.email ? ` • ${escapeHtml(a.email)}` : ''}</div>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full ${a.verified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${escapeHtml(a.status)}</span>
              ${!a.verified ? `<button type="button" onclick="verifyAgent(${idx})" class="bg-deepEmerald hover:bg-emeraldBrand text-white font-semibold px-3 py-1.5 rounded-lg text-[11px] transition">Setujui & Terbitkan ID</button>` : ''}
            </div>
          </div>
        `).join('');
  }

  const sel = document.getElementById('portal-agent-select');
  if (sel) {
    const currentVal = sel.value;
    const activeAgents = state.agents.filter(a => a.verified);
    sel.innerHTML = activeAgents.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.id)} — ${escapeHtml(a.name)}</option>`).join('');
    if (activeAgents.some(a => a.id === currentVal)) sel.value = currentVal;
  }
}

function renderPortalPreview() {
  const sel = document.getElementById('portal-agent-select');
  const selectedId = sel ? sel.value : 'AG-014';
  const ag = state.agents.find(a => a.id === selectedId) || state.agents.find(a => a.verified);
  const card = document.getElementById('portal-agent-card');
  const leadsBox = document.getElementById('portal-agent-leads');
  if (!card || !leadsBox) return;
  if (!ag) {
    card.innerHTML = `<p class="text-xs text-charcoal/60">Belum ada agen aktif terverifikasi.</p>`;
    leadsBox.innerHTML = '';
    return;
  }
  const refUrl = `https://amirah.id/?ref=${ag.id}`;
  card.innerHTML = `
        <div class="flex items-center justify-between gap-2 mb-2">
          <div class="font-heading font-extrabold text-2xl text-deepEmerald">${escapeHtml(ag.id)}</div>
          <span class="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-semibold">Aktif</span>
        </div>
        <div class="text-sm font-semibold text-charcoal">${escapeHtml(ag.name)} (${escapeHtml(ag.city)})</div>
        <div class="text-xs text-charcoal/70 mt-1">Kontrak berlaku hingga: <strong>${escapeHtml(ag.contractUntil || '20 Desember 2027')}</strong> (12 bulan)</div>
        <div class="mt-4 pt-4 border-t border-gray-100">
          <label class="block text-[11px] font-semibold text-charcoal/60 uppercase mb-1.5">Referral Link Unik</label>
          <div class="flex flex-col sm:flex-row gap-2">
            <input readonly value="${escapeHtml(refUrl)}" class="flex-grow bg-lightGreen border border-emeraldBrand/15 rounded-xl px-3 py-2 text-xs font-mono text-deepEmerald">
            <button type="button" onclick="copyText('${escapeJsAttr(refUrl)}', 'Referral link agen disalin ke clipboard!')" class="bg-deepEmerald hover:bg-emeraldBrand text-white text-xs font-semibold px-4 py-2 rounded-xl shrink-0">Salin</button>
          </div>
        </div>
      `;

  const agentLeads = state.leads.filter(l => l.agentId === ag.id || l.source === `Agen: ${ag.id}`);
  if (!agentLeads.length) {
    leadsBox.innerHTML = `<p class="text-charcoal/60">Belum ada prospek tercatat atas nama <strong>${escapeHtml(ag.id)}</strong>. Gunakan form di sebelah kiri untuk menguji.</p>`;
  } else {
    leadsBox.innerHTML = agentLeads.map(l => `
          <div class="p-3 rounded-xl bg-warmWhite border border-gray-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-bold text-deepEmerald"><span class="font-mono">${escapeHtml(l.leadId)}</span> — ${escapeHtml(l.name)} (${escapeHtml(l.pax || 1)} pax)</div>
              <div class="text-[11px] text-charcoal/65">${escapeHtml(l.line)}: ${escapeHtml(l.product)}</div>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-full bg-lightGreen text-deepEmerald font-semibold text-[10px]">${escapeHtml(l.status)}</span>
              ${l.paid ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">Paid</span>` : `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold text-[10px]">Belum Verifikasi</span>`}
            </div>
          </div>
        `).join('');
  }
}

function renderCmsPanel() {
  const pkgEditor = document.getElementById('cms-packages-editor');
  if (pkgEditor) {
    pkgEditor.innerHTML = umrahPackages.map((p, idx) => `
          <div class="p-4 rounded-xl bg-lightGreen/50 border border-emeraldBrand/10 space-y-3">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div class="font-bold text-deepEmerald text-sm">${escapeHtml(p.name)}</div>
                <div class="text-[10px] text-charcoal/55">ID: <span class="font-mono">${escapeHtml(p.id)}</span> • Update: <span id="cms-pkg-updated-${idx}">${escapeHtml(p.updatedAt)}</span></div>
              </div>
              <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ${escapeHtml(p.badgeColor)}">${escapeHtml(p.badge)}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div class="sm:col-span-5">
                <label for="cms-pkg-name-${idx}" class="block text-[10px] text-charcoal/60 mb-0.5 font-semibold">Nama Paket</label>
                <input id="cms-pkg-name-${idx}" type="text" value="${escapeHtml(p.name)}" class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs text-deepEmerald font-semibold">
              </div>
              <div class="sm:col-span-4">
                <label for="cms-pkg-date-${idx}" class="block text-[10px] text-charcoal/60 mb-0.5 font-semibold">Tanggal Berangkat</label>
                <input id="cms-pkg-date-${idx}" type="text" value="${escapeHtml(p.dateText)}" class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs">
              </div>
              <div class="sm:col-span-3">
                <label for="cms-pkg-status-${idx}" class="block text-[10px] text-charcoal/60 mb-0.5 font-semibold">Status</label>
                <select id="cms-pkg-status-${idx}" class="w-full rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs font-semibold text-deepEmerald">
                  <option value="Tersedia" ${p.badge === 'Tersedia' ? 'selected' : ''}>Tersedia</option>
                  <option value="Terbatas" ${p.badge === 'Terbatas' ? 'selected' : ''}>Terbatas</option>
                  <option value="Penuh" ${p.badge === 'Penuh' ? 'selected' : ''}>Penuh</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label for="cms-pkg-quad-${idx}" class="block text-[10px] text-charcoal/60 mb-0.5 font-semibold">Harga Quad</label>
                <input id="cms-pkg-quad-${idx}" type="text" value="${escapeHtml(p.priceQuad)}" class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs font-semibold text-emeraldBrand">
              </div>
              <div>
                <label for="cms-pkg-triple-${idx}" class="block text-[10px] text-charcoal/60 mb-0.5 font-semibold">Harga Triple</label>
                <input id="cms-pkg-triple-${idx}" type="text" value="${escapeHtml(p.priceTriple)}" class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs font-semibold text-deepEmerald">
              </div>
              <div>
                <label for="cms-pkg-double-${idx}" class="block text-[10px] text-charcoal/60 mb-0.5 font-semibold">Harga Double</label>
                <input id="cms-pkg-double-${idx}" type="text" value="${escapeHtml(p.priceDouble)}" class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs font-semibold text-deepEmerald">
              </div>
            </div>
            <div class="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button type="button" onclick="openPackageDetail('${escapeHtml(p.id)}')" class="px-3 py-1.5 rounded-lg bg-white border border-emeraldBrand/25 text-deepEmerald font-semibold text-[11px] hover:bg-lightGreen transition">Lihat Paket →</button>
              <button type="button" onclick="saveCmsPackage(${idx})" class="px-4 py-1.5 rounded-lg bg-deepEmerald hover:bg-emeraldBrand text-white font-semibold text-[11px] transition">Simpan Paket</button>
            </div>
          </div>
        `).join('');
  }

  const visaEditor = document.getElementById('cms-visa-editor');
  if (visaEditor) {
    visaEditor.innerHTML = visaServices.map((v, idx) => `
          <div class="p-3.5 rounded-xl bg-warmWhite border border-gray-200 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="font-semibold text-deepEmerald">${escapeHtml(v.country)} — ${escapeHtml(v.type)}</div>
              <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer">
                <input type="checkbox" ${v.active ? 'checked' : ''} onchange="toggleCmsVisa(${idx}, this.checked)" class="rounded border-gray-300 text-emeraldBrand">
                <span class="${v.active ? 'text-emeraldBrand' : 'text-charcoal/50'}">${v.active ? 'Aktif' : 'Nonaktif'}</span>
              </label>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <span class="block text-[10px] text-charcoal/60 mb-0.5">Biaya Jasa</span>
                <input type="text" value="${escapeHtml(v.serviceFee)}" onchange="updateCmsVisaFee(${idx}, 'serviceFee', this.value)" class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs">
              </div>
              <div>
                <span class="block text-[10px] text-charcoal/60 mb-0.5">Biaya Resmi</span>
                <input type="text" value="${escapeHtml(v.officialFee)}" onchange="updateCmsVisaFee(${idx}, 'officialFee', this.value)" class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs">
              </div>
            </div>
          </div>
        `).join('');
  }

  const socialEditor = document.getElementById('cms-social-editor');
  if (socialEditor) {
    socialEditor.innerHTML = socialLinks.map((s, idx) => `
          <div>
            <label for="cms-soc-${idx}" class="block text-[11px] font-semibold text-deepEmerald mb-0.5">${escapeHtml(s.platform)}</label>
            <input id="cms-soc-${idx}" type="text" value="${escapeHtml(s.url)}" class="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs font-mono">
          </div>
        `).join('');
  }
}

function saveCmsPackage(idx) {
  const pkg = umrahPackages[idx];
  if (!pkg) return;

  const newName = (document.getElementById(`cms-pkg-name-${idx}`)?.value || '').trim();
  const newDate = (document.getElementById(`cms-pkg-date-${idx}`)?.value || '').trim();
  const newStatus = document.getElementById(`cms-pkg-status-${idx}`)?.value || pkg.badge;
  const newQuad = (document.getElementById(`cms-pkg-quad-${idx}`)?.value || '').trim();
  const newTriple = (document.getElementById(`cms-pkg-triple-${idx}`)?.value || '').trim();
  const newDouble = (document.getElementById(`cms-pkg-double-${idx}`)?.value || '').trim();

  if (!newName || !newQuad) {
    showToast('Nama paket dan Harga Quad wajib diisi.', 'warn');
    return;
  }

  const changes = [];
  if (newName !== pkg.name) { changes.push(`nama → "${newName}"`); pkg.name = newName; }
  if (newDate && newDate !== pkg.dateText) { changes.push(`jadwal → ${newDate}`); pkg.dateText = newDate; }
  if (newQuad !== pkg.priceQuad) { changes.push(`Quad → ${newQuad}`); pkg.priceQuad = newQuad; }
  if (newTriple && newTriple !== pkg.priceTriple) { changes.push(`Triple → ${newTriple}`); pkg.priceTriple = newTriple; }
  if (newDouble && newDouble !== pkg.priceDouble) { changes.push(`Double → ${newDouble}`); pkg.priceDouble = newDouble; }
  if (newStatus !== pkg.badge) {
    changes.push(`status → ${newStatus}`);
    pkg.badge = newStatus;
    pkg.badgeColor = newStatus === 'Tersedia' ? 'bg-emerald-100 text-emerald-800' :
      newStatus === 'Terbatas' ? 'bg-amber-100 text-amber-800' :
        'bg-red-100 text-red-800';
  }

  if (!changes.length) {
    showToast('Tidak ada perubahan pada paket tersebut.', 'info');
    return;
  }

  pkg.updatedAt = nowString();
  const badgeEl = document.getElementById('hero-update-badge');
  if (badgeEl) badgeEl.textContent = `Update ${new Date().toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}`;

  renderHeroSchedule();
  renderHomeFeatured();
  renderUmrahCatalog();
  if (state.activePkgId === pkg.id) renderPackageDetailContent(pkg.id);
  renderPortalAgentProductOptions();
  renderCmsPanel();
  addAudit('CMS', `Paket "${pkg.name}" diperbarui (${changes.join(', ')}).`);
  showToast(`Perubahan paket "${pkg.name}" tersimpan tanpa ubah kode!`, 'success');
}

function toggleCmsVisa(idx, active) {
  visaServices[idx].active = active;
  renderVisaCatalog();
  renderPortalAgentProductOptions();
  renderCmsPanel();
  addAudit('CMS', `Layanan Visa "${visaServices[idx].type}" diubah menjadi ${active ? 'Aktif' : 'Nonaktif'}.`);
  showToast(`Layanan Visa ${visaServices[idx].type} sekarang ${active ? 'Aktif' : 'Nonaktif'}.`, 'info');
}

function updateCmsVisaFee(idx, field, val) {
  const cleaned = val.trim();
  if (!cleaned) return;
  visaServices[idx][field] = cleaned;
  renderVisaCatalog();
  addAudit('CMS', `${field === 'serviceFee' ? 'Biaya jasa' : 'Biaya resmi'} "${visaServices[idx].type}" diperbarui → ${cleaned}.`);
  showToast('Biaya layanan Visa berhasil diperbarui!', 'success');
}

function saveCmsSocials() {
  socialLinks.forEach((s, idx) => {
    const el = document.getElementById(`cms-soc-${idx}`);
    if (el) s.url = el.value.trim();
  });
  addAudit('CMS', 'Admin memperbarui tautan 5 akun media sosial resmi.');
  showToast('URL media sosial resmi berhasil disimpan!', 'success');
}

function setAuditFilter(type) {
  state.auditFilter = type;
  document.querySelectorAll('.aud-btn').forEach(btn => {
    btn.className = btn.dataset.aud === type
      ? 'aud-btn px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-deepEmerald text-white whitespace-nowrap'
      : 'aud-btn px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-lightGreen text-deepEmerald whitespace-nowrap';
  });
  renderAuditLogs();
}

function renderAuditLogs() {
  const list = state.auditFilter === 'all' ? state.auditLogs : state.auditLogs.filter(l => l.type === state.auditFilter);
  const el = document.getElementById('audit-log-list');
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<p class="text-xs text-charcoal/60 py-4 text-center">Belum ada catatan aktivitas untuk filter <strong>${escapeHtml(state.auditFilter)}</strong>.</p>`;
    return;
  }
  el.innerHTML = list.map(log => `
        <div class="p-2.5 rounded-xl bg-warmWhite border border-gray-200 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-2.5">
          <div class="flex items-center justify-between sm:justify-start gap-2 shrink-0">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-deepEmerald text-softGold">${escapeHtml(log.type)}</span>
            <span class="text-[10px] text-charcoal/50 sm:hidden">${escapeHtml(log.time)}</span>
          </div>
          <span class="text-charcoal/85 flex-grow leading-snug">${escapeHtml(log.text)}</span>
          <span class="hidden sm:inline text-[10px] text-charcoal/50 shrink-0 whitespace-nowrap">${escapeHtml(log.time)}</span>
        </div>
      `).join('');
}

function renderAllCrm() {
  renderKpis();
  renderLeadsTable();
  renderAgentsList();
  renderPortalPreview();
  renderPortalAgentProductOptions();
  renderCmsPanel();
  renderAuditLogs();
}

// ---------------------------------------------------------
// INITIALIZE PAGE
// ---------------------------------------------------------
initAttributionFromUrl();
renderHeroSchedule();
renderHomeFeatured();
renderPhotoGallery();
filterUmrah('all');
renderVisaCatalog();
renderAllCrm();
if (!document.querySelector('.view-section.active')) {
  switchView('home');
} else {
  setCrmChrome(!!document.getElementById('view-crm')?.classList.contains('active'));
}