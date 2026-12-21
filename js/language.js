// ==========================================
let currentLang = 'th';
const i18nData = {
    th: {
        nav_1: "บริการรถบัสทัวร์",
        nav_2: "ท่องเที่ยว & กรุ๊ปส่วนตัว",
        nav_3: "รับส่งพนักงาน & สัมมนา",
        nav_4: "รถบัสโรงเรียน",
        nav_5: "รีวิว & ลูกค้า",
        nav_6: "ติดต่อเรา",
        hero_sub: "บริการให้เช่ารถบัสโดยสารครบวงจร",
        icon_1: "ทัวร์และเอเจนซี่",
        icon_2: "ท่องเที่ยว/กรุ๊ปส่วนตัว",
        icon_3: "รับส่งพนักงาน/สัมมนา",
        icon_4: "รถบัสโรงเรียน",
        about_heading: "BUS : บริการให้เช่ารถบัสครบวงจร",
        about_desc: "เปรียบเสมือนพันธมิตรด้านการเดินทางให้กับองค์กรและคณะทัวร์ของท่าน ที่จะช่วยดูแลรับ-ส่งและอำนวยความสะดวกสบายให้กับผู้โดยสารทุกท่านตั้งแต่จุดเริ่มต้นจนถึงจุดหมายปลายทาง พนักงานขับรถมืออาชีพพร้อมให้บริการด้วยความสุภาพ ตรงต่อเวลา รถบัสทุกคันผ่านการตรวจเช็กมาตรฐานความปลอดภัยระดับสากล รองรับทั้งงานทัวร์ต่างประเทศ ท่องเที่ยว กรุ๊ปส่วนตัว รับส่งพนักงานโรงงาน งานประชุมสัมมนา และรถบัสโรงเรียน โดยยึดหลัก บริการด้วยใจ",
        srv_sec_title: "บริการให้เช่ารถบัส",
        rev_sec_title: "รีวิวความประทับใจ",
        cli_sec_title: "ลูกค้าของเรา",
        quote_btn: "ขอใบเสนอราคาออนไลน์",
        chat_title: "ติดต่อฝ่ายขาย BUS",
        chat_status: "พร้อมตอบกลับทันที",
        srv_btn: "ขอใบเสนอราคาบริการนี้"
    },
    en: {
        nav_1: "Tour & Agency Bus",
        nav_2: "Sightseeing & Private",
        nav_3: "Staff & Seminar Shuttle",
        nav_4: "School Bus",
        nav_5: "Reviews & Clients",
        nav_6: "Contact Us",
        hero_sub: "Complete VIP Bus Rental Service",
        icon_1: "Tour & Agency",
        icon_2: "Leisure / Private Tour",
        icon_3: "Staff / MICE Shuttle",
        icon_4: "School Bus",
        about_heading: "BUS : Complete VIP Bus Rental Service",
        about_desc: "Your trusted transportation partner for corporate organizations, inbound travel agencies, and private groups. Our professional, punctual drivers and safety-certified VIP buses ensure comfort and peace of mind from pickup to destination across Thailand.",
        srv_sec_title: "Our Bus Rental Services",
        rev_sec_title: "Customer Impressions & Reviews",
        cli_sec_title: "Our Clients",
        quote_btn: "Request Online Quote",
        chat_title: "Contact BUS Sales",
        chat_status: "Ready to reply",
        srv_btn: "Request Quote"
    },
    zh: {
        nav_1: "旅游及代理巴士",
        nav_2: "观光及私人包车",
        nav_3: "员工及会议接送",
        nav_4: "校车服务",
        nav_5: "客户评价",
        nav_6: "联系我们",
        hero_sub: "一站式VIP巴士租赁服务",
        icon_1: "旅游与代理",
        icon_2: "观光/私人团",
        icon_3: "员工/会议接送",
        icon_4: "校车服务",
        about_heading: "BUS : 一站式VIP巴士租赁服务",
        about_desc: "您值得信赖的泰国交通合作伙伴，为企业机构、入境旅行社及私人团队提供专业服务。我们拥有经验丰富、准时守信的司机与通过国际安全认证的VIP巴士，确保您的每一段旅程舒适安心。",
        srv_sec_title: "巴士租赁服务",
        rev_sec_title: "客户评价与反馈",
        cli_sec_title: "我们的客户",
        quote_btn: "在线获取报价",
        chat_title: "联系 BUS 销售团队",
        chat_status: "在线即时回复",
        srv_btn: "获取此服务报价"
    },
    ja: {
        nav_1: "ツアー・代理店バス",
        nav_2: "観光・プライベート",
        nav_3: "社員・セミナー送迎",
        nav_4: "スクールバス",
        nav_5: "お客様の声",
        nav_6: "お問い合わせ",
        hero_sub: "総合VIPバスレンタルサービス",
        icon_1: "ツアー・代理店",
        icon_2: "観光・貸切",
        icon_3: "送迎・MICE",
        icon_4: "スクールバス",
        about_heading: "BUS : 総合VIPバスレンタルサービス",
        about_desc: "企業団体、インバウンド旅行会社、プライベートグループの頼れる移動パートナーです。礼儀正しく時間厳守のプロドライバーと国際安全基準を満たしたVIPバスで、快適な移動をお約束します。",
        srv_sec_title: "バスレンタルサービス",
        rev_sec_title: "お客様の声・レビュー",
        cli_sec_title: "主要取引先",
        quote_btn: "オンラインお見積り",
        chat_title: "BUS 営業窓口",
        chat_status: "すぐに対応いたします",
        srv_btn: "このサービスの見積りを依頼"
    },
    ru: {
        nav_1: "Туры и агентства",
        nav_2: "Экскурсии и VIP",
        nav_3: "Трансфер персонала",
        nav_4: "Школьный автобус",
        nav_5: "Отзывы и клиенты",
        nav_6: "Контакты",
        hero_sub: "Полный сервис аренды VIP-автобусов",
        icon_1: "Туры и агентства",
        icon_2: "Экскурсии / VIP",
        icon_3: "Персонал / MICE",
        icon_4: "Школьный автобус",
        about_heading: "BUS : Полный сервис аренды VIP-автобусов",
        about_desc: "Ваш надежный транспортный партнер в Таиланде для корпоративных клиентов, туристических агентств и частных групп. Профессиональные водители и сертифицированные VIP-автобусы гарантируют комфорт и безопасность.",
        srv_sec_title: "Наши услуги аренды",
        rev_sec_title: "Отзывы клиентов",
        cli_sec_title: "Наши клиенты",
        quote_btn: "Запросить расчет онлайн",
        chat_title: "Отдел продаж BUS",
        chat_status: "Онлайн, ответим сразу",
        srv_btn: "Запросить цену"
    },
    ko: {
        nav_1: "투어 및 여행사 버스",
        nav_2: "관광 및 프라이빗",
        nav_3: "직원 및 세미나 셔틀",
        nav_4: "스쿨버스",
        nav_5: "고객 후기",
        nav_6: "문의하기",
        hero_sub: "종합 VIP 버스 대여 서비스",
        icon_1: "투어 & 여행사",
        icon_2: "관광 / 프라이빗",
        icon_3: "직원 / MICE 셔틀",
        icon_4: "스쿨버스",
        about_heading: "BUS : 종합 VIP 버스 대여 서비스",
        about_desc: "기업, 인바운드 여행사 및 프라이빗 그룹을 위한 신뢰할 수 있는 운송 파트너입니다. 친절하고 시간을 엄수하는 전문 기사와 국제 안전 인증을 받은 VIP 버스로 편안한 여행을 보장합니다.",
        srv_sec_title: "버스 대여 서비스",
        rev_sec_title: "고객 후기 및 리뷰",
        cli_sec_title: "주요 고객사",
        quote_btn: "온라인 견적 요청",
        chat_title: "BUS 영업팀 문의",
        chat_status: "즉시 답변 가능",
        srv_btn: "이 서비스 견적 요청"
    },
    es: {
        nav_1: "Tours y Agencias",
        nav_2: "Turismo y Privado",
        nav_3: "Personal y Eventos",
        nav_4: "Autobús Escolar",
        nav_5: "Reseñas y Clientes",
        nav_6: "Contáctenos",
        hero_sub: "Servicio Integral de Alquiler de Autobuses VIP",
        icon_1: "Tours y Agencias",
        icon_2: "Turismo / Privado",
        icon_3: "Personal / MICE",
        icon_4: "Autobús Escolar",
        about_heading: "BUS : Servicio Integral de Alquiler de Autobuses VIP",
        about_desc: "Su socio de transporte de confianza para empresas, agencias de viajes y grupos privados en Tailandia. Conductores profesionales, puntuales y autobuses VIP certificados para su máxima comodidad y seguridad.",
        srv_sec_title: "Nuestros Servicios",
        rev_sec_title: "Opiniones de Clientes",
        cli_sec_title: "Nuestros Clientes",
        quote_btn: "Solicitar Cotización",
        chat_title: "Ventas BUS",
        chat_status: "Respuesta inmediata",
        srv_btn: "Solicitar cotización"
    },
    ar: {
        nav_1: "حافلات السياحة والوكالات",
        nav_2: "جولات خاصة وسياحية",
        nav_3: "نقل الموظفين والمؤتمرات",
        nav_4: "حافلات المدارس",
        nav_5: "آراء العملاء",
        nav_6: "اتصل بنا",
        hero_sub: "خدمة تأجير حافلات VIP متكاملة",
        icon_1: "السياحة والوكالات",
        icon_2: "جولات خاصة",
        icon_3: "نقل الموظفين",
        icon_4: "حافلات المدارس",
        about_heading: "BUS : خدمة تأجير حافلات VIP متكاملة",
        about_desc: "شريك النقل الموثوق للشركات ووكالات السفر والمجموعات الخاصة في تايلاند. سائقون محترفون وملتزمون بالمواعيد مع حافلات VIP معتمدة بأعلى معايير السلامة لراحتكم.",
        srv_sec_title: "خدمات تأجير الحافلات",
        rev_sec_title: "آراء وتقييمات العملاء",
        cli_sec_title: "عملاؤنا",
        quote_btn: "طلب عرض سعر أونلاين",
        chat_title: "تواصل مع مبيعات BUS",
        chat_status: "متاح للرد فوراً",
        srv_btn: "اطلب عرض سعر"
    },
    vi: {
        nav_1: "Xe Du Lịch & Đại Lý",
        nav_2: "Tham Quan & Nhóm Riêng",
        nav_3: "Đưa Đón Nhân Viên",
        nav_4: "Xe Đưa Đón Học Sinh",
        nav_5: "Đánh Giá & Khách Hàng",
        nav_6: "Liên Hệ",
        hero_sub: "Dịch Vụ Cho Thuê Xe Buýt VIP Trọn Gói",
        icon_1: "Du Lịch & Đại Lý",
        icon_2: "Tham Quan / Riêng Tư",
        icon_3: "Nhân Viên / Hội Nghị",
        icon_4: "Xe Học Sinh",
        about_heading: "BUS : Dịch Vụ Cho Thuê Xe Buýt VIP Trọn Gói",
        about_desc: "Đối tác vận chuyển đáng tin cậy cho doanh nghiệp, công ty lữ hành và các đoàn khách riêng tại Thái Lan. Đội ngũ tài xế chuyên nghiệp, đúng giờ cùng dàn xe VIP đạt chuẩn an toàn quốc tế.",
        srv_sec_title: "Dịch Vụ Cho Thuê Xe Buýt",
        rev_sec_title: "Đánh Giá Từ Khách Hàng",
        cli_sec_title: "Khách Hàng Của Chúng Tôi",
        quote_btn: "Yêu Cầu Báo Giá Online",
        chat_title: "Liên Hệ Kinh Doanh BUS",
        chat_status: "Sẵn sàng phản hồi ngay",
        srv_btn: "Yêu cầu báo giá"
    }
};

const pageTitles = {
    th: 'BUS - บริการให้เช่ารถบัสโดยสารครบวงจร',
    en: 'BUS - Complete VIP Bus Rental Service',
    zh: 'BUS - 一站式VIP巴士租赁服务',
    ja: 'BUS - 総合VIPバスレンタルサービス',
    ru: 'BUS - Полный сервис аренды VIP-автобусов',
    ko: 'BUS - 종합 VIP 버스 대여 서비스',
    es: 'BUS - Servicio Integral de Alquiler de Autobuses VIP',
    ar: 'BUS - خدمة تأجير حافلات VIP متكاملة',
    vi: 'BUS - Dịch Vụ Cho Thuê Xe Buýt VIP Trọn Gói'
};

Object.keys(i18nData).forEach(l => { i18nData[l].footer_company = l === 'th' ? 'บริษัท จ๊อบอะนะ จำกัด' : 'JOB ANA CO., LTD.'; i18nData[l].footer_tax = l === 'th' ? 'เลขประจำตัวผู้เสียภาษี 0105556100097' : 'Tax ID No. : 0105556100097'; });

function changeLanguage(lang) {
    if (!i18nData[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = pageTitles[lang] || pageTitles.en;

    const desktopSelect = document.getElementById('lang-select');
    const mobileSelect = document.getElementById('lang-select-mobile');
    if (desktopSelect) desktopSelect.value = lang;
    if (mobileSelect) mobileSelect.value = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18nData[lang][key]) {
            el.textContent = i18nData[lang][key];
        }
    });
}
