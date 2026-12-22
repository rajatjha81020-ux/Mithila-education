import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  CloudUpload,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  FileText,
  GripVertical,
  Inbox,
  LayoutGrid,
  Layers,
  LogOut,
  Megaphone,
  Pencil,
  Pin,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { BOOTSTRAPPED_ADMIN_EMAIL, BOOTSTRAPPED_CO_ADMIN_EMAILS } from '../firebase';
import { usePortal } from '../context/PortalContext';
import { ArticleEditorModal } from './ArticleEditorModal';
import { AuthErrorBox } from './AuthErrorBox';
import {
  HomeSectionKey,
  NavGroupType,
  NoticeItem,
  NoticeTagType,
  PageArticle,
  PageCard,
  PlatformItem,
  PortalPage,
  SiteConfig,
  sanitizeSlug,
} from '../types/portal';

type AdminTab = 'home-builder' | 'pages-cards' | 'notices' | 'settings' | 'inbox';

const SECTION_LABELS: Record<HomeSectionKey, { title: string; desc: string }> = {
  platforms: {
    title: 'Explore Mithilanetwork (Quick Tiles)',
    desc: '8 मुख्य प्लेटफ़ॉर्म टाइल्स ग्रिड',
  },
  notices: {
    title: 'नवीनतम नोटिस एवं सूचनाएँ',
    desc: 'पिन किए गए और ताज़ा शैक्षणिक नोटिस',
  },
  latest: {
    title: 'Latest Sections (4 Cards)',
    desc: 'Updates, Universities, NET और RTI अनुभाग कार्ड्स',
  },
  tools: {
    title: 'Student Calculators & RTI Widget',
    desc: 'प्रतिशत कैलकुलेटर और छात्र टूल पट्टी',
  },
};

function reorderArray<T>(list: T[], fromIndex: number, toIndex: number): T[] {
  const next = [...list];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function AdminPanel({
  onNavigate,
  initialTab,
  initialPageSlug,
}: {
  onNavigate: (route: string) => void;
  initialTab?: AdminTab;
  initialPageSlug?: string;
}) {
  const {
    user,
    authReady,
    isAdmin,
    isCloudSeeded,
    missingDefaultsCount,
    siteConfig,
    platforms,
    notices,
    portalPages,
    pageCards,
    pageArticles,
    submissions,
    adminUsers,
    signInWithGoogle,
    signInWithGoogleRedirect,
    logout,
    seedDefaultsToFirestore,
    mergeMissingDefaultsToFirestore,
    saveSiteConfig,
    saveHomeSectionOrder,
    savePlatform,
    deletePlatform,
    reorderPlatforms,
    saveNotice,
    deleteNotice,
    reorderNotices,
    savePortalPage,
    deletePortalPage,
    reorderPortalPages,
    savePageCard,
    deletePageCard,
    reorderPageCards,
    savePageArticle,
    deletePageArticle,
    reorderPageArticles,
    updateSubmissionStatus,
    deleteSubmission,
    addAdminUser,
    removeAdminUser,
  } = usePortal();

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab || 'home-builder');
  const [busy, setBusy] = useState(false);

  // Drag indices per list
  const [dragSectionIdx, setDragSectionIdx] = useState<number | null>(null);
  const [dragPlatIdx, setDragPlatIdx] = useState<number | null>(null);
  const [dragPageIdx, setDragPageIdx] = useState<number | null>(null);
  const [dragCardIdx, setDragCardIdx] = useState<number | null>(null);
  const [dragArticleIdx, setDragArticleIdx] = useState<number | null>(null);
  const [dragNoticeIdx, setDragNoticeIdx] = useState<number | null>(null);

  // Platform Editor State
  const [editingPlatform, setEditingPlatform] = useState<PlatformItem | null>(null);

  // Pages, Cards & Articles State
  const [selectedSlug, setSelectedSlug] = useState<string>(initialPageSlug || 'home');
  const [editingPage, setEditingPage] = useState<PortalPage | null>(null);
  const [editingCard, setEditingCard] = useState<PageCard | null>(null);
  const [editingArticle, setEditingArticle] = useState<PageArticle | null>(null);
  const [linkNewArticleToCard, setLinkNewArticleToCard] = useState<boolean>(false);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
    if (initialPageSlug) {
      setSelectedSlug(initialPageSlug);
    }
  }, [initialTab, initialPageSlug]);

  // Notices State
  const [editingNotice, setEditingNotice] = useState<NoticeItem | null>(null);

  // Settings Form State
  const [cfgDraft, setCfgDraft] = useState<SiteConfig>(siteConfig);
  React.useEffect(() => {
    setCfgDraft(siteConfig);
  }, [siteConfig]);

  // Add Admin State
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');

  const selectedPageCards = useMemo(
    () =>
      pageCards
        .filter((c) => c.pageSlug === selectedSlug)
        .sort((a, b) => a.order - b.order),
    [pageCards, selectedSlug]
  );

  const selectedPageArticles = useMemo(
    () =>
      pageArticles
        .filter((a) => a.pageSlug === selectedSlug)
        .sort((a, b) => a.order - b.order),
    [pageArticles, selectedSlug]
  );

  const selectedPageObj = useMemo(
    () => portalPages.find((p) => p.slug === selectedSlug) || portalPages[0],
    [portalPages, selectedSlug]
  );

  const openNewArticleEditor = (forCard = false) => {
    setLinkNewArticleToCard(forCard);
    setEditingArticle({
      id: '',
      pageSlug: selectedSlug,
      title: forCard && editingCard?.title ? editingCard.title : '',
      subtitle: forCard && editingCard?.description ? editingCard.description : '',
      category: 'Guide',
      body: '',
      coverNote: '',
      officialUrl: '',
      officialLabel: '',
      authorName: user?.displayName || 'Mithilanetwork Editorial',
      publishedDate: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      displayMode: forCard ? 'card' : 'inline',
      order: selectedPageArticles.length,
      visible: true,
    });
  };

  if (!authReady) {
    return (
      <div className="max-w-[1220px] mx-auto px-4 py-14 text-center text-sm text-[#6B6478]">
        प्रमाणीकरण की जाँच हो रही है...
      </div>
    );
  }

  // Admin Sign-in Gate
  if (!user) {
    return (
      <div className="max-w-[1220px] mx-auto px-4 py-12">
        <div className="mn-card max-w-lg mx-auto p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#26306B] text-white grid place-items-center">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-extrabold text-[#26306B]">
            Mithilanetwork Drag &amp; Drop Backend CMS
          </h1>
          <p className="text-xs text-[#6B6478] mt-2 mb-5">
            वेबसाइट के अनुभाग, नोटिस, पेज और कार्ड्स को Drag &amp; Drop से व्यवस्थित करने तथा डेटा अपडेट करने के लिए Admin Google खाते से लॉगिन करें।
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full py-3 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-sm font-extrabold cursor-pointer transition"
          >
            Admin Google Sign In करें
          </button>
          <button
            type="button"
            onClick={() => void signInWithGoogleRedirect()}
            className="w-full mt-2.5 py-2.5 rounded-xl border border-[#E8DABB] bg-[#FBF6EC] hover:bg-[#FCEFD2] text-[#26306B] text-xs font-bold cursor-pointer transition"
          >
            Popup ब्लॉक हो तो Redirect से Login करें
          </button>
          <AuthErrorBox className="mt-4" />
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-[1220px] mx-auto px-4 py-12">
        <div className="mn-card max-w-lg mx-auto p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#fff0ef] text-[#B8322A] grid place-items-center">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-extrabold text-[#26306B]">
            Admin अनुमति उपलब्ध नहीं है
          </h1>
          <p className="text-xs text-[#6B6478] mt-2">
            आप वर्तमान में <strong>{user.email}</strong> (UID:{' '}
            <code className="bg-[#FBF6EC] px-1.5 py-0.5 rounded">{user.uid}</code>) से लॉगिन हैं।
            CMS संपादन केवल अधिकृत एडमिन ({BOOTSTRAPPED_ADMIN_EMAIL}, {BOOTSTRAPPED_CO_ADMIN_EMAILS.join(', ')} या जोड़े गए एडमिन) के लिए उपलब्ध है।
          </p>
          <div className="flex flex-wrap gap-2 justify-center mt-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-4 py-2 rounded-xl bg-[#26306B] text-white text-xs font-bold cursor-pointer"
            >
              पोर्टल पर वापस जाएँ
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="px-4 py-2 rounded-xl border border-[#E8DABB] text-xs font-bold text-[#B8322A] cursor-pointer"
            >
              खाता बदलें / Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  const runSeed = async () => {
    setBusy(true);
    try {
      await seedDefaultsToFirestore();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      {/* Admin Top Header */}
      <section className="bg-[#26306B] text-white py-6 border-b border-[#1B2250]">
        <div className="max-w-[1220px] mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F9E2AE]">
              Backend Content Management Studio
            </p>
            <h1 className="text-2xl font-extrabold mt-0.5">
              Mithilanetwork Drag &amp; Drop Admin CMS
            </h1>
            <p className="text-xs text-[#cbd5e1] mt-1">
              Signed in: {user.email} · बदलाव तुरंत लाइव पोर्टल और Cloud Firestore में अपडेट होते हैं।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isCloudSeeded ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => void runSeed()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8A317] text-[#1B2250] text-xs font-extrabold hover:bg-[#f3b32b] cursor-pointer disabled:opacity-60"
              >
                <CloudUpload className="w-4 h-4" />
                <span>{busy ? 'Syncing...' : 'Cloud Database Initialize करें'}</span>
              </button>
            ) : missingDefaultsCount > 0 ? (
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  try {
                    await mergeMissingDefaultsToFirestore();
                  } finally {
                    setBusy(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8A317] text-[#1B2250] text-xs font-extrabold hover:bg-[#f3b32b] cursor-pointer disabled:opacity-60"
              >
                <CloudUpload className="w-4 h-4" />
                <span>
                  {busy
                    ? 'जोड़ रहे हैं...'
                    : `नए Scholarship / Default जोड़ें (+${missingDefaultsCount})`}
                </span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Live Portal देखें</span>
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </section>

      {/* Admin Navigation Tabs */}
      <div className="bg-white border-b border-[#E8DABB] sticky top-[74px] z-30">
        <div className="max-w-[1220px] mx-auto px-4 flex items-center gap-1.5 overflow-x-auto py-2.5">
          {(
            [
              { id: 'home-builder', label: 'Home Builder (Drag & Drop)', icon: LayoutGrid },
              { id: 'pages-cards', label: 'Pages, Cards & Articles', icon: Layers },
              { id: 'notices', label: 'Notices & Updates (Drag & Drop)', icon: Megaphone },
              { id: 'settings', label: 'Site & Hero Settings', icon: Settings },
              { id: 'inbox', label: `Inbox (${submissions.filter((s) => s.status === 'open').length}) & Admins`, icon: Inbox },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active
                    ? 'bg-[#B8322A] text-white'
                    : 'text-[#26306B] hover:bg-[#FCEFD2]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Admin Workspace */}
      <section className="py-7">
        <div className="max-w-[1220px] mx-auto px-4 space-y-6">
          {/* TAB 1: HOME BUILDER */}
          {activeTab === 'home-builder' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Homepage Section Drag & Drop */}
              <div className="lg:col-span-5 mn-card p-5">
                <h2 className="text-base font-extrabold text-[#26306B]">
                  Homepage Section Order
                </h2>
                <p className="text-xs text-[#6B6478] mt-1 mb-4">
                  होमपेज के अनुभागों को ऊपर-नीचे Drag &amp; Drop करके क्रम बदलें।
                </p>

                <div className="space-y-2.5">
                  {siteConfig.homeSectionOrder.map((secKey, idx) => (
                    <div
                      key={secKey}
                      draggable
                      onDragStart={() => setDragSectionIdx(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragSectionIdx !== null && dragSectionIdx !== idx) {
                          const next = reorderArray(
                            siteConfig.homeSectionOrder,
                            dragSectionIdx,
                            idx
                          );
                          void saveHomeSectionOrder(next);
                        }
                        setDragSectionIdx(null);
                      }}
                      className={`p-3.5 rounded-xl border bg-[#FBF6EC] flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing ${
                        dragSectionIdx === idx
                          ? 'border-[#B8322A] opacity-60'
                          : 'border-[#E8DABB]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <GripVertical className="w-4 h-4 text-[#6B6478] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#26306B] truncate">
                            {idx + 1}. {SECTION_LABELS[secKey].title}
                          </p>
                          <p className="text-[11px] text-[#6B6478] truncate">
                            {SECTION_LABELS[secKey].desc}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() =>
                            void saveHomeSectionOrder(
                              reorderArray(siteConfig.homeSectionOrder, idx, idx - 1)
                            )
                          }
                          className="p-1 rounded border border-[#E8DABB] bg-white disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === siteConfig.homeSectionOrder.length - 1}
                          onClick={() =>
                            void saveHomeSectionOrder(
                              reorderArray(siteConfig.homeSectionOrder, idx, idx + 1)
                            )
                          }
                          className="p-1 rounded border border-[#E8DABB] bg-white disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Platform Tiles Drag & Drop + CRUD */}
              <div className="lg:col-span-7 mn-card p-5">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-base font-extrabold text-[#26306B]">
                      Explore Mithilanetwork Tiles (Drag &amp; Drop)
                    </h2>
                    <p className="text-xs text-[#6B6478]">
                      टाइल का क्रम बदलें, छिपाएँ/दिखाएँ या नई टाइल जोड़ें।
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingPlatform({
                        id: '',
                        code: 'NEW',
                        title: '',
                        subtitle: '',
                        targetRoute: 'updates',
                        order: platforms.length,
                        visible: true,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#26306B] text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>नया Tile जोड़ें</span>
                  </button>
                </div>

                {editingPlatform && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await savePlatform(editingPlatform);
                      setEditingPlatform(null);
                    }}
                    className="mb-4 p-4 rounded-xl bg-[#fff8e8] border border-[#E8DABB] grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <div>
                      <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                        Code (2-4 अक्षर)
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={10}
                        value={editingPlatform.code}
                        onChange={(e) =>
                          setEditingPlatform({ ...editingPlatform, code: e.target.value })
                        }
                        className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={80}
                        value={editingPlatform.title}
                        onChange={(e) =>
                          setEditingPlatform({ ...editingPlatform, title: e.target.value })
                        }
                        className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                        Subtitle
                      </label>
                      <input
                        type="text"
                        maxLength={120}
                        value={editingPlatform.subtitle}
                        onChange={(e) =>
                          setEditingPlatform({
                            ...editingPlatform,
                            subtitle: e.target.value,
                          })
                        }
                        className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                        Target Page Slug / URL
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={240}
                        value={editingPlatform.targetRoute}
                        onChange={(e) =>
                          setEditingPlatform({
                            ...editingPlatform,
                            targetRoute: e.target.value,
                          })
                        }
                        className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPlatform(null)}
                        className="px-3 py-1.5 rounded-lg border border-[#E8DABB] bg-white text-xs font-bold cursor-pointer"
                      >
                        रद्द करें
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-[#B8322A] text-white text-xs font-bold cursor-pointer"
                      >
                        Save Tile
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-2">
                  {platforms.map((plat, idx) => (
                    <div
                      key={plat.id}
                      draggable
                      onDragStart={() => setDragPlatIdx(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragPlatIdx !== null && dragPlatIdx !== idx) {
                          void reorderPlatforms(
                            reorderArray(platforms, dragPlatIdx, idx)
                          );
                        }
                        setDragPlatIdx(null);
                      }}
                      className={`p-3 rounded-xl border bg-white flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing ${
                        dragPlatIdx === idx
                          ? 'border-[#B8322A] opacity-60'
                          : 'border-[#E8DABB]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <GripVertical className="w-4 h-4 text-[#6B6478] shrink-0" />
                        <span className="w-9 h-9 rounded-lg bg-[#FCEFD2] text-[#B8322A] font-extrabold text-xs grid place-items-center shrink-0">
                          {plat.code}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#26306B] truncate">
                            {plat.title}{' '}
                            {!plat.visible && (
                              <span className="text-[#B8322A]">(Hidden)</span>
                            )}
                          </p>
                          <p className="text-[11px] text-[#6B6478] truncate">
                            {plat.subtitle} → {plat.targetRoute}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() =>
                            void reorderPlatforms(
                              reorderArray(platforms, idx, idx - 1)
                            )
                          }
                          className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === platforms.length - 1}
                          onClick={() =>
                            void reorderPlatforms(
                              reorderArray(platforms, idx, idx + 1)
                            )
                          }
                          className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void savePlatform({ ...plat, visible: !plat.visible })
                          }
                          className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                          title="दृश्यता बदलें"
                        >
                          {plat.visible ? (
                            <Eye className="w-3.5 h-3.5" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-[#B8322A]" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingPlatform(plat)}
                          className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void deletePlatform(plat.id)}
                          className="p-1.5 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PAGES & CARDS DRAG & DROP */}
          {activeTab === 'pages-cards' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Page List (Drag & Drop + Add Page) */}
              <div className="lg:col-span-4 mn-card p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="text-sm font-extrabold text-[#26306B]">
                    Portal Pages ({portalPages.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingPage({
                        id: '',
                        slug: '',
                        title: '',
                        subtitle: '',
                        navGroup: 'services',
                        showInHeader: false,
                        order: portalPages.length,
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#26306B] text-white text-[11px] font-bold cursor-pointer"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                    <span>नया पेज</span>
                  </button>
                </div>

                {editingPage && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const cleanSlug = sanitizeSlug(
                        editingPage.slug || editingPage.title
                      );
                      await savePortalPage({ ...editingPage, slug: cleanSlug });
                      setSelectedSlug(cleanSlug);
                      setEditingPage(null);
                    }}
                    className="mb-3 p-3 rounded-xl bg-[#fff8e8] border border-[#E8DABB] space-y-2"
                  >
                    <input
                      type="text"
                      required
                      maxLength={140}
                      placeholder="Page Title"
                      value={editingPage.title}
                      onChange={(e) =>
                        setEditingPage({ ...editingPage, title: e.target.value })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                    <input
                      type="text"
                      required
                      maxLength={64}
                      placeholder="URL Slug (e.g. bpsc-updates)"
                      value={editingPage.slug}
                      onChange={(e) =>
                        setEditingPage({
                          ...editingPage,
                          slug: sanitizeSlug(e.target.value),
                        })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                    <input
                      type="text"
                      maxLength={300}
                      placeholder="Subtitle / Description"
                      value={editingPage.subtitle}
                      onChange={(e) =>
                        setEditingPage({ ...editingPage, subtitle: e.target.value })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={editingPage.navGroup}
                        onChange={(e) =>
                          setEditingPage({
                            ...editingPage,
                            navGroup: e.target.value as NavGroupType,
                          })
                        }
                        className="p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                      >
                        <option value="primary">Primary</option>
                        <option value="university">University</option>
                        <option value="services">Services</option>
                        <option value="info">Info</option>
                      </select>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-[#26306B]">
                        <input
                          type="checkbox"
                          checked={editingPage.showInHeader}
                          onChange={(e) =>
                            setEditingPage({
                              ...editingPage,
                              showInHeader: e.target.checked,
                            })
                          }
                        />
                        <span>Header में दिखाएँ</span>
                      </label>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPage(null)}
                        className="px-2.5 py-1 rounded border border-[#E8DABB] bg-white text-xs cursor-pointer"
                      >
                        रद्द
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1 rounded bg-[#B8322A] text-white text-xs font-bold cursor-pointer"
                      >
                        Save Page
                      </button>
                    </div>
                  </form>
                )}

                <div className="max-h-[540px] overflow-y-auto space-y-1.5 pr-1">
                  {portalPages.map((pg, idx) => (
                    <div
                      key={pg.id}
                      draggable
                      onDragStart={() => setDragPageIdx(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragPageIdx !== null && dragPageIdx !== idx) {
                          void reorderPortalPages(
                            reorderArray(portalPages, dragPageIdx, idx)
                          );
                        }
                        setDragPageIdx(null);
                      }}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 cursor-pointer ${
                        selectedSlug === pg.slug
                          ? 'bg-[#FCEFD2] border-[#B8322A]'
                          : 'bg-white border-[#E8DABB] hover:bg-[#FBF6EC]'
                      }`}
                      onClick={() => setSelectedSlug(pg.slug)}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <GripVertical className="w-3.5 h-3.5 text-[#6B6478] shrink-0 cursor-grab" />
                        <div className="min-w-0">
                          <p className="text-xs font-extrabold text-[#26306B] truncate">
                            {pg.title}
                          </p>
                          <p className="text-[10px] text-[#6B6478] truncate">
                            /{pg.slug} · {pg.navGroup}
                            {pg.showInHeader ? ' · Header' : ''}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingPage(pg);
                          }}
                          className="p-1 rounded border border-[#E8DABB] bg-white text-[#26306B] cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        {pg.slug !== 'home' && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              void deletePortalPage(pg.id);
                            }}
                            className="p-1 rounded border border-[#E8DABB] bg-white text-[#B8322A] cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Cards & Articles inside Selected Page (Drag & Drop + CRUD) */}
              <div className="lg:col-span-8 space-y-5">
                {/* CARDS PANEL */}
                <div className="mn-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h2 className="text-base font-extrabold text-[#26306B]">
                        Cards on &ldquo;{selectedPageObj?.title || selectedSlug}&rdquo;
                      </h2>
                      <p className="text-xs text-[#6B6478]">
                        कार्ड्स को Drag &amp; Drop से रीऑर्डर करें, आर्टिकल जोड़ें या नया कार्ड बनाएँ।
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(selectedSlug)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E8DABB] bg-[#FBF6EC] text-[#26306B] text-xs font-bold hover:bg-[#FCEFD2] cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live पेज देखें</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingCard({
                            id: '',
                            pageSlug: selectedSlug,
                            title: '',
                            description: '',
                            linkLabel: 'Open / अधिक जानकारी →',
                            targetRoute: '',
                            metaText: '',
                            articleId: '',
                            order: selectedPageCards.length,
                            visible: true,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B8322A] text-white text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>नया Card जोड़ें</span>
                      </button>
                    </div>
                  </div>

                  {editingCard && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        await savePageCard(editingCard);
                        setEditingCard(null);
                      }}
                      className="mb-4 p-4 rounded-xl bg-[#fff8e8] border border-[#E8DABB] grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      <div>
                        <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                          Card Title
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={160}
                          value={editingCard.title}
                          onChange={(e) =>
                            setEditingCard({ ...editingCard, title: e.target.value })
                          }
                          className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                          Target Route (Slug या https:// URL)
                        </label>
                        <input
                          type="text"
                          maxLength={300}
                          placeholder="उदा: admission या https://www.lnmu.ac.in/"
                          value={editingCard.targetRoute}
                          onChange={(e) =>
                            setEditingCard({
                              ...editingCard,
                              targetRoute: e.target.value,
                            })
                          }
                          className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                          Description
                        </label>
                        <textarea
                          required
                          rows={2}
                          maxLength={500}
                          value={editingCard.description}
                          onChange={(e) =>
                            setEditingCard({
                              ...editingCard,
                              description: e.target.value,
                            })
                          }
                          className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2 p-3 rounded-lg bg-[#FCEFD2]/60 border border-[#E8DABB]">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <label className="text-[11px] font-extrabold text-[#26306B] flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-[#B8322A]" />
                            <span>लिंक्ड आर्टिकल / गाइड (वैकल्पिक)</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => openNewArticleEditor(true)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#26306B] text-white text-[10px] font-bold cursor-pointer"
                          >
                            <FileText className="w-3 h-3" />
                            <span>+ इस कार्ड के लिए नया आर्टिकल लिखें</span>
                          </button>
                        </div>
                        <select
                          value={editingCard.articleId || ''}
                          onChange={(e) =>
                            setEditingCard({
                              ...editingCard,
                              articleId: e.target.value,
                            })
                          }
                          className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                        >
                          <option value="">-- कोई आर्टिकल लिंक नहीं --</option>
                          {pageArticles.map((art) => (
                            <option key={art.id} value={art.id}>
                              {art.title} (/{art.pageSlug})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                          Link Button Label
                        </label>
                        <input
                          type="text"
                          maxLength={80}
                          value={editingCard.linkLabel}
                          onChange={(e) =>
                            setEditingCard({
                              ...editingCard,
                              linkLabel: e.target.value,
                            })
                          }
                          className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                          Meta Note (जब लिंक न हो)
                        </label>
                        <input
                          type="text"
                          maxLength={80}
                          value={editingCard.metaText}
                          onChange={(e) =>
                            setEditingCard({
                              ...editingCard,
                              metaText: e.target.value,
                            })
                          }
                          className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingCard(null)}
                          className="px-3 py-1.5 rounded-lg border border-[#E8DABB] bg-white text-xs font-bold cursor-pointer"
                        >
                          रद्द करें
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-lg bg-[#B8322A] text-white text-xs font-bold cursor-pointer"
                        >
                          Save Card
                        </button>
                      </div>
                    </form>
                  )}

                  {selectedPageCards.length === 0 ? (
                    <div className="p-8 text-center rounded-xl border border-dashed border-[#E8DABB] text-xs text-[#6B6478]">
                      इस पेज पर अभी कोई कार्ड नहीं है। ऊपर दिए बटन से नया कार्ड जोड़ें।
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {selectedPageCards.map((card, idx) => {
                        const linkedArt = card.articleId
                          ? pageArticles.find((a) => a.id === card.articleId)
                          : undefined;
                        return (
                          <div
                            key={card.id}
                            draggable
                            onDragStart={() => setDragCardIdx(idx)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => {
                              if (dragCardIdx !== null && dragCardIdx !== idx) {
                                void reorderPageCards(
                                  selectedSlug,
                                  reorderArray(selectedPageCards, dragCardIdx, idx)
                                );
                              }
                              setDragCardIdx(null);
                            }}
                            className={`p-3.5 rounded-xl border bg-white flex items-start justify-between gap-3 cursor-grab active:cursor-grabbing ${
                              dragCardIdx === idx
                                ? 'border-[#B8322A] opacity-60'
                                : 'border-[#E8DABB]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <GripVertical className="w-4 h-4 text-[#6B6478] mt-0.5 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-extrabold text-[#26306B]">
                                  {card.title}{' '}
                                  {!card.visible && (
                                    <span className="text-[#B8322A]">(Hidden)</span>
                                  )}
                                </p>
                                <p className="text-[11px] text-[#6B6478] mt-0.5">
                                  {card.description}
                                </p>
                                <div className="flex flex-wrap items-center gap-3 mt-1">
                                  {linkedArt && (
                                    <span className="text-[10px] font-extrabold text-[#B8322A] inline-flex items-center gap-1">
                                      <BookOpen className="w-3 h-3" />
                                      लेख जुड़ा: {linkedArt.title}
                                    </span>
                                  )}
                                  {card.targetRoute && (
                                    <span className="text-[10px] font-semibold text-[#2E7D4F] truncate">
                                      Link: {card.targetRoute}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() =>
                                  void reorderPageCards(
                                    selectedSlug,
                                    reorderArray(selectedPageCards, idx, idx - 1)
                                  )
                                }
                                className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === selectedPageCards.length - 1}
                                onClick={() =>
                                  void reorderPageCards(
                                    selectedSlug,
                                    reorderArray(selectedPageCards, idx, idx + 1)
                                  )
                                }
                                className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void savePageCard({ ...card, visible: !card.visible })
                                }
                                className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                              >
                                {card.visible ? (
                                  <Eye className="w-3.5 h-3.5" />
                                ) : (
                                  <EyeOff className="w-3.5 h-3.5 text-[#B8322A]" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingCard(card)}
                                className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deletePageCard(card.id)}
                                className="p-1.5 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* PAGE ARTICLES PANEL (DRAG & DROP) */}
                <div className="mn-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h2 className="text-base font-extrabold text-[#26306B] flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#B8322A]" />
                        <span>
                          Articles &amp; Guides on &ldquo;
                          {selectedPageObj?.title || selectedSlug}&rdquo; (
                          {selectedPageArticles.length})
                        </span>
                      </h2>
                      <p className="text-xs text-[#6B6478]">
                        इस पेज के अंदर विस्तृत लेख, प्रक्रिया (Process) और स्टेप-बाय-स्टेप गाइड लिखें और Drag &amp; Drop से क्रम बदलें।
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openNewArticleEditor(false)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#26306B] hover:bg-[#1B2250] text-white text-xs font-extrabold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>नया आर्टिकल लिखें</span>
                    </button>
                  </div>

                  {selectedPageArticles.length === 0 ? (
                    <div className="p-6 text-center rounded-xl border border-dashed border-[#E8DABB] text-xs text-[#6B6478]">
                      इस पेज पर अभी कोई आर्टिकल नहीं है। ऊपर दिए बटन से पहला आर्टिकल या गाइड लिखें।
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {selectedPageArticles.map((art, idx) => (
                        <div
                          key={art.id}
                          draggable
                          onDragStart={() => setDragArticleIdx(idx)}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={() => {
                            if (dragArticleIdx !== null && dragArticleIdx !== idx) {
                              void reorderPageArticles(
                                selectedSlug,
                                reorderArray(selectedPageArticles, dragArticleIdx, idx)
                              );
                            }
                            setDragArticleIdx(null);
                          }}
                          className={`p-3.5 rounded-xl border bg-white flex items-start justify-between gap-3 cursor-grab active:cursor-grabbing ${
                            dragArticleIdx === idx
                              ? 'border-[#B8322A] opacity-60'
                              : 'border-[#E8DABB]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <GripVertical className="w-4 h-4 text-[#6B6478] mt-0.5 shrink-0" />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold mb-0.5">
                                <span className="text-[#B8322A] uppercase">
                                  {art.category || 'GUIDE'}
                                </span>
                                <span className="text-[#26306B]">
                                  ·{' '}
                                  {art.displayMode === 'inline'
                                    ? 'पेज पर पूरा दिखेगा'
                                    : 'कार्ड / अलग पेज'}
                                </span>
                                {!art.visible && (
                                  <span className="text-[#B8322A]">· Hidden</span>
                                )}
                              </div>
                              <p className="text-xs font-extrabold text-[#26306B]">
                                {art.title}
                              </p>
                              {art.subtitle && (
                                <p className="text-[11px] text-[#6B6478] mt-0.5 line-clamp-1">
                                  {art.subtitle}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onNavigate(`article/${art.id}`)}
                              className="px-2 py-1.5 rounded border border-[#E8DABB] bg-[#FBF6EC] text-[10px] font-bold text-[#26306B] cursor-pointer"
                            >
                              देखें
                            </button>
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() =>
                                void reorderPageArticles(
                                  selectedSlug,
                                  reorderArray(selectedPageArticles, idx, idx - 1)
                                )
                              }
                              className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === selectedPageArticles.length - 1}
                              onClick={() =>
                                void reorderPageArticles(
                                  selectedSlug,
                                  reorderArray(selectedPageArticles, idx, idx + 1)
                                )
                              }
                              className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                void savePageArticle({ ...art, visible: !art.visible })
                              }
                              className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                            >
                              {art.visible ? (
                                <Eye className="w-3.5 h-3.5" />
                              ) : (
                                <EyeOff className="w-3.5 h-3.5 text-[#B8322A]" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setLinkNewArticleToCard(false);
                                setEditingArticle(art);
                              }}
                              className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void deletePageArticle(art.id)}
                              className="p-1.5 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: NOTICES & UPDATES DRAG & DROP */}
          {activeTab === 'notices' && (
            <div className="mn-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-base font-extrabold text-[#26306B]">
                    Notices &amp; Academic Updates (Drag &amp; Drop)
                  </h2>
                  <p className="text-xs text-[#6B6478]">
                    नोटिस को ऊपर-नीचे Drag &amp; Drop करें, पिन करें या नया अपडेट प्रकाशित करें।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditingNotice({
                      id: '',
                      title: '',
                      category: 'Admission',
                      tagType: 'new',
                      tagLabel: 'नया',
                      issuingAuthority: 'Lalit Narayan Mithila University (LNMU)',
                      summary: '',
                      importantDates: '',
                      affectedGroups: '',
                      officialUrl: 'https://www.lnmu.ac.in/',
                      publishedDate: '2026',
                      order: notices.length,
                      pinned: false,
                      visible: true,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B8322A] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>नया नोटिस जोड़ें</span>
                </button>
              </div>

              {editingNotice && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await saveNotice(editingNotice);
                    setEditingNotice(null);
                  }}
                  className="mb-5 p-4 rounded-xl bg-[#fff8e8] border border-[#E8DABB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                >
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Notice Title
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={240}
                      value={editingNotice.title}
                      onChange={(e) =>
                        setEditingNotice({ ...editingNotice, title: e.target.value })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={editingNotice.category}
                      onChange={(e) =>
                        setEditingNotice({
                          ...editingNotice,
                          category: e.target.value,
                        })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Priority Tag
                    </label>
                    <select
                      value={editingNotice.tagType}
                      onChange={(e) =>
                        setEditingNotice({
                          ...editingNotice,
                          tagType: e.target.value as NoticeTagType,
                        })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    >
                      <option value="normal">Normal (सामान्य)</option>
                      <option value="new">New (नया)</option>
                      <option value="urgent">Urgent (अत्यावश्यक)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Tag Label
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={30}
                      value={editingNotice.tagLabel}
                      onChange={(e) =>
                        setEditingNotice({
                          ...editingNotice,
                          tagLabel: e.target.value,
                        })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Issuing Authority
                    </label>
                    <input
                      type="text"
                      maxLength={160}
                      value={editingNotice.issuingAuthority}
                      onChange={(e) =>
                        setEditingNotice({
                          ...editingNotice,
                          issuingAuthority: e.target.value,
                        })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Official URL
                    </label>
                    <input
                      type="text"
                      maxLength={300}
                      value={editingNotice.officialUrl}
                      onChange={(e) =>
                        setEditingNotice({
                          ...editingNotice,
                          officialUrl: e.target.value,
                        })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Published Date Label
                    </label>
                    <input
                      type="text"
                      maxLength={40}
                      value={editingNotice.publishedDate}
                      onChange={(e) =>
                        setEditingNotice({
                          ...editingNotice,
                          publishedDate: e.target.value,
                        })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Important Dates &amp; Who Is Affected
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        maxLength={400}
                        placeholder="महत्वपूर्ण तिथियाँ..."
                        value={editingNotice.importantDates}
                        onChange={(e) =>
                          setEditingNotice({
                            ...editingNotice,
                            importantDates: e.target.value,
                          })
                        }
                        className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                      />
                      <input
                        type="text"
                        maxLength={300}
                        placeholder="किन विद्यार्थियों पर लागू..."
                        value={editingNotice.affectedGroups}
                        onChange={(e) =>
                          setEditingNotice({
                            ...editingNotice,
                            affectedGroups: e.target.value,
                          })
                        }
                        className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                      Summary / विस्तृत विवरण
                    </label>
                    <textarea
                      rows={3}
                      maxLength={1200}
                      value={editingNotice.summary}
                      onChange={(e) =>
                        setEditingNotice({ ...editingNotice, summary: e.target.value })
                      }
                      className="w-full p-2 rounded-lg border border-[#E8DABB] bg-white text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3 flex items-center justify-between gap-3">
                    <label className="flex items-center gap-2 text-xs font-bold text-[#26306B]">
                      <input
                        type="checkbox"
                        checked={editingNotice.pinned}
                        onChange={(e) =>
                          setEditingNotice({
                            ...editingNotice,
                            pinned: e.target.checked,
                          })
                        }
                      />
                      <span>सबसे ऊपर Pin करें</span>
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingNotice(null)}
                        className="px-3 py-1.5 rounded-lg border border-[#E8DABB] bg-white text-xs font-bold cursor-pointer"
                      >
                        रद्द करें
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-[#B8322A] text-white text-xs font-bold cursor-pointer"
                      >
                        Save Notice
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="space-y-2.5">
                {notices.map((notice, idx) => (
                  <div
                    key={notice.id}
                    draggable
                    onDragStart={() => setDragNoticeIdx(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragNoticeIdx !== null && dragNoticeIdx !== idx) {
                        void reorderNotices(
                          reorderArray(notices, dragNoticeIdx, idx)
                        );
                      }
                      setDragNoticeIdx(null);
                    }}
                    className={`p-3.5 rounded-xl border bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-grab active:cursor-grabbing ${
                      dragNoticeIdx === idx
                        ? 'border-[#B8322A] opacity-60'
                        : 'border-[#E8DABB]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <GripVertical className="w-4 h-4 text-[#6B6478] mt-1 shrink-0" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#FCEFD2] text-[#B8322A]">
                            {notice.tagLabel}
                          </span>
                          <span className="text-[11px] font-bold text-[#26306B]">
                            {notice.category}
                          </span>
                          {notice.pinned && (
                            <span className="text-[10px] font-extrabold text-[#B8322A]">
                              · Pinned
                            </span>
                          )}
                          {!notice.visible && (
                            <span className="text-[10px] font-extrabold text-[#6B6478]">
                              · Hidden
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-extrabold text-[#1F2340]">
                          {notice.title}
                        </p>
                        <p className="text-[11px] text-[#6B6478] truncate">
                          {notice.issuingAuthority}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          void reorderNotices(reorderArray(notices, idx, idx - 1))
                        }
                        className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === notices.length - 1}
                        onClick={() =>
                          void reorderNotices(reorderArray(notices, idx, idx + 1))
                        }
                        className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void saveNotice({ ...notice, pinned: !notice.pinned })
                        }
                        className={`p-1.5 rounded border border-[#E8DABB] cursor-pointer ${
                          notice.pinned
                            ? 'bg-[#FCEFD2] text-[#B8322A]'
                            : 'text-[#6B6478]'
                        }`}
                        title="Pin / Unpin"
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void saveNotice({ ...notice, visible: !notice.visible })
                        }
                        className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                      >
                        {notice.visible ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5 text-[#B8322A]" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingNotice(notice)}
                        className="p-1.5 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteNotice(notice.id)}
                        className="p-1.5 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: GLOBAL SITE SETTINGS */}
          {activeTab === 'settings' && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await saveSiteConfig(cfgDraft);
              }}
              className="mn-card p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="md:col-span-2">
                <h2 className="text-base font-extrabold text-[#26306B]">
                  Global Header, Hero, Contact &amp; Footer Settings
                </h2>
                <p className="text-xs text-[#6B6478]">
                  यहाँ किए गए बदलाव पूरे पोर्टल पर तुरंत दिखाई देंगे।
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Top Bar Left Text
                </label>
                <input
                  type="text"
                  maxLength={140}
                  value={cfgDraft.topLeftText}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, topLeftText: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Top Bar Right Text
                </label>
                <input
                  type="text"
                  maxLength={140}
                  value={cfgDraft.topRightText}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, topRightText: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Brand Title
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={cfgDraft.brandTitle}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, brandTitle: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Brand Subtitle
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={cfgDraft.brandSubtitle}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, brandSubtitle: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Hero Title Line 1
                </label>
                <input
                  type="text"
                  required
                  maxLength={160}
                  value={cfgDraft.heroTitleLine1}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, heroTitleLine1: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Hero Title Highlight
                </label>
                <input
                  type="text"
                  maxLength={80}
                  value={cfgDraft.heroTitleHighlight}
                  onChange={(e) =>
                    setCfgDraft({
                      ...cfgDraft,
                      heroTitleHighlight: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Hero Subtitle
                </label>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={cfgDraft.heroSubtitle}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, heroSubtitle: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Contact Email
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={cfgDraft.contactEmail}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, contactEmail: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Contact Telegram URL
                </label>
                <input
                  type="text"
                  maxLength={200}
                  value={cfgDraft.contactTelegram}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, contactTelegram: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Disclaimer Banner Text
                </label>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={cfgDraft.disclaimerText}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, disclaimerText: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-[#26306B] mb-1">
                  Footer Copyright &amp; Notice
                </label>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={cfgDraft.footerCopy}
                  onChange={(e) =>
                    setCfgDraft({ ...cfgDraft, footerCopy: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold cursor-pointer transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>सभी सेटिंग्स सेव करें</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 5: INBOX & ADMINS */}
          {activeTab === 'inbox' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 mn-card p-5">
                <h2 className="text-base font-extrabold text-[#26306B] mb-3">
                  Student Contact &amp; Feedback Inbox ({submissions.length})
                </h2>
                {submissions.length === 0 ? (
                  <p className="text-xs text-[#6B6478] py-6 text-center">
                    अभी कोई नया संदेश या रिपोर्ट प्राप्त नहीं हुई है।
                  </p>
                ) : (
                  <div className="divide-y divide-[#F0E5CC]">
                    {submissions.map((sub) => (
                      <div key={sub.id} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#FCEFD2] text-[#26306B] mr-2">
                              {sub.type}
                            </span>
                            <strong className="text-xs font-extrabold text-[#1F2340]">
                              {sub.subject}
                            </strong>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                void updateSubmissionStatus(
                                  sub.id,
                                  sub.status === 'open' ? 'resolved' : 'open'
                                )
                              }
                              className={`px-2.5 py-1 rounded text-[10px] font-extrabold cursor-pointer ${
                                sub.status === 'resolved'
                                  ? 'bg-[#e9f7ef] text-[#2E7D4F]'
                                  : 'bg-[#fff7e5] text-[#b96d00]'
                              }`}
                            >
                              {sub.status === 'resolved'
                                ? 'Resolved'
                                : 'Mark Resolved'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void deleteSubmission(sub.id)}
                              className="p-1 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-[#6B6478] mt-1.5">
                          {sub.message}
                        </p>
                        <p className="text-[10px] text-[#6B6478] mt-1">
                          प्रेषक: {sub.senderName} · श्रेणी: {sub.category}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 mn-card p-5">
                <h2 className="text-base font-extrabold text-[#26306B] flex items-center gap-2 mb-3">
                  <UserPlus className="w-4 h-4 text-[#B8322A]" />
                  <span>Admin Access Management</span>
                </h2>
                <div className="space-y-2.5 mb-4">
                  <div className="p-3 rounded-xl bg-[#FBF6EC] border border-[#E8DABB] text-xs">
                    <p className="font-extrabold text-[#26306B]">
                      Primary Owner (Bootstrapped)
                    </p>
                    <p className="text-[#6B6478]">{BOOTSTRAPPED_ADMIN_EMAIL}</p>
                  </div>
                  {BOOTSTRAPPED_CO_ADMIN_EMAILS.map((email) => (
                    <div
                      key={email}
                      className="p-3 rounded-xl bg-[#FBF6EC] border border-[#E8DABB] text-xs"
                    >
                      <p className="font-extrabold text-[#26306B]">
                        Co-Admin (Google Sign-In)
                      </p>
                      <p className="text-[#6B6478]">{email}</p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await addAdminUser(newAdminUid, newAdminEmail);
                    setNewAdminUid('');
                    setNewAdminEmail('');
                  }}
                  className="space-y-2.5 mb-4"
                >
                  <input
                    type="text"
                    required
                    placeholder="Co-Admin Firebase UID"
                    value={newAdminUid}
                    onChange={(e) => setNewAdminUid(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Co-Admin Email"
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-xs bg-white"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#26306B] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Co-Admin जोड़ें
                  </button>
                </form>

                <div className="divide-y divide-[#F0E5CC]">
                  {adminUsers.map((adm) => (
                    <div
                      key={adm.uid}
                      className="py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#1F2340] truncate">
                          {adm.email}
                        </p>
                        <p className="text-[10px] text-[#6B6478] truncate">
                          UID: {adm.uid}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void removeAdminUser(adm.uid)}
                        className="p-1.5 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {editingArticle && (
        <ArticleEditorModal
          initial={editingArticle}
          pages={portalPages}
          onClose={() => {
            setEditingArticle(null);
            setLinkNewArticleToCard(false);
          }}
          onSave={async (next) => {
            const savedId = await savePageArticle(next);
            if (linkNewArticleToCard && editingCard && savedId) {
              setEditingCard({ ...editingCard, articleId: savedId });
            }
          }}
        />
      )}
    </div>
  );
}
