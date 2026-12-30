export type KaywaServiceId = "hijab-hair" | "body-spa" | "halal-facial" | "wudhu-nail";

export interface KaywaService {
  id: KaywaServiceId;
  shortName: string;
  name: string;
  tagline: string;
  summary: string;
  accent: string;
  accentSoft: string;
  image: string;
  imageAlt: string;
  specs: { k: string; v: string }[];
  sensoryHeadline: [string, string];
  sensoryLine: string;
  highlights: { label: string; desc: string }[];
  hotspots: { id: string; x: number; y: number; title: string; detail: string }[];
  options: { id: string; label: string; subtitle: string; duration: string }[];
  note: string;
}

export const KAYWA_INFO = {
  name: "Kaywa Salon Muslimah",
  shortName: "kaywa.",
  locationShort: "Metland Cibitung, Cikarang Barat",
  address: "Metland Cibitung, Kec. Cikarang Barat, Kabupaten Bekasi, Jawa Barat",
  rating: "5.0",
  reviews: "675",
  whatsappDisplay: "+62 857-1018-0129",
  whatsappHref: "https://wa.me/6285710180129",
  hours: "Setiap hari • 09:00 – 20:00 WIB",
} as const;

export const KAYWA_SERVICES: KaywaService[] = [
  {
    id: "hijab-hair",
    shortName: "Hijab Hair",
    name: "Hijab Hair Care",
    tagline: "Fresh scalp. Zero hairfall worry.",
    summary:
      "Perawatan rambut khusus muslimah berhijab — mengatasi kulit kepala lembap, ketombe, dan rambut rontok dengan hair spa dingin, scalp detox, dan haircut privat.",
    accent: "#C84B78",
    accentSoft: "rgba(200, 75, 120, 0.15)",
    image: "/images/kaywa-hair.jpg",
    imageAlt: "Hijab-friendly private hair spa and scalp care at Kaywa Salon Muslimah",
    specs: [
      { k: "Privacy", v: "100% MUSLIMAH" },
      { k: "Session", v: "60–90 MIN" },
      { k: "Formula", v: "HALAL HERBAL" },
      { k: "Focus", v: "SCALP FRESH" },
    ],
    sensoryHeadline: ["Ruang Tertutup.", "Terapis Wanita."],
    sensoryLine:
      "Bebas melepas hijab dengan tenang di ruang privat khusus wanita — lengkap dengan mushola bersih di area salon.",
    highlights: [
      { label: "Anti-Lepek Scalp Detox", desc: "Membersihkan penumpukan sebum di kulit kepala yang tertutup hijab seharian." },
      { label: "100% Female Staff", desc: "Seluruh stylist dan terapis adalah wanita terlatih." },
      { label: "Mushola Nyaman", desc: "Fasilitas wudhu dan ruang sholat tersedia agar jadwal ibadah tetap terjaga." },
    ],
    hotspots: [
      { id: "kw-h1", x: 42, y: 38, title: "Cooling Scalp Therapy", detail: "Sensasi segar mint & herbal alami meredakan kulit kepala gerah akibat hijab." },
      { id: "kw-h2", x: 60, y: 52, title: "Anti-Hairfall Tonic", detail: "Nutrisi akar rambut membantu mengurangi rontok saat menyisir." },
      { id: "kw-h3", x: 36, y: 66, title: "Private Styling Bay", detail: "Area tertutup dari pandangan luar sehingga aurat terjaga penuh." },
    ],
    options: [
      { id: "kw-cut", label: "Muslimah Haircut + Wash & Vitamin", subtitle: "Potongan rapi & ringan di bawah hijab", duration: "60 min" },
      { id: "kw-detox", label: "Hijab Scalp Detox & Hair Spa", subtitle: "Atasi lepek, gatal, dan rambut rontok", duration: "75 min" },
      { id: "kw-creambath", label: "Herbal Creambath + Shoulder Massage", subtitle: "Nutrisi batang rambut + pijat bahu tenang", duration: "90 min" },
    ],
    note: "100% Khusus Muslimah · Terapis Wanita · Mushola Tersedia",
  },
  {
    id: "body-spa",
    shortName: "Body Spa",
    name: "Muslimah Spa",
    tagline: "Warm spices. Peaceful stillness.",
    summary:
      "Pijat relaksasi tubuh, lulur rempah tradisional, dan totok aura di ruang spa tertutup yang harum dan menenangkan untuk memulihkan energi Anda.",
    accent: "#B34A72",
    accentSoft: "rgba(179, 74, 114, 0.15)",
    image: "/images/kaywa-spa.jpg",
    imageAlt: "Private Muslimah body spa and herbal massage at Kaywa Salon Muslimah",
    specs: [
      { k: "Duration", v: "60–120 MIN" },
      { k: "Room", v: "PRIVATE SUITE" },
      { k: "Scrub", v: "REMPAH ALAMI" },
      { k: "Rating", v: "5.0 ★ (675)" },
    ],
    sensoryHeadline: ["Jeda Tenang.", "Pulih Total."],
    sensoryLine:
      "Aroma rempah hangat dan pijatan lembut di ruang privat membantu melepas lelah aktivitas rumah maupun kantor.",
    highlights: [
      { label: "Lulur Rempah & Susu", desc: "Menghaluskan kulit kusam secara lembut dengan bahan alami." },
      { label: "Private Closed Room", desc: "Kamar perawatan tertutup sempurna dengan linen bersih diganti tiap sesi." },
      { label: "Wedang Jahe Hangat", desc: "Minuman herbal hangat setelah selesai sesi spa." },
    ],
    hotspots: [
      { id: "kw-s1", x: 44, y: 40, title: "Aromatic Spice Scrub", detail: "Butiran halus mengangkat sel kulit mati tanpa membuat kulit kering." },
      { id: "kw-s2", x: 60, y: 54, title: "Deep Shoulder Release", detail: "Fokus mengurai pegal punggung, leher, dan betis." },
      { id: "kw-s3", x: 38, y: 66, title: "Quiet Sanctuary", detail: "Pencahayaan hangat lembut untuk relaksasi mendalam." },
    ],
    options: [
      { id: "kw-msg", label: "Traditional Muslimah Massage", subtitle: "Pijat relaksasi seluruh tubuh", duration: "60 min" },
      { id: "kw-lulur", label: "Massage + Lulur Rempah", subtitle: "Pijat lengkap + lulur pencerah alami", duration: "90 min" },
      { id: "kw-royal", label: "Kaywa Complete Wellness", subtitle: "Body Spa + Hair Spa + Totok Wajah", duration: "120 min" },
    ],
    note: "Berlokasi di Metland Cibitung, Cikarang Barat",
  },
  {
    id: "halal-facial",
    shortName: "Halal Facial",
    name: "Halal Facial",
    tagline: "Pure ingredients. Serene glow.",
    summary:
      "Perawatan wajah lembut menggunakan rangkaian produk bersertifikat halal — membersihkan pori, menenangkan kemerahan, dan menjaga kelembapan kulit.",
    accent: "#E0627F",
    accentSoft: "rgba(224, 98, 127, 0.15)",
    image: "/images/kaywa-facial.jpg",
    imageAlt: "Halal facial skincare treatment at Kaywa Salon Muslimah",
    specs: [
      { k: "Formula", v: "HALAL & SAFE" },
      { k: "Session", v: "60–90 MIN" },
      { k: "Touch", v: "TOTOK WAJAH" },
      { k: "Skin", v: "ALL TYPES" },
    ],
    sensoryHeadline: ["Halal & Lembut.", "Cerah Alami."],
    sensoryLine:
      "Setiap tahapan facial menggunakan bahan ramah kulit sensitif dan halal, dipadukan pijat totok wajah menenangkan.",
    highlights: [
      { label: "Halal Skincare Line", desc: "Aman bagi ibu hamil, menyusui, dan kulit sensitif." },
      { label: "Totok Wajah Relaksasi", desc: "Mengendurkan otot wajah sehingga tampak lebih segar." },
      { label: "Hygienic Extraction", desc: "Pembersihan komedo lembut dengan alat steril." },
    ],
    hotspots: [
      { id: "kw-f1", x: 46, y: 38, title: "Gentle Halal Cleanser", detail: "Membersihkan debu & sunscreen tanpa mengikis skin barrier." },
      { id: "kw-f2", x: 60, y: 52, title: "Acupressure Totok", detail: "Titik pijat wajah meredakan rasa lelah di sekitar mata dan dahi." },
      { id: "kw-f3", x: 38, y: 64, title: "Hydrating Botanical Mask", detail: "Masker dingin melembapkan kulit hingga terasa kenyal." },
    ],
    options: [
      { id: "kw-fac-basic", label: "Halal Deep Cleanse Facial", subtitle: "Pembersihan pori + masker penenang", duration: "60 min" },
      { id: "kw-fac-totok", label: "Totok Wajah + Glow Mask", subtitle: "Relaksasi wajah & kesegaran instan", duration: "60 min" },
      { id: "kw-fac-bright", label: "Halal Brightening Facial", subtitle: "Perawatan lengkap untuk kulit kusam", duration: "90 min" },
    ],
    note: "Menggunakan rangkaian perawatan bersertifikat halal",
  },
  {
    id: "wudhu-nail",
    shortName: "Wudhu Care",
    name: "Wudhu & Nail",
    tagline: "Clean cuticles. Wudhu-friendly.",
    summary:
      "Perawatan manicure, pedicure, foot spa, dan henna kuku yang menembus air wudhu — tampil rapi dan terawat tanpa khawatir menghalangi ibadah.",
    accent: "#9E3E68",
    accentSoft: "rgba(158, 62, 104, 0.15)",
    image: "/images/kaywa-nail.jpg",
    imageAlt: "Clean wudhu-friendly manicure and henna nail care at Kaywa Salon Muslimah",
    specs: [
      { k: "Wudhu", v: "WATER PERMEABLE" },
      { k: "Session", v: "45–90 MIN" },
      { k: "Option", v: "NATURAL HENNA" },
      { k: "Care", v: "MANI & PEDI" },
    ],
    sensoryHeadline: ["Rapi & Bersih.", "Sah Berwudhu."],
    sensoryLine:
      "Kuku tangan dan kaki terawat rapi dengan opsi buffing kilau alami atau henna kuku yang ramah wudhu.",
    highlights: [
      { label: "Natural Buff Shine", desc: "Kilau kuku sehat alami tanpa lapisan cat penghalang air." },
      { label: "Breathable Henna", desc: "Pilihan warna henna kuku elegan yang meresap alami." },
      { label: "Relaxing Foot Spa", desc: "Rendam kaki garam hangat dan scrub tumit lembut." },
    ],
    hotspots: [
      { id: "kw-n1", x: 44, y: 42, title: "Clean Cuticle Trim", detail: "Perapian kutikula lembut dengan instrumen steril." },
      { id: "kw-n2", x: 60, y: 52, title: "Wudhu-Safe Henna", detail: "Warna natural rapi yang tetap menyerap air wudhu." },
      { id: "kw-n3", x: 38, y: 66, title: "Warm Foot Soak", detail: "Menyegarkan telapak kaki setelah beraktivitas." },
    ],
    options: [
      { id: "kw-mani", label: "Wudhu-Friendly Manicure + Buff", subtitle: "Perapian kuku & kilau sehat alami", duration: "45 min" },
      { id: "kw-henna", label: "Manicure + Natural Nail Henna", subtitle: "Rapi dengan warna henna halal", duration: "60 min" },
      { id: "kw-foot", label: "Complete Mani-Pedi + Foot Spa", subtitle: "Perawatan menyeluruh tangan & kaki", duration: "90 min" },
    ],
    note: "Tersedia opsi buffing alami & henna ramah wudhu",
  },
];
