import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Pin, Search } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { NoticeItem, PortalPage } from '../types/portal';

interface UpdatesAndArchiveViewProps {
  page: PortalPage;
  onNavigate: (route: string) => void;
  onSelectNotice: (notice: NoticeItem) => void;
}

export function UpdatesAndArchiveView({
  page,
  onNavigate,
  onSelectNotice,
}: UpdatesAndArchiveViewProps) {
  const { notices, pageCards, studentProfile, toggleSaveNotice, siteConfig } =
    usePortal();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleNotices = useMemo(
    () => notices.filter((n) => n.visible),
    [notices]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    visibleNotices.forEach((n) => set.add(n.category));
    return ['ALL', ...Array.from(set)];
  }, [visibleNotices]);

  const filteredNotices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleNotices.filter((n) => {
      const catMatch =
        selectedCategory === 'ALL' || n.category === selectedCategory;
      const textMatch =
        !q ||
        `${n.title} ${n.category} ${n.issuingAuthority} ${n.summary}`
          .toLowerCase()
          .includes(q);
      return catMatch && textMatch;
    });
  }, [searchQuery, selectedCategory, visibleNotices]);

  const sectionCards = useMemo(
    () =>
      pageCards
        .filter((c) => c.pageSlug === page.slug && c.visible)
        .sort((a, b) => a.order - b.order),
    [page.slug, pageCards]
  );

  return (
    <div>
      <section className="mn-title-gradient py-7 border-b border-[#E8DABB]">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="text-[11px] text-[#6B6478] mb-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#B8322A] font-semibold cursor-pointer"
            >
              Home
            </button>{' '}
            / <span>{page.title}</span>
          </div>
          <h1 className="text-2xl sm:text-[30px] font-extrabold text-[#26306B]">
            {page.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6478] mt-1.5">
            {page.subtitle}
          </p>
        </div>
      </section>

      {/* Live Filterable Notices List */}
      <section className="py-7">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#26306B] text-white'
                      : 'bg-white border border-[#E8DABB] text-[#3B3A5A] hover:bg-[#FCEFD2]'
                  }`}
                >
                  {cat === 'ALL' ? 'सभी श्रेणियाँ' : cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 bg-white border border-[#E8DABB] rounded-xl px-3 py-2 w-full md:w-72">
              <Search className="w-4 h-4 text-[#6B6478] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="नोटिस खोजें..."
                className="w-full text-xs outline-none bg-transparent"
              />
            </div>
          </div>

          <div className="mn-card p-4 sm:p-5 divide-y divide-[#F0E5CC]">
            {filteredNotices.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#6B6478]">
                चुनी गई श्रेणी में कोई नोटिस नहीं मिला।
              </p>
            ) : (
              filteredNotices.map((notice) => {
                const isSaved = studentProfile?.savedNoticeIds.includes(
                  notice.id
                );
                return (
                  <div
                    key={notice.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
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
                      <div>
                        <b className="block text-[14px] font-bold text-[#1F2340] group-hover:text-[#B8322A] transition">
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

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => void toggleSaveNotice(notice.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                          isSaved
                            ? 'bg-[#FCEFD2] border-[#E8A317] text-[#B8322A]'
                            : 'border-[#E8DABB] text-[#6B6478] hover:text-[#26306B]'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        <span>{isSaved ? 'Saved' : 'Save'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectNotice(notice)}
                        className="px-3 py-1.5 rounded-lg bg-[#B8322A] text-white text-xs font-bold hover:bg-[#9c2821] transition cursor-pointer"
                      >
                        पढ़ें →
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Category Cards */}
      {sectionCards.length > 0 && (
        <section className="pb-7">
          <div className="max-w-[1220px] mx-auto px-4">
            <h2 className="text-[20px] font-extrabold text-[#26306B] mb-4">
              संबंधित सूचना अनुभाग
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {sectionCards.map((card) => (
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
                  {card.targetRoute && (
                    <button
                      type="button"
                      onClick={() => onNavigate(card.targetRoute)}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B8322A] hover:underline cursor-pointer"
                    >
                      <span>{card.linkLabel || 'Open / अधिक जानकारी'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-4">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3.5 text-xs text-[#6B6478]">
            {siteConfig.disclaimerText}
          </div>
        </div>
      </section>
    </div>
  );
}
