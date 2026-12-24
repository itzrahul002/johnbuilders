/* ===== John Builders – site script ===== */

/* ---------- SETTINGS: change these if needed ---------- */
const CONFIG = {
  whatsapp: "919489915823",                 // WhatsApp number (country code, no +)
  email: "ajhonjoseph75@gmail.com",     // shown on the Email card (enquiries are sent via private/mail-config.php)
};
/* ------------------------------------------------------ */

const I18N = {
  en: {
    verse: "You shall be blessed; I will build you a lasting home.",
    nav_home: "Home", nav_about: "About", nav_services: "Services", nav_gallery: "Gallery", nav_hours: "Timings", nav_contact: "Contact",
    hero_badge: "House, Office & Shop Builders",
    sl1_title: "Building Spaces for Life and Business",
    sl1_sub: "Strong, beautiful houses designed around your family – built on time, with quality materials, at a fair price.",
    sl2_badge: "Labour & Turnkey Contracts",
    sl2_title: "From foundation to finishing",
    sl2_sub: "Houses, offices and shops – choose a labour contract or a full turnkey contract. Our skilled team handles every stage.",
    sl3_badge: "Plan & Estimate",
    sl3_title: "Plan with us, get a clear estimate",
    sl3_sub: "Share your plot details and requirements. We will discuss your plan and give you a clear estimate.",
    btn_whatsapp: "WhatsApp Us", btn_call: "Call Now", btn_quote: "Request an Estimate", btn_contact: "Contact Us", btn_services: "Our Services",
    w_tag_res: "Residential", w_tag_turnkey: "Turnkey Project", w_tag_struct: "Structural Work", w_tag_labour: "Labour Contract", w_tag_reno: "Finishing & Renovation",
    w1_t: "Modern Residence", w1_d: "Two-storey house with large windows and an open living area.",
    w2_t: "Family Home with Balcony", w2_d: "Spacious home with a front balcony and landscaped garden.",
    w3_t: "Contemporary Villa", w3_d: "Villa-style homes built on a full turnkey contract, from foundation to final finish.",
    w4_t: "Strong Steel & Concrete Work", w4_d: "Careful reinforcement and slab work for a building that lasts.",
    w5_t: "Skilled Team & Site Supervision", w5_d: "Skilled workmanship and site supervision for your building plan.",
    hl_heading: "What we build across Tamil Nadu",
    lnk_services: "View our construction services", lnk_process: "See how we work",
    svc_sub: "From new house construction to shops, offices and renovations – choose a labour contract or a full turnkey contract.",
    gal_sub: "Houses, villas, structural work, site supervision and finishing – handled by one team.",
    gal_note: "Photos shown are representative examples of each type of work.",
    rw_eyebrow: "Our Recent Works", rw_title: "Real projects built by John Builders",
    rw_sub: "Photos from our own construction sites – from foundation to handover.",
    rw1: "Stone foundation & basement", rw2: "Brickwork & staircase", rw3: "Roof concrete work",
    rw4: "Front wall plastering", rw5: "Plastering completed", rw6: "New house handed over", rw7: "Interior tiles & granite",
    w6_t: "Interior Finishing", w6_d: "Neat plastering, flooring and painting, ready to move in.",
    hl1_t: "Houses", hl1_d: "Custom homes built to last",
    hl2_t: "Offices", hl2_d: "Modern, practical workspaces",
    hl3_t: "Shops", hl3_d: "Commercial spaces for business",
    hl4_t: "On Time", hl4_d: "Handed over as promised",
    about_eyebrow: "About Us",
    about_title: "Builders in Sathankulam, serving all of Tamil Nadu",
    about_p1: "John Builders is a construction business based in Sathankulam, promoted by A. John, serving clients across Tamil Nadu. We build durable houses, modern offices and commercial shops to suit each client's needs.",
    about_p2: "You can choose a labour contract or a full (turnkey) contract. Either way, we aim to complete the work on time, use quality materials and keep prices competitive. Customer satisfaction is our first priority.",
    st1_v: "2", st1_l: "Contract types", st2_v: "Premium", st2_l: "Quality materials", st3_v: "6", st3_l: "Days a week",
    svc_eyebrow: "Our Services", svc_title: "Construction services across Tamil Nadu",
    s1_t: "Residential Construction", s1_d: "Custom homes designed and built with a focus on strength, durability and style.",
    s2_t: "Commercial Construction", s2_d: "Shops and office spaces planned and built to suit your business.",
    s3_t: "Turnkey (Full) Contract", s3_d: "End-to-end work from foundation to finishing. You get the keys, we handle everything.",
    s4_t: "Labour Contract", s4_d: "Skilled workmanship and site supervision for your building plan and materials.",
    s5_t: "Renovation & Extension", s5_d: "Structural repairs, upgrades and additional floor construction.",
    s6_t: "Planning to build?", s6_d: "Tell us about your project and request an estimate.",
    pr_eyebrow: "How We Work", pr_title: "Simple steps to your new building",
    p1_t: "Talk to us", p1_d: "Call or WhatsApp to share your needs.",
    p2_t: "Plan & estimate", p2_d: "We discuss your plan and give a clear price.",
    p3_t: "Construction", p3_d: "Quality work with regular updates.",
    p4_t: "Handover", p4_d: "Completed on time, ready to move in.",
    gal_eyebrow: "Gallery", gal_title: "Types of construction work we do",
    hr_eyebrow: "Working Hours", hr_title: "When you can reach us",
    d_mon: "Monday", d_tue: "Tuesday", d_wed: "Wednesday", d_thu: "Thursday", d_fri: "Friday", d_sat: "Saturday", d_sun: "Sunday",
    closed: "Closed", lunch: "Lunch break: 1:00 PM – 2:00 PM",
    st_open: "Open now", st_closed: "Closed now", st_lunch: "Lunch break – back at 2:00 PM",
    ct_eyebrow: "Contact Us", ct_title: "Let's build your dream together",
    ct_sub: "Send your enquiry by WhatsApp or email – we reply quickly.",
    ci_phone: "Phone", ci_email: "Email", ci_addr: "Address",
    address: "2/230, Opposite Court, Thavasiyapuram, Sathankulam",
    f_title: "Send an Enquiry", f_name: "Your Name *", f_phone: "Phone Number *", f_place: "Location / Place",
    f_service: "Service Needed", f_msg: "Message", f_msg_ph: "Plot size, budget, timeline...",
    o_house: "New House", o_comm: "Shop / Office", o_turnkey: "Turnkey (Full) Contract", o_labour: "Labour Contract", o_reno: "Renovation / Extension", o_other: "Other",
    f_send_wa: "Send via WhatsApp", f_send_mail: "Send via Email",
    err_name: "Please enter your name.", err_phone: "Please enter a valid phone number (10 digits).",
    mail_sending: "Sending…", mail_ok: "Thank you! Your enquiry has been sent. We will call you soon.",
    mail_rate: "Too many messages from this connection. Please call or WhatsApp us.",
    mail_fail: "Sorry, the message could not be sent. Opening your email app instead…",
    msg_head: "New enquiry from website", msg_name: "Name", msg_phone: "Phone", msg_place: "Place", msg_service: "Service", msg_msg: "Message",
    wa_default: "Hello John Builders, I would like to know more about your construction services.",
    footer_txt: "Houses, offices & shops – labour contract and full contract.",
    rights: "All rights reserved.",
  },
  ta: {
    verse: "நீ ஆசீர்வாதமாய் இருப்பாய்; உனக்கு நிலையான வீட்டை கட்டுவேன்.",
    nav_home: "முகப்பு", nav_about: "எங்களைப் பற்றி", nav_services: "சேவைகள்", nav_gallery: "படங்கள்", nav_hours: "நேரம்", nav_contact: "தொடர்புக்கு",
    hero_badge: "வீடு, அலுவலகம் & கடை கட்டுமானம்",
    sl1_title: "வாழ்க்கைக்கும் தொழிலுக்கும் ஏற்ற இடங்களை உருவாக்குகிறோம்.",
    sl1_sub: "உங்கள் குடும்பத்திற்கேற்ற உறுதியான, அழகான வீடுகள் – குறித்த நேரத்தில், தரமான பொருட்களுடன், நியாயமான விலையில்.",
    sl2_badge: "லேபர் & மொத்த கான்ட்ராக்ட்",
    sl2_title: "அஸ்திவாரம் முதல் இறுதி வேலை வரை",
    sl2_sub: "வீடுகள், அலுவலகங்கள் மற்றும் கடைகள் லேபர் கான்ட்ராக்டாகவும், மொத்த கான்ட்ராக்டாகவும் கட்டி தரப்படும். ஒவ்வொரு கட்டத்தையும் எங்கள் திறமையான குழு கவனிக்கும்.",
    sl3_badge: "திட்டம் & மதிப்பீடு",
    sl3_title: "எங்களுடன் திட்டமிடுங்கள், தெளிவான மதிப்பீடு பெறுங்கள்",
    sl3_sub: "உங்கள் மனை விவரங்களையும் தேவைகளையும் பகிருங்கள். உங்கள் திட்டத்தைப் பற்றி பேசி தெளிவான மதிப்பீடு தருகிறோம்.",
    btn_whatsapp: "வாட்ஸ்அப்", btn_call: "அழைக்க", btn_quote: "மதிப்பீடு கேட்க", btn_contact: "தொடர்பு கொள்ள", btn_services: "எங்கள் சேவைகள்",
    w_tag_res: "வீடு", w_tag_turnkey: "மொத்த கான்ட்ராக்ட்", w_tag_struct: "கட்டமைப்பு வேலை", w_tag_labour: "லேபர் கான்ட்ராக்ட்", w_tag_reno: "இறுதி வேலை & புதுப்பித்தல்",
    w1_t: "நவீன வீடு", w1_d: "பெரிய ஜன்னல்கள் மற்றும் திறந்த வரவேற்பறையுடன் இரண்டு மாடி வீடு.",
    w2_t: "பால்கனியுடன் குடும்ப இல்லம்", w2_d: "முன் பால்கனி மற்றும் தோட்டத்துடன் விசாலமான வீடு.",
    w3_t: "சமகால வில்லா", w3_d: "மொத்த கான்ட்ராக்டில் அஸ்திவாரம் முதல் இறுதி வேலை வரை கட்டப்படும் வில்லா வகை வீடுகள்.",
    w4_t: "உறுதியான கம்பி & கான்கிரீட் வேலை", w4_d: "நீடித்து நிற்கும் கட்டிடத்திற்கு கவனமான கம்பி கட்டுதல் மற்றும் தளம் போடுதல்.",
    w5_t: "திறமையான குழு & மேற்பார்வை", w5_d: "உங்கள் கட்டிட வரைபடத்திற்கு திறமையான வேலைப்பாடு மற்றும் இட மேற்பார்வை.",
    hl_heading: "தமிழ்நாடு முழுவதும் நாங்கள் கட்டுபவை",
    lnk_services: "எங்கள் கட்டுமான சேவைகளைப் பார்க்க", lnk_process: "நாங்கள் வேலை செய்யும் முறை",
    svc_sub: "புதிய வீடு முதல் கடைகள், அலுவலகங்கள் மற்றும் புதுப்பித்தல் வரை – லேபர் கான்ட்ராக்ட் அல்லது மொத்த கான்ட்ராக்டை தேர்ந்தெடுங்கள்.",
    gal_sub: "வீடுகள், வில்லாக்கள், கட்டமைப்பு வேலை, மேற்பார்வை மற்றும் இறுதி வேலை – ஒரே குழுவால்.",
    gal_note: "காட்டப்பட்டுள்ள படங்கள் ஒவ்வொரு வேலை வகைக்கான மாதிரிகள் மட்டுமே.",
    rw_eyebrow: "எங்கள் சமீபத்திய பணிகள்", rw_title: "ஜான் பில்டர்ஸ் கட்டிய உண்மையான திட்டங்கள்",
    rw_sub: "எங்கள் சொந்த கட்டுமான தளங்களின் படங்கள் – அஸ்திவாரம் முதல் ஒப்படைப்பு வரை.",
    rw1: "கல் அஸ்திவாரம் & பேஸ்மென்ட்", rw2: "செங்கல் சுவர் & படிக்கட்டு", rw3: "மேல்தள கான்கிரீட் வேலை",
    rw4: "முன்பக்க சுவர் பூச்சு", rw5: "பூச்சு வேலை நிறைவு", rw6: "புதிய வீடு ஒப்படைப்பு", rw7: "உள் டைல்ஸ் & கிரானைட்",
    w6_t: "உள் அலங்கார வேலை", w6_d: "நேர்த்தியான பூச்சு, தரை மற்றும் பெயிண்டிங் – உடனே குடியேறலாம்.",
    hl1_t: "வீடுகள்", hl1_d: "நீடித்து நிற்கும் வீடுகள்",
    hl2_t: "அலுவலகங்கள்", hl2_d: "நவீன அலுவலக கட்டிடங்கள்",
    hl3_t: "கடைகள்", hl3_d: "வணிகத்திற்கான கட்டிடங்கள்",
    hl4_t: "சரியான நேரம்", hl4_d: "சொன்ன நேரத்தில் ஒப்படைப்பு",
    about_eyebrow: "எங்களைப் பற்றி",
    about_title: "சாத்தான்குளம் பில்டர்ஸ் – தமிழ்நாடு முழுவதும் சேவை",
    about_p1: "ஜான் பில்டர்ஸ், சாத்தான்குளத்தை தளமாகக் கொண்டு திரு. A. ஜான் அவர்களால் நடத்தப்படும் கட்டுமான நிறுவனம். தமிழ்நாடு முழுவதும் உள்ள வாடிக்கையாளர்களின் தேவைக்கேற்ப உறுதியான வீடுகள், நவீன அலுவலகங்கள் மற்றும் வணிகக் கடைகளை கட்டித் தருகிறோம்.",
    about_p2: "லேபர் கான்ட்ராக்ட் அல்லது மொத்த கான்ட்ராக்ட் – எதை தேர்ந்தெடுத்தாலும், குறித்த நேரத்தில், தரமான பொருட்களைக் கொண்டு, போட்டி விலையில் வேலையை முடிக்க முயல்கிறோம். வாடிக்கையாளர் திருப்தியே எங்கள் முதல் நோக்கம்.",
    st1_v: "2", st1_l: "கான்ட்ராக்ட் வகைகள்", st2_v: "உயர்", st2_l: "தரமான பொருட்கள்", st3_v: "6", st3_l: "நாட்கள் / வாரம்",
    svc_eyebrow: "எங்கள் சேவைகள்", svc_title: "தமிழ்நாடு முழுவதும் கட்டுமான சேவைகள்",
    s1_t: "வீடு கட்டுமானம்", s1_d: "உறுதி, நீடிப்பு மற்றும் அழகுடன் உங்கள் விருப்பப்படி வீடுகள்.",
    s2_t: "வணிக கட்டுமானம்", s2_d: "உங்கள் தொழிலுக்கு ஏற்ற கடைகள் மற்றும் அலுவலகங்கள்.",
    s3_t: "மொத்த கான்ட்ராக்ட்", s3_d: "அஸ்திவாரம் முதல் இறுதி வேலை வரை அனைத்தும் நாங்களே. நீங்கள் சாவியை மட்டும் பெற்றுக்கொள்ளுங்கள்.",
    s4_t: "லேபர் கான்ட்ராக்ட்", s4_d: "உங்கள் வரைபடம் மற்றும் பொருட்களுக்கு திறமையான வேலையாட்கள் மற்றும் மேற்பார்வை.",
    s5_t: "புதுப்பித்தல் & மாடி கட்டுதல்", s5_d: "பழுது நீக்கம், மேம்பாடு மற்றும் கூடுதல் மாடி கட்டுமானம்.",
    s6_t: "கட்ட திட்டமிடுகிறீர்களா?", s6_d: "உங்கள் திட்டத்தை சொல்லுங்கள் – மதிப்பீடு கேளுங்கள்.",
    pr_eyebrow: "எங்கள் செயல்முறை", pr_title: "உங்கள் புதிய கட்டிடத்திற்கு எளிய படிகள்",
    p1_t: "எங்களிடம் பேசுங்கள்", p1_d: "அழைத்தோ வாட்ஸ்அப்பிலோ உங்கள் தேவையைச் சொல்லுங்கள்.",
    p2_t: "திட்டம் & மதிப்பீடு", p2_d: "உங்கள் திட்டத்தைப் பற்றி பேசி தெளிவான விலை தருகிறோம்.",
    p3_t: "கட்டுமானம்", p3_d: "தரமான வேலை, தொடர்ச்சியான தகவல்.",
    p4_t: "ஒப்படைப்பு", p4_d: "குறித்த நேரத்தில் முடித்து ஒப்படைப்பு.",
    gal_eyebrow: "படங்கள்", gal_title: "நாங்கள் செய்யும் கட்டுமான வேலைகள்",
    hr_eyebrow: "வேலை நேரம்", hr_title: "எங்களை தொடர்பு கொள்ளும் நேரம்",
    d_mon: "திங்கள்", d_tue: "செவ்வாய்", d_wed: "புதன்", d_thu: "வியாழன்", d_fri: "வெள்ளி", d_sat: "சனி", d_sun: "ஞாயிறு",
    closed: "விடுமுறை", lunch: "மதிய இடைவேளை: 1:00 – 2:00 மணி",
    st_open: "இப்போது திறந்துள்ளது", st_closed: "இப்போது மூடப்பட்டுள்ளது", st_lunch: "மதிய இடைவேளை – 2:00 மணிக்கு திறக்கும்",
    ct_eyebrow: "தொடர்புக்கு", ct_title: "உங்கள் கனவு இல்லத்தை சேர்ந்து கட்டுவோம்",
    ct_sub: "வாட்ஸ்அப் அல்லது மின்னஞ்சல் மூலம் உங்கள் விசாரணையை அனுப்புங்கள் – விரைவில் பதில் தருவோம்.",
    ci_phone: "தொலைபேசி", ci_email: "மின்னஞ்சல்", ci_addr: "முகவரி",
    address: "2/230, நீதிமன்றம் எதிரில், தவசியாபுரம், சாத்தான்குளம்",
    f_title: "விசாரணை அனுப்ப", f_name: "உங்கள் பெயர் *", f_phone: "தொலைபேசி எண் *", f_place: "ஊர் / இடம்",
    f_service: "தேவையான சேவை", f_msg: "செய்தி", f_msg_ph: "மனை அளவு, பட்ஜெட், காலம்...",
    o_house: "புதிய வீடு", o_comm: "கடை / அலுவலகம்", o_turnkey: "மொத்த கான்ட்ராக்ட்", o_labour: "லேபர் கான்ட்ராக்ட்", o_reno: "புதுப்பித்தல் / மாடி", o_other: "மற்றவை",
    f_send_wa: "வாட்ஸ்அப்பில் அனுப்ப", f_send_mail: "மின்னஞ்சலில் அனுப்ப",
    err_name: "உங்கள் பெயரை உள்ளிடவும்.", err_phone: "சரியான தொலைபேசி எண்ணை (10 இலக்கம்) உள்ளிடவும்.",
    mail_sending: "அனுப்பப்படுகிறது…", mail_ok: "நன்றி! உங்கள் விசாரணை அனுப்பப்பட்டது. விரைவில் உங்களை அழைப்போம்.",
    mail_rate: "இந்த இணைப்பிலிருந்து அதிக செய்திகள் வந்துள்ளன. தயவுசெய்து அழைக்கவும் அல்லது வாட்ஸ்அப் செய்யவும்.",
    mail_fail: "மன்னிக்கவும், செய்தி அனுப்ப முடியவில்லை. உங்கள் மின்னஞ்சல் செயலி திறக்கப்படுகிறது…",
    msg_head: "இணையதளத்திலிருந்து புதிய விசாரணை", msg_name: "பெயர்", msg_phone: "தொலைபேசி", msg_place: "ஊர்", msg_service: "சேவை", msg_msg: "செய்தி",
    wa_default: "வணக்கம் ஜான் பில்டர்ஸ், உங்கள் கட்டுமான சேவைகள் பற்றி அறிய விரும்புகிறேன்.",
    footer_txt: "வீடுகள், அலுவலகங்கள் & கடைகள் – லேபர் மற்றும் மொத்த கான்ட்ராக்ட்.",
    rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  },
};

let lang = localStorage.getItem("jb_lang") || "en";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

function applyLang(l) {
  lang = I18N[l] ? l : "en";
  localStorage.setItem("jb_lang", lang);
  document.documentElement.lang = lang;
  document.body.classList.toggle("lang-ta", lang === "ta");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  // Quick WhatsApp buttons carry a greeting in the chosen language
  const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t("wa_default"))}`;
  document.querySelectorAll("[data-wa-hero]").forEach((a) => (a.href = waUrl));
  updateStatus();
}

document.querySelectorAll(".lang-switch button").forEach((b) =>
  b.addEventListener("click", () => applyLang(b.dataset.lang))
);

/* ---------- Email link ---------- */
const emailLink = document.getElementById("emailLink");
document.getElementById("emailText").textContent = CONFIG.email;
emailLink.href = `mailto:${CONFIG.email}`;

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Header shadow, back-to-top, active nav ---------- */
const header = document.getElementById("header");
const toTop = document.getElementById("toTop");
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...nav.querySelectorAll("a")];
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 10);
  toTop.classList.toggle("show", y > 600);
  let current = sections[0].id;
  for (const s of sections) if (s.offsetTop - 120 <= y) current = s.id;
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
}
window.addEventListener("scroll", onScroll, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Gallery lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
const lbCap = lb.querySelector(".lb-cap");
document.querySelectorAll(".g-item").forEach((g) =>
  g.addEventListener("click", () => {
    const title = g.closest(".work-card, .rw-item")?.querySelector("h3");
    lbImg.src = g.dataset.full;
    lbImg.alt = g.querySelector("img").alt;
    lbCap.textContent = title ? title.textContent : "";
    lb.hidden = false;
  })
);

/* ---------- Our Recent Works: auto-sliding carousel ---------- */
(function initRecentWorks() {
  const track = document.querySelector(".rw-track");
  if (!track) return;
  const items = [...track.children];
  const dotsBox = document.querySelector(".rw-dots");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const step = () => items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || "0");
  const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
  const pages = () => Math.max(1, items.length - perView() + 1);
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const current = () => Math.min(pages() - 1, Math.round(track.scrollLeft / step()));

  function drawDots() {
    dotsBox.innerHTML = "";
    for (let i = 0; i < pages(); i++) dotsBox.appendChild(document.createElement("span"));
    markDot();
  }
  function markDot() {
    const c = current();
    [...dotsBox.children].forEach((d, i) => d.classList.toggle("active", i === c));
  }
  function go(dir) {
    if (dir > 0 && atEnd()) track.scrollTo({ left: 0 });
    else if (dir < 0 && track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth });
    else track.scrollBy({ left: dir * step() });
  }
  document.querySelector(".rw-arrow.next").addEventListener("click", () => { go(1); restart(); });
  document.querySelector(".rw-arrow.prev").addEventListener("click", () => { go(-1); restart(); });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); restart(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); restart(); }
  });
  let raf;
  track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(markDot); }, { passive: true });
  window.addEventListener("resize", drawDots);

  // Autoplay: every 3 s; pauses on hover, focus, touch and when off-screen.
  let timer = null, paused = false, visible = false;
  const start = () => { if (!reduce && !timer && !paused && visible) timer = setInterval(() => go(1), 3000); };
  const stop = () => { clearInterval(timer); timer = null; };
  function restart() { stop(); start(); }
  const rw = document.querySelector(".rw");
  rw.addEventListener("mouseenter", () => { paused = true; stop(); });
  rw.addEventListener("mouseleave", () => { paused = false; start(); });
  rw.addEventListener("focusin", () => { paused = true; stop(); });
  rw.addEventListener("focusout", () => { paused = false; start(); });
  track.addEventListener("touchstart", () => { stop(); }, { passive: true });
  track.addEventListener("touchend", () => { setTimeout(start, 4000); }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { threshold: 0.3 }).observe(rw);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  drawDots();
})();

/* ---------- Image protection ----------
   Discourages casual saving of photos (right-click "Save image", drag-to-desktop).
   This is a deterrent only: screenshots and browser developer tools still work. */
document.addEventListener("contextmenu", (e) => {
  if (e.target instanceof HTMLImageElement) e.preventDefault();
});
document.addEventListener("dragstart", (e) => {
  if (e.target instanceof HTMLImageElement) e.preventDefault();
});

/* ---------- Hero slider ---------- */
(function initSlider() {
  const slider = document.querySelector(".slider");
  if (!slider) return;
  const slides = [...slider.querySelectorAll(".slide")];
  const dots = [...slider.querySelectorAll(".slider-dots button")];
  const bar = slider.querySelector(".slider-progress span");
  const DELAY = 6000;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0, timer = null;

  function go(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const on = i === index;
      s.classList.toggle("active", on);
      s.setAttribute("aria-hidden", !on);
      s.querySelectorAll("a,button").forEach((el) => (el.tabIndex = on ? 0 : -1));
    });
    dots.forEach((d, i) => {
      d.classList.toggle("active", i === index);
      d.setAttribute("aria-selected", i === index);
    });
    restart();
  }

  function restart() {
    clearTimeout(timer);
    bar.classList.remove("run");
    bar.style.transitionDuration = "0ms";
    if (reduceMotion || slider.dataset.paused) return;
    void bar.offsetWidth; // restart the progress bar animation
    bar.style.transitionDuration = DELAY + "ms";
    bar.classList.add("run");
    timer = setTimeout(() => go(index + 1), DELAY);
  }

  slider.querySelector(".next").addEventListener("click", () => go(index + 1));
  slider.querySelector(".prev").addEventListener("click", () => go(index - 1));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));

  // Pause while the pointer is over the slider or focus is inside it
  const pause = () => { slider.dataset.paused = "1"; restart(); };
  const resume = () => { delete slider.dataset.paused; restart(); };
  slider.addEventListener("mouseenter", pause);
  slider.addEventListener("mouseleave", resume);
  slider.addEventListener("focusin", pause);
  slider.addEventListener("focusout", resume);
  document.addEventListener("visibilitychange", () => (document.hidden ? clearTimeout(timer) : restart()));

  // Swipe on touch screens
  let startX = null;
  slider.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  slider.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    startX = null;
  });

  // Arrow keys when the slider has focus
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  });

  go(0);
})();
const closeLb = () => { lb.hidden = true; lbImg.removeAttribute("src"); };
lb.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

/* ---------- Open / closed status (India time) ---------- */
function updateStatus() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", minute: "numeric", hour12: false,
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const mins = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);

  document.querySelectorAll(".hours tr[data-day]").forEach((tr) =>
    tr.classList.toggle("today", Number(tr.dataset.day) === day)
  );

  let state = "closed";
  if (day !== 0 && mins >= 540 && mins < 1260) state = mins >= 780 && mins < 840 ? "lunch" : "open";

  const box = document.getElementById("openStatus");
  box.classList.toggle("open", state === "open");
  box.classList.toggle("closed", state !== "open");
  document.getElementById("openText").textContent = t(state === "open" ? "st_open" : state === "lunch" ? "st_lunch" : "st_closed");
}
setInterval(updateStatus, 60000);

/* ---------- Contact form: WhatsApp or Email ---------- */
const form = document.getElementById("contactForm");
const errBox = document.getElementById("formError");
let via = "whatsapp";
form.querySelectorAll("button[data-via]").forEach((b) => b.addEventListener("click", () => (via = b.dataset.via)));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = form.elements;
  const name = f.name.value.trim();
  const phone = f.phone.value.trim();
  const digits = phone.replace(/\D/g, "");
  f.name.classList.toggle("invalid", !name);
  f.phone.classList.toggle("invalid", digits.length < 10);

  if (!name) return showError(t("err_name"), f.name);
  if (digits.length < 10 || digits.length > 13) return showError(t("err_phone"), f.phone);
  errBox.hidden = true;

  const service = f.service.options[f.service.selectedIndex].text;
  const place = f.place.value.trim();
  const message = f.message.value.trim();
  const lines = [
    `${t("msg_head")} – John Builders`,
    "",
    `${t("msg_name")}: ${name}`,
    `${t("msg_phone")}: ${phone}`,
  ];
  if (place) lines.push(`${t("msg_place")}: ${place}`);
  lines.push(`${t("msg_service")}: ${service}`);
  if (message) lines.push(`${t("msg_msg")}: ${message}`);
  const text = lines.join("\n");

  if (via === "email") {
    sendMail({ name, phone, place, service, message, text });
  } else {
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
});

/* Email: sent by the server (api/send-mail: Vercel function, or send-mail.php on Apache via .htaccess; Gmail SMTP). If the server is not set up
   or fails, fall back to opening the visitor's own email app (mailto:). */
const okBox = document.getElementById("formOk");
let sending = false;
async function sendMail({ name, phone, place, service, message, text }) {
  if (sending) return;
  sending = true;
  const btn = form.querySelector('button[data-via="email"]');
  const label = btn.querySelector("span");
  const oldLabel = label.textContent;
  btn.disabled = true;
  label.textContent = t("mail_sending");
  okBox.hidden = true;
  const body = new URLSearchParams({ name, phone, place, service, message, lang: document.documentElement.lang, website: form.elements.website.value });
  let result = "fail";
  try {
    const res = await fetch("api/send-mail", { method: "POST", body, headers: { Accept: "application/json" } });
    const data = await res.json().catch(() => ({}));
    result = data.ok ? "ok" : data.error === "rate_limit" ? "rate" : "fail";
  } catch { result = "fail"; }
  btn.disabled = false;
  label.textContent = oldLabel;
  sending = false;
  if (result === "ok") {
    okBox.textContent = t("mail_ok");
    okBox.hidden = false;
    form.reset();
  } else if (result === "rate") {
    errBox.textContent = t("mail_rate");
    errBox.hidden = false;
  } else {
    errBox.textContent = t("mail_fail");
    errBox.hidden = false;
    const subject = `${t("msg_head")} – ${name}`;
    setTimeout(() => { window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`; }, 1200);
  }
}

function showError(msg, field) {
  errBox.textContent = msg;
  errBox.hidden = false;
  field.focus();
}

/* ---------- Init ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
applyLang(lang);
onScroll();
