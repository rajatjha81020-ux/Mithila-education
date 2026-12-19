export type HomeSectionKey = 'platforms' | 'notices' | 'latest' | 'tools';

export interface SiteConfig {
  id: string;
  topLeftText: string;
  topRightText: string;
  brandTitle: string;
  brandSubtitle: string;
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroSearchPlaceholder: string;
  dashboardTitle: string;
  dashboardSubtitle: string;
  disclaimerText: string;
  footerAbout: string;
  footerCopy: string;
  contactEmail: string;
  contactTelegram: string;
  homeSectionOrder: HomeSectionKey[];
  seeded?: boolean;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface PlatformItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  targetRoute: string;
  order: number;
  visible: boolean;
  updatedAt?: unknown;
  updatedBy?: string;
}

export type NoticeTagType = 'normal' | 'urgent' | 'new';

export interface NoticeItem {
  id: string;
  title: string;
  category: string;
  tagType: NoticeTagType;
  tagLabel: string;
  issuingAuthority: string;
  summary: string;
  importantDates: string;
  affectedGroups: string;
  officialUrl: string;
  publishedDate: string;
  order: number;
  pinned: boolean;
  visible: boolean;
  updatedAt?: unknown;
  updatedBy?: string;
}

export type NavGroupType = 'primary' | 'services' | 'university' | 'info';

export interface PortalPage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  navGroup: NavGroupType;
  showInHeader: boolean;
  order: number;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface PageCard {
  id: string;
  pageSlug: string;
  title: string;
  description: string;
  linkLabel: string;
  targetRoute: string;
  metaText: string;
  articleId?: string;
  order: number;
  visible: boolean;
  updatedAt?: unknown;
  updatedBy?: string;
}

export type ArticleDisplayMode = 'inline' | 'card';

export interface PageArticle {
  id: string;
  pageSlug: string;
  title: string;
  subtitle: string;
  category: string;
  body: string;
  coverNote: string;
  officialUrl: string;
  officialLabel: string;
  authorName: string;
  publishedDate: string;
  displayMode: ArticleDisplayMode;
  order: number;
  visible: boolean;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface SubmissionItem {
  id: string;
  userId: string;
  senderName: string;
  type: 'contact' | 'feedback';
  category: string;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type CourseLevelType = 'UG' | 'PG' | 'PhD' | 'Board' | 'NET';

export interface StudentProfile {
  uid: string;
  displayName: string;
  university: string;
  courseLevel: CourseLevelType;
  savedNoticeIds: string[];
  updatedAt?: unknown;
}

export interface AdminUser {
  id: string;
  uid: string;
  email: string;
  addedAt?: unknown;
  addedBy: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'error' | 'info';
}

export function clampStr(val: string | undefined | null, maxLen: number): string {
  return (val ?? '').toString().trim().slice(0, maxLen);
}

export function sanitizeSlug(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}
