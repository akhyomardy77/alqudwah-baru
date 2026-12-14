export type ProgramCategory = 'Semua' | 'Harian' | 'Mingguan' | 'Bulanan' | 'Event' | 'Tahunan' | 'Lainnya';

export interface ProgramItem {
  id: string;
  title: string;
  category: Exclude<ProgramCategory, 'Semua'>;
  schedule: string;
  summary: string;
  mentorCount: number;
  imageWebp: string;
  imageFallback: string;
  featured?: boolean;
}

export interface UpdateItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  category: 'Rilis' | 'Kegiatan' | 'Pengumuman' | 'Prestasi';
  dateLabel: string;
  createdAt: string;
  imageWebp: string;
  imageFallback: string;
}

export interface MemberProfile {
  id: string;
  name: string;
  role: string;
  division: string;
  year: string;
  type: 'anggota' | 'pengurus';
  initials: string;
  accentHex: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: 'T-Shirt' | 'Edisi Khusus' | 'Aksesori';
  price: number;
  originalPrice?: number;
  badge?: string;
  rating: number;
  soldLabel: string;
  imageWebp: string;
  imageFallback: string;
  sizes: string[];
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export const INITIAL_UPDATES: UpdateItem[] = [
  {
    id: 'upd-2026-01',
    title: 'Website Resmi Alqudwah Generasi Baru Telah Rilis',
    summary:
      'Transformasi digital portal ALQUDWAH dengan navigasi instan, dukungan mode gelap, cache offline PWA, dan sistem notifikasi real-time.',
    detail:
      'Sebagai bagian dari ikhtiar dakwah dan pendidikan Ahlul Qurra Darullughah Waddawah, portal resmi Alqudwah kini hadir dengan performa aset yang dioptimalkan, keamanan data anggota yang ketat, serta kanal informasi langsung untuk santri, wali, dan masyarakat.',
    category: 'Rilis',
    dateLabel: '10 Des 2026',
    createdAt: '2026-12-10T08:00:00.000Z',
    imageWebp: '/optimized/update_milestone_1796168653659.webp',
    imageFallback: '/src/assets/images/update_milestone_1796168653659.jpg',
  },
  {
    id: 'upd-2026-02',
    title: 'Wisuda & Tasmi Kubro Juz 30 dan Tilawah Bersanad',
    summary:
      'Sebanyak 42 anggota menyelesaikan setoran hafalan dan tahsin bersanad di Aula Utama Dalwa, Bangil.',
    detail:
      'Kegiatan Tasmi Kubro dipimpin langsung oleh dewan pembina Ahlul Qurra dengan penilaian makhraj, tajwid, dan kelancaran hafalan di hadapan asatidz dan wali santri.',
    category: 'Prestasi',
    dateLabel: '24 Nov 2026',
    createdAt: '2026-11-24T09:30:00.000Z',
    imageWebp: '/optimized/program_tahfidz_1796168652016.webp',
    imageFallback: '/src/assets/images/program_tahfidz_1796168652016.jpg',
  },
  {
    id: 'upd-2026-03',
    title: 'Pembukaan Pelatihan Qiraat Sab’ah Periode Semester Genap',
    summary:
      'Kurikulum pembinaan lanjutan bagi santri tingkat menengah untuk mendalami riwayat qiraat mutawatirah.',
    detail:
      'Program ini dilaksanakan setiap pekan bersama pembina bersanad untuk menjaga kemurnian bacaan Al-Qur’an di lingkungan pesantren.',
    category: 'Kegiatan',
    dateLabel: '08 Nov 2026',
    createdAt: '2026-11-08T13:00:00.000Z',
    imageWebp: '/optimized/program_kajian_1796168651638.webp',
    imageFallback: '/src/assets/images/program_kajian_1796168651638.jpg',
  },
  {
    id: 'upd-2026-04',
    title: 'Musyawarah Kerja Pengurus Alqudwah Masa Bakti 2026',
    summary:
      'Penetapan agenda pembinaan tahunan, publikasi karya ilmiah santri, dan penguatan jaringan alumni.',
    detail:
      'Musyawarah kerja merumuskan empat pilar program: Tahfidz & Tahsin, Kajian Keilmuan, Sosial Kemasyarakatan, serta Media & Publikasi Dakwah.',
    category: 'Pengumuman',
    dateLabel: '18 Okt 2026',
    createdAt: '2026-10-18T10:00:00.000Z',
    imageWebp: '/optimized/hero_alqudwah_santri_1796168651198.webp',
    imageFallback: '/src/assets/images/hero_alqudwah_santri_1796168651198.jpg',
  },
];

export const PROGRAMS_DATA: ProgramItem[] = [
  {
    id: 'prog-harian',
    title: 'Halaqah Tahfidz & Murojaah Harian',
    category: 'Harian',
    schedule: 'Setiap Hari · Ba’da Subuh & Ashar',
    summary:
      'Setoran hafalan Al-Qur’an terstruktur bersama 12 pembina bersanad untuk menjaga ketepatan makhraj dan kekuatan hafalan.',
    mentorCount: 12,
    imageWebp: '/optimized/program_tahfidz_1796168652016.webp',
    imageFallback: '/src/assets/images/program_tahfidz_1796168652016.jpg',
    featured: true,
  },
  {
    id: 'prog-mingguan',
    title: 'Kajian Tajwid, Nagham & Qiraat Mingguan',
    category: 'Mingguan',
    schedule: 'Setiap Kamis Malam · 20:00 WIB',
    summary:
      'Pendalaman kaidah tajwid Matan Jazariyah, seni baca Al-Qur’an (nagham), serta pengenalan qiraat mutawatirah.',
    mentorCount: 4,
    imageWebp: '/optimized/program_kajian_1796168651638.webp',
    imageFallback: '/src/assets/images/program_kajian_1796168651638.jpg',
  },
  {
    id: 'prog-bulanan',
    title: 'Khataman Kubro & Evaluasi Sanad Bulanan',
    category: 'Bulanan',
    schedule: 'Ahad Akhir Bulan · 08:00 WIB',
    summary:
      'Majelis khataman 30 juz berjamaah dilanjutkan evaluasi pencapaian empat jenjang pembina dan penguatan adab Qur’ani.',
    mentorCount: 8,
    imageWebp: '/optimized/update_milestone_1796168653659.webp',
    imageFallback: '/src/assets/images/update_milestone_1796168653659.jpg',
  },
  {
    id: 'prog-event',
    title: 'Festival Musabaqah & Seminar Nasional',
    category: 'Event',
    schedule: 'Insidental · Semesteran',
    summary:
      'Ajang musabaqah tilawatil Qur’an, hifdzil Qur’an, serta seminar keislaman terbuka bagi pelajar dan masyarakat umum.',
    mentorCount: 12,
    imageWebp: '/optimized/hero_alqudwah_santri_1796168651198.webp',
    imageFallback: '/src/assets/images/hero_alqudwah_santri_1796168651198.jpg',
    featured: true,
  },
  {
    id: 'prog-tahunan',
    title: 'Haflah Takhrij & Karantina Ramadhan',
    category: 'Tahunan',
    schedule: 'Bulan Ramadhan & Akhir Tahun Ajaran',
    summary:
      'Karantina intensif penguatan hafalan selama Ramadhan dan penganugerahan syahadah sanad pada Haflah Takhrij.',
    mentorCount: 12,
    imageWebp: '/optimized/program_tahfidz_1796168652016.webp',
    imageFallback: '/src/assets/images/program_tahfidz_1796168652016.jpg',
  },
  {
    id: 'prog-lainnya',
    title: 'Pengabdian Masyarakat & Bina TPQ',
    category: 'Lainnya',
    schedule: 'Berkala · Wilayah Pasuruan & Sekitar',
    summary:
      'Pendampingan metode pengajaran Al-Qur’an bagi TPQ mitra serta bakti sosial pendidikan di masyarakat sekitar Raci.',
    mentorCount: 6,
    imageWebp: '/optimized/program_kajian_1796168651638.webp',
    imageFallback: '/src/assets/images/program_kajian_1796168651638.jpg',
  },
];

export const MEMBER_YEARS = ['2020', '2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028'];

const CURATED_MEMBERS: Record<string, Record<'anggota' | 'pengurus', Omit<MemberProfile, 'year' | 'type'>[]>> = {
  '2020': {
    anggota: [
      { id: '20-a1', name: 'Andika Pratama', role: 'Anggota Aktif', division: 'Divisi Keagamaan', initials: 'AP', accentHex: '#9a3412' },
      { id: '20-a2', name: 'Najib Al-Faruq', role: 'Anggota Aktif', division: 'Divisi Humas', initials: 'NF', accentHex: '#3c2a2a' },
      { id: '20-a3', name: 'Fikri Maulana', role: 'Anggota Senior', division: 'Divisi Seni & Tilawah', initials: 'FM', accentHex: '#78350f' },
      { id: '20-a4', name: 'Rizal Hakim', role: 'Anggota Senior', division: 'Divisi Pendidikan', initials: 'RH', accentHex: '#14532d' },
    ],
    pengurus: [
      { id: '20-p1', name: 'Ust. Abdullah', role: 'Ketua Umum 2020', division: 'Penanggung Jawab Organisasi', initials: 'UA', accentHex: '#3c2a2a' },
      { id: '20-p2', name: 'Hasan Basri', role: 'Sekretaris 2020', division: 'Administrasi & Arsip', initials: 'HB', accentHex: '#9a3412' },
      { id: '20-p3', name: 'Ahmad Dahlan', role: 'Bendahara 2020', division: 'Keuangan & Operasional', initials: 'AD', accentHex: '#78350f' },
      { id: '20-p4', name: 'Zaenal Abidin', role: 'Koordinator 2020', division: 'Pengawas Kegiatan', initials: 'ZA', accentHex: '#1e3a8a' },
    ],
  },
  '2021': {
    anggota: [
      { id: '21-a1', name: 'Jamaluddin', role: 'Anggota Utama', division: 'Divisi Logistik', initials: 'JM', accentHex: '#78350f' },
      { id: '21-a2', name: 'Syaifullah', role: 'Anggota Utama', division: 'Divisi Media & IT', initials: 'SY', accentHex: '#1e3a8a' },
      { id: '21-a3', name: 'Hamzah Rasyid', role: 'Anggota Aktif', division: 'Divisi Dokumentasi', initials: 'HR', accentHex: '#3c2a2a' },
      { id: '21-a4', name: 'Bilal Assegaf', role: 'Anggota Aktif', division: 'Divisi Kebersihan & Sarpras', initials: 'BA', accentHex: '#14532d' },
    ],
    pengurus: [
      { id: '21-p1', name: 'Ust. Mahmud', role: 'Ketua Umum 2021', division: 'Penanggung Jawab Periode', initials: 'UM', accentHex: '#3c2a2a' },
      { id: '21-p2', name: 'Fathurrahman', role: 'Wakil Ketua 2021', division: 'Pendamping Manajemen', initials: 'FR', accentHex: '#9a3412' },
      { id: '21-p3', name: 'Lukman Hakim', role: 'Sekretaris 2021', division: 'Kepala Sekretariat', initials: 'LH', accentHex: '#78350f' },
      { id: '21-p4', name: 'Mustofa Kamal', role: 'Bendahara 2021', division: 'Pengelola Anggaran', initials: 'MK', accentHex: '#14532d' },
    ],
  },
  '2026': {
    anggota: [
      { id: '26-a1', name: 'Muhammad Farhan', role: 'Anggota Berprestasi', division: 'Halaqah Tahfidz 30 Juz', initials: 'MF', accentHex: '#3c2a2a' },
      { id: '26-a2', name: 'Zaki Al-Mubarok', role: 'Anggota Aktif', division: 'Divisi Qiraat & Nagham', initials: 'ZM', accentHex: '#9a3412' },
      { id: '26-a3', name: 'Imam Syafi’i', role: 'Anggota Aktif', division: 'Divisi Kajian Kitab', initials: 'IS', accentHex: '#78350f' },
      { id: '26-a4', name: 'Naufal Ridho', role: 'Anggota Aktif', division: 'Divisi Publikasi Digital', initials: 'NR', accentHex: '#14532d' },
    ],
    pengurus: [
      { id: '26-p1', name: 'Ust. Ahmad Fauzi', role: 'Ketua Umum 2026', division: 'Dewan Pimpinan Pusat', initials: 'AF', accentHex: '#3c2a2a' },
      { id: '26-p2', name: 'Habibie Al-Qudsi', role: 'Sekretaris Umum', division: 'Tata Kelola & Arsip Publik', initials: 'HQ', accentHex: '#9a3412' },
      { id: '26-p3', name: 'Rasyid Ridha', role: 'Bendahara Umum', division: 'Transparansi Dana & Wakaf', initials: 'RR', accentHex: '#78350f' },
      { id: '26-p4', name: 'Sulaiman Al-Hafidz', role: 'Koordinator Pembinaan', division: 'Empat Jenjang Pembina', initials: 'SH', accentHex: '#1e3a8a' },
    ],
  },
};

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-01',
    name: 'Kaos Eksklusif Alqudwah Official Edition (Cream)',
    category: 'Edisi Khusus',
    price: 95000,
    originalPrice: 120000,
    badge: 'Hemat 20%',
    rating: 4.9,
    soldLabel: '150+ terjual',
    imageWebp: '/optimized/merch_tshirt_cream_1796168651993.webp',
    imageFallback: '/src/assets/images/merch_tshirt_cream_1796168651993.jpg',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'prod-02',
    name: 'T-Shirt Casual Espresso Katun Combed 24s',
    category: 'T-Shirt',
    price: 100000,
    badge: 'Terlaris',
    rating: 4.8,
    soldLabel: '320+ terjual',
    imageWebp: '/optimized/merch_tshirt_espresso_1796168652513.webp',
    imageFallback: '/src/assets/images/merch_tshirt_espresso_1796168652513.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-03',
    name: 'Kaos Harian Sand Cotton Minimalis Alqudwah',
    category: 'T-Shirt',
    price: 85000,
    rating: 4.7,
    soldLabel: '90+ terjual',
    imageWebp: '/optimized/merch_tshirt_cream_1796168651993.webp',
    imageFallback: '/src/assets/images/merch_tshirt_cream_1796168651993.jpg',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'prod-04',
    name: "T-Shirt Special Edition Ahlul Qurra' Heritage",
    category: 'Edisi Khusus',
    price: 110000,
    originalPrice: 125000,
    badge: 'Hemat 12%',
    rating: 5.0,
    soldLabel: '210+ terjual',
    imageWebp: '/optimized/merch_tshirt_espresso_1796168652513.webp',
    imageFallback: '/src/assets/images/merch_tshirt_espresso_1796168652513.jpg',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
];

export function filterProgramsByCategory(
  programs: ProgramItem[],
  category: ProgramCategory
): ProgramItem[] {
  if (category === 'Semua') return programs;
  return programs.filter((item) => item.category === category);
}

export function getMembersForYearAndRole(
  year: string,
  role: 'anggota' | 'pengurus'
): MemberProfile[] {
  const curated = CURATED_MEMBERS[year]?.[role];
  if (curated) {
    return curated.map((entry) => ({
      ...entry,
      year,
      type: role,
    }));
  }

  const label = role === 'anggota' ? 'Anggota' : 'Pengurus';
  const divisions =
    role === 'anggota'
      ? ['Divisi Tahfidz', 'Divisi Tilawah', 'Divisi Kajian', 'Divisi Pengabdian']
      : ['Dewan Ketua', 'Sekretariat', 'Bendahara', 'Koordinator Halaqah'];
  const accents = ['#3c2a2a', '#9a3412', '#78350f', '#14532d'];

  return divisions.map((division, idx) => ({
    id: `${year}-${role}-${idx + 1}`,
    name: `${label} Periode ${year} #${idx + 1}`,
    role: role === 'anggota' ? 'Anggota Aktif' : 'Pengurus Harian',
    division: `${division} · Angkatan ${year}`,
    year,
    type: role,
    initials: `${label[0]}${idx + 1}`,
    accentHex: accents[idx % accents.length],
  }));
}

export function addToCartItems(
  items: CartItem[],
  productId: string,
  size: string
): CartItem[] {
  const existing = items.find((item) => item.productId === productId && item.size === size);
  if (existing) {
    return items.map((item) =>
      item.productId === productId && item.size === size
        ? { ...item, quantity: Math.min(20, item.quantity + 1) }
        : item
    );
  }
  return [...items, { productId, size, quantity: 1 }];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  size: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.productId === productId && item.size === size
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function calculateCartSummary(
  items: CartItem[],
  products: StoreProduct[]
): { totalItems: number; totalPrice: number } {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let totalItems = 0;
  let totalPrice = 0;
  for (const item of items) {
    const prod = productMap.get(item.productId);
    if (!prod) continue;
    totalItems += item.quantity;
    totalPrice += prod.price * item.quantity;
  }
  return { totalItems, totalPrice };
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const OFFICIAL_DONATION_ACCOUNT = {
  bank: 'BRI',
  accountNumber: '351101053968536',
  accountName: 'Royhan',
  whatsappConfirm: '6282228037315',
  whatsappDisplay: '+62 822-2803-7315',
  currentCampaign:
    "Acara Hauliah KH. Zaini bin Abdul Ghani dan Pelantikan Kepengurusan Jam'iyyah Alqudwah",
} as const;


