import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { NavGroupType, PageArticle, PageCard, PortalPage, sanitizeSlug } from '../types/portal';

export function QuickPageEditModal({
  initial,
  onClose,
  onSave,
}: {
  initial: PortalPage;
  onClose: () => void;
  onSave: (page: Omit<PortalPage, 'updatedAt' | 'updatedBy'>) => Promise<void>;
}) {
  const [draft, setDraft] = useState<PortalPage>(initial);
  const [saving, setSaving] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-[#1B2250]/60 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E8DABB] shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="px-5 py-3.5 bg-[#26306B] text-white flex items-center justify-between">
          <h2 className="text-sm font-extrabold">
            {initial.id ? 'पेज विवरण संपादित करें (Edit Page)' : 'नया पेज बनाएँ'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 grid place-items-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSaving(true);
            try {
              await onSave({
                ...draft,
                slug: sanitizeSlug(draft.slug || draft.title),
              });
              onClose();
            } finally {
              setSaving(false);
            }
          }}
          className="p-5 space-y-3 bg-[#FBF6EC]"
        >
          <div>
            <label className="block text-[11px] font-bold text-[#26306B] mb-1">
              Page Title *
            </label>
            <input
              type="text"
              required
              maxLength={140}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs font-semibold"
            />
          </div>
          {!initial.id && (
            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                URL Slug *
              </label>
              <input
                type="text"
                required
                maxLength={64}
                value={draft.slug}
                onChange={(e) =>
                  setDraft({ ...draft, slug: sanitizeSlug(e.target.value) })
                }
                placeholder="e.g. ug-admission-2026"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>
          )}
          <div>
            <label className="block text-[11px] font-bold text-[#26306B] mb-1">
              Subtitle / Page Description
            </label>
            <textarea
              rows={3}
              maxLength={300}
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Menu Group
              </label>
              <select
                value={draft.navGroup}
                onChange={(e) =>
                  setDraft({ ...draft, navGroup: e.target.value as NavGroupType })
                }
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              >
                <option value="primary">Primary</option>
                <option value="university">University</option>
                <option value="services">Services</option>
                <option value="info">Info</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-xs font-bold text-[#26306B] mt-5">
              <input
                type="checkbox"
                checked={draft.showInHeader}
                onChange={(e) =>
                  setDraft({ ...draft, showInHeader: e.target.checked })
                }
              />
              <span>Header में दिखाएँ</span>
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E8DABB] bg-white text-xs font-bold cursor-pointer"
            >
              रद्द करें
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#B8322A] text-white text-xs font-extrabold cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{saving ? 'सेव...' : 'Save Page'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function QuickCardEditModal({
  initial,
  articles,
  onClose,
  onSave,
  onWriteArticleForCard,
}: {
  initial: PageCard;
  articles: PageArticle[];
  onClose: () => void;
  onSave: (card: Omit<PageCard, 'updatedAt' | 'updatedBy'>) => Promise<void>;
  onWriteArticleForCard?: (card: PageCard) => void;
}) {
  const [draft, setDraft] = useState<PageCard>(initial);
  const [saving, setSaving] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-[#1B2250]/60 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E8DABB] shadow-2xl w-full max-w-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#26306B] text-white flex items-center justify-between">
          <h2 className="text-sm font-extrabold">
            {initial.id ? 'कार्ड संपादित करें (Edit Card)' : 'नया कार्ड जोड़ें'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 grid place-items-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSaving(true);
            try {
              await onSave(draft);
              onClose();
            } finally {
              setSaving(false);
            }
          }}
          className="p-5 space-y-3 bg-[#FBF6EC]"
        >
          <div>
            <label className="block text-[11px] font-bold text-[#26306B] mb-1">
              Card Title *
            </label>
            <input
              type="text"
              required
              maxLength={160}
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs font-semibold"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#26306B] mb-1">
              Short Description *
            </label>
            <textarea
              rows={2}
              required
              maxLength={500}
              value={draft.description}
              onChange={(e) =>
                setDraft({ ...draft, description: e.target.value })
              }
              className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Linked Full Article (क्लिक पर आर्टिकल खुले)
              </label>
              <select
                value={draft.articleId || ''}
                onChange={(e) =>
                  setDraft({ ...draft, articleId: e.target.value })
                }
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              >
                <option value="">-- कोई आर्टिकल लिंक नहीं --</option>
                {articles.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title} (/{a.pageSlug})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Target Page Slug या https:// URL
              </label>
              <input
                type="text"
                maxLength={300}
                value={draft.targetRoute}
                onChange={(e) =>
                  setDraft({ ...draft, targetRoute: e.target.value })
                }
                placeholder="उदा: admission या https://www.lnmu.ac.in/"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Button Label
              </label>
              <input
                type="text"
                maxLength={80}
                value={draft.linkLabel}
                onChange={(e) =>
                  setDraft({ ...draft, linkLabel: e.target.value })
                }
                placeholder="पूरा विवरण / आर्टिकल पढ़ें →"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Meta Text (Optional)
              </label>
              <input
                type="text"
                maxLength={80}
                value={draft.metaText}
                onChange={(e) =>
                  setDraft({ ...draft, metaText: e.target.value })
                }
                placeholder="उदा: 2026 अपडेट"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E8DABB]">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#26306B]">
                <input
                  type="checkbox"
                  checked={draft.visible}
                  onChange={(e) =>
                    setDraft({ ...draft, visible: e.target.checked })
                  }
                />
                <span>Visible</span>
              </label>
              {onWriteArticleForCard && (
                <button
                  type="button"
                  onClick={() => onWriteArticleForCard(draft)}
                  className="text-xs font-extrabold text-[#26306B] underline hover:text-[#B8322A] cursor-pointer"
                >
                  + इस कार्ड के लिए नया आर्टिकल लिखें
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#E8DABB] bg-white text-xs font-bold cursor-pointer"
              >
                रद्द करें
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#B8322A] text-white text-xs font-extrabold cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{saving ? 'सेव...' : 'Save Card'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
