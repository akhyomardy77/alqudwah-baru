import React, { useState } from 'react';
import { HandHeart, Menu, X } from 'lucide-react';

export type AppRoute =
  | '/'
  | '/update'
  | '/program'
  | '/anggota'
  | '/store'
  | '/donasi'
  | '/tentang';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onPrefetch: (route: AppRoute) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  unreadNotifications: number;
  onOpenNotifications: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onPrefetch,
  theme,
  onToggleTheme,
  unreadNotifications,
  onOpenNotifications,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed top-6 left-0 right-0 z-50 px-4 max-w-7xl mx-auto"
    >
      <div className="bg-white/95 dark:bg-[#1a1513]/95 backdrop-blur-md border border-[#f3a953] rounded-full px-5 sm:px-6 py-2.5 flex justify-between items-center shadow-sm">
        {/* Logo & Title */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          onMouseEnter={() => onPrefetch('/')}
          className="flex items-center gap-3 shrink-0"
        >
          <div className="w-8 h-8 rounded-full border border-[#f3a953] flex items-center justify-center overflow-hidden bg-white dark:bg-[#241b17]">
            <img
              src="/optimized/logo-sm.webp"
              alt="Logo ALQUDWAH"
              width={32}
              height={32}
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none justify-center">
            <span className="font-bold text-black dark:text-white text-base sm:text-lg tracking-tight">
              ALQUDWAH
            </span>
            <span className="text-[0.60rem] text-black dark:text-stone-300 font-medium mt-0.5 hidden sm:block">
              Ahlul Qurra&apos; Darullughah Wadda&apos;wah
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-5 text-[13px] font-semibold text-black dark:text-stone-200">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            onMouseEnter={() => onPrefetch('/')}
            className={`transition-colors whitespace-nowrap ${
              currentRoute === '/' ? 'text-[#f3a953]' : 'hover:text-[#f3a953]'
            }`}
          >
            Beranda
          </a>
          <a
            href="/update"
            onClick={(e) => handleLinkClick(e, '/update')}
            onMouseEnter={() => onPrefetch('/update')}
            className={`transition-colors whitespace-nowrap ${
              currentRoute === '/update' ? 'text-[#f3a953]' : 'hover:text-[#f3a953]'
            }`}
          >
            Update
          </a>
          <a
            href="/program"
            onClick={(e) => handleLinkClick(e, '/program')}
            onMouseEnter={() => onPrefetch('/program')}
            className={`transition-colors whitespace-nowrap ${
              currentRoute === '/program' ? 'text-[#f3a953]' : 'hover:text-[#f3a953]'
            }`}
          >
            Program
          </a>
          <a
            href="/#galeri"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
              setTimeout(() => {
                document.getElementById('galeri')?.scrollIntoView({ behavior: 'smooth' });
              }, 120);
            }}
            className="hover:text-[#f3a953] transition-colors whitespace-nowrap"
          >
            Galeri
          </a>

          {/* Dropdown: Tentang Kami */}
          <div className="relative group py-2">
            <button
              type="button"
              onClick={() => onNavigate('/tentang')}
              onMouseEnter={() => {
                onPrefetch('/tentang');
                onPrefetch('/anggota');
              }}
              className={`transition-colors flex items-center gap-1 focus:outline-none whitespace-nowrap ${
                currentRoute === '/tentang' || currentRoute === '/anggota'
                  ? 'text-[#f3a953]'
                  : 'hover:text-[#f3a953]'
              }`}
            >
              Tentang Kami
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-28 bg-white dark:bg-[#1e1816] rounded-md shadow-[0_5px_15px_rgba(0,0,0,0.08)] border border-gray-100 dark:border-stone-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="p-1 flex flex-col text-center">
                <a
                  href="/tentang"
                  onClick={(e) => handleLinkClick(e, '/tentang')}
                  className="text-[11px] font-medium px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-stone-800 rounded transition-colors text-black dark:text-stone-200"
                >
                  Sejarah
                </a>
                <a
                  href="/anggota"
                  onClick={(e) => handleLinkClick(e, '/anggota')}
                  onMouseEnter={() => onPrefetch('/anggota')}
                  className="text-[11px] font-medium px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-stone-800 rounded transition-colors text-black dark:text-stone-200"
                >
                  Anggota
                </a>
                <a
                  href="/tentang"
                  onClick={(e) => handleLinkClick(e, '/tentang')}
                  className="text-[11px] font-medium px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-stone-800 rounded transition-colors text-black dark:text-stone-200"
                >
                  Visi Misi
                </a>
              </div>
            </div>
          </div>

          <a
            href="/tentang"
            onClick={(e) => handleLinkClick(e, '/tentang')}
            onMouseEnter={() => onPrefetch('/tentang')}
            className="hover:text-[#f3a953] transition-colors whitespace-nowrap"
          >
            Hubungi Kami
          </a>
          <a
            href="/store"
            onClick={(e) => handleLinkClick(e, '/store')}
            onMouseEnter={() => onPrefetch('/store')}
            className={`transition-colors whitespace-nowrap ${
              currentRoute === '/store' ? 'text-[#f3a953]' : 'hover:text-[#f3a953]'
            }`}
          >
            Store
          </a>
        </div>

        {/* CTA Button + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/donasi"
            onClick={(e) => handleLinkClick(e, '/donasi')}
            onMouseEnter={() => onPrefetch('/donasi')}
            className="border border-[#f3a953] text-[#f3a953] px-4 sm:px-5 py-1.5 rounded-full text-xs font-bold hover:bg-[#f3a953] hover:text-white transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <HandHeart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Donasi</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-stone-200 dark:border-stone-700 text-black dark:text-white hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 bg-white dark:bg-[#1a1513] border border-[#f3a953]/60 rounded-3xl p-4 shadow-xl space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            {(
              [
                { label: 'Beranda', route: '/' },
                { label: 'Update', route: '/update' },
                { label: 'Program', route: '/program' },
                { label: 'Anggota', route: '/anggota' },
                { label: 'Store', route: '/store' },
                { label: 'Tentang Kami', route: '/tentang' },
              ] as Array<{ label: string; route: AppRoute }>
            ).map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`px-3 py-2.5 rounded-xl transition-colors ${
                  currentRoute === item.route
                    ? 'bg-[#fbeed9] dark:bg-[#2a201b] text-[#f3a953]'
                    : 'text-black dark:text-stone-200 hover:bg-gray-50 dark:hover:bg-stone-800'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-gray-100 dark:border-stone-800 flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex-1 py-2 px-3 rounded-full border border-gray-200 dark:border-stone-700 text-xs font-bold text-black dark:text-white"
            >
              {theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenNotifications();
              }}
              className="flex-1 py-2 px-3 rounded-full border border-gray-200 dark:border-stone-700 text-xs font-bold text-black dark:text-white"
            >
              Notifikasi {unreadNotifications > 0 ? `(${unreadNotifications})` : ''}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
