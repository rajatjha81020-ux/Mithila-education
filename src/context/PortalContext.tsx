import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  User,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  AUTHORIZED_ADMIN_EMAILS,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  testConnection,
} from '../firebase';
import {
  DEFAULT_NOTICES,
  DEFAULT_PAGE_ARTICLES,
  DEFAULT_PAGE_CARDS,
  DEFAULT_PLATFORMS,
  DEFAULT_PORTAL_PAGES,
  DEFAULT_SITE_CONFIG,
} from '../data/defaultPortalData';
import {
  AdminUser,
  CourseLevelType,
  HomeSectionKey,
  NoticeItem,
  PageArticle,
  PageCard,
  PlatformItem,
  PortalPage,
  SiteConfig,
  StudentProfile,
  SubmissionItem,
  ToastMessage,
  clampStr,
  sanitizeSlug,
} from '../types/portal';

interface PortalContextValue {
  user: User | null;
  authReady: boolean;
  authError: { code: string; message: string; hostname: string } | null;
  isAdmin: boolean;
  isCloudSeeded: boolean;
  missingDefaultsCount: number;
  loadingData: boolean;
  siteConfig: SiteConfig;
  platforms: PlatformItem[];
  notices: NoticeItem[];
  portalPages: PortalPage[];
  pageCards: PageCard[];
  pageArticles: PageArticle[];
  studentProfile: StudentProfile | null;
  submissions: SubmissionItem[];
  adminUsers: AdminUser[];
  toasts: ToastMessage[];
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signInWithGoogleRedirect: () => Promise<void>;
  logout: () => Promise<void>;
  refreshPortalData: () => Promise<void>;
  seedDefaultsToFirestore: () => Promise<void>;
  mergeMissingDefaultsToFirestore: () => Promise<void>;
  saveSiteConfig: (next: Partial<SiteConfig>) => Promise<void>;
  saveHomeSectionOrder: (order: HomeSectionKey[]) => Promise<void>;
  savePlatform: (item: Omit<PlatformItem, 'updatedAt' | 'updatedBy'>) => Promise<void>;
  deletePlatform: (id: string) => Promise<void>;
  reorderPlatforms: (ordered: PlatformItem[]) => Promise<void>;
  saveNotice: (item: Omit<NoticeItem, 'updatedAt' | 'updatedBy'>) => Promise<void>;
  deleteNotice: (id: string) => Promise<void>;
  reorderNotices: (ordered: NoticeItem[]) => Promise<void>;
  savePortalPage: (item: Omit<PortalPage, 'updatedAt' | 'updatedBy'>) => Promise<void>;
  deletePortalPage: (id: string) => Promise<void>;
  reorderPortalPages: (ordered: PortalPage[]) => Promise<void>;
  savePageCard: (item: Omit<PageCard, 'updatedAt' | 'updatedBy'>) => Promise<void>;
  deletePageCard: (id: string) => Promise<void>;
  reorderPageCards: (pageSlug: string, ordered: PageCard[]) => Promise<void>;
  savePageArticle: (item: Omit<PageArticle, 'updatedAt' | 'updatedBy'>) => Promise<string>;
  deletePageArticle: (id: string) => Promise<void>;
  reorderPageArticles: (pageSlug: string, ordered: PageArticle[]) => Promise<void>;
  submitInquiry: (payload: {
    type: 'contact' | 'feedback';
    category: string;
    subject: string;
    message: string;
    senderName: string;
  }) => Promise<void>;
  updateSubmissionStatus: (id: string, status: 'open' | 'resolved') => Promise<void>;
  deleteSubmission: (id: string) => Promise<void>;
  saveStudentProfile: (payload: {
    displayName: string;
    university: string;
    courseLevel: CourseLevelType;
  }) => Promise<void>;
  toggleSaveNotice: (noticeId: string) => Promise<void>;
  addAdminUser: (uid: string, email: string) => Promise<void>;
  removeAdminUser: (uid: string) => Promise<void>;
}

const PortalContext = createContext<PortalContextValue | null>(null);

function makeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function sortByOrder<T extends { order?: number }>(arr: T[]): T[] {
  return [...arr].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<{
    code: string;
    message: string;
    hostname: string;
  } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCloudSeeded, setIsCloudSeeded] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [platforms, setPlatforms] = useState<PlatformItem[]>(DEFAULT_PLATFORMS);
  const [notices, setNotices] = useState<NoticeItem[]>(DEFAULT_NOTICES);
  const [portalPages, setPortalPages] = useState<PortalPage[]>(DEFAULT_PORTAL_PAGES);
  const [pageCards, setPageCards] = useState<PageCard[]>(DEFAULT_PAGE_CARDS);
  const [pageArticles, setPageArticles] = useState<PageArticle[]>(DEFAULT_PAGE_ARTICLES);

  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = makeId('toast');
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loadPublicData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [cfgSnap, platSnap, noticeSnap, pagesSnap, cardsSnap, articlesSnap] = await Promise.all([
        getDoc(doc(db, 'siteConfig', 'main')),
        getDocs(collection(db, 'platforms')),
        getDocs(collection(db, 'notices')),
        getDocs(collection(db, 'portalPages')),
        getDocs(collection(db, 'pageCards')),
        getDocs(collection(db, 'pageArticles')),
      ]);

      const seededFlag =
        cfgSnap.exists() ||
        !platSnap.empty ||
        !noticeSnap.empty ||
        !pagesSnap.empty ||
        !cardsSnap.empty ||
        !articlesSnap.empty;
      setIsCloudSeeded(seededFlag);

      if (cfgSnap.exists()) {
        const d = cfgSnap.data();
        setSiteConfig({
          ...DEFAULT_SITE_CONFIG,
          ...d,
          id: 'main',
          homeSectionOrder:
            Array.isArray(d.homeSectionOrder) && d.homeSectionOrder.length > 0
              ? (d.homeSectionOrder as HomeSectionKey[])
              : DEFAULT_SITE_CONFIG.homeSectionOrder,
        });
      } else {
        setSiteConfig(DEFAULT_SITE_CONFIG);
      }

      if (!platSnap.empty) {
        setPlatforms(
          sortByOrder(
            platSnap.docs.map((docSnap) => ({
              ...(docSnap.data() as Omit<PlatformItem, 'id'>),
              id: docSnap.id,
            }))
          )
        );
      } else {
        setPlatforms(DEFAULT_PLATFORMS);
      }

      if (!noticeSnap.empty) {
        const list = sortByOrder(
          noticeSnap.docs.map((docSnap) => ({
            ...(docSnap.data() as Omit<NoticeItem, 'id'>),
            id: docSnap.id,
          }))
        );
        list.sort((a, b) => {
          if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
          return (a.order ?? 999) - (b.order ?? 999);
        });
        setNotices(list);
      } else {
        setNotices(DEFAULT_NOTICES);
      }

      if (!pagesSnap.empty) {
        setPortalPages(
          sortByOrder(
            pagesSnap.docs.map((docSnap) => ({
              ...(docSnap.data() as Omit<PortalPage, 'id'>),
              id: docSnap.id,
            }))
          )
        );
      } else {
        setPortalPages(DEFAULT_PORTAL_PAGES);
      }

      if (!cardsSnap.empty) {
        setPageCards(
          sortByOrder(
            cardsSnap.docs.map((docSnap) => ({
              ...(docSnap.data() as Omit<PageCard, 'id'>),
              id: docSnap.id,
            }))
          )
        );
      } else {
        setPageCards(DEFAULT_PAGE_CARDS);
      }

      if (!articlesSnap.empty) {
        setPageArticles(
          sortByOrder(
            articlesSnap.docs.map((docSnap) => ({
              ...(docSnap.data() as Omit<PageArticle, 'id'>),
              id: docSnap.id,
            }))
          )
        );
      } else {
        setPageArticles(DEFAULT_PAGE_ARTICLES);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'siteConfig/main');
    } finally {
      setLoadingData(false);
    }
  }, []);

  const loadUserPrivateData = useCallback(async (currentUser: User, adminStatus: boolean) => {
    if (!currentUser.emailVerified) {
      setStudentProfile(null);
      setSubmissions([]);
      setAdminUsers([]);
      return;
    }

    try {
      const profileSnap = await getDoc(doc(db, 'studentProfiles', currentUser.uid));
      if (profileSnap.exists()) {
        setStudentProfile(profileSnap.data() as StudentProfile);
      } else {
        setStudentProfile({
          uid: currentUser.uid,
          displayName: currentUser.displayName || 'Student',
          university: 'Lalit Narayan Mithila University (LNMU)',
          courseLevel: 'UG',
          savedNoticeIds: [],
        });
      }

      if (adminStatus) {
        const [allSubsSnap, adminsSnap] = await Promise.all([
          getDocs(collection(db, 'submissions')),
          getDocs(collection(db, 'admins')),
        ]);
        setSubmissions(
          allSubsSnap.docs.map((s) => ({
            ...(s.data() as Omit<SubmissionItem, 'id'>),
            id: s.id,
          }))
        );
        setAdminUsers(
          adminsSnap.docs.map((a) => ({
            ...(a.data() as Omit<AdminUser, 'id'>),
            id: a.id,
          }))
        );
      } else {
        const mySubsSnap = await getDocs(
          query(collection(db, 'submissions'), where('userId', '==', currentUser.uid))
        );
        setSubmissions(
          mySubsSnap.docs.map((s) => ({
            ...(s.data() as Omit<SubmissionItem, 'id'>),
            id: s.id,
          }))
        );
        setAdminUsers([]);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `studentProfiles/${currentUser.uid}`);
    }
  }, []);

  const formatAuthError = useCallback((error: unknown) => {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code: unknown }).code)
        : 'auth/unknown';
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
    let message =
      error instanceof Error ? error.message : 'लॉगिन रद्द या विफल हुआ।';

    switch (code) {
      case 'auth/unauthorized-domain':
        message = `यह डोमेन (${hostname}) अभी Firebase Authentication में Authorized नहीं है। इसे Firebase Console के Authorized domains में जोड़ें।`;
        break;
      case 'auth/popup-blocked':
        message =
          'ब्राउज़र ने लॉगिन Popup को ब्लॉक कर दिया है। नीचे दिए "Redirect Login" बटन से कोशिश करें।';
        break;
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        message = 'लॉगिन विंडो बंद हो गई थी। कृपया दोबारा कोशिश करें।';
        break;
      case 'auth/network-request-failed':
        message = 'इंटरनेट कनेक्शन की जाँच करें और दोबारा प्रयास करें।';
        break;
      case 'auth/operation-not-allowed':
        message =
          'Firebase Console → Authentication → Sign-in method में Google Sign-In सक्षम करें।';
        break;
      default:
        break;
    }

    return { code, message, hostname };
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  useEffect(() => {
    void testConnection();
    void loadPublicData();

    getRedirectResult(auth)
      .then((res) => {
        if (res?.user) {
          setAuthError(null);
          showToast('Google लॉगिन सफल रहा।', 'success');
        }
      })
      .catch((error) => {
        const formatted = formatAuthError(error);
        setAuthError(formatted);
        showToast(formatted.message, 'error');
      });

    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setStudentProfile(null);
        setSubmissions([]);
        setAdminUsers([]);
        setAuthReady(true);
        return;
      }

      setAuthError(null);
      let adminFlag = false;
      if (nextUser.emailVerified) {
        const normalizedEmail = (nextUser.email || '').toLowerCase();
        if (AUTHORIZED_ADMIN_EMAILS.includes(normalizedEmail)) {
          adminFlag = true;
        } else {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
            adminFlag = adminDoc.exists();
          } catch {
            adminFlag = false;
          }
        }
      }

      setIsAdmin(adminFlag);
      setAuthReady(true);
      await loadUserPrivateData(nextUser, adminFlag);
    });

    return () => unsub();
  }, [formatAuthError, loadPublicData, loadUserPrivateData, showToast]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Google लॉगिन सफल रहा।', 'success');
    } catch (error) {
      const formatted = formatAuthError(error);
      setAuthError(formatted);
      showToast(formatted.message, 'error');
    }
  }, [formatAuthError, showToast]);

  const signInWithGoogleRedirect = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (error) {
      const formatted = formatAuthError(error);
      setAuthError(formatted);
      showToast(formatted.message, 'error');
    }
  }, [formatAuthError, showToast]);

  const logout = useCallback(async () => {
    await signOut(auth);
    setAuthError(null);
    showToast('लॉगआउट हो गया।', 'info');
  }, [showToast]);

  const requireAdminUid = (): string => {
    if (!auth.currentUser || !isAdmin) {
      throw new Error('Admin अनुमति आवश्यक है।');
    }
    return auth.currentUser.uid;
  };

  const buildSiteConfigPayload = (cfg: SiteConfig, uid: string) => ({
    topLeftText: clampStr(cfg.topLeftText, 140),
    topRightText: clampStr(cfg.topRightText, 140),
    brandTitle: clampStr(cfg.brandTitle || 'Mithilanetwork', 80),
    brandSubtitle: clampStr(cfg.brandSubtitle, 100),
    heroEyebrow: clampStr(cfg.heroEyebrow, 120),
    heroTitleLine1: clampStr(cfg.heroTitleLine1 || 'मिथिला की हर जरूरी जानकारी', 160),
    heroTitleHighlight: clampStr(cfg.heroTitleHighlight, 80),
    heroSubtitle: clampStr(cfg.heroSubtitle, 400),
    heroSearchPlaceholder: clampStr(cfg.heroSearchPlaceholder, 140),
    dashboardTitle: clampStr(cfg.dashboardTitle, 100),
    dashboardSubtitle: clampStr(cfg.dashboardSubtitle, 200),
    disclaimerText: clampStr(cfg.disclaimerText, 600),
    footerAbout: clampStr(cfg.footerAbout, 400),
    footerCopy: clampStr(cfg.footerCopy, 400),
    contactEmail: clampStr(cfg.contactEmail, 120),
    contactTelegram: clampStr(cfg.contactTelegram, 200),
    homeSectionOrder:
      cfg.homeSectionOrder.length > 0 ? cfg.homeSectionOrder.slice(0, 10) : ['platforms', 'notices', 'latest', 'tools'],
    seeded: Boolean(cfg.seeded ?? true),
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  });

  const seedDefaultsToFirestore = useCallback(async () => {
    const uid = requireAdminUid();
    try {
      const ops: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];
      ops.push({
        ref: doc(db, 'siteConfig', 'main'),
        data: buildSiteConfigPayload({ ...siteConfig, seeded: true }, uid),
      });

      platforms.forEach((p, idx) => {
        ops.push({
          ref: doc(db, 'platforms', p.id),
          data: {
            code: clampStr(p.code, 10),
            title: clampStr(p.title, 80),
            subtitle: clampStr(p.subtitle, 120),
            targetRoute: clampStr(p.targetRoute, 240),
            order: idx,
            visible: Boolean(p.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      notices.forEach((n, idx) => {
        ops.push({
          ref: doc(db, 'notices', n.id),
          data: {
            title: clampStr(n.title, 240),
            category: clampStr(n.category, 60),
            tagType: n.tagType,
            tagLabel: clampStr(n.tagLabel, 30),
            issuingAuthority: clampStr(n.issuingAuthority, 160),
            summary: clampStr(n.summary, 1200),
            importantDates: clampStr(n.importantDates, 400),
            affectedGroups: clampStr(n.affectedGroups, 300),
            officialUrl: clampStr(n.officialUrl, 300),
            publishedDate: clampStr(n.publishedDate, 40),
            order: idx,
            pinned: Boolean(n.pinned),
            visible: Boolean(n.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      portalPages.forEach((pg, idx) => {
        ops.push({
          ref: doc(db, 'portalPages', pg.id),
          data: {
            slug: sanitizeSlug(pg.slug),
            title: clampStr(pg.title, 140),
            subtitle: clampStr(pg.subtitle, 300),
            navGroup: pg.navGroup,
            showInHeader: Boolean(pg.showInHeader),
            order: idx,
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      pageCards.forEach((card, idx) => {
        ops.push({
          ref: doc(db, 'pageCards', card.id),
          data: {
            pageSlug: sanitizeSlug(card.pageSlug),
            title: clampStr(card.title, 160),
            description: clampStr(card.description || 'विवरण', 500),
            linkLabel: clampStr(card.linkLabel, 80),
            targetRoute: clampStr(card.targetRoute, 300),
            metaText: clampStr(card.metaText, 80),
            articleId: clampStr(card.articleId, 128),
            order: card.order ?? idx,
            visible: Boolean(card.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      pageArticles.forEach((art, idx) => {
        ops.push({
          ref: doc(db, 'pageArticles', art.id),
          data: {
            pageSlug: sanitizeSlug(art.pageSlug),
            title: clampStr(art.title, 200),
            subtitle: clampStr(art.subtitle, 300),
            category: clampStr(art.category, 60),
            body: clampStr(art.body || 'सामग्री', 15000),
            coverNote: clampStr(art.coverNote, 240),
            officialUrl: clampStr(art.officialUrl, 300),
            officialLabel: clampStr(art.officialLabel, 80),
            authorName: clampStr(art.authorName, 100),
            publishedDate: clampStr(art.publishedDate, 40),
            displayMode: art.displayMode === 'card' ? 'card' : 'inline',
            order: art.order ?? idx,
            visible: Boolean(art.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      // Commit in chunks of 400 to stay well under Firestore 500-op batch limit
      for (let i = 0; i < ops.length; i += 400) {
        const batch = writeBatch(db);
        for (const op of ops.slice(i, i + 400)) {
          batch.set(op.ref, op.data);
        }
        await batch.commit();
      }

      setIsCloudSeeded(true);
      setSiteConfig((prev) => ({ ...prev, seeded: true }));
      showToast('सभी पोर्टल डेटा Cloud Database में सुरक्षित हो गया।', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
    }
  }, [isAdmin, notices, pageArticles, pageCards, platforms, portalPages, showToast, siteConfig]);

  const missingDefaults = useMemo(() => {
    const existingNoticeIds = new Set(notices.map((n) => n.id));
    const existingPageIds = new Set(portalPages.map((p) => p.id));
    const existingCardIds = new Set(pageCards.map((c) => c.id));
    const existingArticleIds = new Set(pageArticles.map((a) => a.id));
    const existingPlatformIds = new Set(platforms.map((p) => p.id));

    return {
      platforms: DEFAULT_PLATFORMS.filter((p) => !existingPlatformIds.has(p.id)),
      notices: DEFAULT_NOTICES.filter((n) => !existingNoticeIds.has(n.id)),
      pages: DEFAULT_PORTAL_PAGES.filter((p) => !existingPageIds.has(p.id)),
      cards: DEFAULT_PAGE_CARDS.filter((c) => !existingCardIds.has(c.id)),
      articles: DEFAULT_PAGE_ARTICLES.filter((a) => !existingArticleIds.has(a.id)),
    };
  }, [notices, pageArticles, pageCards, platforms, portalPages]);

  const missingDefaultsCount =
    missingDefaults.platforms.length +
    missingDefaults.notices.length +
    missingDefaults.pages.length +
    missingDefaults.cards.length +
    missingDefaults.articles.length;

  const mergeMissingDefaultsToFirestore = useCallback(async () => {
    const uid = requireAdminUid();
    if (!isCloudSeeded) {
      await seedDefaultsToFirestore();
      return;
    }
    if (missingDefaultsCount === 0) {
      showToast('सभी डिफ़ॉल्ट छात्रवृत्ति व पेज पहले से मौजूद हैं।', 'info');
      return;
    }
    try {
      const ops: Array<{ ref: ReturnType<typeof doc>; data: Record<string, unknown> }> = [];

      missingDefaults.platforms.forEach((p, idx) => {
        ops.push({
          ref: doc(db, 'platforms', p.id),
          data: {
            code: clampStr(p.code, 10),
            title: clampStr(p.title, 80),
            subtitle: clampStr(p.subtitle, 120),
            targetRoute: clampStr(p.targetRoute, 240),
            order: platforms.length + idx,
            visible: Boolean(p.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      missingDefaults.notices.forEach((n, idx) => {
        ops.push({
          ref: doc(db, 'notices', n.id),
          data: {
            title: clampStr(n.title, 240),
            category: clampStr(n.category, 60),
            tagType: n.tagType,
            tagLabel: clampStr(n.tagLabel, 30),
            issuingAuthority: clampStr(n.issuingAuthority, 160),
            summary: clampStr(n.summary, 1200),
            importantDates: clampStr(n.importantDates, 400),
            affectedGroups: clampStr(n.affectedGroups, 300),
            officialUrl: clampStr(n.officialUrl, 300),
            publishedDate: clampStr(n.publishedDate, 40),
            order: notices.length + idx,
            pinned: Boolean(n.pinned),
            visible: Boolean(n.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      missingDefaults.pages.forEach((pg, idx) => {
        ops.push({
          ref: doc(db, 'portalPages', pg.id),
          data: {
            slug: sanitizeSlug(pg.slug),
            title: clampStr(pg.title, 140),
            subtitle: clampStr(pg.subtitle, 300),
            navGroup: pg.navGroup,
            showInHeader: Boolean(pg.showInHeader),
            order: pg.order ?? portalPages.length + idx,
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      missingDefaults.cards.forEach((card, idx) => {
        ops.push({
          ref: doc(db, 'pageCards', card.id),
          data: {
            pageSlug: sanitizeSlug(card.pageSlug),
            title: clampStr(card.title, 160),
            description: clampStr(card.description || 'विवरण', 500),
            linkLabel: clampStr(card.linkLabel, 80),
            targetRoute: clampStr(card.targetRoute, 300),
            metaText: clampStr(card.metaText, 80),
            articleId: clampStr(card.articleId, 128),
            order: card.order ?? idx,
            visible: Boolean(card.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      missingDefaults.articles.forEach((art, idx) => {
        ops.push({
          ref: doc(db, 'pageArticles', art.id),
          data: {
            pageSlug: sanitizeSlug(art.pageSlug),
            title: clampStr(art.title, 200),
            subtitle: clampStr(art.subtitle, 300),
            category: clampStr(art.category, 60),
            body: clampStr(art.body || 'सामग्री', 15000),
            coverNote: clampStr(art.coverNote, 240),
            officialUrl: clampStr(art.officialUrl, 300),
            officialLabel: clampStr(art.officialLabel, 80),
            authorName: clampStr(art.authorName, 100),
            publishedDate: clampStr(art.publishedDate, 40),
            displayMode: art.displayMode === 'card' ? 'card' : 'inline',
            order: art.order ?? idx,
            visible: Boolean(art.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          },
        });
      });

      for (let i = 0; i < ops.length; i += 400) {
        const batch = writeBatch(db);
        for (const op of ops.slice(i, i + 400)) {
          batch.set(op.ref, op.data);
        }
        await batch.commit();
      }

      if (missingDefaults.platforms.length > 0) {
        setPlatforms((prev) => sortByOrder([...prev, ...missingDefaults.platforms]));
      }
      if (missingDefaults.notices.length > 0) {
        setNotices((prev) => {
          const next = sortByOrder([...prev, ...missingDefaults.notices]);
          next.sort((a, b) => {
            if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
            return (a.order ?? 999) - (b.order ?? 999);
          });
          return next;
        });
      }
      if (missingDefaults.pages.length > 0) {
        setPortalPages((prev) => sortByOrder([...prev, ...missingDefaults.pages]));
      }
      if (missingDefaults.cards.length > 0) {
        setPageCards((prev) => sortByOrder([...prev, ...missingDefaults.cards]));
      }
      if (missingDefaults.articles.length > 0) {
        setPageArticles((prev) => sortByOrder([...prev, ...missingDefaults.articles]));
      }

      showToast(
        `${ops.length} नए Scholarship व Default आइटम बिना पुराने डेटा को बदले जोड़ दिए गए।`,
        'success'
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch-merge-defaults');
    }
  }, [
    isAdmin,
    isCloudSeeded,
    missingDefaults,
    missingDefaultsCount,
    notices.length,
    platforms.length,
    portalPages.length,
    seedDefaultsToFirestore,
    showToast,
  ]);

  const ensureSeededBeforeEdit = async () => {
    if (!isCloudSeeded) {
      await seedDefaultsToFirestore();
    }
  };

  const saveSiteConfig = useCallback(
    async (next: Partial<SiteConfig>) => {
      const uid = requireAdminUid();
      const merged: SiteConfig = { ...siteConfig, ...next, seeded: true };
      try {
        await setDoc(doc(db, 'siteConfig', 'main'), buildSiteConfigPayload(merged, uid));
        setSiteConfig(merged);
        setIsCloudSeeded(true);
        showToast('साइट सेटिंग्स अपडेट हो गईं।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'siteConfig/main');
      }
    },
    [isAdmin, showToast, siteConfig]
  );

  const saveHomeSectionOrder = useCallback(
    async (order: HomeSectionKey[]) => {
      await saveSiteConfig({ homeSectionOrder: order });
    },
    [saveSiteConfig]
  );

  const savePlatform = useCallback(
    async (item: Omit<PlatformItem, 'updatedAt' | 'updatedBy'>) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const id = item.id || makeId('plat');
      const payload = {
        code: clampStr(item.code || 'MN', 10),
        title: clampStr(item.title, 80),
        subtitle: clampStr(item.subtitle, 120),
        targetRoute: clampStr(item.targetRoute || 'updates', 240),
        order: Math.max(0, Math.min(1000, Math.round(item.order))),
        visible: Boolean(item.visible),
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      };
      try {
        await setDoc(doc(db, 'platforms', id), payload);
        setPlatforms((prev) => {
          const exists = prev.some((p) => p.id === id);
          const updated: PlatformItem = { ...item, id, ...payload };
          return sortByOrder(exists ? prev.map((p) => (p.id === id ? updated : p)) : [...prev, updated]);
        });
        showToast('प्लेटफ़ॉर्म टाइल सेव हो गई।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `platforms/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const deletePlatform = useCallback(
    async (id: string) => {
      requireAdminUid();
      await ensureSeededBeforeEdit();
      try {
        await deleteDoc(doc(db, 'platforms', id));
        setPlatforms((prev) => prev.filter((p) => p.id !== id));
        showToast('प्लेटफ़ॉर्म टाइल हटाई गई।', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `platforms/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const reorderPlatforms = useCallback(
    async (ordered: PlatformItem[]) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const next = ordered.map((item, index) => ({ ...item, order: index }));
      setPlatforms(next);
      try {
        const batch = writeBatch(db);
        next.forEach((item) => {
          batch.set(doc(db, 'platforms', item.id), {
            code: clampStr(item.code, 10),
            title: clampStr(item.title, 80),
            subtitle: clampStr(item.subtitle, 120),
            targetRoute: clampStr(item.targetRoute, 240),
            order: item.order,
            visible: Boolean(item.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          });
        });
        await batch.commit();
        showToast('प्लेटफ़ॉर्म क्रम अपडेट हो गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'platforms/reorder');
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const saveNotice = useCallback(
    async (item: Omit<NoticeItem, 'updatedAt' | 'updatedBy'>) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const id = item.id || makeId('notice');
      const payload = {
        title: clampStr(item.title, 240),
        category: clampStr(item.category || 'Notice', 60),
        tagType: item.tagType,
        tagLabel: clampStr(item.tagLabel || 'सूचना', 30),
        issuingAuthority: clampStr(item.issuingAuthority, 160),
        summary: clampStr(item.summary, 1200),
        importantDates: clampStr(item.importantDates, 400),
        affectedGroups: clampStr(item.affectedGroups, 300),
        officialUrl: clampStr(item.officialUrl, 300),
        publishedDate: clampStr(item.publishedDate || '2026', 40),
        order: Math.max(0, Math.min(10000, Math.round(item.order))),
        pinned: Boolean(item.pinned),
        visible: Boolean(item.visible),
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      };
      try {
        await setDoc(doc(db, 'notices', id), payload);
        setNotices((prev) => {
          const exists = prev.some((n) => n.id === id);
          const updated: NoticeItem = { ...item, id, ...payload };
          const list = sortByOrder(exists ? prev.map((n) => (n.id === id ? updated : n)) : [...prev, updated]);
          list.sort((a, b) => {
            if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
            return (a.order ?? 999) - (b.order ?? 999);
          });
          return list;
        });
        showToast('नोटिस सफलतापूर्वक सेव हो गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `notices/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const deleteNotice = useCallback(
    async (id: string) => {
      requireAdminUid();
      await ensureSeededBeforeEdit();
      try {
        await deleteDoc(doc(db, 'notices', id));
        setNotices((prev) => prev.filter((n) => n.id !== id));
        showToast('नोटिस हटाया गया।', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `notices/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const reorderNotices = useCallback(
    async (ordered: NoticeItem[]) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const next = ordered.map((n, index) => ({ ...n, order: index }));
      setNotices(next);
      try {
        const batch = writeBatch(db);
        next.forEach((item) => {
          batch.set(doc(db, 'notices', item.id), {
            title: clampStr(item.title, 240),
            category: clampStr(item.category, 60),
            tagType: item.tagType,
            tagLabel: clampStr(item.tagLabel, 30),
            issuingAuthority: clampStr(item.issuingAuthority, 160),
            summary: clampStr(item.summary, 1200),
            importantDates: clampStr(item.importantDates, 400),
            affectedGroups: clampStr(item.affectedGroups, 300),
            officialUrl: clampStr(item.officialUrl, 300),
            publishedDate: clampStr(item.publishedDate, 40),
            order: item.order,
            pinned: Boolean(item.pinned),
            visible: Boolean(item.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          });
        });
        await batch.commit();
        showToast('नोटिस क्रम अपडेट हो गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'notices/reorder');
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const savePortalPage = useCallback(
    async (item: Omit<PortalPage, 'updatedAt' | 'updatedBy'>) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const slug = sanitizeSlug(item.slug || item.title) || 'custom-page';
      const id = item.id || `page-${slug}`;
      const payload = {
        slug,
        title: clampStr(item.title, 140),
        subtitle: clampStr(item.subtitle, 300),
        navGroup: item.navGroup,
        showInHeader: Boolean(item.showInHeader),
        order: Math.max(0, Math.min(1000, Math.round(item.order))),
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      };
      try {
        await setDoc(doc(db, 'portalPages', id), payload);
        setPortalPages((prev) => {
          const exists = prev.some((p) => p.id === id);
          const updated: PortalPage = { ...item, id, ...payload };
          return sortByOrder(exists ? prev.map((p) => (p.id === id ? updated : p)) : [...prev, updated]);
        });
        showToast('पेज सेटिंग सेव हो गई।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `portalPages/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const deletePortalPage = useCallback(
    async (id: string) => {
      requireAdminUid();
      await ensureSeededBeforeEdit();
      try {
        await deleteDoc(doc(db, 'portalPages', id));
        setPortalPages((prev) => prev.filter((p) => p.id !== id));
        showToast('पेज हटाया गया।', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `portalPages/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const reorderPortalPages = useCallback(
    async (ordered: PortalPage[]) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const next = ordered.map((p, idx) => ({ ...p, order: idx }));
      setPortalPages(next);
      try {
        const batch = writeBatch(db);
        next.forEach((p) => {
          batch.set(doc(db, 'portalPages', p.id), {
            slug: sanitizeSlug(p.slug),
            title: clampStr(p.title, 140),
            subtitle: clampStr(p.subtitle, 300),
            navGroup: p.navGroup,
            showInHeader: Boolean(p.showInHeader),
            order: p.order,
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          });
        });
        await batch.commit();
        showToast('पेज क्रम अपडेट हो गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'portalPages/reorder');
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const savePageCard = useCallback(
    async (item: Omit<PageCard, 'updatedAt' | 'updatedBy'>) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const id = item.id || makeId('card');
      const payload = {
        pageSlug: sanitizeSlug(item.pageSlug),
        title: clampStr(item.title, 160),
        description: clampStr(item.description || 'जानकारी', 500),
        linkLabel: clampStr(item.linkLabel, 80),
        targetRoute: clampStr(item.targetRoute, 300),
        metaText: clampStr(item.metaText, 80),
        articleId: clampStr(item.articleId, 128),
        order: Math.max(0, Math.min(10000, Math.round(item.order))),
        visible: Boolean(item.visible),
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      };
      try {
        await setDoc(doc(db, 'pageCards', id), payload);
        setPageCards((prev) => {
          const exists = prev.some((c) => c.id === id);
          const updated: PageCard = { ...item, id, ...payload };
          return sortByOrder(exists ? prev.map((c) => (c.id === id ? updated : c)) : [...prev, updated]);
        });
        showToast('कार्ड अपडेट हो गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `pageCards/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const deletePageCard = useCallback(
    async (id: string) => {
      requireAdminUid();
      await ensureSeededBeforeEdit();
      try {
        await deleteDoc(doc(db, 'pageCards', id));
        setPageCards((prev) => prev.filter((c) => c.id !== id));
        showToast('कार्ड हटाया गया।', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `pageCards/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const reorderPageCards = useCallback(
    async (pageSlug: string, ordered: PageCard[]) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const renumbered = ordered.map((c, idx) => ({ ...c, order: idx }));
      setPageCards((prev) => {
        const others = prev.filter((c) => c.pageSlug !== pageSlug);
        return sortByOrder([...others, ...renumbered]);
      });
      try {
        const batch = writeBatch(db);
        renumbered.forEach((item) => {
          batch.set(doc(db, 'pageCards', item.id), {
            pageSlug: sanitizeSlug(item.pageSlug),
            title: clampStr(item.title, 160),
            description: clampStr(item.description || 'जानकारी', 500),
            linkLabel: clampStr(item.linkLabel, 80),
            targetRoute: clampStr(item.targetRoute, 300),
            metaText: clampStr(item.metaText, 80),
            articleId: clampStr(item.articleId, 128),
            order: item.order,
            visible: Boolean(item.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          });
        });
        await batch.commit();
        showToast('कार्ड्स का नया क्रम सेव हो गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `pageCards/${pageSlug}/reorder`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const savePageArticle = useCallback(
    async (item: Omit<PageArticle, 'updatedAt' | 'updatedBy'>): Promise<string> => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const id = item.id || makeId('article');
      const payload = {
        pageSlug: sanitizeSlug(item.pageSlug || 'home') || 'home',
        title: clampStr(item.title, 200),
        subtitle: clampStr(item.subtitle, 300),
        category: clampStr(item.category, 60),
        body: clampStr(item.body || 'सामग्री', 15000),
        coverNote: clampStr(item.coverNote, 240),
        officialUrl: clampStr(item.officialUrl, 300),
        officialLabel: clampStr(item.officialLabel, 80),
        authorName: clampStr(item.authorName || auth.currentUser?.displayName || 'Mithilanetwork Editorial', 100),
        publishedDate: clampStr(item.publishedDate || '2026', 40),
        displayMode: item.displayMode === 'card' ? ('card' as const) : ('inline' as const),
        order: Math.max(0, Math.min(10000, Math.round(item.order))),
        visible: Boolean(item.visible),
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      };
      try {
        await setDoc(doc(db, 'pageArticles', id), payload);
        setPageArticles((prev) => {
          const exists = prev.some((a) => a.id === id);
          const updated: PageArticle = { ...item, id, ...payload };
          return sortByOrder(
            exists ? prev.map((a) => (a.id === id ? updated : a)) : [...prev, updated]
          );
        });
        showToast('आर्टिकल सफलतापूर्वक सेव हो गया।', 'success');
        return id;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `pageArticles/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const deletePageArticle = useCallback(
    async (id: string) => {
      requireAdminUid();
      await ensureSeededBeforeEdit();
      try {
        await deleteDoc(doc(db, 'pageArticles', id));
        setPageArticles((prev) => prev.filter((a) => a.id !== id));
        showToast('आर्टिकल हटाया गया।', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `pageArticles/${id}`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const reorderPageArticles = useCallback(
    async (pageSlug: string, ordered: PageArticle[]) => {
      const uid = requireAdminUid();
      await ensureSeededBeforeEdit();
      const renumbered = ordered.map((a, idx) => ({ ...a, order: idx }));
      setPageArticles((prev) => {
        const others = prev.filter((a) => a.pageSlug !== pageSlug);
        return sortByOrder([...others, ...renumbered]);
      });
      try {
        const batch = writeBatch(db);
        renumbered.forEach((item) => {
          batch.set(doc(db, 'pageArticles', item.id), {
            pageSlug: sanitizeSlug(item.pageSlug),
            title: clampStr(item.title, 200),
            subtitle: clampStr(item.subtitle, 300),
            category: clampStr(item.category, 60),
            body: clampStr(item.body || 'सामग्री', 15000),
            coverNote: clampStr(item.coverNote, 240),
            officialUrl: clampStr(item.officialUrl, 300),
            officialLabel: clampStr(item.officialLabel, 80),
            authorName: clampStr(item.authorName, 100),
            publishedDate: clampStr(item.publishedDate, 40),
            displayMode: item.displayMode === 'card' ? 'card' : 'inline',
            order: item.order,
            visible: Boolean(item.visible),
            updatedAt: serverTimestamp(),
            updatedBy: uid,
          });
        });
        await batch.commit();
        showToast('आर्टिकल क्रम अपडेट हो गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `pageArticles/${pageSlug}/reorder`);
      }
    },
    [isAdmin, isCloudSeeded, seedDefaultsToFirestore, showToast]
  );

  const submitInquiry = useCallback(
    async (payload: {
      type: 'contact' | 'feedback';
      category: string;
      subject: string;
      message: string;
      senderName: string;
    }) => {
      if (!auth.currentUser || !auth.currentUser.emailVerified) {
        showToast('संदेश भेजने के लिए कृपया Google से लॉगिन करें।', 'error');
        return;
      }
      const id = makeId('sub');
      const docData = {
        userId: auth.currentUser.uid,
        senderName: clampStr(payload.senderName || auth.currentUser.displayName || 'Student', 100),
        type: payload.type,
        category: clampStr(payload.category || 'General', 60),
        subject: clampStr(payload.subject, 180),
        message: clampStr(payload.message, 1500),
        status: 'open' as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'submissions', id), docData);
        setSubmissions((prev) => [
          { ...docData, id, createdAt: new Date(), updatedAt: new Date() },
          ...prev,
        ]);
        showToast('आपका संदेश सफलतापूर्वक भेज दिया गया है।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `submissions/${id}`);
      }
    },
    [showToast]
  );

  const updateSubmissionStatus = useCallback(
    async (id: string, status: 'open' | 'resolved') => {
      requireAdminUid();
      const target = submissions.find((s) => s.id === id);
      if (!target) return;
      try {
        await setDoc(
          doc(db, 'submissions', id),
          {
            userId: target.userId,
            senderName: clampStr(target.senderName, 100),
            type: target.type,
            category: clampStr(target.category, 60),
            subject: clampStr(target.subject, 180),
            message: clampStr(target.message, 1500),
            status,
            createdAt: target.createdAt || serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
        setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
        showToast('स्थिति अपडेट हो गई।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `submissions/${id}`);
      }
    },
    [isAdmin, showToast, submissions]
  );

  const deleteSubmission = useCallback(
    async (id: string) => {
      requireAdminUid();
      try {
        await deleteDoc(doc(db, 'submissions', id));
        setSubmissions((prev) => prev.filter((s) => s.id !== id));
        showToast('संदेश हटाया गया।', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `submissions/${id}`);
      }
    },
    [isAdmin, showToast]
  );

  const saveStudentProfile = useCallback(
    async (payload: {
      displayName: string;
      university: string;
      courseLevel: CourseLevelType;
    }) => {
      if (!auth.currentUser || !auth.currentUser.emailVerified) {
        showToast('प्रोफ़ाइल सेव करने के लिए Google लॉगिन करें।', 'error');
        return;
      }
      const uid = auth.currentUser.uid;
      const savedNoticeIds = studentProfile?.savedNoticeIds?.slice(0, 20) || [];
      const docData = {
        uid,
        displayName: clampStr(payload.displayName || 'Student', 100),
        university: clampStr(payload.university, 140),
        courseLevel: payload.courseLevel,
        savedNoticeIds,
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'studentProfiles', uid), docData);
        setStudentProfile({ ...docData });
        showToast('Student Profile अपडेट हो गई।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `studentProfiles/${uid}`);
      }
    },
    [showToast, studentProfile]
  );

  const toggleSaveNotice = useCallback(
    async (noticeId: string) => {
      if (!auth.currentUser || !auth.currentUser.emailVerified) {
        showToast('नोटिस बुकमार्क करने के लिए Student Login करें।', 'info');
        return;
      }
      const uid = auth.currentUser.uid;
      const current = studentProfile || {
        uid,
        displayName: auth.currentUser.displayName || 'Student',
        university: 'Lalit Narayan Mithila University (LNMU)',
        courseLevel: 'UG' as CourseLevelType,
        savedNoticeIds: [],
      };
      const exists = current.savedNoticeIds.includes(noticeId);
      const nextSaved = exists
        ? current.savedNoticeIds.filter((id) => id !== noticeId)
        : [noticeId, ...current.savedNoticeIds].slice(0, 20);

      const docData = {
        uid,
        displayName: clampStr(current.displayName, 100),
        university: clampStr(current.university, 140),
        courseLevel: current.courseLevel,
        savedNoticeIds: nextSaved,
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(doc(db, 'studentProfiles', uid), docData);
        setStudentProfile({ ...docData });
        showToast(exists ? 'नोटिस बुकमार्क से हटाया गया।' : 'नोटिस बुकमार्क में सेव हुआ।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `studentProfiles/${uid}`);
      }
    },
    [showToast, studentProfile]
  );

  const addAdminUser = useCallback(
    async (uid: string, email: string) => {
      const myUid = requireAdminUid();
      const cleanUid = uid.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
      if (!cleanUid || !email.trim()) {
        showToast('वैध UID और Email आवश्यक हैं।', 'error');
        return;
      }
      const docData = {
        uid: cleanUid,
        email: clampStr(email, 140),
        addedAt: serverTimestamp(),
        addedBy: myUid,
      };
      try {
        await setDoc(doc(db, 'admins', cleanUid), docData);
        setAdminUsers((prev) => [
          ...prev.filter((a) => a.uid !== cleanUid),
          { id: cleanUid, uid: cleanUid, email: docData.email, addedBy: myUid },
        ]);
        showToast('नया एडमिन जोड़ा गया।', 'success');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `admins/${cleanUid}`);
      }
    },
    [isAdmin, showToast]
  );

  const removeAdminUser = useCallback(
    async (uid: string) => {
      requireAdminUid();
      try {
        await deleteDoc(doc(db, 'admins', uid));
        setAdminUsers((prev) => prev.filter((a) => a.uid !== uid));
        showToast('एडमिन हटाया गया।', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
      }
    },
    [isAdmin, showToast]
  );

  return (
    <PortalContext.Provider
      value={{
        user,
        authReady,
        authError,
        isAdmin,
        isCloudSeeded,
        missingDefaultsCount,
        loadingData,
        siteConfig,
        platforms,
        notices,
        portalPages,
        pageCards,
        pageArticles,
        studentProfile,
        submissions,
        adminUsers,
        toasts,
        showToast,
        dismissToast,
        clearAuthError,
        signInWithGoogle,
        signInWithGoogleRedirect,
        logout,
        refreshPortalData: loadPublicData,
        seedDefaultsToFirestore,
        mergeMissingDefaultsToFirestore,
        saveSiteConfig,
        saveHomeSectionOrder,
        savePlatform,
        deletePlatform,
        reorderPlatforms,
        saveNotice,
        deleteNotice,
        reorderNotices,
        savePortalPage,
        deletePortalPage,
        reorderPortalPages,
        savePageCard,
        deletePageCard,
        reorderPageCards,
        savePageArticle,
        deletePageArticle,
        reorderPageArticles,
        submitInquiry,
        updateSubmissionStatus,
        deleteSubmission,
        saveStudentProfile,
        toggleSaveNotice,
        addAdminUser,
        removeAdminUser,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
