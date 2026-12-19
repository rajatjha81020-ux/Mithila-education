import React, { useState } from 'react';
import {
  ChevronRight,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';

interface PortalLayoutProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  children: React.ReactNode;
}

export function PortalLayout({
  currentRoute,
  onNavigate,
  children,
}: PortalLayoutProps) {
  const { siteConfig, portalPages, user, isAdmin, toasts, dismissToast } =
    usePortal();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const baseHeaderPages = portalPages
    .filter((p) => p.showInHeader && p.slug !== 'colleges')
    .sort((a, b) => a.order - b.order);

  const scholarshipPage = portalPages.find((p) => p.slug === 'scholarship');
  const headerPages = baseHeaderPages.some((p) => p.slug === 'scholarship')
    ? baseHeaderPages
    : [
        ...baseHeaderPages,
        scholarshipPage || {
          id: 'page-scholarship',
          slug: 'scholarship',
          title: 'Scholarship',
          subtitle: '',
          navGroup: 'services' as const,
          showInHeader: true,
          order: 18,
        },
      ];

  const getHeaderLabel = (slug: string, title: string): string => {
    const map: Record<string, string> = {
      home: 'Home',
      updates: 'Updates',
      admission: 'Admission',
      examination: 'Exams',
      results: 'Results',
      'admit-cards': 'Admit Card',
      colleges: 'Colleges',
      boards: 'Boards',
      scholarship: 'Scholarship',
    };
    return map[slug] || title.split('—')[0].trim().slice(0, 14);
  };

  const groupedDrawer = {
    primary: portalPages.filter((p) => p.navGroup === 'primary'),
    university: portalPages.filter((p) => p.navGroup === 'university'),
    services: portalPages.filter((p) => p.navGroup === 'services'),
    info: portalPages.filter((p) => p.navGroup === 'info'),
  };

  const go = (slug: string) => {
    setDrawerOpen(false);
    onNavigate(slug);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF6EC] text-[#1F2340]">
      {/* Top Madhubani Band */}
      <div className="madhubani-band" aria-hidden="true" />

      {/* Top Info Strip */}
      <div className="bg-[#1B2250] text-[#F6E7C1] text-xs">
        <div className="max-w-[1220px] mx-auto px-4 py-1.5 flex items-center justify-between gap-3">
          <span className="truncate">{siteConfig.topLeftText}</span>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline">{siteConfig.topRightText}</span>
            <button
              type="button"
              onClick={() => go('admin')}
              className="inline-flex items-center gap-1.5 text-[#F9E2AE] hover:text-white font-semibold cursor-pointer whitespace-nowrap"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Admin CMS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="bg-white sticky top-0 z-40 shadow-[0_2px_18px_rgba(38,48,107,0.09)]">
        <div className="max-w-[1220px] mx-auto px-4 min-h-[74px] flex items-center gap-3">
          <button
            type="button"
            onClick={() => go('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-[14px] mn-logo-gradient text-white grid place-items-center text-[14px] font-extrabold shadow-[0_9px_22px_rgba(184,50,42,0.25)]">
              MN
            </div>
            <div>
              <b className="block text-[#26306B] text-[16px] leading-tight font-extrabold">
                {siteConfig.brandTitle}
              </b>
              <span className="block text-[#6B6478] text-[11px] leading-tight">
                {siteConfig.brandSubtitle}
              </span>
            </div>
          </button>

          {/* Single-row Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 ml-auto"
          >
            {headerPages.map((pg) => {
              const active =
                currentRoute === pg.slug ||
                (pg.slug === 'scholarship' &&
                  [
                    'bihar-scholarship',
                    'national-scholarship',
                    'kanya-utthan',
                    'pms-bihar',
                    'medhavriti',
                    'student-credit-card',
                    'other-scholarships',
                  ].includes(currentRoute));
              const isScholarship = pg.slug === 'scholarship';
              return (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => go(pg.slug)}
                  className={`px-2.5 py-2 rounded-[10px] text-[12px] font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#B8322A] text-white'
                      : isScholarship
                      ? 'bg-[#FCEFD2] text-[#B8322A] hover:bg-[#B8322A] hover:text-white'
                      : 'text-[#3B3A5A] hover:bg-[#FCEFD2] hover:text-[#B8322A]'
                  }`}
                >
                  {getHeaderLabel(pg.slug, pg.title)}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => go(user ? 'student-dashboard' : 'student-login')}
              className={`ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] text-[12px] font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                currentRoute === 'student-login' || currentRoute === 'student-dashboard'
                  ? 'bg-[#26306B] text-white'
                  : 'bg-[#FBF1DC] text-[#26306B] hover:bg-[#26306B] hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{user ? 'Dashboard' : 'Login'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="सभी अनुभाग खोलें"
              className="ml-1 inline-flex items-center gap-1 px-2.5 py-2 rounded-[10px] bg-[#FCEFD2] text-[#26306B] text-[12px] font-bold hover:bg-[#f7dfb0] transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>सभी पेज</span>
            </button>
          </nav>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => go('admin')}
              className="px-3 py-2 rounded-[10px] bg-[#26306B] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              CMS
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Menu"
              className="w-10 h-10 rounded-[11px] bg-[#FCEFD2] text-[#26306B] grid place-items-center cursor-pointer"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* All Pages Directory Drawer */}
        {drawerOpen && (
          <div className="border-t border-[#E8DABB] bg-white shadow-xl">
            <div className="max-w-[1220px] mx-auto px-4 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-h-[75vh] overflow-y-auto">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8322A] mb-2">
                  मुख्य अनुभाग
                </p>
                <div className="space-y-1">
                  {groupedDrawer.primary.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => go(p.slug)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-left cursor-pointer ${
                        currentRoute === p.slug
                          ? 'bg-[#FCEFD2] text-[#B8322A]'
                          : 'text-[#1F2340] hover:bg-[#FBF6EC]'
                      }`}
                    >
                      <span className="truncate">{p.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#26306B] mb-2">
                  विश्वविद्यालय एवं परीक्षाएँ
                </p>
                <div className="space-y-1">
                  {groupedDrawer.university.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => go(p.slug)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-left cursor-pointer ${
                        currentRoute === p.slug
                          ? 'bg-[#FCEFD2] text-[#B8322A]'
                          : 'text-[#1F2340] hover:bg-[#FBF6EC]'
                      }`}
                    >
                      <span className="truncate">{p.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#2E7D4F] mb-2">
                  छात्र सेवाएँ एवं टूल
                </p>
                <div className="space-y-1">
                  {groupedDrawer.services.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => go(p.slug)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-left cursor-pointer ${
                        currentRoute === p.slug
                          ? 'bg-[#FCEFD2] text-[#B8322A]'
                          : 'text-[#1F2340] hover:bg-[#FBF6EC]'
                      }`}
                    >
                      <span className="truncate">{p.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B6478] mb-2">
                  सहायता एवं प्रबंधन
                </p>
                <div className="space-y-1">
                  {groupedDrawer.info.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => go(p.slug)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-left cursor-pointer ${
                        currentRoute === p.slug
                          ? 'bg-[#FCEFD2] text-[#B8322A]'
                          : 'text-[#1F2340] hover:bg-[#FBF6EC]'
                      }`}
                    >
                      <span className="truncate">{p.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => go('admin')}
                    className="w-full mt-2 flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold bg-[#26306B] text-white hover:bg-[#1B2250] cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Admin Drag & Drop CMS
                    </span>
                    <span className="text-[10px] opacity-80">
                      {isAdmin ? 'Active' : 'Open'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Bottom Madhubani Band */}
      <div className="madhubani-band mt-8" aria-hidden="true" />

      {/* Footer */}
      <footer className="bg-[#1B2250] text-[#F6E7C1]">
        <div className="max-w-[1220px] mx-auto px-4 py-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-7">
            <div>
              <h3 className="text-sm font-extrabold text-white mb-2">
                {siteConfig.brandTitle}
              </h3>
              <p className="text-xs text-[#E5D3A8] leading-relaxed">
                {siteConfig.footerAbout}
              </p>
              <button
                type="button"
                onClick={() => go('admin')}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-[#F9E2AE] transition cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Backend Drag & Drop Studio</span>
              </button>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-white mb-2">Academic</h3>
              <div className="space-y-1.5 text-xs text-[#E5D3A8]">
                <button type="button" onClick={() => go('ug-details')} className="block hover:text-white cursor-pointer">UG Admission</button>
                <button type="button" onClick={() => go('pg-details')} className="block hover:text-white cursor-pointer">PG Admission</button>
                <button type="button" onClick={() => go('phd')} className="block hover:text-white cursor-pointer">PhD & Research</button>
                <button type="button" onClick={() => go('examination')} className="block hover:text-white cursor-pointer">Examination</button>
                <button type="button" onClick={() => go('results')} className="block hover:text-white cursor-pointer">Results</button>
                <button type="button" onClick={() => go('syllabus')} className="block hover:text-white cursor-pointer">Syllabus</button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-white mb-2">Student Services</h3>
              <div className="space-y-1.5 text-xs text-[#E5D3A8]">
                <button type="button" onClick={() => go('registration')} className="block hover:text-white cursor-pointer">Registration</button>
                <button type="button" onClick={() => go('scholarship')} className="block hover:text-white cursor-pointer">Scholarship Hub</button>
                <button type="button" onClick={() => go('kanya-utthan')} className="block hover:text-white cursor-pointer">Kanya Utthan Yojana</button>
                <button type="button" onClick={() => go('pms-bihar')} className="block hover:text-white cursor-pointer">Bihar PMS</button>
                <button type="button" onClick={() => go('national-scholarship')} className="block hover:text-white cursor-pointer">NSP Scholarship</button>
                <button type="button" onClick={() => go('certificates')} className="block hover:text-white cursor-pointer">Certificates</button>
                <button type="button" onClick={() => go('tools')} className="block hover:text-white cursor-pointer">Student Tools</button>
                <button type="button" onClick={() => go('rti')} className="block hover:text-white cursor-pointer">RTI Helpdesk</button>
                <button type="button" onClick={() => go('student-login')} className="block hover:text-white cursor-pointer">Student Login</button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-white mb-2">Information</h3>
              <div className="space-y-1.5 text-xs text-[#E5D3A8]">
                <button type="button" onClick={() => go('lnmu')} className="block hover:text-white cursor-pointer">LNMU Darbhanga</button>
                <button type="button" onClick={() => go('bihar-universities')} className="block hover:text-white cursor-pointer">Bihar Universities</button>
                <button type="button" onClick={() => go('notice-archive')} className="block hover:text-white cursor-pointer">Notice Archive</button>
                <button type="button" onClick={() => go('about')} className="block hover:text-white cursor-pointer">About</button>
                <button type="button" onClick={() => go('privacy')} className="block hover:text-white cursor-pointer">Privacy</button>
                <button type="button" onClick={() => go('disclaimer')} className="block hover:text-white cursor-pointer">Disclaimer</button>
                <button type="button" onClick={() => go('sitemap')} className="block hover:text-white cursor-pointer">Site Map</button>
                <button type="button" onClick={() => go('contact')} className="block hover:text-white cursor-pointer">Contact</button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-6 pt-4 text-[11px] text-[#CDB98A]">
            {siteConfig.footerCopy}
          </div>
        </div>
      </footer>

      {/* Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`px-4 py-3 rounded-xl shadow-lg text-xs font-bold flex items-center justify-between gap-3 border ${
                t.tone === 'success'
                  ? 'bg-[#2E7D4F] text-white border-[#24633e]'
                  : t.tone === 'error'
                  ? 'bg-[#B8322A] text-white border-[#92251f]'
                  : 'bg-[#26306B] text-white border-[#1B2250]'
              }`}
            >
              <span>{t.text}</span>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="opacity-80 hover:opacity-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
