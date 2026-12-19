import React, { useRef, useState } from 'react';
import {
  Bold,
  CheckCircle2,
  Eye,
  Heading2,
  Heading3,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Table,
  X,
} from 'lucide-react';
import { ArticleDisplayMode, PageArticle, PortalPage } from '../types/portal';
import { RichArticleBody } from './RichArticleBody';

interface ArticleEditorModalProps {
  initial: PageArticle;
  pages: PortalPage[];
  onClose: () => void;
  onSave: (article: Omit<PageArticle, 'updatedAt' | 'updatedBy'>) => Promise<string | void>;
}

export function ArticleEditorModal({
  initial,
  pages,
  onClose,
  onSave,
}: ArticleEditorModalProps) {
  const [draft, setDraft] = useState<PageArticle>(initial);
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const [saving, setSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const insertSnippet = (before: string, after = '', placeholder = '') => {
    const el = textareaRef.current;
    if (!el) {
      setDraft((prev) => ({
        ...prev,
        body: `${prev.body}\n${before}${placeholder}${after}`,
      }));
      return;
    }
    const start = el.selectionStart ?? draft.body.length;
    const end = el.selectionEnd ?? draft.body.length;
    const selected = draft.body.slice(start, end) || placeholder;
    const next =
      draft.body.slice(0, start) + before + selected + after + draft.body.slice(end);
    setDraft((prev) => ({ ...prev, body: next }));
    setTimeout(() => {
      el.focus();
      const cursorPos = start + before.length + selected.length + after.length;
      el.setSelectionRange(cursorPos, cursorPos);
    }, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.body.trim()) return;
    setSaving(true);
    try {
      await onSave(draft);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1B2250]/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-2xl border border-[#E8DABB] shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#26306B] text-white flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 className="text-base font-extrabold">
              {initial.id ? 'आर्टिकल संपादित करें (Edit Article)' : 'नया आर्टिकल / गाइड लिखें'}
            </h2>
            <p className="text-[11px] text-[#cbd5e1]">
              Page: /{draft.pageSlug} · अधिकतम 15,000 अक्षर · हिंदी और English दोनों समर्थित
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 grid place-items-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FBF6EC]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Article Title / शीर्षक *
              </label>
              <input
                type="text"
                required
                maxLength={200}
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="उदा: UG Admission Process 2026 — Step-by-Step Guide"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                किस पेज के अंदर दिखाएँ
              </label>
              <select
                value={draft.pageSlug}
                onChange={(e) => setDraft({ ...draft, pageSlug: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs font-semibold"
              >
                {pages.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.title} (/{p.slug})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Short Subtitle / सारांश
              </label>
              <input
                type="text"
                maxLength={300}
                value={draft.subtitle}
                onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                placeholder="आवेदन प्रक्रिया, आवश्यक दस्तावेज़ और मेरिट लिस्ट की पूरी जानकारी।"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Category
              </label>
              <input
                type="text"
                maxLength={60}
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                placeholder="Process / Guide / Dates"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Display Mode
              </label>
              <select
                value={draft.displayMode}
                onChange={(e) =>
                  setDraft({ ...draft, displayMode: e.target.value as ArticleDisplayMode })
                }
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs font-semibold"
              >
                <option value="inline">Inline (सीधे पेज पर पूरा आर्टिकल दिखे)</option>
                <option value="card">Card Link (कार्ड दिखे, क्लिक पर पूरा आर्टिकल खुले)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Published Date Label
              </label>
              <input
                type="text"
                maxLength={40}
                value={draft.publishedDate}
                onChange={(e) => setDraft({ ...draft, publishedDate: e.target.value })}
                placeholder="उदा: अप्रैल 2026"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Highlight Note (Optional)
              </label>
              <input
                type="text"
                maxLength={240}
                value={draft.coverNote}
                onChange={(e) => setDraft({ ...draft, coverNote: e.target.value })}
                placeholder="उदा: आवेदन की अंतिम तिथि आधिकारिक पोर्टल से जाँचें"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>
          </div>

          {/* Formatting Toolbar + Write/Preview Tabs */}
          <div className="bg-white rounded-xl border border-[#E8DABB] overflow-hidden">
            <div className="px-3 py-2 bg-[#FCEFD2]/60 border-b border-[#E8DABB] flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  title="Heading"
                  onClick={() => insertSnippet('\n## ', '\n', 'मुख्य शीर्षक')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <Heading2 className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Subheading"
                  onClick={() => insertSnippet('\n### ', '\n', 'उप-शीर्षक')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <Heading3 className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Bold"
                  onClick={() => insertSnippet('**', '**', 'महत्वपूर्ण शब्द')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <Bold className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Bullet List"
                  onClick={() => insertSnippet('\n- ', '\n- दूसरा बिंदु', 'पहला बिंदु')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <List className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Numbered Steps"
                  onClick={() => insertSnippet('\n1. ', '\n2. अगला चरण', 'पहला चरण')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <ListOrdered className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Important Callout"
                  onClick={() => insertSnippet('\n> ', '\n', 'महत्वपूर्ण निर्देश यहाँ लिखें')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <Quote className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Table"
                  onClick={() =>
                    insertSnippet(
                      '\n| विवरण | तिथि / जानकारी |\n| --- | --- |\n| आवेदन शुरू | ',
                      ' |\n| अंतिम तिथि | जल्द घोषित |\n',
                      'जल्द घोषित'
                    )
                  }
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <Table className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Link"
                  onClick={() => insertSnippet('[आधिकारिक लिंक](', ')', 'https://www.lnmu.ac.in/')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <Link2 className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
                <button
                  type="button"
                  title="Divider"
                  onClick={() => insertSnippet('\n---\n')}
                  className="p-1.5 rounded-lg bg-white border border-[#E8DABB] hover:bg-[#FCEFD2] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5 text-[#26306B]" />
                </button>
              </div>

              <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-[#E8DABB]">
                <button
                  type="button"
                  onClick={() => setTab('write')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                    tab === 'write' ? 'bg-[#26306B] text-white' : 'text-[#26306B]'
                  }`}
                >
                  लिखें (Write)
                </button>
                <button
                  type="button"
                  onClick={() => setTab('preview')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                    tab === 'preview' ? 'bg-[#B8322A] text-white' : 'text-[#26306B]'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>Preview</span>
                </button>
              </div>
            </div>

            {tab === 'write' ? (
              <textarea
                ref={textareaRef}
                required
                rows={11}
                maxLength={15000}
                value={draft.body}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                placeholder={`## मुख्य चरण\n1. आधिकारिक पोर्टल पर जाएँ और नया रजिस्ट्रेशन करें।\n2. आवश्यक दस्तावेज़ अपलोड करें।\n\n> महत्वपूर्ण: अंतिम तिथि से पहले प्रिंटआउट सुरक्षित रखें।`}
                className="w-full p-4 text-xs sm:text-sm outline-none bg-white leading-relaxed font-sans resize-y"
              />
            ) : (
              <div className="p-5 min-h-[260px] bg-white">
                {draft.coverNote && (
                  <div className="mb-3 px-3.5 py-2.5 rounded-xl bg-[#FCEFD2] text-xs font-bold text-[#26306B]">
                    {draft.coverNote}
                  </div>
                )}
                <h2 className="text-xl font-extrabold text-[#26306B]">{draft.title || 'शीर्षक'}</h2>
                {draft.subtitle && (
                  <p className="text-xs text-[#6B6478] mt-1 mb-3">{draft.subtitle}</p>
                )}
                <RichArticleBody content={draft.body || 'यहाँ आपका आर्टिकल दिखाई देगा।'} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#26306B] mb-1">
                Official Source URL (Optional Button)
              </label>
              <input
                type="text"
                maxLength={300}
                value={draft.officialUrl}
                onChange={(e) => setDraft({ ...draft, officialUrl: e.target.value })}
                placeholder="https://www.lnmu.ac.in/"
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
                value={draft.officialLabel}
                onChange={(e) => setDraft({ ...draft, officialLabel: e.target.value })}
                placeholder="आधिकारिक पोर्टल खोलें"
                className="w-full p-2.5 rounded-xl border border-[#E8DABB] bg-white text-xs"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E8DABB]">
            <label className="flex items-center gap-2 text-xs font-bold text-[#26306B]">
              <input
                type="checkbox"
                checked={draft.visible}
                onChange={(e) => setDraft({ ...draft, visible: e.target.checked })}
              />
              <span>सार्वजनिक पोर्टल पर दिखाएँ (Visible)</span>
            </label>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-[#6B6478] tabular-nums">
                {draft.body.length}/15000
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-[#E8DABB] bg-white text-xs font-bold text-[#26306B] cursor-pointer"
              >
                रद्द करें
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{saving ? 'सेव हो रहा है...' : 'आर्टिकल सेव करें'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
