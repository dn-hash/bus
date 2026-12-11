function openQuoteModalWithService(serviceName) {
    const selectEl = document.getElementById('modal-service-select');
    for (let i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].value === serviceName) {
            selectEl.selectedIndex = i;
            break;
        }
    }
    document.getElementById('quote-result-box').classList.add('hidden');
    document.getElementById('quote-modal').classList.remove('hidden');
}

function closeQuoteModal() {
    document.getElementById('quote-modal').classList.add('hidden');
}

function closeQuoteModalBackdrop(e) {
    if (e.target.id === 'quote-modal') closeQuoteModal();
}

// Handle Quote Form Submit
document.getElementById('quote-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const service = document.getElementById('modal-service-select').value;
    const name = document.getElementById('q-name').value.trim();
    const phone = document.getElementById('q-phone').value.trim();
    const date = document.getElementById('q-date').value;
    const pax = document.getElementById('q-pax').value;
    const route = document.getElementById('q-route').value.trim();

    const summary = `📋 ขอใบเสนอราคาเช่ารถบัส (BUS CO., LTD.)
• บริการ: ${service}
• ผู้ติดต่อ/บริษัท: ${name}
• เบอร์โทร: ${phone}
• วันที่เดินทาง: ${date}
• จำนวนผู้โดยสาร: ${pax} ท่าน
• เส้นทาง: ${route}`;

    document.getElementById('quote-summary-text').value = summary;
    document.getElementById('copy-toast').classList.add('hidden');
    document.getElementById('quote-result-box').classList.remove('hidden');
});

function copyQuoteText() {
    const ta = document.getElementById('quote-summary-text');
    ta.select();
    ta.setSelectionRange(0, 99999);
    try {
        document.execCommand('copy');
        document.getElementById('copy-toast').classList.remove('hidden');
    } catch (err) {
        console.error(err);
    }
}

// ==========================================
// Service Carousel Logic (6 Services)
// ==========================================
let serviceIdx = 0;
