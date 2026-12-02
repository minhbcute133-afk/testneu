/* ==========================================================================
   CEPM – Trường Kinh tế và Quản lý công, Đại học Kinh tế Quốc dân
   Interactive Features & Original Content Data (100% Verbatim from cepm.neu.edu.vn)
   ========================================================================== */

(() => {
  'use strict';

  // ---------- Tiện ích chuẩn hóa tiếng Việt không dấu để tìm kiếm ----------
  const normalizeText = (str = '') =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();

  // ---------- Dữ liệu gốc: 12 Bài viết từ cepm.neu.edu.vn & /trang-chu/ ----------
  const NEWS_ITEMS = [
    {
      id: 'vn-1',
      lang: 'vi',
      featured: true,
      title: 'Đội bóng nam Trường Kinh tế và Quản lý công chính thức lên ngôi vô địch Trần Phú NEU LEAGUE 2026',
      categories: [{ name: 'Sự kiện', url: 'https://cepm.neu.edu.vn/category/su-kien/' }],
      tags: ['su-kien'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th11 30, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-14-960x960.jpeg',
      fallbackImage: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-14-480x320.jpeg',
      url: 'https://cepm.neu.edu.vn/2026/11/30/doi-bong-nam-truong-kinh-te-va-quan-ly-cong-chinh-thuc-len-ngoi-vo-dich-tran-phu-neu-league-2026/'
    },
    {
      id: 'vn-2',
      lang: 'vi',
      featured: true,
      title: 'Trường Kinh tế và Quản lý công hòa chung không khí kỷ niệm 70 năm của Đại học Kinh tế Quốc dân',
      categories: [{ name: 'Sự kiện', url: 'https://cepm.neu.edu.vn/category/su-kien/' }],
      tags: ['su-kien'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th11 11, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-11-480x480.png',
      fallbackImage: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-11-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/11/11/truong-kinh-te-va-quan-ly-cong-hoa-chung-khong-khi-ky-niem-70-nam-cua-dai-hoc-kinh-te-quoc-dan/'
    },
    {
      id: 'vn-3',
      lang: 'vi',
      featured: true,
      title: 'Tuổi trẻ Trường Kinh tế và Quản lý công Bùng nổ tại “Hội trại Tuổi trẻ NEU” Kỷ niệm 70 năm thành lập Đại học Kinh tế Quốc dân',
      categories: [{ name: 'Sự kiện', url: 'https://cepm.neu.edu.vn/category/su-kien/' }],
      tags: ['su-kien'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th11 09, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-3-480x480.jpeg',
      fallbackImage: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-3-480x320.jpeg',
      url: 'https://cepm.neu.edu.vn/2026/11/09/tuoi-tre-truong-kinh-te-va-quan-ly-cong-bung-no-tai-hoi-trai-tuoi-tre-neu-ky-niem-70-nam-thanh-lap-dai-hoc-kinh-te-quoc-dan/'
    },
    {
      id: 'vn-4',
      lang: 'vi',
      featured: true,
      title: 'Trường Kinh tế và Quản lý công, Đại học Kinh tế Quốc dân làm việc cùng đại diện Trường Khoa học Xã hội và Luật, Đại học University College Dublin (Ireland)',
      categories: [{ name: 'Sự kiện', url: 'https://cepm.neu.edu.vn/category/su-kien/' }],
      tags: ['su-kien'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th10 31, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/10/image-12-960x480.png',
      fallbackImage: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/10/image-12-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/10/31/truong-kinh-te-va-quan-ly-cong-dai-hoc-kinh-te-quoc-dan-lam-viec-cung-dai-dien-truong-khoa-hoc-xa-hoi-va-luat-dai-hoc-university-college-dublin-ireland/'
    },
    {
      id: 'vn-5',
      lang: 'vi',
      featured: false,
      title: 'Đoàn công tác Trường Kinh tế và Quản lý công thăm và làm việc tại CHLB Đức và Vương quốc Hà Lan',
      categories: [{ name: 'Sự kiện', url: 'https://cepm.neu.edu.vn/category/su-kien/' }],
      tags: ['su-kien'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th10 16, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/10/image-6-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/10/16/doan-cong-tac-truong-kinh-te-va-quan-ly-cong-tham-va-lam-viec-tai-chlb-duc-va-vuong-quoc-ha-lan/'
    },
    {
      id: 'vn-6',
      lang: 'vi',
      featured: false,
      title: 'Hội thảo Khoa học Quốc gia: Khơi thông và sử dụng hiệu quả các nguồn lực cho phát triển kinh tế Việt Nam trong kỷ nguyên mới',
      categories: [
        { name: 'Hội thảo Khoa học', url: 'https://cepm.neu.edu.vn/category/hoi-thao-khoa-hoc/' },
        { name: 'Sự kiện', url: 'https://cepm.neu.edu.vn/category/su-kien/' }
      ],
      tags: ['hoi-thao', 'su-kien'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th9 30, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/09/image-10-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/09/30/hoi-thao-khoa-hoc-quoc-gia-khoi-thong-va-su-dung-hieu-qua-cac-nguon-luc-cho-phat-trien-kinh-te-viet-nam-trong-ky-nguyen-moi/'
    },
    {
      id: 'en-1',
      lang: 'en',
      featured: false,
      title: 'College of Economics and Public Management Men’s Football Team Crowned Tran Phu NEU League 2026 Champions',
      categories: [{ name: 'Events', url: 'https://cepm.neu.edu.vn/category/events/' }],
      tags: ['events'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th12 02, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/12/image-480x320.jpeg',
      url: 'https://cepm.neu.edu.vn/2026/12/02/college-of-economics-and-public-management-mens-football-team-crowned-tran-phu-neu-league-2026-champions/'
    },
    {
      id: 'en-2',
      lang: 'en',
      featured: false,
      title: 'The School of Economics and Public Management joins the 70th-anniversary celebration atmosphere of the National Economics University',
      categories: [{ name: 'Events', url: 'https://cepm.neu.edu.vn/category/events/' }],
      tags: ['events'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th11 11, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-16-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/11/11/the-school-of-economics-and-public-management-joins-the-70th-anniversary-celebration-atmosphere-of-the-national-economics-university/'
    },
    {
      id: 'en-3',
      lang: 'en',
      featured: false,
      title: 'Youth of the College of Economics and Public Management Ignite the “NEU Youth Camp” in Celebration of NEU’s 70th Anniversary',
      categories: [{ name: 'Events', url: 'https://cepm.neu.edu.vn/category/events/' }],
      tags: ['events'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th11 09, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-7-480x320.jpeg',
      url: 'https://cepm.neu.edu.vn/2026/11/09/youth-of-the-college-of-economics-and-public-management-ignite-the-neu-youth-camp-in-celebration-of-neus-70th-anniversary/'
    },
    {
      id: 'en-4',
      lang: 'en',
      featured: false,
      title: 'CEPM Scientific Research Conference: 2025 Year-in-Review and 2026 Kickoff.',
      categories: [
        { name: 'Events', url: 'https://cepm.neu.edu.vn/category/events/' },
        { name: 'Student Research', url: 'https://cepm.neu.edu.vn/category/student-research/' }
      ],
      tags: ['hoi-thao', 'events'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th11 04, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-151007-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/11/04/cepm-scientific-research-conference-2025-year-in-review-and-2026-kickoff/'
    },
    {
      id: 'en-5',
      lang: 'en',
      featured: false,
      title: 'College of Economics and Public Management, National Economics University Hosts Working Session with the College of Social Sciences and Law, University College Dublin (Ireland)',
      categories: [{ name: 'Events', url: 'https://cepm.neu.edu.vn/category/events/' }],
      tags: ['events'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th11 02, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/11/image-2-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/11/02/college-of-economics-and-public-management-national-of-economics-university-hosts-working-session-with-the-college-of-social-sciences-and-law-university-college-dublin-ireland/'
    },
    {
      id: 'en-6',
      lang: 'en',
      featured: false,
      title: 'National Scientific Conference: Unlocking and Effectively Utilizing Resources for Vietnam’s Economic Development in the New Era',
      categories: [
        { name: 'Academic Events', url: 'https://cepm.neu.edu.vn/category/academic-events/' },
        { name: 'Events', url: 'https://cepm.neu.edu.vn/category/events/' }
      ],
      tags: ['hoi-thao', 'events'],
      author: 'PGS.TS. Nguyễn Đăng Núi',
      authorUrl: 'https://cepm.neu.edu.vn/author/nuind/',
      date: 'Th9 30, 2026',
      image: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/09/image-9-480x320.png',
      url: 'https://cepm.neu.edu.vn/2026/09/30/national-scientific-conference-unlocking-and-effectively-utilizing-resources-for-vietnams-economic-development-in-the-new-era/'
    }
  ];

  // ---------- Dữ liệu gốc: 19 ảnh trong Bộ sưu tập ảnh theo đúng thứ tự 1-19 ----------
  const GALLERY_IMAGES = [
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/07/z8024487056053_70807e574e85934e30ba97b5b69e01fa-1-2048x1536.jpg', alt: 'Hoạt động CEPM 1' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/image-2.png', alt: 'Hoạt động CEPM 2' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2025/03/643974990_783407248152276_102193440686055018_n.jpg', alt: 'Hoạt động CEPM 3' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/680704500_27037073995878347_6881444095699538723_n.jpg', alt: 'Hoạt động CEPM 4' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/DSC_4428-Copy-e1778146723589.jpg', alt: 'DSC_4428 (Copy)' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/HATI0192-1024x683-1.jpg', alt: 'HATI0192-1024x683' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/DSC_4314-Copy-1.jpg', alt: 'DSC_4314 (Copy)' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/DSC_4422-Copy.jpg', alt: 'DSC_4422 (Copy)' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-151007.png', alt: 'Hội thảo nghiên cứu khoa học CEPM' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-145421.png', alt: 'Hoạt động CEPM 10' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-145832.png', alt: 'Hoạt động CEPM 11' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-145332.png', alt: 'Hoạt động CEPM 12' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-144724.png', alt: 'Hoạt động CEPM 13' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/494416214_1246513317481680_5437362402455220071_n.jpg', alt: 'Hoạt động CEPM 14' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/494540660_1246513447481667_7915777219344333949_n.jpg', alt: 'Hoạt động CEPM 15' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-142633-1.png', alt: 'CEPM Motto Banner' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/Screenshot-2026-05-07-105849.png', alt: 'Hoạt động CEPM 17' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/IMG_1377.jpg', alt: 'IMG_1377' },
    { src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2026/05/CEPM_2024_7_10_Le-cong-bo-QD-1-2048x1365.jpg', alt: 'Lễ công bố Quyết định thành lập Trường Kinh tế và Quản lý công' }
  ];

  // ---------- Toast thông báo ----------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // ---------- 1. Giao diện Sáng / Tối ----------
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('cepm_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('cepm_theme', next);
    showToast(next === 'dark' ? 'Đã bật chế độ nền tối' : 'Đã bật chế độ nền sáng');
  });

  // ---------- 2. Cuộn trang: Thanh tiến trình, Header & Nút lên đầu trang ----------
  const scrollProgress = document.getElementById('scrollProgress');
  const header = document.getElementById('header');
  const backToTop = document.getElementById('page-scroll-up');

  function handleScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress) {
      scrollProgress.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : '0%';
    }
    header?.classList.toggle('is-scrolled', y > 24);
    backToTop?.classList.toggle('is-visible', y > 480);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------- 3. Mobile Drawer ----------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function toggleDrawer(open) {
    if (!mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn?.setAttribute('aria-expanded', String(open));
    drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  mobileMenuBtn?.addEventListener('click', () => toggleDrawer(true));
  closeDrawerBtn?.addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop?.addEventListener('click', () => toggleDrawer(false));

  document.querySelectorAll('.sub-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.mobile-has-sub')?.classList.toggle('is-open');
    });
  });

  document.querySelectorAll('.drawer-jump').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  // ---------- 4. Video nền Hero (Kích hoạt mượt khi chạy qua HTTP/HTTPS) ----------
  const heroVideoWrap = document.getElementById('heroVideoWrap');
  if (heroVideoWrap && /^https?:/.test(window.location.protocol)) {
    const iframe = document.createElement('iframe');
    iframe.title = 'CEPM ENG Ver 1811';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.src = 'https://www.youtube-nocookie.com/embed/Bd9gHl3vYy4?autoplay=1&mute=1&loop=1&playlist=Bd9gHl3vYy4&controls=0&rel=0&playsinline=1&modestbranding=1';
    iframe.addEventListener('load', () => {
      heroVideoWrap.classList.add('is-ready');
    });
    heroVideoWrap.appendChild(iframe);
  }

  // ---------- 5. Tự động nhận diện tỷ lệ ảnh 8 Khoa trực thuộc + Lọc nhanh ----------
  document.querySelectorAll('.dept-card__img').forEach((img) => {
    const classify = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const ratio = img.naturalWidth / img.naturalHeight;
      if (ratio > 1.32) {
        img.closest('.dept-card')?.classList.add('is-landscape');
      }
    };
    if (img.complete) classify();
    else img.addEventListener('load', classify);
  });

  const deptFilterInput = document.getElementById('deptFilterInput');
  const deptCards = Array.from(document.querySelectorAll('#deptGrid .dept-card'));
  const deptEmptyState = document.getElementById('deptEmptyState');

  deptFilterInput?.addEventListener('input', () => {
    const q = normalizeText(deptFilterInput.value);
    let visible = 0;
    deptCards.forEach((card) => {
      const match = !q || normalizeText(card.dataset.name + ' ' + card.textContent).includes(q);
      card.hidden = !match;
      if (match) visible++;
    });
    if (deptEmptyState) deptEmptyState.hidden = visible > 0;
  });

  // ---------- 6. Đối tác: Nhân đôi danh sách cho hiệu ứng cuộn vô tận & fallback HTTPS ----------
  const partnersTrack = document.getElementById('partnersTrack');
  if (partnersTrack) {
    partnersTrack.querySelectorAll('img[data-https]').forEach((img) => {
      img.addEventListener('error', function handlePartnerErr() {
        if (img.dataset.https && img.src !== img.dataset.https) {
          img.src = img.dataset.https;
        }
        img.removeEventListener('error', handlePartnerErr);
      });
    });
    // Nhân bản 6 logo gốc thêm 1 lần để dải băng chuyền mượt không giật
    const originals = Array.from(partnersTrack.children);
    originals.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.tabIndex = -1;
      partnersTrack.appendChild(clone);
    });
  }

  // ---------- 7. Tin tức & Sự kiện: Lọc tab, tìm kiếm, lưu bài (Bookmark), Đổi chế độ xem ----------
  const newsGrid = document.getElementById('newsGrid');
  const newsEmptyState = document.getElementById('newsEmptyState');
  const newsSearchInput = document.getElementById('newsSearchInput');
  const savedCountEl = document.getElementById('savedCount');

  let activeNewsFilter = 'featured';
  let savedIds = new Set();
  try {
    savedIds = new Set(JSON.parse(localStorage.getItem('cepm_saved_news') || '[]'));
  } catch (_) {
    savedIds = new Set();
  }

  function updateSavedCount() {
    if (savedCountEl) savedCountEl.textContent = String(savedIds.size);
  }

  function persistSaved() {
    localStorage.setItem('cepm_saved_news', JSON.stringify(Array.from(savedIds)));
    updateSavedCount();
  }

  function renderNews() {
    if (!newsGrid) return;
    const query = normalizeText(newsSearchInput?.value || '');

    const filtered = NEWS_ITEMS.filter((item) => {
      if (activeNewsFilter === 'featured' && !item.featured) return false;
      if (activeNewsFilter === 'vi' && item.lang !== 'vi') return false;
      if (activeNewsFilter === 'en' && item.lang !== 'en') return false;
      if (activeNewsFilter === 'hoi-thao' && !item.tags.includes('hoi-thao')) return false;
      if (activeNewsFilter === 'saved' && !savedIds.has(item.id)) return false;

      if (query) {
        const hay = normalizeText(`${item.title} ${item.categories.map((c) => c.name).join(' ')} ${item.date}`);
        return hay.includes(query);
      }
      return true;
    });

    newsGrid.innerHTML = filtered
      .map((item) => {
        const isSaved = savedIds.has(item.id);
        const badges = item.categories
          .map((c) => `<a href="${c.url}" class="badge-cat">${c.name}</a>`)
          .join('');
        const fallbackAttr = item.fallbackImage
          ? `onerror="this.onerror=null;this.src='${item.fallbackImage}';"`
          : '';
        const readLabel = item.lang === 'en' ? 'Read more →' : 'Đọc thêm →';

        return `
          <article class="news-card">
            <div class="news-card__thumb">
              <a href="${item.url}">
                <img src="${item.image}" ${fallbackAttr} alt="${item.title.replace(/"/g, '&quot;')}" loading="lazy">
              </a>
              <div class="news-card__badges">${badges}</div>
              <button
                type="button"
                class="bookmark-btn ${isSaved ? 'is-saved' : ''}"
                data-bookmark-id="${item.id}"
                title="${isSaved ? 'Bỏ lưu bài viết' : 'Lưu bài viết để đọc sau'}"
                aria-label="Lưu bài viết"
              >
                ${isSaved ? '★' : '☆'}
              </button>
            </div>
            <div class="news-card__body">
              <div class="news-card__meta">
                <span>📅 ${item.date}</span>
                <span>·</span>
                <a href="${item.authorUrl}">${item.author}</a>
              </div>
              <h3 class="news-card__title">
                <a href="${item.url}">${item.title}</a>
              </h3>
              <div class="news-card__foot">
                <a href="${item.url}" class="news-card__read">${readLabel}</a>
                <span class="news-card__lang">${item.lang.toUpperCase()}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (newsEmptyState) newsEmptyState.hidden = filtered.length > 0;
  }

  updateSavedCount();
  renderNews();

  document.querySelectorAll('#newsTabs .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#newsTabs .pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeNewsFilter = btn.dataset.filter || 'all';
      renderNews();
    });
  });

  newsSearchInput?.addEventListener('input', () => {
    if (newsSearchInput.value.trim() && activeNewsFilter === 'featured') {
      activeNewsFilter = 'all';
      document.querySelectorAll('#newsTabs .pill').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === 'all');
      });
    }
    renderNews();
  });

  newsGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bookmark-id]');
    if (!btn) return;
    const id = btn.dataset.bookmarkId;
    if (savedIds.has(id)) {
      savedIds.delete(id);
      showToast('Đã xóa bài viết khỏi mục Đã lưu');
    } else {
      savedIds.add(id);
      showToast('Đã lưu bài viết để đọc sau');
    }
    persistSaved();
    renderNews();
  });

  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      newsGrid?.classList.toggle('is-list', btn.dataset.view === 'list');
    });
  });

  // Nút chuyển ngôn ngữ VI / EN trên thanh Top Bar
  const btnVi = document.getElementById('btn-vi');
  const btnEn = document.getElementById('btn-en');
  function switchLangFilter(lang, evt) {
    if (evt.ctrlKey || evt.metaKey || evt.shiftKey || evt.button === 1) return;
    evt.preventDefault();
    btnVi?.classList.toggle('active', lang === 'vi');
    btnEn?.classList.toggle('active', lang === 'en');
    activeNewsFilter = lang === 'en' ? 'en' : 'featured';
    document.querySelectorAll('#newsTabs .pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === activeNewsFilter);
    });
    renderNews();
    document.getElementById('tin-tuc')?.scrollIntoView({ behavior: 'smooth' });
    showToast(
      lang === 'en'
        ? 'Showing 6 English news posts from CEPM (Ctrl+Click EN to open cepm.neu.edu.vn/en-home/)'
        : 'Đang hiển thị tin tức tiêu điểm Tiếng Việt'
    );
  }
  btnVi?.addEventListener('click', (e) => switchLangFilter('vi', e));
  btnEn?.addEventListener('click', (e) => switchLangFilter('en', e));

  // ---------- 8. Bộ sưu tập ảnh 19 slides + Chế độ Lưới + Lightbox ----------
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryGridWrap = document.getElementById('galleryGridWrap');
  const galleryCarouselWrap = document.getElementById('galleryCarouselWrap');
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryProgressBar = document.getElementById('galleryProgressBar');
  const galleryAutoBtn = document.getElementById('galleryAutoBtn');

  let galleryIndex = 0;
  let galleryAutoTimer = null;
  let isGalleryAuto = true;

  if (galleryTrack && galleryGridWrap) {
    galleryTrack.innerHTML = GALLERY_IMAGES.map(
      (img, idx) => `
        <figure class="gallery-slide" data-gallery-idx="${idx}">
          <img src="${img.src}" alt="${img.alt}" loading="lazy">
          <figcaption class="gallery-slide__badge">${idx + 1} / ${GALLERY_IMAGES.length}</figcaption>
        </figure>
      `
    ).join('');

    galleryGridWrap.innerHTML = GALLERY_IMAGES.map(
      (img, idx) => `
        <figure class="gallery-grid__item" data-gallery-idx="${idx}">
          <img src="${img.src}" alt="${img.alt}" loading="lazy">
          <figcaption class="gallery-slide__badge">${idx + 1}</figcaption>
        </figure>
      `
    ).join('');
  }

  function getVisibleSlidesCount() {
    if (window.innerWidth <= 560) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function updateGalleryCarousel() {
    if (!galleryTrack) return;
    const perView = getVisibleSlidesCount();
    const maxIndex = Math.max(0, GALLERY_IMAGES.length - perView);
    if (galleryIndex > maxIndex) galleryIndex = 0;
    if (galleryIndex < 0) galleryIndex = maxIndex;

    const firstSlide = galleryTrack.querySelector('.gallery-slide');
    if (firstSlide) {
      const gap = 20;
      const stepPx = firstSlide.getBoundingClientRect().width + gap;
      galleryTrack.style.transform = `translateX(-${galleryIndex * stepPx}px)`;
    }

    if (galleryCounter) {
      galleryCounter.textContent = `${galleryIndex + 1} / ${GALLERY_IMAGES.length}`;
    }
    if (galleryProgressBar) {
      const pct = ((galleryIndex + perView) / GALLERY_IMAGES.length) * 100;
      galleryProgressBar.style.width = `${Math.min(100, Math.max(6, pct))}%`;
    }
  }

  function restartGalleryAuto() {
    clearInterval(galleryAutoTimer);
    if (!isGalleryAuto) return;
    galleryAutoTimer = setInterval(() => {
      galleryIndex += 1;
      updateGalleryCarousel();
    }, 4200);
  }

  document.getElementById('galleryPrevBtn')?.addEventListener('click', () => {
    galleryIndex -= 1;
    updateGalleryCarousel();
    restartGalleryAuto();
  });

  document.getElementById('galleryNextBtn')?.addEventListener('click', () => {
    galleryIndex += 1;
    updateGalleryCarousel();
    restartGalleryAuto();
  });

  galleryAutoBtn?.addEventListener('click', () => {
    isGalleryAuto = !isGalleryAuto;
    galleryAutoBtn.textContent = isGalleryAuto ? '❚❚' : '▶';
    restartGalleryAuto();
  });

  document.getElementById('galleryCarouselModeBtn')?.addEventListener('click', (e) => {
    e.currentTarget.classList.add('active');
    document.getElementById('galleryGridModeBtn')?.classList.remove('active');
    if (galleryCarouselWrap) galleryCarouselWrap.hidden = false;
    if (galleryGridWrap) galleryGridWrap.hidden = true;
    updateGalleryCarousel();
  });

  document.getElementById('galleryGridModeBtn')?.addEventListener('click', (e) => {
    e.currentTarget.classList.add('active');
    document.getElementById('galleryCarouselModeBtn')?.classList.remove('active');
    if (galleryCarouselWrap) galleryCarouselWrap.hidden = true;
    if (galleryGridWrap) galleryGridWrap.hidden = false;
  });

  window.addEventListener('resize', updateGalleryCarousel);
  requestAnimationFrame(updateGalleryCarousel);
  restartGalleryAuto();

  // Hỗ trợ vuốt cảm ứng (Touch Swipe) cho Carousel trên điện thoại/máy tính bảng
  const galleryViewport = document.getElementById('galleryViewport');
  let touchStartX = 0;
  galleryViewport?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0]?.screenX || 0;
  }, { passive: true });
  galleryViewport?.addEventListener('touchend', (e) => {
    const deltaX = (e.changedTouches[0]?.screenX || 0) - touchStartX;
    if (Math.abs(deltaX) > 45) {
      galleryIndex += deltaX < 0 ? 1 : -1;
      updateGalleryCarousel();
      restartGalleryAuto();
    }
  }, { passive: true });

  // ---------- 9. Lightbox xem ảnh lớn & QR Code ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxThumbs = document.getElementById('lightboxThumbs');
  const lightboxOpenOrig = document.getElementById('lightboxOpenOrig');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let lightboxList = GALLERY_IMAGES;
  let lightboxIdx = 0;

  function renderLightboxThumbs() {
    if (!lightboxThumbs) return;
    if (lightboxList.length <= 1) {
      lightboxThumbs.innerHTML = '';
      return;
    }
    lightboxThumbs.innerHTML = lightboxList
      .map(
        (item, i) => `
          <button type="button" class="lightbox__thumb ${i === lightboxIdx ? 'active' : ''}" data-thumb-idx="${i}" aria-label="Ảnh ${i + 1}">
            <img src="${item.src}" alt="" loading="lazy">
          </button>
        `
      )
      .join('');
  }

  function showLightboxAt(idx) {
    if (!lightbox || !lightboxImg) return;
    lightboxIdx = (idx + lightboxList.length) % lightboxList.length;
    const item = lightboxList[lightboxIdx];
    lightboxImg.classList.remove('is-zoomed');
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || '';
    if (lightboxCounter) {
      lightboxCounter.textContent =
        lightboxList.length > 1 ? `${lightboxIdx + 1} / ${lightboxList.length}` : item.alt || 'QR Code';
    }
    if (lightboxOpenOrig) lightboxOpenOrig.href = item.src;
    if (lightboxPrev) lightboxPrev.hidden = lightboxList.length <= 1;
    if (lightboxNext) lightboxNext.hidden = lightboxList.length <= 1;

    lightboxThumbs?.querySelectorAll('.lightbox__thumb').forEach((btn, i) => {
      btn.classList.toggle('active', i === lightboxIdx);
    });
  }

  function openLightbox(list, startIndex = 0) {
    if (!lightbox) return;
    lightboxList = list;
    lightboxIdx = startIndex;
    renderLightboxThumbs();
    showLightboxAt(startIndex);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const slide = e.target.closest('[data-gallery-idx]');
    if (slide) {
      openLightbox(GALLERY_IMAGES, Number(slide.dataset.galleryIdx) || 0);
      return;
    }
    const thumb = e.target.closest('[data-thumb-idx]');
    if (thumb) {
      showLightboxAt(Number(thumb.dataset.thumbIdx) || 0);
      return;
    }
    if (e.target.closest('[data-close-lightbox]')) {
      closeLightbox();
    }
  });

  lightboxPrev?.addEventListener('click', () => showLightboxAt(lightboxIdx - 1));
  lightboxNext?.addEventListener('click', () => showLightboxAt(lightboxIdx + 1));
  document.getElementById('lightboxZoomBtn')?.addEventListener('click', () => {
    lightboxImg?.classList.toggle('is-zoomed');
  });
  lightboxImg?.addEventListener('click', () => {
    lightboxImg.classList.toggle('is-zoomed');
  });

  document.getElementById('qrZoomBtn')?.addEventListener('click', () => {
    openLightbox(
      [
        {
          src: 'https://cepm.neu.edu.vn/wp-content/uploads/sites/10/2021/04/QR-Code_CEPM-Webstite.png',
          alt: 'QR Code Website CEPM – Trường Kinh tế và Quản lý công'
        }
      ],
      0
    );
  });

  // ---------- 10. Hộp thoại Video YouTube & Cẩm nang FlipHTML5 ----------
  const mediaModal = document.getElementById('mediaModal');
  const mediaModalTitle = document.getElementById('mediaModalTitle');
  const mediaModalStage = document.getElementById('mediaModalStage');
  const mediaExternalLink = document.getElementById('mediaExternalLink');

  function openMediaModal({ title, externalUrl, embedHtml }) {
    if (!mediaModal || !mediaModalStage) return;
    if (mediaModalTitle) mediaModalTitle.textContent = title;
    if (mediaExternalLink) mediaExternalLink.href = externalUrl;
    mediaModalStage.innerHTML = embedHtml;
    mediaModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (mediaModal && !mediaModal.hidden) {
      mediaModal.hidden = true;
      if (mediaModalStage) mediaModalStage.innerHTML = '';
    }
    const searchModal = document.getElementById('searchModal');
    if (searchModal && !searchModal.hidden) {
      searchModal.hidden = true;
    }
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-video-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const videoId = btn.dataset.videoId;
      const videoUrl = btn.dataset.videoUrl || `https://youtu.be/${videoId}`;
      const title = btn.dataset.videoTitle || 'Video CEPM';

      // Nếu mở trực tiếp qua file://, trình duyệt có thể chặn Referer của YouTube embed -> cung cấp khung xem/mở trực tiếp
      const isHttp = /^https?:/.test(window.location.protocol);
      const embedHtml = isHttp
        ? `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0" title="${title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
        : `
          <div class="media-fallback-card">
            <img src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" alt="${title}" style="margin-inline:auto;border-radius:10px;max-height:220px;">
            <p>Bạn đang mở file trực tiếp (<code>file://</code>), trình phát nhúng YouTube yêu cầu chạy qua máy chủ web hoặc mở trực tiếp trên YouTube.</p>
            <a href="${videoUrl}" target="_blank" rel="noopener" class="btn btn--primary">▶ Phát ngay trên YouTube</a>
          </div>
        `;

      openMediaModal({ title, externalUrl: videoUrl, embedHtml });
    });
  });

  document.querySelectorAll('.js-brochure-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.dataset.url || 'https://online.fliphtml5.com/lisyt/xcbv/#p=6';
      openMediaModal({
        title: 'Cẩm nang thông tin CEPM (FlipHTML5)',
        externalUrl: url,
        embedHtml: `<iframe src="${url}" title="Cẩm nang CEPM" allowfullscreen></iframe>`
      });
    });
  });

  // ---------- 11. Tìm kiếm nhanh toàn trang (Ctrl + K) ----------
  const searchModal = document.getElementById('searchModal');
  const globalSearchInput = document.getElementById('globalSearchInput');
  const globalSearchResults = document.getElementById('globalSearchResults');

  const SEARCH_INDEX = [
    ...deptCards.map((c) => ({
      group: 'Các khoa trực thuộc',
      title: c.querySelector('.dept-card__title')?.textContent?.trim() || '',
      meta: c.querySelector('.dept-card__domain')?.textContent?.trim() || '',
      url: c.href
    })),
    { group: 'Danh mục', title: 'Giới thiệu CEPM', meta: 'cepm.neu.edu.vn', url: 'https://cepm.neu.edu.vn/gioi-thieu/' },
    { group: 'Danh mục', title: 'Đội ngũ Giảng viên', meta: 'cepm.neu.edu.vn', url: 'https://cepm.neu.edu.vn/giang-vien/' },
    { group: 'Danh mục', title: 'Đào tạo', meta: 'cepm.neu.edu.vn', url: 'https://cepm.neu.edu.vn/dao-tao-2/' },
    { group: 'Danh mục', title: 'Hội thảo, Tọa đàm', meta: 'NCKH', url: 'https://cepm.neu.edu.vn/hoi-thao-toa-dam/' },
    { group: 'Danh mục', title: 'Nghiên cứu khoa học sinh viên (NCKHSV)', meta: 'NCKH', url: 'https://cepm.neu.edu.vn/nckh/' },
    ...NEWS_ITEMS.map((n) => ({
      group: 'Tin tức & Sự kiện',
      title: n.title,
      meta: n.date,
      url: n.url
    }))
  ];

  function renderGlobalSearch(rawQuery = '') {
    if (!globalSearchResults) return;
    const q = normalizeText(rawQuery);
    const matches = q
      ? SEARCH_INDEX.filter((item) => normalizeText(`${item.title} ${item.group} ${item.meta}`).includes(q))
      : SEARCH_INDEX.slice(0, 10);

    if (!matches.length) {
      globalSearchResults.innerHTML = `<p class="empty-state">Không tìm thấy mục nào khớp với "${rawQuery}". Nhấn <b>Tìm trên web</b> để tra cứu toàn bộ cepm.neu.edu.vn.</p>`;
      return;
    }

    const grouped = matches.reduce((acc, item) => {
      (acc[item.group] = acc[item.group] || []).push(item);
      return acc;
    }, {});

    globalSearchResults.innerHTML = Object.entries(grouped)
      .map(
        ([group, items]) => `
          <div class="search-result-group">
            <h4>${group}</h4>
            ${items
              .map(
                (it) => `
                  <a href="${it.url}" class="search-result-item">
                    <span>${it.title}</span>
                    <small>${it.meta} ↗</small>
                  </a>
                `
              )
              .join('')}
          </div>
        `
      )
      .join('');
  }

  function openSearchModal() {
    if (!searchModal) return;
    searchModal.hidden = false;
    document.body.style.overflow = 'hidden';
    renderGlobalSearch(globalSearchInput?.value || '');
    setTimeout(() => globalSearchInput?.focus(), 40);
  }

  document.getElementById('openSearchBtn')?.addEventListener('click', openSearchModal);
  globalSearchInput?.addEventListener('input', () => renderGlobalSearch(globalSearchInput.value));

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-modal]')) {
      closeAllModals();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
      return;
    }
    if (e.key === 'Escape') {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else closeAllModals();
      toggleDrawer(false);
    }
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') showLightboxAt(lightboxIdx - 1);
      if (e.key === 'ArrowRight') showLightboxAt(lightboxIdx + 1);
    }
  });

  // ---------- 12. Sao chép Email nhanh ----------
  document.getElementById('copyEmailBtn')?.addEventListener('click', async (e) => {
    const email = e.currentTarget.dataset.copy || 'cepm@neu.edu.vn';
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Đã sao chép địa chỉ email: ${email}`);
    } catch (_) {
      showToast(`Email: ${email}`);
    }
  });

  // ---------- 13. Hiệu ứng xuất hiện khi cuộn trang ----------
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => obs.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
