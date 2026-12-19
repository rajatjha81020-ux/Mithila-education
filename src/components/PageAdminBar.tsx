import React from 'react';
import {
  FileText,
  LayoutDashboard,
  Pencil,
  Plus,
} from 'lucide-react';
import { PortalPage } from '../types/portal';

interface PageAdminBarProps {
  page: PortalPage;
  onEditPage: () => void;
  onAddCard?: () => void;
  onAddArticle: () => void;
  onOpenInCms: (slug: string) => void;
}

export function PageAdminBar({
  page,
  onEditPage,
  onAddCard,
  onAddArticle,
  onOpenInCms,
}: PageAdminBarProps) {
  return (
    <div className="bg-[#26306B] text-white border-b border-[#1B2250]">
      <div className="max-w-[1220px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="text-[11px] font-bold text-[#F9E2AE]">
          Admin Mode · पेज: <span className="text-white">{page.title}</span> (/{page.slug})
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onEditPage}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-bold cursor-pointer whitespace-nowrap"
          >
            <Pencil className="w-3 h-3" />
            <span>Edit Page Title</span>
          </button>
          {onAddCard && (
            <button
              type="button"
              onClick={onAddCard}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#E8A317] hover:bg-[#f2b32d] text-[#1B2250] text-[11px] font-extrabold cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3 h-3" />
              <span>नया Card जोड़ें</span>
            </button>
          )}
          <button
            type="button"
            onClick={onAddArticle}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#B8322A] hover:bg-[#9c2821] text-white text-[11px] font-extrabold cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3 h-3" />
            <span>नया आर्टिकल लिखें</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenInCms(page.slug)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer whitespace-nowrap"
          >
            <LayoutDashboard className="w-3 h-3" />
            <span>CMS में खोलें</span>
          </button>
        </div>
      </div>
    </div>
  );
}
