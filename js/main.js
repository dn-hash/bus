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
    document.querySelectorAll('a[href*="wa.me"]').forEach(el => {
        if (SITE_CONFIG.whatsappUrl) el.href = SITE_CONFIG.whatsappUrl;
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
        title: 'รถบัส 20 ที่นั่ง',
        headline: '"ตอบโจทย์ทริปส่วนตัวและกลุ่มผู้โดยสารขนาดเล็ก"',
        desc: 'บริการเช่ารถบัส 20 ที่นั่ง สำหรับผู้ที่ต้องการความสะดวกสบายและความเป็นส่วนตัว เหมาะสำหรับทริปครอบครัวใหญ่ กลุ่มเพื่อน หรือการรับรองแขกคนสำคัญ',
        feat1: 'เบาะนั่ง VIP ปรับเอนนอนได้สบาย, อุปกรณ์อำนวยความสะดวกครบครัน, ระบบความบันเทิงระดับพรีเมียม',
        feat2: 'เราพร้อมให้ความช่วยเหลือด้านการวางแผนเส้นทางอย่างใส่ใจในทุกรายละเอียด เพื่อให้ทริปของคุณราบรื่นที่สุด',
        images: [
            'images/buses/20B.jpeg',
            'images/buses/wi.jpeg',
            'images/buses/qi.jpeg',
            'images/buses/photo-16.jpeg'
        ]
    },
    {
        title: 'รถบัส 31 ที่นั่ง',
        headline: '"ตอบโจทย์กลุ่มผู้โดยสารขนาดกลาง"',
        desc: 'บริการเช่ารถบัส 31 ที่นั่ง สำหรับผู้ที่ต้องการความสะดวกสบาย เหมาะสำหรับทริปครอบครัวใหญ่ กลุ่มเพื่อน หรือการรับรองแขกคนสำคัญ',
        feat1: 'ห้องโดยสารโปร่งสบาย แอร์เย็นทั่วถึง เบาะนั่งปรับเอนได้ พร้อมระบบเสียง ไมโครโฟน และทีวี',
        feat2: 'พนักงานขับรถมืออาชีพ ชำนาญเส้นทาง สุภาพ ตรงต่อเวลา ดูแลความปลอดภัยตลอดการเดินทาง',
        images: [
            'images/buses/31B.jpeg',
            'images/buses/wi.jpeg',
            'images/buses/qi.jpeg',
            'images/buses/photo-16.jpeg'
        ]
    },
    {
        title: 'รถบัส 45 ที่นั่ง',
        headline: '"ตอบโจทย์กลุ่มผู้โดยสารขนาดใหญ่"',
        desc: 'บริการเช่ารถบัส 45 ที่นั่ง สำหรับผู้ที่ต้องการความสะดวกสบาย เหมาะสำหรับทริปครอบครัวใหญ่ กลุ่มเพื่อน หรือการรับรองแขกคนสำคัญ',
        feat1: 'เบาะ VIP กว้างขวาง ช่องเก็บสัมภาระขนาดใหญ่ ระบบปรับอากาศ ทีวี คาราโอเกะ และช่องชาร์จ USB',
        feat2: 'มีทีมประสานงานดูแลตลอดทริป พร้อมระบบ GPS ติดตามรถแบบเรียลไทม์ มั่นใจได้ทุกเส้นทาง',
        images: [
            'images/buses/45B.jpeg',
            'images/buses/ei.jpeg',
            'images/buses/uu.jpeg',
            'images/buses/photo-16.jpeg'
        ]
    }
];

function openVehicleModal(idx) {
    const v = vehicleData[idx];
    if (!v) return;
    document.getElementById('vm-title').textContent = v.title;
    document.getElementById('vm-headline').textContent = v.headline;
    document.getElementById('vm-desc').textContent = v.desc;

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

function openWeChatModal() {
    const img = document.getElementById('wechat-qr-img');
    if (img && typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.wechatQr) {
        img.src = SITE_CONFIG.wechatQr;
    }
    document.getElementById('wechat-modal').classList.remove('hidden');
}

function closeWeChatModal(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    document.getElementById('wechat-modal').classList.add('hidden');
}

function closeWeChatModalBackdrop(e) {
    if (e.target.id === 'wechat-modal') closeWeChatModal(e);
}

// ข้อมูลรายละเอียดบริการทั้ง 6 หัวข้อ
const serviceDetailsData = [
    {
        badge: 'ทัวร์และเอเจนซี่',
        title: '1. บริการให้เช่ารถบัสสำหรับบริษัททัวร์และเอเจนซี่ต่างประเทศ',
        img: 'images/buses/1ทัวร์และเอเจนซี่.jpeg',
        desc: 'บริการรถบัส VIP มาตรฐานสากลสำหรับบริษัททัวร์และเอเจนซี่นำเที่ยว รองรับกรุ๊ปทัวร์ต่างชาติ รับ-ส่งสนามบิน และนำเที่ยวทั่วประเทศไทย',
        points: ['พนักงานขับรถมีประสบการณ์ดูแลนักท่องเที่ยวต่างชาติ', 'มีทีมประสานงานมืออาชีพคอยติดตามงานตลอดทริป', 'รถใหม่สะอาด แอร์เย็นสบาย พร้อมประกันภัยผู้โดยสาร']
    },
    {
        badge: 'ท่องเที่ยว',
        title: '2. บริการให้เช่ารถบัสสำหรับการท่องเที่ยว',
        img: 'images/buses/2ท่องเที่ยว.jpeg',
        desc: 'เดินทางท่องเที่ยวพักผ่อนทั่วไทย ทั้งแบบไปเช้า-เย็นกลับ และค้างคืน ห้องโดยสารกว้างขวาง เบาะเอนนอนสบาย',
        points: ['รองรับเส้นทางท่องเที่ยวทั่วประเทศ ทั้งภาคเหนือ กลาง อีสาน ใต้', 'มีระบบความบันเทิง ทีวี คาราโอเกะ และช่องชาร์จ USB', 'วางแผนจุดแวะพักและเวลาเดินทางได้อย่างยืดหยุ่น']
    },
    {
        badge: 'กรุ๊ปส่วนตัว',
        title: '3. บริการให้เช่ารถบัสสำหรับทัวร์ส่วนตัว (Private Group Tour)',
        img: 'images/buses/3กรุ๊ปส่วนตัว.jpeg',
        desc: 'ความเป็นส่วนตัวสูงสุดสำหรับหมู่คณะ ครอบครัวใหญ่ หรือกลุ่มเพื่อน กำหนดเส้นทางและเวลาเดินทางเองได้อย่างอิสระ',
        points: ['เลือกขนาดรถได้ตามจำนวนผู้โดยสาร (20 / 32 / 45 ที่นั่ง)', 'รับ-ส่งถึงหน้าบ้าน โรงแรม หรือจุดนัดพบตามต้องการ', 'คนขับสุภาพ เป็นกันเอง และชำนาญเส้นทาง']
    },
    {
        badge: 'รับส่งพนักงาน',
        title: '4. บริการรถบัสรับส่งพนักงานโรงงานและองค์กร',
        img: 'images/buses/4รับส่งพนักงาน.jpeg',
        desc: 'บริการรถบัสรับ-ส่งพนักงานรายเดือนและรายปีตามกะการทำงาน ตรงต่อเวลา ปลอดภัย พร้อมระบบ GPS ติดตามรถ',
        points: ['จัดเส้นทางรับ-ส่งครอบคลุมพื้นที่นิคมอุตสาหกรรมและปริมณฑล', 'ตรวจเช็กสภาพรถและแอลกอฮอล์คนขับก่อนปฏิบัติงานทุกวัน', 'มีรถสำรองพร้อมเปลี่ยนทันทีหากเกิดเหตุฉุกเฉิน']
    },
    {
        badge: 'สัมมนา',
        title: '5. บริการให้เช่ารถบัสรับส่งลูกค้าสำหรับงานประชุมและสัมมนา',
        img: 'images/buses/5สัมมนา.jpeg',
        desc: 'รองรับการจัดขบวนรถบัสสำหรับงาน MICE ประชุมสัมมนา ศึกษาดูงาน และอีเวนต์องค์กรขนาดใหญ่',
        points: ['จัดรถเป็นขบวนได้หลายคันพร้อมกัน ตรงเวลาเป๊ะ', 'มีเจ้าหน้าที่ภาคสนามช่วยอำนวยความสะดวกจุดขึ้น-ลงรถ', 'ออกใบกำกับภาษีและเอกสารเบิกจ่ายองค์กรครบถ้วน']
    },
    {
        badge: 'รถบัสรับส่งนักเรียน',
        title: '6. บริการให้เช่ารถบัสรับส่งนักเรียนและทัศนศึกษา',
        img: 'images/buses/6รถบัสรับส่งนักเรียน.jpeg',
        desc: 'บริการรถบัสโรงเรียนและรถทัศนศึกษาที่เน้นความปลอดภัยสูงสุด ผ่านการตรวจเช็กมาตรฐานกรมการขนส่งทางบก',
        points: ['เข็มขัดนิรภัยครบทุกที่นั่ง พร้อมค้อนทุบกระจกและถังดับเพลิง', 'พนักงานขับรถผ่านการอบรมและตรวจประวัติอาชญากรรม', 'แจ้งพิกัดรถแบบเรียลไทม์ให้โรงเรียนและผู้ปกครองอุ่นใจ']
    }
];

function openServiceModal(idx) {
    const s = serviceDetailsData[idx];
    if (!s) return;
    document.getElementById('sm-badge').textContent = s.badge;
    document.getElementById('sm-title').textContent = s.title;
    document.getElementById('sm-img').src = s.img;
    document.getElementById('sm-img').alt = s.title;
    document.getElementById('sm-desc').textContent = s.desc;
    document.getElementById('sm-points').innerHTML = s.points.map(p =>
        `<li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-[#008E9B] mt-1 shrink-0"></i><span>${p}</span></li>`
    ).join('');
    document.getElementById('service-modal').classList.remove('hidden');
}

function closeServiceModal(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    document.getElementById('service-modal').classList.add('hidden');
}

function closeServiceModalBackdrop(e) {
    if (e.target.id === 'service-modal') closeServiceModal(e);
}
