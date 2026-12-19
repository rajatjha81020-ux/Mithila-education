import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calculator,
  ExternalLink,
  GraduationCap,
  Pin,
  Search,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { HomeSectionKey, NoticeItem } from '../types/portal';

interface HomeViewProps {
  onNavigate: (route: string) => void;
  onSelectNotice: (notice: NoticeItem) => void;
  onOpenArticle: (articleId: string) => void;
}

export function HomeView({
  onNavigate,
  onSelectNotice,
  onOpenArticle,
}: HomeViewProps) {
  const {
    siteConfig,
    platforms,
    notices,
    pageCards,
    pageArticles,
    portalPages,
    studentProfile,
    toggleSaveNotice,
  } = usePortal();

  const [searchQuery, setSearchQuery] = useState('');

  // Quick calculator state inside home tools section
  const [marks, setMarks] = useState('');
  const [totalMarks, setTotalMarks] = useState('');

  const visiblePlatforms = useMemo(
    () => platforms.filter((p) => p.visible).sort((a, b) => a.order - b.order),
    [platforms]
  );

  const visibleNotices = useMemo(
    () => notices.filter((n) => n.visible),
    [notices]
  );

  const homeLatestCards = useMemo(
    () =>
      pageCards
        .filter((c) => c.pageSlug === 'home' && c.visible)
        .sort((a, b) => a.order - b.order),
    [pageCards]
  );

  const globalSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const matchedNotices = visibleNotices.filter((n) =>
      `${n.title} ${n.category} ${n.issuingAuthority} ${n.summary}`.toLowerCase().includes(q)
    );
    const matchedPages = portalPages.filter(
      (p) =>
        p.slug !== 'home' &&
        `${p.title} ${p.subtitle} ${p.slug}`.toLowerCase().includes(q)
    );
    const matchedCards = pageCards.filter(
      (c) =>
        c.visible &&
        `${c.title} ${c.description} ${c.metaText}`.toLowerCase().includes(q)
    );
    const matchedArticles = pageArticles.filter(
      (a) =>
        a.visible &&
        `${a.title} ${a.subtitle} ${a.category} ${a.body}`.toLowerCase().includes(q)
    );

    return { matchedNotices, matchedPages, matchedCards, matchedArticles };
  }, [pageArticles, pageCards, portalPages, searchQuery, visibleNotices]);

  const percentResult = useMemo(() => {
    const m = Number(marks);
    const t = Number(totalMarks);
    if (!marks || !totalMarks || t <= 0) return null;
    return `${((m / t) * 100).toFixed(2)}%`;
  }, [marks, totalMarks]);

  const renderSection = (key: HomeSectionKey) => {
    switch (key) {
      case 'platforms':
        return (
          <section key="platforms" className="py-7">
            <div className="max-w-[1220px] mx-auto px-4">
              <div className="flex items-end justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-[21px] font-extrabold text-[#26306B]">
                    Explore Mithilanetwork
                  </h2>
                  <p className="text-xs text-[#6B6478]">
                    सभी प्रमुख शैक्षणिक सेवाएँ और अनुभाग एक क्लिक में खोलें।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('sitemap')}
                  className="text-xs font-extrabold text-[#B8322A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  सभी पेज देखें →
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {visiblePlatforms.map((plat) => (
                  <button
                    key={plat.id}
                    type="button"
                    onClick={() => onNavigate(plat.targetRoute)}
                    className="mn-card p-4 text-center hover:border-[#B8322A] hover:-translate-y-0.5 transition cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-[13px] bg-[#FCEFD2] text-[#B8322A] grid place-items-center mx-auto mb-2.5 font-extrabold text-sm">
                      {plat.code}
                    </div>
                    <b className="block text-[13px] font-extrabold text-[#1F2340]">
                      {plat.title}
                    </b>
                    <small className="block text-[11px] text-[#6B6478] mt-0.5">
                      {plat.subtitle}
                    </small>
                  </button>
                ))}
              </div>
            </div>
          </section>
        );

      case 'notices':
        return (
          <section key="notices" className="py-7">
            <div className="max-w-[1220px] mx-auto px-4">
              <div className="flex items-end justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-[21px] font-extrabold text-[#26306B]">
                    नवीनतम नोटिस एवं सूचनाएँ
                  </h2>
                  <p className="text-xs text-[#6B6478]">
                    विश्वविद्यालय, बोर्ड, छात्रवृत्ति और परीक्षा अलर्ट।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('updates')}
                  className="text-xs font-extrabold text-[#B8322A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  सभी अपडेट देखें →
                </button>
              </div>
              <div className="mn-card p-4 sm:p-5 divide-y divide-[#F0E5CC]">
                {visibleNotices.slice(0, 6).map((notice) => {
                  const isSaved = studentProfile?.savedNoticeIds.includes(notice.id);
                  return (
                    <div
                      key={notice.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectNotice(notice)}
                        className="flex items-start gap-3 text-left flex-1 group cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 px-2 py-1 rounded-md text-[10px] font-extrabold shrink-0 ${
                            notice.tagType === 'urgent'
                              ? 'bg-[#fff0ef] text-[#E53935]'
                              : notice.tagType === 'new'
                              ? 'bg-[#fff7e5] text-[#b96d00]'
                              : 'bg-[#e9f7ef] text-[#2E7D4F]'
                          }`}
                        >
                          {notice.tagLabel}
                        </span>
                        <div className="min-w-0">
                          <b className="block text-[13.5px] font-bold text-[#1F2340] group-hover:text-[#B8322A] transition leading-snug">
                            {notice.pinned && (
                              <Pin className="w-3.5 h-3.5 inline mr-1.5 text-[#B8322A]" />
                            )}
                            {notice.title}
                          </b>
                          <span className="block text-[11px] text-[#6B6478] mt-1 tabular-nums">
                            {notice.issuingAuthority} · {notice.category} ·{' '}
                            {notice.publishedDate}
                          </span>
                        </div>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => void toggleSaveNotice(notice.id)}
                          title="नोटिस सेव करें"
                          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            isSaved
                              ? 'bg-[#FCEFD2] border-[#E8A317] text-[#B8322A]'
                              : 'border-[#E8DABB] text-[#6B6478] hover:text-[#26306B]'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectNotice(notice)}
                          className="text-xs font-extrabold text-[#B8322A] hover:underline whitespace-nowrap cursor-pointer"
                        >
                          विवरण →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'latest':
        return (
          <section key="latest" className="py-7">
            <div className="max-w-[1220px] mx-auto px-4">
              <div className="flex items-end justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-[21px] font-extrabold text-[#26306B]">
                    Latest Sections
                  </h2>
                  <p className="text-xs text-[#6B6478]">
                    महत्वपूर्ण विश्वविद्यालय, परीक्षा और छात्र सेवा पोर्टल।
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {homeLatestCards.map((card) => (
                  <article
                    key={card.id}
                    className="mn-card p-4.5 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-[14.5px] font-extrabold text-[#26306B]">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[#6B6478] mt-1.5 mb-3">
                        {card.description}
                      </p>
                    </div>
                    {(card.articleId || card.targetRoute) && (
                      <button
                        type="button"
                        onClick={() =>
                          card.articleId
                            ? onOpenArticle(card.articleId)
                            : onNavigate(card.targetRoute)
                        }
                        className="text-xs font-extrabold text-[#B8322A] hover:underline text-left inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>
                          {card.linkLabel ||
                            (card.articleId ? 'पूरा लेख पढ़ें' : 'Open / अधिक जानकारी')}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        );

      case 'tools':
        return (
          <section key="tools" className="py-7">
            <div className="max-w-[1220px] mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="mn-card p-5 lg:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-extrabold text-[#26306B] flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-[#B8322A]" />
                      त्वरित अंक प्रतिशत कैलकुलेटर
                    </h3>
                    <p className="text-xs text-[#6B6478] mt-1">
                      अंक दर्ज करें और तुरंत प्रतिशत जानें, या सभी छात्र टूल खोलें।
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <input
                      type="number"
                      value={marks}
                      onChange={(e) => setMarks(e.target.value)}
                      placeholder="प्राप्त अंक"
                      className="w-28 px-3 py-2 rounded-xl border border-[#E8DABB] text-xs bg-white tabular-nums"
                    />
                    <input
                      type="number"
                      value={totalMarks}
                      onChange={(e) => setTotalMarks(e.target.value)}
                      placeholder="कुल अंक"
                      className="w-28 px-3 py-2 rounded-xl border border-[#E8DABB] text-xs bg-white tabular-nums"
                    />
                    <div className="px-3.5 py-2 rounded-xl bg-[#FCEFD2] text-[#26306B] text-xs font-extrabold tabular-nums">
                      {percentResult || '0.00%'}
                    </div>
                  </div>
                </div>

                <div className="mn-card p-5 flex flex-col justify-between bg-[#fffdf9]">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#26306B]">
                      RTI Draft & Age Tools
                    </h3>
                    <p className="text-xs text-[#6B6478] mt-1">
                      LNMU, BSEB या UGC के लिए RTI प्रारूप तैयार करें।
                    </p>
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('tools')}
                      className="text-xs font-extrabold text-[#B8322A] hover:underline cursor-pointer"
                    >
                      Tools खोलें →
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('rti')}
                      className="text-xs font-extrabold text-[#26306B] hover:underline cursor-pointer"
                    >
                      RTI Draft →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="mn-hero-gradient py-8 sm:py-10 border-b border-[#E8DABB]">
        <div className="max-w-[1220px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-center">
          <div>
            <span className="inline-block bg-[#F9E2AE] text-[#B8322A] px-3 py-1.5 rounded-full text-[11px] font-extrabold tracking-wide">
              {siteConfig.heroEyebrow}
            </span>
            <h1 className="text-[30px] sm:text-[42px] lg:text-[46px] font-extrabold leading-[1.12] text-[#26306B] mt-3.5 mb-2.5 text-balance">
              {siteConfig.heroTitleLine1}
              <br />
              <span className="text-[#B8322A]">{siteConfig.heroTitleHighlight}</span>
            </h1>
            <p className="text-sm text-[#6B6478] max-w-[660px]">
              {siteConfig.heroSubtitle}
            </p>

            {/* Live Global Search */}
            <div className="flex flex-col sm:flex-row gap-2 bg-white border border-[#E8DABB] p-2 rounded-[15px] shadow-[0_12px_32px_rgba(38,48,107,0.08)] mt-5">
              <div className="flex items-center gap-2 flex-1 px-2">
                <Search className="w-4 h-4 text-[#6B6478] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={siteConfig.heroSearchPlaceholder}
                  className="w-full py-2 text-sm outline-none bg-transparent"
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate('updates')}
                className="bg-[#B8322A] hover:bg-[#9c2821] text-white rounded-[11px] px-5 py-2.5 text-sm font-extrabold transition whitespace-nowrap shrink-0 cursor-pointer"
              >
                Updates देखें
              </button>
            </div>
          </div>

          {/* Dark Navy Student Dashboard Summary Card */}
          <div className="bg-[#26306B] text-white rounded-[24px] p-6 shadow-[0_20px_45px_rgba(38,48,107,0.22)]">
            <h3 className="text-lg font-extrabold">{siteConfig.dashboardTitle}</h3>
            <p className="text-[#cbd5e1] text-xs mt-1 mb-4">
              {siteConfig.dashboardSubtitle}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('ug-details')}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-[14px] p-3.5 text-left transition cursor-pointer"
              >
                <strong className="text-xl font-extrabold block">UG</strong>
                <small className="text-[#cbd5e1] text-[11px]">
                  Admission • Exam • Result
                </small>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pg-details')}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-[14px] p-3.5 text-left transition cursor-pointer"
              >
                <strong className="text-xl font-extrabold block">PG</strong>
                <small className="text-[#cbd5e1] text-[11px]">
                  Admission • Merit • Exam
                </small>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('net')}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-[14px] p-3.5 text-left transition cursor-pointer"
              >
                <strong className="text-xl font-extrabold block">NET</strong>
                <small className="text-[#cbd5e1] text-[11px]">
                  JRF • Assistant Professor
                </small>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('guides')}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-[14px] p-3.5 text-left transition cursor-pointer"
              >
                <strong className="text-xl font-extrabold block">Help</strong>
                <small className="text-[#cbd5e1] text-[11px]">
                  Guides • Tools • Links
                </small>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('scholarship')}
                className="col-span-2 bg-[#E8A317] hover:bg-[#f2b32d] text-[#1B2250] rounded-[14px] px-4 py-3 text-left transition flex items-center justify-between gap-2 cursor-pointer"
              >
                <div>
                  <strong className="text-sm font-extrabold flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>Scholarship Hub</span>
                  </strong>
                  <small className="text-[11px] font-semibold text-[#1B2250]/80">
                    Kanya Utthan (₹50K/₹25K) • PMS • NSP • Medhavriti
                  </small>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Instant Live Search Results Banner when query typed */}
      {globalSearchResults && (
        <section className="py-6 bg-white border-b border-[#E8DABB]">
          <div className="max-w-[1220px] mx-auto px-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-extrabold text-[#26306B]">
                खोज परिणाम: &ldquo;{searchQuery}&rdquo;
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#B8322A] hover:underline cursor-pointer"
              >
                खोज साफ़ करें
              </button>
            </div>

            {globalSearchResults.matchedNotices.length === 0 &&
            globalSearchResults.matchedPages.length === 0 &&
            globalSearchResults.matchedCards.length === 0 &&
            globalSearchResults.matchedArticles.length === 0 ? (
              <p className="text-xs text-[#6B6478] py-3">
                कोई मिलता-जुलता परिणाम नहीं मिला। कृपया अन्य शब्द आज़माएँ।
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {globalSearchResults.matchedNotices.slice(0, 4).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => onSelectNotice(n)}
                    className="p-3.5 rounded-xl border border-[#E8DABB] bg-[#FBF6EC] text-left hover:border-[#B8322A] cursor-pointer"
                  >
                    <span className="text-[10px] font-extrabold text-[#B8322A]">
                      NOTICE · {n.category}
                    </span>
                    <p className="text-xs font-bold text-[#26306B] mt-1">{n.title}</p>
                  </button>
                ))}
                {globalSearchResults.matchedPages.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onNavigate(p.slug)}
                    className="p-3.5 rounded-xl border border-[#E8DABB] bg-[#FBF6EC] text-left hover:border-[#B8322A] cursor-pointer"
                  >
                    <span className="text-[10px] font-extrabold text-[#26306B]">
                      PAGE
                    </span>
                    <p className="text-xs font-bold text-[#26306B] mt-1">{p.title}</p>
                    <p className="text-[11px] text-[#6B6478] mt-0.5 line-clamp-1">
                      {p.subtitle}
                    </p>
                  </button>
                ))}
                {globalSearchResults.matchedArticles.slice(0, 4).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onOpenArticle(a.id)}
                    className="p-3.5 rounded-xl border border-[#E8DABB] bg-[#FCEFD2]/60 text-left hover:border-[#B8322A] cursor-pointer"
                  >
                    <span className="text-[10px] font-extrabold text-[#B8322A]">
                      ARTICLE · {a.category || a.pageSlug}
                    </span>
                    <p className="text-xs font-bold text-[#26306B] mt-1">{a.title}</p>
                    {a.subtitle && (
                      <p className="text-[11px] text-[#6B6478] mt-0.5 line-clamp-1">
                        {a.subtitle}
                      </p>
                    )}
                  </button>
                ))}
                {globalSearchResults.matchedCards.slice(0, 4).map((c) => {
                  const isExt = c.targetRoute.startsWith('http') && !c.articleId;
                  return isExt ? (
                    <a
                      key={c.id}
                      href={c.targetRoute}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl border border-[#E8DABB] bg-[#FBF6EC] text-left hover:border-[#B8322A]"
                    >
                      <span className="text-[10px] font-extrabold text-[#2E7D4F] inline-flex items-center gap-1">
                        EXTERNAL LINK <ExternalLink className="w-3 h-3" />
                      </span>
                      <p className="text-xs font-bold text-[#26306B] mt-1">{c.title}</p>
                      <p className="text-[11px] text-[#6B6478] mt-0.5 line-clamp-1">
                        {c.description}
                      </p>
                    </a>
                  ) : (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() =>
                        c.articleId
                          ? onOpenArticle(c.articleId)
                          : onNavigate(c.targetRoute || c.pageSlug)
                      }
                      className="p-3.5 rounded-xl border border-[#E8DABB] bg-[#FBF6EC] text-left hover:border-[#B8322A] cursor-pointer"
                    >
                      <span className="text-[10px] font-extrabold text-[#2E7D4F]">
                        SECTION · {c.pageSlug}
                      </span>
                      <p className="text-xs font-bold text-[#26306B] mt-1">{c.title}</p>
                      <p className="text-[11px] text-[#6B6478] mt-0.5 line-clamp-1">
                        {c.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Prominent Scholarship Schemes Section on Homepage */}
      <section className="py-7 bg-[#fff8e8] border-y border-[#E8DABB]">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8322A]">
                Bihar &amp; Central Scholarships
              </p>
              <h2 className="text-[21px] font-extrabold text-[#26306B] flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#B8322A]" />
                <span>प्रमुख छात्रवृत्ति योजनाएँ</span>
              </h2>
              <p className="text-xs text-[#6B6478] mt-0.5">
                कन्या उत्थान, Bihar PMS, NSP, मेधावृत्ति, Student Credit Card व सभी योजनाओं के आवेदन गाइड।
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('scholarship')}
              className="text-xs font-extrabold text-[#B8322A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              सभी छात्रवृत्ति देखें →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {[
              {
                slug: 'kanya-utthan',
                badge: '₹50,000 / ₹25,000',
                title: 'Mukhyamantri Kanya Utthan Yojana',
                desc: 'स्नातक (UG) ₹50,000 व इंटरमीडिएट ₹25,000 प्रोत्साहन — MedhaSoft लिस्ट, पात्रता व आवेदन गाइड।',
                cta: 'Kanya Utthan गाइड →',
              },
              {
                slug: 'pms-bihar',
                badge: 'BC • EBC • SC • ST',
                title: 'Bihar Post Matric Scholarship (PMS)',
                desc: 'मैट्रिक के बाद इंटर, UG, PG व डिप्लोमा छात्रों के लिए ऑनलाइन आवेदन व सत्यापन प्रक्रिया।',
                cta: 'PMS Online गाइड →',
              },
              {
                slug: 'national-scholarship',
                badge: 'Central • OTR',
                title: 'National Scholarship Portal (NSP)',
                desc: 'केंद्र सरकार की छात्रवृत्तियाँ — OTR Registration, e-KYC, Fresh/Renewal और Status।',
                cta: 'NSP गाइड →',
              },
              {
                slug: 'medhavriti',
                badge: 'Class 10 & 12',
                title: 'Medhavriti & Matric/Inter Protsahan',
                desc: 'प्रथम/द्वितीय श्रेणी प्रोत्साहन राशि (₹8,000 से ₹25,000) व आवेदन चरण।',
                cta: 'मेधावृत्ति देखें →',
              },
              {
                slug: 'student-credit-card',
                badge: 'Up to ₹4 Lakh',
                title: 'Bihar Student Credit Card (BSCC)',
                desc: 'उच्च शिक्षा के लिए 1%–4% ब्याज दर पर ₹4 लाख तक का शिक्षा ऋण (MNSSBY / DRCC)।',
                cta: 'BSCC जानकारी →',
              },
              {
                slug: 'other-scholarships',
                badge: 'All India Schemes',
                title: 'CSS, INSPIRE, AICTE & UGC',
                desc: 'Central Sector Scheme, Pragati, Saksham, INSPIRE, NMMS व अल्पसंख्यक छात्रवृत्तियाँ।',
                cta: 'अन्य योजनाएँ देखें →',
              },
            ].map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(item.slug)}
                className="mn-card p-4.5 text-left hover:border-[#B8322A] hover:-translate-y-0.5 transition flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wide text-[#B8322A] tabular-nums">
                    {item.badge}
                  </span>
                  <h3 className="text-[14.5px] font-extrabold text-[#26306B] mt-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6B6478] mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#B8322A]">
                  {item.cta}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamically Ordered Home Sections (controlled by Admin Drag & Drop) */}
      {siteConfig.homeSectionOrder.map((secKey) => renderSection(secKey))}

      {/* Disclaimer Banner */}
      <section className="py-4">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3.5 text-xs text-[#6B6478]">
            {siteConfig.disclaimerText}
          </div>
        </div>
      </section>
    </div>
  );
}
