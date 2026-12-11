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
    });
    const copyrightEl = document.querySelector('footer p.uppercase');
    if (copyrightEl && SITE_CONFIG.copyright) {
        copyrightEl.textContent = SITE_CONFIG.copyright;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    applySiteConfig();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('q-date').setAttribute('min', today);
    initServiceCarousel();
    initReviewCarousel();
});
