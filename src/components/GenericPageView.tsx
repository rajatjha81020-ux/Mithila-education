import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { PageArticle, PageCard, PortalPage } from '../types/portal';
import { ArticleEditorModal } from './ArticleEditorModal';
import { QuickCardEditModal, QuickPageEditModal } from './InlinePageModals';
import { PageAdminBar } from './PageAdminBar';
import { RichArticleBody } from './RichArticleBody';

interface GenericPageViewProps {
  page: PortalPage;
  onNavigate: (route: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenAdminForPage: (slug: string) => void;
}

function swapItems<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export function GenericPageView({
  page,
  onNavigate,
  onOpenArticle,
  onOpenAdminForPage,
}: GenericPageViewProps) {
  const {
    isAdmin,
    user,
    pageCards,
    pageArticles,
    portalPages,
    siteConfig,
    savePortalPage,
    savePageCard,
    deletePageCard,
    reorderPageCards,
    savePageArticle,
    deletePageArticle,
    reorderPageArticles,
  } = usePortal();

  const [filterText, setFilterText] = useState('');
  const [editingPageModal, setEditingPageModal] = useState<PortalPage | null>(null);
  const [editingCardModal, setEditingCardModal] = useState<PageCard | null>(null);
  const [editingArticleModal, setEditingArticleModal] = useState<PageArticle | null>(null);
  const [pendingLinkCard, setPendingLinkCard] = useState<PageCard | null>(null);

  const isSitemap = page.slug === 'sitemap';
  const showFilterBar =
    page.slug === 'bihar-universities' ||
    page.slug === 'colleges' ||
    page.slug === 'sitemap' ||
    page.slug === 'faq';

  const cards = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (isSitemap) {
      return portalPages
        .filter(
          (p) =>
            !q || `${p.title} ${p.subtitle} ${p.slug}`.toLowerCase().includes(q)
        )
        .map((p) => ({
          id: p.id,
          pageSlug: 'sitemap',
          title: p.title,
          description: p.subtitle || 'इस अनुभाग को खोलें।',
          linkLabel: 'Open / अधिक जानकारी',
          targetRoute: p.slug,
          metaText: p.navGroup.toUpperCase(),
          articleId: '',
          order: p.order,
          visible: true,
        }));
    }

    return pageCards
      .filter((c) => c.pageSlug === page.slug && (c.visible || isAdmin))
      .filter(
        (c) =>
          !q ||
          `${c.title} ${c.description} ${c.metaText}`.toLowerCase().includes(q)
      )
      .sort((a, b) => a.order - b.order);
  }, [filterText, isAdmin, isSitemap, page.slug, pageCards, portalPages]);

  const articlesOnPage = useMemo(
    () =>
      pageArticles
        .filter((a) => a.pageSlug === page.slug && (a.visible || isAdmin))
        .sort((a, b) => a.order - b.order),
    [isAdmin, page.slug, pageArticles]
  );

  const inlineArticles = articlesOnPage.filter((a) => a.displayMode === 'inline');
  const cardArticles = articlesOnPage.filter((a) => a.displayMode === 'card');

  const openNewArticle = (suggestedTitle = '', cardToLink?: PageCard) => {
    setPendingLinkCard(cardToLink || null);
    setEditingArticleModal({
      id: '',
      pageSlug: page.slug,
      title: suggestedTitle,
      subtitle: cardToLink?.description || '',
      category: 'Guide',
      body: '',
      coverNote: '',
      officialUrl: '',
      officialLabel: 'आधिकारिक पोर्टल खोलें',
      authorName: user?.displayName || 'Mithilanetwork Editorial',
      publishedDate: '2026',
      displayMode: cardToLink ? 'card' : 'inline',
      order: articlesOnPage.length,
      visible: true,
    });
  };

  return (
    <div>
      {/* Direct Admin Edit Bar on EVERY Page */}
      {isAdmin && (
        <PageAdminBar
          page={page}
          onEditPage={() => setEditingPageModal(page)}
          onAddCard={
            !isSitemap
              ? () =>
                  setEditingCardModal({
                    id: '',
                    pageSlug: page.slug,
                    title: '',
                    description: '',
                    linkLabel: 'पूरा आर्टिकल पढ़ें →',
                    targetRoute: '',
                    metaText: '',
                    articleId: '',
                    order: cards.length,
                    visible: true,
                  })
              : undefined
          }
          onAddArticle={() => openNewArticle()}
          onOpenInCms={onOpenAdminForPage}
        />
      )}

      {/* Page Title Hero */}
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
          {page.subtitle && (
            <p className="text-xs sm:text-sm text-[#6B6478] mt-1.5">
              {page.subtitle}
            </p>
          )}
        </div>
      </section>

      {/* Cards Section */}
      <section className="py-7">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="text-[20px] font-extrabold text-[#26306B]">
                {page.title}
              </h2>
              <p className="text-xs text-[#6B6478] tabular-nums">
                कुल उपलब्ध विकल्प: {cards.length}
                {articlesOnPage.length > 0 && ` · विस्तृत लेख: ${articlesOnPage.length}`}
              </p>
            </div>

            {showFilterBar && (
              <div className="flex items-center gap-2 bg-white border border-[#E8DABB] rounded-xl px-3 py-2 w-full sm:w-72">
                <Search className="w-4 h-4 text-[#6B6478] shrink-0" />
                <input
                  type="text"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder="फ़िल्टर करें..."
                  className="w-full text-xs outline-none bg-transparent"
                />
              </div>
            )}
          </div>

          {cards.length === 0 ? (
            <div className="mn-card p-8 text-center text-xs text-[#6B6478]">
              <p>इस अनुभाग में अभी कोई कार्ड उपलब्ध नहीं है।</p>
              {isAdmin && !isSitemap && (
                <button
                  type="button"
                  onClick={() =>
                    setEditingCardModal({
                      id: '',
                      pageSlug: page.slug,
                      title: '',
                      description: '',
                      linkLabel: 'Open / अधिक जानकारी →',
                      targetRoute: '',
                      metaText: '',
                      articleId: '',
                      order: 0,
                      visible: true,
                    })
                  }
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B8322A] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>पहला कार्ड जोड़ें</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {cards.map((card, idx) => {
                const isExternal = card.targetRoute.startsWith('http');
                const linkedArticle = card.articleId
                  ? pageArticles.find((a) => a.id === card.articleId)
                  : undefined;

                return (
                  <article
                    key={card.id}
                    className={`mn-card p-4.5 flex flex-col justify-between transition ${
                      !card.visible
                        ? 'opacity-65 border-dashed border-[#B8322A]'
                        : 'hover:border-[#E8A317]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[14.5px] font-extrabold text-[#26306B] leading-snug">
                          {card.title}
                        </h3>
                        {!card.visible && isAdmin && (
                          <span className="text-[10px] font-extrabold text-[#B8322A] shrink-0">
                            Hidden
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#6B6478] mt-1.5 mb-3">
                        {card.description}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      {linkedArticle ? (
                        <button
                          type="button"
                          onClick={() => onOpenArticle(linkedArticle.id)}
                          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B8322A] hover:underline cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{card.linkLabel || 'पूरा आर्टिकल पढ़ें →'}</span>
                        </button>
                      ) : card.targetRoute ? (
                        isExternal ? (
                          <a
                            href={card.targetRoute}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B8322A] hover:underline"
                          >
                            <span>{card.linkLabel || 'आधिकारिक पोर्टल खोलें'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigate(card.targetRoute)}
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B8322A] hover:underline cursor-pointer"
                          >
                            <span>{card.linkLabel || 'Open / अधिक जानकारी'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )
                      ) : card.metaText ? (
                        <span className="text-[11px] font-semibold text-[#6b4b18]">
                          {card.metaText}
                        </span>
                      ) : null}

                      {/* Inline Admin Quick Actions per Card */}
                      {isAdmin && !isSitemap && (
                        <div className="pt-2 border-t border-[#F0E5CC] flex flex-wrap items-center gap-1">
                          <button
                            type="button"
                            title="Card Edit करें"
                            onClick={() => setEditingCardModal(card)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FCEFD2] text-[#26306B] text-[10px] font-extrabold hover:bg-[#f7dfb0] cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            title={
                              linkedArticle
                                ? 'जुड़ा आर्टिकल संपादित करें'
                                : 'इस कार्ड के लिए नया आर्टिकल लिखें'
                            }
                            onClick={() => {
                              if (linkedArticle) {
                                setPendingLinkCard(null);
                                setEditingArticleModal(linkedArticle);
                              } else {
                                openNewArticle(card.title, card);
                              }
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#26306B] text-white text-[10px] font-bold hover:bg-[#1B2250] cursor-pointer"
                          >
                            <FileText className="w-3 h-3" />
                            <span>{linkedArticle ? 'Edit लेख' : '+ लेख'}</span>
                          </button>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() =>
                              void reorderPageCards(page.slug, swapItems(cards, idx, idx - 1))
                            }
                            className="p-1 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === cards.length - 1}
                            onClick={() =>
                              void reorderPageCards(page.slug, swapItems(cards, idx, idx + 1))
                            }
                            className="p-1 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void savePageCard({ ...card, visible: !card.visible })
                            }
                            className="p-1 rounded border border-[#E8DABB] text-[#26306B] cursor-pointer"
                            title="Hide / Show"
                          >
                            {card.visible ? (
                              <Eye className="w-3 h-3" />
                            ) : (
                              <EyeOff className="w-3 h-3 text-[#B8322A]" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deletePageCard(card.id)}
                            className="p-1 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                            title="Delete Card"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Card-Mode Articles Preview Grid */}
      {cardArticles.length > 0 && (
        <section className="pb-7">
          <div className="max-w-[1220px] mx-auto px-4">
            <h2 className="text-[20px] font-extrabold text-[#26306B] mb-3.5">
              उपयोगी लेख एवं गाइड
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cardArticles.map((art) => (
                <article
                  key={art.id}
                  className={`mn-card p-5 flex flex-col justify-between ${
                    !art.visible ? 'opacity-65 border-dashed border-[#B8322A]' : ''
                  }`}
                >
                  <div>
                    <div className="text-[11px] font-extrabold text-[#B8322A] mb-1">
                      {art.category || 'Guide'} · {art.publishedDate || '2026'}
                      {!art.visible && isAdmin ? ' · Hidden' : ''}
                    </div>
                    <h3 className="text-base font-extrabold text-[#26306B] leading-snug">
                      {art.title}
                    </h3>
                    {art.subtitle && (
                      <p className="text-xs text-[#6B6478] mt-1.5">{art.subtitle}</p>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(art.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B8322A] hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>पूरा आर्टिकल पढ़ें →</span>
                    </button>
                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setPendingLinkCard(null);
                            setEditingArticleModal(art);
                          }}
                          className="px-2 py-1 rounded-md bg-[#FCEFD2] text-[#26306B] text-[10px] font-extrabold cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void deletePageArticle(art.id)}
                          className="p-1 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inline Full Articles Rendered Right Inside This Page */}
      {inlineArticles.length > 0 && (
        <section className="pb-7">
          <div className="max-w-[1220px] mx-auto px-4 space-y-5">
            {inlineArticles.map((art, idx) => (
              <article
                key={art.id}
                className={`mn-card p-5 sm:p-7 ${
                  !art.visible ? 'opacity-70 border-dashed border-[#B8322A]' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 mb-4 border-b border-[#F0E5CC]">
                  <div>
                    <div className="text-[11px] font-extrabold text-[#B8322A] mb-1">
                      {art.category || 'Guide'} · {art.publishedDate || '2026'}
                      {!art.visible && isAdmin ? ' · Hidden' : ''}
                    </div>
                    <h2 className="text-xl font-extrabold text-[#26306B] leading-snug">
                      {art.title}
                    </h2>
                    {art.subtitle && (
                      <p className="text-xs sm:text-sm text-[#6B6478] mt-1">
                        {art.subtitle}
                      </p>
                    )}
                  </div>

                  {isAdmin && (
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setPendingLinkCard(null);
                          setEditingArticleModal(art);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#26306B] text-white text-[11px] font-bold cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit Article</span>
                      </button>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          void reorderPageArticles(
                            page.slug,
                            swapItems(inlineArticles, idx, idx - 1)
                          )
                        }
                        className="p-1.5 rounded border border-[#E8DABB] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === inlineArticles.length - 1}
                        onClick={() =>
                          void reorderPageArticles(
                            page.slug,
                            swapItems(inlineArticles, idx, idx + 1)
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
                        onClick={() => void deletePageArticle(art.id)}
                        className="p-1.5 rounded border border-[#E8DABB] text-[#B8322A] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {art.coverNote && (
                  <div className="mb-4 rounded-xl bg-[#FCEFD2] border border-[#E8DABB] px-4 py-2.5 text-xs font-bold text-[#26306B]">
                    {art.coverNote}
                  </div>
                )}

                <RichArticleBody content={art.body} />

                <div className="mt-5 pt-3 border-t border-[#F0E5CC] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(art.id)}
                    className="text-xs font-bold text-[#26306B] hover:text-[#B8322A] cursor-pointer"
                  >
                    अलग पेज पर पढ़ें →
                  </button>
                  {art.officialUrl && (
                    <a
                      href={art.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold transition"
                    >
                      <span>{art.officialLabel || 'आधिकारिक पोर्टल खोलें'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Disclaimer */}
      <section className="pb-4">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3.5 text-xs text-[#6B6478]">
            {siteConfig.disclaimerText}
          </div>
        </div>
      </section>

      {/* Modals for Instant On-Page Editing */}
      {editingPageModal && (
        <QuickPageEditModal
          initial={editingPageModal}
          onClose={() => setEditingPageModal(null)}
          onSave={savePortalPage}
        />
      )}

      {editingCardModal && (
        <QuickCardEditModal
          initial={editingCardModal}
          articles={pageArticles}
          onClose={() => setEditingCardModal(null)}
          onSave={savePageCard}
          onWriteArticleForCard={(card) => {
            setEditingCardModal(null);
            openNewArticle(card.title, card);
          }}
        />
      )}

      {editingArticleModal && (
        <ArticleEditorModal
          initial={editingArticleModal}
          pages={portalPages}
          onClose={() => {
            setEditingArticleModal(null);
            setPendingLinkCard(null);
          }}
          onSave={async (articleDraft) => {
            const savedId = await savePageArticle(articleDraft);
            if (pendingLinkCard && pendingLinkCard.id) {
              await savePageCard({
                ...pendingLinkCard,
                articleId: savedId,
                linkLabel: pendingLinkCard.linkLabel || 'पूरा आर्टिकल पढ़ें →',
              });
            }
          }}
        />
      )}
    </div>
  );
}
