let serviceIdx = 0;
let serviceTimer = null;

function initServiceCarousel() {
    const track = document.getElementById('service-track');
    const dotsEl = document.getElementById('service-dots');
    const slides = track.querySelectorAll('.service-slide');
    dotsEl.innerHTML = '';

    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', `บริการที่ ${idx + 1}`);
        dot.className = idx === 0
            ? 'w-2.5 h-2.5 rounded-full bg-[#008E9B] transition-all'
            : 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 transition-all';
        dot.onclick = () => goToService(idx);
        dotsEl.appendChild(dot);
    });

    track.addEventListener('scroll', () => {
        const step = slides[0].offsetWidth + 20;
        const active = Math.round(track.scrollLeft / step);
        if (active !== serviceIdx && active >= 0 && active < slides.length) {
            serviceIdx = active;
            updateServiceDots(active);
        }
    });

    startServiceAutoPlay();
}

function updateServiceDots(active) {
    const dots = document.getElementById('service-dots').children;
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = i === active
            ? 'w-2.5 h-2.5 rounded-full bg-[#008E9B] transition-all'
            : 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 transition-all';
    }
}

function goToService(idx) {
    const track = document.getElementById('service-track');
    const slides = track.querySelectorAll('.service-slide');
    if (!slides.length) return;
    if (idx < 0) idx = slides.length - 1;
    if (idx >= slides.length) idx = 0;
    serviceIdx = idx;
    const step = slides[0].offsetWidth + 20;
    track.scrollTo({ left: idx * step, behavior: 'smooth' });
    updateServiceDots(idx);
}

function selectAndHighlightService(idx) {
    setTimeout(() => goToService(idx), 250);
}

function slideService(dir) {
    const track = document.getElementById('service-track');
    const slides = track.querySelectorAll('.service-slide');
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (dir > 0 && track.scrollLeft >= maxScroll - 10) {
        goToService(0);
    } else if (dir < 0 && track.scrollLeft <= 10) {
        goToService(slides.length - 1);
    } else {
        goToService(serviceIdx + dir);
    }
}

function startServiceAutoPlay() {
    stopServiceAutoPlay();
    serviceTimer = setInterval(() => slideService(1), 4500);
}
function pauseServiceAutoPlay() { stopServiceAutoPlay(); }
function stopServiceAutoPlay() { if (serviceTimer) { clearInterval(serviceTimer); serviceTimer = null; } }

// ==========================================
// Review Carousel & Lightbox Logic
// ==========================================
let reviewIdx = 0;
let reviewTimer = null;
let currentLbIdx = 0;

const reviewDetails = [
    { tag: "LINE • Inbound Tour", title: "กรุ๊ปทัวร์ต่างชาติ สนามบินสุวรรณภูมิ - พัทยา", msg1: "รถบัสจอดรอที่ประตู 3 เรียบร้อยครับ คนขับสุภาพมาก", msg2: "ขอบคุณมากครับ กรุ๊ปทัวร์ประทับใจรถใหม่สะอาดแอร์เย็นสบายมากครับ 👍" },
    { tag: "LINE • Private Group", title: "ทัวร์ส่วนตัว (Private Group) กรุงเทพฯ - พัทยา", msg1: "ส่งคณะถึงโรงแรมพัทยาเรียบร้อยค่ะ", msg2: "ขอบคุณมากๆ ค่ะ ตั้งแต่ใช้บริการ BUS มา ประทับใจที่สุด ตรงเวลาทุกทริป 🙏" },
    { tag: "VIP BUS 45 ที่นั่ง", title: "รับคณะทัวร์สุวรรณภูมิ ส่งโรงแรมหัวหิน", img: "images/photo-1544620347-c4fd4a3d5957.jpg" },
    { tag: "LINE • MICE Event", title: "จัดขบวนรถบัส 8 คัน งานประชุมสัมมนาประจำปี", msg1: "รถบัสทั้ง 8 คันถึงหน้าศูนย์ประชุมพร้อมกันเรียบร้อยครับ", msg2: "ขบวนรถบัส 8 คันถึงศูนย์ประชุมพร้อมกันเป๊ะเลยครับ ผู้บริหารชมมาก" },
    { tag: "LINE • Factory HR", title: "รถบัสรับส่งพนักงานโรงงาน รายเดือนตามกะ", msg1: "รายงานสถานะรถรับส่งพนักงานกะเช้า ครบทุกสายครับ", msg2: "ขอบคุณทีม BUS ค่ะ พนักงานเข้ากะตรงเวลาตลอด ระบบ GPS เช็กง่ายมาก ✅" },
    { tag: "SCHOOL BUS", title: "บริการรถบัสโรงเรียนและทัศนศึกษานักเรียน", img: "images/photo-1509062522246-3755977927d7.jpg" },
    { tag: "LINE • Agency Partner", title: "พันธมิตรเอเจนซี่ทัวร์ต่างประเทศ", msg1: "ส่งไฟล์ใบเสร็จและใบกำกับภาษีเรียบร้อยครับ", msg2: "ได้รับแล้วครับ เอกสารครบถ้วนรวดเร็ว ประสานงานง่ายมากครับ 🤝" },
    { tag: "PRIVATE TOUR", title: "กรุ๊ปเหมาส่วนตัว เส้นทางเชียงใหม่-เชียงราย", img: "images/photo-1517457373958-b7bdd4587205.jpg" }
];

function initReviewCarousel() {
    const track = document.getElementById('review-track');
    const dotsEl = document.getElementById('review-dots');
    const slides = track.querySelectorAll('.review-slide');
    dotsEl.innerHTML = '';

    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', `รีวิวที่ ${idx + 1}`);
        dot.className = idx === 0
            ? 'w-2.5 h-2.5 rounded-full bg-[#008E9B] transition-all'
            : 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 transition-all';
        dot.onclick = () => goToReview(idx);
        dotsEl.appendChild(dot);
    });

    track.addEventListener('scroll', () => {
        const step = slides[0].offsetWidth + 16;
        const active = Math.round(track.scrollLeft / step);
        if (active !== reviewIdx && active >= 0 && active < slides.length) {
            reviewIdx = active;
            updateReviewDots(active);
        }
    });

    startReviewAutoPlay();
}

function updateReviewDots(active) {
    const dots = document.getElementById('review-dots').children;
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = i === active
            ? 'w-2.5 h-2.5 rounded-full bg-[#008E9B] transition-all'
            : 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 transition-all';
    }
}

function goToReview(idx) {
    const track = document.getElementById('review-track');
    const slides = track.querySelectorAll('.review-slide');
    if (!slides.length) return;
    if (idx < 0) idx = slides.length - 1;
    if (idx >= slides.length) idx = 0;
    reviewIdx = idx;
    const step = slides[0].offsetWidth + 16;
    track.scrollTo({ left: idx * step, behavior: 'smooth' });
    updateReviewDots(idx);
}

function slideReview(dir) {
    const track = document.getElementById('review-track');
    const slides = track.querySelectorAll('.review-slide');
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (dir > 0 && track.scrollLeft >= maxScroll - 10) {
        goToReview(0);
    } else if (dir < 0 && track.scrollLeft <= 10) {
        goToReview(slides.length - 1);
    } else {
        goToReview(reviewIdx + dir);
    }
}

function startReviewAutoPlay() {
    stopReviewAutoPlay();
    reviewTimer = setInterval(() => slideReview(1), 3800);
}
function pauseReviewAutoPlay() { stopReviewAutoPlay(); }
function stopReviewAutoPlay() { if (reviewTimer) { clearInterval(reviewTimer); reviewTimer = null; } }

function openReviewLightbox(idx) {
    if (window.__modalJustClosedAt && Date.now() - window.__modalJustClosedAt < 400) return;
    currentLbIdx = idx;
    renderLightbox();
    document.getElementById('review-lightbox').classList.remove('hidden');
    pauseReviewAutoPlay();
}

function closeReviewLightbox() {
    document.getElementById('review-lightbox').classList.add('hidden');
    startReviewAutoPlay();
}

function closeReviewLightboxBackdrop(e) {
    if (e.target.id === 'review-lightbox') closeReviewLightbox();
}

function stepReviewLightbox(dir) {
    currentLbIdx = (currentLbIdx + dir + reviewDetails.length) % reviewDetails.length;
    renderLightbox();
}

function renderLightbox() {
    const slides = document.querySelectorAll('#review-track .review-slide img');
    const slideImg = slides[currentLbIdx];
    const item = reviewDetails[currentLbIdx] || { tag: '', title: '' };
    const body = document.getElementById('lightbox-body');
    const tagEl = document.getElementById('lb-tag');
    const titleEl = document.getElementById('lb-title');
    if (tagEl) tagEl.textContent = item.tag;
    if (titleEl) titleEl.textContent = item.title;

    const imgSrc = slideImg ? slideImg.src : (item.img || '');
    const imgAlt = slideImg ? slideImg.alt : (item.title || 'รีวิว');
    body.className = "bg-slate-900 flex items-center justify-center overflow-hidden";
    body.innerHTML = `<img src="${imgSrc}" alt="${imgAlt}" class="w-auto max-w-full h-auto max-h-[75vh] object-contain">`;
}

// ==========================================
// Bilingual Toggle 
