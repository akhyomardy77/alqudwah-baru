import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, HeartHandshake, Mail, MapPin, Send, ShieldCheck } from 'lucide-react';
import { formatRupiah } from '../utils/catalog';

const DONATION_PRESETS = [50000, 100000, 250000, 500000];

export const DonatePage: React.FC = () => {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState<number>(100000);
  const [program, setProgram] = useState('Pendidikan Tahfidz & Sanad');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<{ referenceId: string; timestamp: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donorName: donorName.trim() || 'Hamba Allah',
          amount,
          program,
          note,
        }),
      });
      const data = (await res.json()) as {
        referenceId?: string;
        timestamp?: string;
        error?: string;
      };
      if (!res.ok || !data.referenceId) {
        setErrorMsg(data.error || 'Gagal mencatat komitmen donasi.');
      } else {
        setReceipt({
          referenceId: data.referenceId,
          timestamp: data.timestamp || new Date().toISOString(),
        });
      }
    } catch {
      setErrorMsg('Koneksi bermasalah saat menghubungi server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-100 dark:bg-[#120f0e] flex items-center justify-center py-28 px-4 overflow-hidden transition-colors">
      {/* Exact Animated Blobs from donate.html */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[5%] left-[5%] w-[450px] h-[450px] bg-brand-orange/30 dark:bg-brand-orange/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob" />
        <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-brand-tan/40 dark:bg-brand-tan/15 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-[5%] left-[10%] w-[500px] h-[500px] bg-orange-300/30 dark:bg-orange-400/15 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Glassmorphic Centered Card matching donate.html */}
      <div className="bg-white/90 dark:bg-[#1d1715]/90 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] max-w-lg w-full mx-auto text-center relative z-10 border border-white dark:border-stone-800">
        <div className="w-[70px] h-[70px] mx-auto rounded-full bg-brand-light dark:bg-[#2a201b] flex items-center justify-center mb-6 shadow-sm overflow-hidden">
          <img
            src="/optimized/logo-sm.webp"
            alt="Logo ALQUDWAH"
            width={56}
            height={56}
            className="w-14 h-14 object-contain"
          />
        </div>

        <div className="inline-flex items-center gap-2 bg-orange-100/80 dark:bg-orange-950/60 text-brand-orange text-[10px] font-extrabold px-3 py-1 rounded-full mb-4 w-max mx-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange" />
          </span>
          Donasi Dakwah &amp; Tahfidz
        </div>

        <h1 className="text-2xl md:text-[28px] font-black text-black dark:text-white mb-3 tracking-tight leading-tight">
          Dukung Program <span className="text-brand-orange">Alqudwah</span>
        </h1>
        <p className="text-black dark:text-stone-300 font-medium text-[13px] md:text-[14.5px] mb-6 leading-[1.6] opacity-85">
          Setiap kontribusi Anda mendukung beasiswa santri penghafal Al-Qur&apos;an, pembinaan
          sanad, serta kegiatan sosial kemasyarakatan Ahlul Qurra&apos;.
        </p>

        {receipt ? (
          <div className="rounded-3xl bg-[#fcfaf7] dark:bg-[#14100f] border border-brand-orange/40 p-6 text-left space-y-3">
            <div className="flex items-center gap-2 text-brand-orange font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Komitmen Donasi Tercatat Aman</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-stone-300">
              Kode Referensi: <strong className="text-black dark:text-white">{receipt.referenceId}</strong>
            </p>
            <p className="text-xs text-gray-600 dark:text-stone-300">
              Nominal: <strong className="text-brand-orange">{formatRupiah(amount)}</strong> ·{' '}
              {program}
            </p>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setNote('');
              }}
              className="mt-2 bg-brand-orange text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 transition-colors"
            >
              Buat Niat Donasi Lainnya
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="text-left space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DONATION_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                    amount === preset
                      ? 'bg-brand-orange text-white border-brand-orange'
                      : 'bg-white dark:bg-[#14100f] text-black dark:text-stone-200 border-gray-200 dark:border-stone-700 hover:border-brand-orange'
                  }`}
                >
                  {formatRupiah(preset)}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold text-black dark:text-stone-200 mb-1">
                Nama Donatur (Opsional)
              </label>
              <input
                type="text"
                maxLength={80}
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Hamba Allah"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#14100f] border border-gray-200 dark:border-stone-700 text-sm text-black dark:text-white focus:outline-none focus:border-brand-orange"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-black dark:text-stone-200 mb-1">
                Peruntukan Program
              </label>
              <select
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#14100f] border border-gray-200 dark:border-stone-700 text-sm text-black dark:text-white focus:outline-none focus:border-brand-orange"
              >
                <option value="Pendidikan Tahfidz & Sanad">Pendidikan Tahfidz &amp; Sanad</option>
                <option value="Beasiswa Santri Berprestasi">Beasiswa Santri Berprestasi</option>
                <option value="Pengabdian Masyarakat & Bina TPQ">
                  Pengabdian Masyarakat &amp; Bina TPQ
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-black dark:text-stone-200 mb-1">
                Doa / Catatan (Opsional)
              </label>
              <input
                type="text"
                maxLength={180}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Semoga menjadi amal jariyah"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#14100f] border border-gray-200 dark:border-stone-700 text-sm text-black dark:text-white focus:outline-none focus:border-brand-orange"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-red-600 dark:text-red-400">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-orange text-white px-7 py-3.5 rounded-full text-sm font-bold hover:bg-orange-500 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_5px_15px_rgba(243,169,83,0.3)] flex items-center justify-center gap-2 group disabled:opacity-60"
            >
              <HeartHandshake className="w-4 h-4" aria-hidden="true" />
              <span>{submitting ? 'Memproses...' : 'Kirim Niat Donasi'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 dark:text-stone-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" aria-hidden="true" />
              Terkonfirmasi melalui jalur aman tanpa paparan data pribadi publik.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentRef, setSentRef] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as { ticketId?: string; error?: string };
      if (!res.ok || !data.ticketId) {
        setErrorMsg(data.error || 'Gagal mengirim pesan.');
      } else {
        setSentRef(data.ticketId);
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Gagal terhubung ke server.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative">
      <header className="sticky top-0 h-[60vh] w-full bg-white dark:bg-[#120f0e] flex items-center overflow-hidden -z-0 transition-colors">
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[5%] left-[5%] w-[450px] h-[450px] bg-brand-orange/30 dark:bg-brand-orange/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob" />
          <div className="absolute top-[20%] left-[25%] w-[400px] h-[400px] bg-brand-tan/40 dark:bg-brand-tan/15 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
        </div>
        <div className="absolute right-0 top-0 w-[55vw] h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[130vh] h-[130vh] bg-brand-light dark:bg-[#241b17] rounded-full translate-x-[35%] transition-colors" />
        </div>

        <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center text-center relative z-10 pt-16">
          <span className="inline-flex items-center gap-2 bg-orange-100/80 dark:bg-orange-950/60 text-brand-orange text-[10px] font-extrabold px-3 py-1 rounded-full mb-4">
            Profil Lembaga
          </span>
          <h1 className="text-4xl md:text-[54px] font-black text-black dark:text-white leading-[1.1] tracking-tight mb-4">
            Tentang <span className="text-brand-orange">Alqudwah</span>
          </h1>
          <p className="text-black dark:text-stone-300 font-normal text-[15px] md:text-base max-w-lg leading-[1.6]">
            Ahlul Qurra&apos; Darullughah Wadda&apos;wah — Lembaga pencetak generasi Qur&apos;ani
            yang berwawasan luas dan berakhlak mulia.
          </p>
        </div>
      </header>

      <main className="relative z-10 w-full flex flex-col bg-transparent">
        <section className="bg-brand-dark layered-curve text-white pt-24 pb-20 px-6 text-center">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 rounded-3xl p-7 border border-white/10">
              <h2 className="text-xl font-black text-brand-orange mb-3">Sejarah Singkat</h2>
              <p className="text-sm text-white/90 leading-relaxed">
                Berdiri di lingkungan Pondok Pesantren Darullughah Wadda&apos;wah (Bangil,
                Pasuruan), ALQUDWAH berkhidmat mengembangkan pembinaan tahfidz Al-Qur&apos;an,
                tahsin bersanad, serta syiar keilmuan bagi para santri.
              </p>
            </div>
            <div className="bg-white/10 rounded-3xl p-7 border border-white/10">
              <h2 className="text-xl font-black text-brand-orange mb-3">Visi &amp; Misi</h2>
              <p className="text-sm text-white/90 leading-relaxed">
                Menjaga kemurnian bacaan dan hafalan Al-Qur&apos;an dengan sanad yang muttashil,
                membina adab thalabul ilmi, serta menghadirkan manfaat nyata di tengah masyarakat.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#f6f7f9] dark:bg-[#171311] py-20 px-6 transition-colors">
          <div className="max-w-4xl mx-auto grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <h2 className="text-2xl font-black text-black dark:text-white">Hubungi Kami</h2>
              <p className="text-xs text-gray-600 dark:text-stone-300 leading-relaxed flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" aria-hidden="true" />
                Jl. Raya Raci No. 51, RT. 04 / RW. 03 Panumbuan, Raci 67153 Bangil - Pasuruan -
                Jawa Timur
              </p>
              <p className="text-xs text-gray-600 dark:text-stone-300 flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
                alqudwah7@gmail.com
              </p>
            </div>

            <div className="md:col-span-7 bg-white dark:bg-[#1f1a18] rounded-[2rem] p-7 shadow-sm border border-gray-100 dark:border-stone-800">
              {sentRef ? (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-black dark:text-white">
                    Pesan Diterima ({sentRef})
                  </p>
                  <p className="text-xs text-gray-600 dark:text-stone-300">
                    Terima kasih telah menghubungi ALQUDWAH. Pengurus kami akan segera merespons.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSentRef('')}
                    className="bg-brand-orange text-white px-5 py-2 rounded-full text-xs font-bold"
                  >
                    Kirim Pesan Baru
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContact} className="space-y-4">
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Lengkap"
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#14100f] border border-gray-200 dark:border-stone-700 text-sm text-black dark:text-white"
                  />
                  <input
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Aktif"
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#14100f] border border-gray-200 dark:border-stone-700 text-sm text-black dark:text-white"
                  />
                  <textarea
                    required
                    minLength={10}
                    maxLength={800}
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Pesan atau pertanyaan untuk sekretariat..."
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#14100f] border border-gray-200 dark:border-stone-700 text-sm text-black dark:text-white"
                  />
                  {errorMsg && (
                    <p className="text-xs font-semibold text-red-600 dark:text-red-400">
                      {errorMsg}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-orange-500 disabled:opacity-60"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    {sending ? 'Mengirim...' : 'Kirim Pesan'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
