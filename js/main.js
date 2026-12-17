// เปิด-ปิดเมนูบนมือถือ
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
function closeMobileMenu() { mobileMenu.classList.add('hidden'); }

// เปิด-ปิดกล่องแชทด่วน
function toggleChatPopover() {
    document.getElementById('chat-popover').classList.toggle('hidden');
}


function applySiteConfig() {
    if (typeof SITE_CONFIG === 'undefined') return;
    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.getAttribute('data-config');
        if (SITE_CONFIG[key]) {
            el.textContent = SITE_CONFIG[key];
        }
    });
    document.querySelectorAll('a[href^="tel:"]').forEach(el => {
        el.href = 'tel:' + SITE_CONFIG.phone.replace(/[^0-9+]/g, '');
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
        el.href = 'mailto:' + SITE_CONFIG.email;
        if (el.textContent.includes('@')) {
            el.textContent = SITE_CONFIG.email;
        }
    });
    document.querySelectorAll('a[href*="line.me"]').forEach(el => {
        el.href = SITE_CONFIG.lineUrl;
        if (el.textContent.trim().startsWith('@')) {
            el.textContent = SITE_CONFIG.lineId;
        }
    });
    const copyrightEl = document.querySelector('footer p.uppercase');
    if (copyrightEl && SITE_CONFIG.copyright) {
        copyrightEl.textContent = SITE_CONFIG.copyright;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }
    applySiteConfig();
    initServiceCarousel();
    initReviewCarousel();
});

// ข้อมูลประเภทรถที่ให้บริการ
const vehicleData = [
    {
        title: 'รถบัสโดยสาร 20 ที่นั่ง',
        headline: '"ความคล่องตัวเหนือระดับ ตอบโจทย์ทริปส่วนตัวและกลุ่มขนาดกลาง"',
        desc: 'บริการเช่ารถบัส 20 ที่นั่ง สำหรับผู้ที่ต้องการความสะดวกสบายและความเป็นส่วนตัว เหมาะสำหรับทริปครอบครัวใหญ่ กลุ่มเพื่อน หรือการรับรองแขกคนสำคัญ',
        feat1: 'เบาะนั่ง VIP ปรับเอนนอนได้สบาย, อุปกรณ์อำนวยความสะดวกครบครัน, ระบบความบันเทิงระดับพรีเมียม',
        feat2: 'เราพร้อมให้ความช่วยเหลือด้านการวางแผนเส้นทางอย่างใส่ใจในทุกรายละเอียด เพื่อให้ทริปของคุณราบรื่นที่สุด',
        images: [
            'images/photo-9.jpeg',
            'images/photo-10.jpeg',
            'images/photo-15.jpeg',
            'images/photo-16.jpeg'
        ]
    },
    {
        title: 'รถบัสโดยสาร 32 ที่นั่ง',
        headline: '"กว้างขวาง นั่งสบาย ลงตัวทุกการเดินทางเป็นหมู่คณะ"',
        desc: 'บริการเช่ารถบัส 32 ที่นั่ง เหมาะสำหรับคณะทัวร์ งานประชุมสัมมนา ศึกษาดูงาน หรือกิจกรรมองค์กร รองรับสัมภาระได้จุใจ',
        feat1: 'ห้องโดยสารโปร่งสบาย แอร์เย็นทั่วถึง เบาะนั่งปรับเอนได้ พร้อมระบบเสียง ไมโครโฟน และทีวี',
        feat2: 'พนักงานขับรถมืออาชีพ ชำนาญเส้นทาง สุภาพ ตรงต่อเวลา ดูแลความปลอดภัยตลอดการเดินทาง',
        images: [
            'images/photo-12.jpg',
            'images/photo-10.jpeg',
            'images/photo-15.jpeg',
            'images/photo-16.jpeg'
        ]
    },
    {
        title: 'รถบัสโดยสาร 45 ที่นั่ง',
        headline: '"รถบัส VIP ขนาดใหญ่ มาตรฐานสากลสำหรับกรุ๊ปใหญ่ทั่วไทย"',
        desc: 'บริการเช่ารถบัส 45 ที่นั่ง รองรับกรุ๊ปทัวร์ขนาดใหญ่ งานสัมมนาองค์กร รับส่งพนักงาน และทัศนศึกษา ครบครันด้วยมาตรฐานความปลอดภัย',
        feat1: 'เบาะ VIP กว้างขวาง ช่องเก็บสัมภาระขนาดใหญ่ ระบบปรับอากาศ ทีวี คาราโอเกะ และช่องชาร์จ USB',
        feat2: 'มีทีมประสานงานดูแลตลอดทริป พร้อมระบบ GPS ติดตามรถแบบเรียลไทม์ มั่นใจได้ทุกเส้นทาง',
        images: [
            'images/photo-7.jpg',
            'images/photo-10.jpeg',
            'images/photo-15.jpeg',
            'images/photo-16.jpeg'
        ]
    }
];

function openVehicleModal(idx) {
    const v = vehicleData[idx];
    if (!v) return;
    document.getElementById('vm-title').textContent = v.title;
    document.getElementById('vm-headline').textContent = v.headline;
    document.getElementById('vm-desc').textContent = v.desc;
    document.getElementById('vm-feat1').textContent = v.feat1;
    document.getElementById('vm-feat2').textContent = v.feat2;

    const mainImg = document.getElementById('vm-main-img');
    mainImg.src = v.images[0];
    mainImg.alt = v.title;

    const thumbs = document.getElementById('vm-thumbs');
    thumbs.innerHTML = v.images.map((src, i) => `
        <button type="button" onclick="document.getElementById('vm-main-img').src='${src}'"
            class="rounded-lg overflow-hidden border-2 ${i === 0 ? 'border-[#008E9B]' : 'border-transparent hover:border-[#008E9B]'} aspect-[4/3] bg-slate-100">
            <img src="${src}" alt="${v.title}" class="w-full h-full object-cover">
        </button>
    `).join('');

    document.getElementById('vehicle-modal').classList.remove('hidden');
}

function closeVehicleModal(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    window.__modalJustClosedAt = Date.now();
    document.getElementById('vehicle-modal').classList.add('hidden');
}

function closeVehicleModalBackdrop(e) {
    if (e.target.id === 'vehicle-modal') closeVehicleModal(e);
}
