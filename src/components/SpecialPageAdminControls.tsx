import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { PageArticle, PortalPage } from '../types/portal';
import { ArticleEditorModal } from './ArticleEditorModal';
import { QuickPageEditModal } from './InlinePageModals';
import { PageAdminBar } from './PageAdminBar';
import { RichArticleBody } from './RichArticleBody';

function swapItems<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

interface PageArticlesBarAndModalsProps {
  page: PortalPage;
  onOpenArticle: (articleId: string) => void;
  onOpenAdminForPage: (slug: string) => void;
  renderTopBarOnly?: boolean;
  showSection?: boolean;
}

export function SpecialPageAdminControls({
  page,
  onOpenArticle,
  onOpenAdminForPage,
  showArticlesSection = true,
  children,
}: {
  page: PortalPage;
  onOpenArticle: (articleId: string) => void;
  onOpenAdminForPage: (slug: string) => void;
  showArticlesSection?: boolean;
  children: React.ReactNode;
}) {
  const {
    isAdmin,
    user,
    portalPages,
    pageArticles,
    savePortalPage,
    savePageArticle,
    deletePageArticle,
    reorderPageArticles,
  } = usePortal();

  const [editingPageModal, setEditingPageModal] = useState<PortalPage | null>(null);
  const [editingArticleModal, setEditingArticleModal] = useState<PageArticle | null>(
    null
  );

  const pageArticleList = useMemo(
    () =>
      pageArticles
        .filter((a) => a.pageSlug === page.slug && (isAdmin || a.visible))
        .sort((a, b) => a.order - b.order),
    [isAdmin, page.slug, pageArticles]
  );

  const cardModeArticles = pageArticleList.filter((a) => a.displayMode === 'card');
  const inlineArticles = pageArticleList.filter((a) => a.displayMode === 'inline');

  const openNewArticle = () => {
    setEditingArticleModal({
      id: '',
      pageSlug: page.slug,
      title: '',
      subtitle: '',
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
      displayMode: 'inline',
      order: pageArticleList.length,
      visible: true,
    });
  };

  return (
    <div>
      {isAdmin && (
        <PageAdminBar
          page={page}
          onEditPage={() => setEditingPageModal(page)}
          onAddArticle={openNewArticle}
          onOpenInCms={onOpenAdminForPage}
        />
      )}

      {children}

      {showArticlesSection && (cardModeArticles.length > 0 || inlineArticles.length > 0) && (
        <section className="py-7">
          <div className="max-w-[1220px] mx-auto px-4 space-y-6">
            {cardModeArticles.length > 0 && (
              <div>
                <h2 className="text-[20px] font-extrabold text-[#26306B] mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#B8322A]" />
                  <span>गाइड एवं आर्टिकल</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cardModeArticles.map((art) => {
                    const idx = pageArticleList.findIndex((x) => x.id === art.id);
                    return (
                      <article
                        key={art.id}
                        className={`mn-card p-5 flex flex-col justify-between ${
                          !art.visible ? 'opacity-60 border-dashed border-[#B8322A]' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#6B6478] mb-1.5">
                            <span className="text-[#B8322A] uppercase">
                              {art.category || 'GUIDE'}
                            </span>
                            <span className="tabular-nums">{art.publishedDate}</span>
                          </div>
                          <h3 className="text-[15.5px] font-extrabold text-[#26306B] leading-snug">
                            {art.title}
                            {!art.visible && (
                              <span className="ml-2 text-[10px] font-extrabold text-[#B8322A]">
                                (Hidden)
                              </span>
                            )}
                          </h3>
                          {art.subtitle && (
                            <p className="text-xs text-[#6B6478] mt-1.5 leading-relaxed line-clamp-3">
                              {art.subtitle}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 space-y-2.5">
                          <button
                            type="button"
                            onClick={() => onOpenArticle(art.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B8322A] hover:underline cursor-pointer"
                          >
                            <span>पूरा लेख पढ़ें</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          {isAdmin && (
                            <div className="pt-2.5 border-t border-[#F0E5CC] flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditingArticleModal(art)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#E8DABB] bg-white text-[10px] font-bold text-[#26306B] cursor-pointer"
                              >
                                <Pencil className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                disabled={idx <= 0}
                                onClick={() =>
                                  void reorderPageArticles(
                                    page.slug,
                                    swapItems(pageArticleList, idx, idx - 1)
                                  )
                                }
                                className="p-1 rounded-lg border border-[#E8DABB] bg-white disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                disabled={idx >= pageArticleList.length - 1}
                                onClick={() =>
                                  void reorderPageArticles(
                                    page.slug,
                                    swapItems(pageArticleList, idx, idx + 1)
                                  )
                                }
                                className="p-1 rounded-lg border border-[#E8DABB] bg-white disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void savePageArticle({ ...art, visible: !art.visible })
                                }
                                className="p-1 rounded-lg border border-[#E8DABB] bg-white cursor-pointer"
                              >
                                {art.visible ? (
                                  <Eye className="w-3 h-3 text-[#26306B]" />
                                ) : (
                                  <EyeOff className="w-3 h-3 text-[#B8322A]" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => void deletePageArticle(art.id)}
                                className="p-1 rounded-lg border border-[#E8DABB] bg-white text-[#B8322A] cursor-pointer"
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
              </div>
            )}

            {inlineArticles.length > 0 && (
              <div className="space-y-5">
                {inlineArticles.map((art) => {
                  const idx = pageArticleList.findIndex((x) => x.id === art.id);
                  return (
                    <article
                      key={art.id}
                      className={`mn-card p-5 sm:p-7 ${
                        !art.visible ? 'opacity-70 border-dashed border-[#B8322A]' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#F0E5CC] mb-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#6B6478] mb-1">
                            <span className="text-[#B8322A] uppercase">
                              {art.category || 'GUIDE'}
                            </span>
                            <span className="tabular-nums">· {art.publishedDate}</span>
                            {art.authorName && <span>· {art.authorName}</span>}
                            {!art.visible && (
                              <span className="text-[#B8322A]">· Hidden</span>
                            )}
                          </div>
                          <h2 className="text-xl sm:text-[23px] font-extrabold text-[#26306B] leading-snug">
                            {art.title}
                          </h2>
                          {art.subtitle && (
                            <p className="text-xs sm:text-sm text-[#6B6478] mt-1">
                              {art.subtitle}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onOpenArticle(art.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E8DABB] bg-[#FBF6EC] hover:bg-[#FCEFD2] text-[11px] font-bold text-[#26306B] cursor-pointer"
                          >
                            <span>फुल पेज में खोलें</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          {isAdmin && (
                            <>
                              <button
                                type="button"
                                onClick={() => setEditingArticleModal(art)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#26306B] text-white text-[11px] font-bold cursor-pointer"
                              >
                                <Pencil className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                disabled={idx <= 0}
                                onClick={() =>
                                  void reorderPageArticles(
                                    page.slug,
                                    swapItems(pageArticleList, idx, idx - 1)
                                  )
                                }
                                className="p-1.5 rounded-lg border border-[#E8DABB] bg-white disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                disabled={idx >= pageArticleList.length - 1}
                                onClick={() =>
                                  void reorderPageArticles(
                                    page.slug,
                                    swapItems(pageArticleList, idx, idx + 1)
                                  )
                                }
                                className="p-1.5 rounded-lg border border-[#E8DABB] bg-white disabled:opacity-30 cursor-pointer"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void savePageArticle({ ...art, visible: !art.visible })
                                }
                                className="p-1.5 rounded-lg border border-[#E8DABB] bg-white cursor-pointer"
                              >
                                {art.visible ? (
                                  <Eye className="w-3 h-3 text-[#26306B]" />
                                ) : (
                                  <EyeOff className="w-3 h-3 text-[#B8322A]" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => void deletePageArticle(art.id)}
                                className="p-1.5 rounded-lg border border-[#E8DABB] bg-white text-[#B8322A] cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {art.coverNote && (
                        <div className="mb-4 rounded-xl bg-[#FCEFD2] border border-[#E8DABB] px-4 py-2.5 text-xs font-bold text-[#26306B]">
                          {art.coverNote}
                        </div>
                      )}

                      <RichArticleBody content={art.body} />

                      {art.officialUrl && (
                        <div className="mt-5 pt-4 border-t border-[#F0E5CC] flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-bold text-[#6B6478]">
                            आधिकारिक लिंक:
                          </span>
                          <a
                            href={art.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold transition"
                          >
                            <span>{art.officialLabel || 'आधिकारिक पोर्टल खोलें'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {editingPageModal && (
        <QuickPageEditModal
          initial={editingPageModal}
          onClose={() => setEditingPageModal(null)}
          onSave={savePortalPage}
        />
      )}

      {editingArticleModal && (
        <ArticleEditorModal
          initial={editingArticleModal}
          pages={portalPages}
          onClose={() => setEditingArticleModal(null)}
          onSave={async (next) => {
            await savePageArticle(next);
          }}
        />
      )}
    </div>
  );
}
