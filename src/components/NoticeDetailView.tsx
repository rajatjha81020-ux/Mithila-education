import React from 'react';
import {
  ArrowLeft,
  Bookmark,
  Building2,
  Calendar,
  ExternalLink,
  Users,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { NoticeItem } from '../types/portal';

interface NoticeDetailViewProps {
  notice: NoticeItem | null;
  onNavigate: (route: string) => void;
}

export function NoticeDetailView({ notice, onNavigate }: NoticeDetailViewProps) {
  const { notices, studentProfile, toggleSaveNotice, siteConfig } = usePortal();

  const activeNotice = notice || notices[0];
  if (!activeNotice) {
    return (
      <div className="max-w-[1220px] mx-auto px-4 py-12 text-center">
        <p className="text-sm text-[#6B6478]">कोई नोटिस उपलब्ध नहीं है।</p>
        <button
          type="button"
          onClick={() => onNavigate('updates')}
          className="mt-4 px-4 py-2 rounded-xl bg-[#B8322A] text-white text-xs font-bold cursor-pointer"
        >
          Updates पर वापस जाएँ
        </button>
      </div>
    );
  }

  const isSaved = studentProfile?.savedNoticeIds.includes(activeNotice.id);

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
            /{' '}
            <button
              type="button"
              onClick={() => onNavigate('updates')}
              className="hover:text-[#B8322A] font-semibold cursor-pointer"
            >
              Updates
            </button>{' '}
            / <span>Notice Detail</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold ${
                activeNotice.tagType === 'urgent'
                  ? 'bg-[#fff0ef] text-[#E53935]'
                  : activeNotice.tagType === 'new'
                  ? 'bg-[#fff7e5] text-[#b96d00]'
                  : 'bg-[#e9f7ef] text-[#2E7D4F]'
              }`}
            >
              {activeNotice.tagLabel}
            </span>
            <span className="text-xs font-bold text-[#26306B] tabular-nums">
              {activeNotice.category} · {activeNotice.publishedDate}
            </span>
          </div>
          <h1 className="text-xl sm:text-[28px] font-extrabold text-[#26306B] leading-snug">
            {activeNotice.title}
          </h1>
        </div>
      </section>

      <section className="py-7">
        <div className="max-w-[1220px] mx-auto px-4 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('updates')}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#26306B] hover:text-[#B8322A] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>सभी अपडेट पर वापस जाएँ</span>
            </button>

            <button
              type="button"
              onClick={() => void toggleSaveNotice(activeNotice.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                isSaved
                  ? 'bg-[#FCEFD2] border-[#E8A317] text-[#B8322A]'
                  : 'bg-white border-[#E8DABB] text-[#26306B] hover:bg-[#FCEFD2]'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>{isSaved ? 'डैशबोर्ड में सेव है' : 'नोटिस सेव करें'}</span>
            </button>
          </div>

          {/* Structured Notice Details Grid (matching news-detail.html) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="mn-card p-5">
              <div className="flex items-center gap-2 text-[#26306B] font-extrabold text-sm mb-2">
                <Building2 className="w-4 h-4 text-[#B8322A]" />
                <h3>Issuing Authority</h3>
              </div>
              <p className="text-xs text-[#6B6478]">
                {activeNotice.issuingAuthority || 'संबंधित विश्वविद्यालय / बोर्ड'}
              </p>
            </div>

            <div className="mn-card p-5">
              <div className="flex items-center gap-2 text-[#26306B] font-extrabold text-sm mb-2">
                <Calendar className="w-4 h-4 text-[#B8322A]" />
                <h3>Important Dates</h3>
              </div>
              <p className="text-xs text-[#6B6478]">
                {activeNotice.importantDates ||
                  'आवेदन एवं अंतिम तिथियों के लिए आधिकारिक सूचना देखें।'}
              </p>
            </div>

            <div className="mn-card p-5">
              <div className="flex items-center gap-2 text-[#26306B] font-extrabold text-sm mb-2">
                <Users className="w-4 h-4 text-[#B8322A]" />
                <h3>Who Is Affected?</h3>
              </div>
              <p className="text-xs text-[#6B6478]">
                {activeNotice.affectedGroups || 'सभी संबंधित सत्र व पाठ्यक्रम विद्यार्थी।'}
              </p>
            </div>
          </div>

          {/* Full Summary + Official Source */}
          <div className="mn-card p-6">
            <h2 className="text-lg font-extrabold text-[#26306B] mb-2">
              सूचना का विस्तृत विवरण
            </h2>
            <p className="text-sm text-[#1F2340] leading-relaxed whitespace-pre-line">
              {activeNotice.summary}
            </p>

            {activeNotice.officialUrl && (
              <div className="mt-5 pt-4 border-t border-[#F0E5CC] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-[#6B6478]">
                  आधिकारिक स्रोत / पोर्टल:
                </span>
                <a
                  href={activeNotice.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold transition"
                >
                  <span>आधिकारिक वेबसाइट खोलें</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          <div className="bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3.5 text-xs text-[#6B6478]">
            {siteConfig.disclaimerText}
          </div>
        </div>
      </section>
    </div>
  );
}
