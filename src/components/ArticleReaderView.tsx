import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Pencil,
  Trash2,
  User,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { PageArticle } from '../types/portal';
import { ArticleEditorModal } from './ArticleEditorModal';
import { RichArticleBody } from './RichArticleBody';

interface ArticleReaderViewProps {
  article: PageArticle | null;
  onNavigate: (route: string) => void;
}

export function ArticleReaderView({ article, onNavigate }: ArticleReaderViewProps) {
  const {
    isAdmin,
    portalPages,
    siteConfig,
    savePageArticle,
    deletePageArticle,
  } = usePortal();
  const [editing, setEditing] = useState(false);

  if (!article) {
    return (
      <div className="max-w-[1220px] mx-auto px-4 py-14 text-center">
        <p className="text-sm font-bold text-[#26306B]">यह आर्टिकल उपलब्ध नहीं है।</p>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mt-4 px-5 py-2.5 rounded-xl bg-[#B8322A] text-white text-xs font-extrabold cursor-pointer"
        >
          होम पर वापस जाएँ
        </button>
      </div>
    );
  }

  const parentPage = portalPages.find((p) => p.slug === article.pageSlug);

  return (
    <div>
      {/* Title Hero */}
      <section className="mn-title-gradient py-7 border-b border-[#E8DABB]">
        <div className="max-w-[960px] mx-auto px-4">
          <div className="text-[11px] text-[#6B6478] mb-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#B8322A] font-semibold cursor-pointer"
            >
              Home
            </button>{' '}
            /{' '}
            <button
              type="button"
              onClick={() => onNavigate(article.pageSlug)}
              className="hover:text-[#B8322A] font-semibold cursor-pointer"
            >
              {parentPage?.title || article.pageSlug}
            </button>{' '}
            / <span>आर्टिकल</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-[#6B6478] mb-2">
            {article.category && (
              <span className="text-[#B8322A] uppercase tracking-wide">
                {article.category}
              </span>
            )}
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedDate || '2026'}
            </span>
            {article.authorName && (
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                {article.authorName}
              </span>
            )}
            {!article.visible && (
              <span className="text-[#B8322A]">· Hidden (केवल Admin को दिख रहा है)</span>
            )}
          </div>

          <h1 className="text-2xl sm:text-[32px] font-extrabold text-[#26306B] leading-snug">
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="text-xs sm:text-sm text-[#6B6478] mt-2 leading-relaxed">
              {article.subtitle}
            </p>
          )}
        </div>
      </section>

      {/* Body */}
      <section className="py-7">
        <div className="max-w-[960px] mx-auto px-4 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate(article.pageSlug)}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#26306B] hover:text-[#B8322A] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{parentPage?.title || 'पिछले पेज'} पर वापस जाएँ</span>
            </button>

            {isAdmin && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#26306B] hover:bg-[#1B2250] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>आर्टिकल Edit करें</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deletePageArticle(article.id);
                    onNavigate(article.pageSlug);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>हटाएँ</span>
                </button>
              </div>
            )}
          </div>

          <article className="mn-card p-5 sm:p-8">
            {article.coverNote && (
              <div className="mb-5 rounded-xl bg-[#FCEFD2] border border-[#E8DABB] px-4 py-3 text-xs font-bold text-[#26306B]">
                {article.coverNote}
              </div>
            )}

            <RichArticleBody content={article.body} />

            {article.officialUrl && (
              <div className="mt-6 pt-4 border-t border-[#F0E5CC] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-[#6B6478]">
                  आधिकारिक लिंक / सत्यापन स्रोत:
                </span>
                <a
                  href={article.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold transition"
                >
                  <span>{article.officialLabel || 'आधिकारिक पोर्टल खोलें'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </article>

          <div className="bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3.5 text-xs text-[#6B6478]">
            {siteConfig.disclaimerText}
          </div>
        </div>
      </section>

      {editing && (
        <ArticleEditorModal
          initial={article}
          pages={portalPages}
          onClose={() => setEditing(false)}
          onSave={async (next) => {
            await savePageArticle(next);
          }}
        />
      )}
    </div>
  );
}
