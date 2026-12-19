/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { ArticleReaderView } from './components/ArticleReaderView';
import { ContactFeedbackStudentView } from './components/ContactFeedbackStudentView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GenericPageView } from './components/GenericPageView';
import { HomeView } from './components/HomeView';
import { NoticeDetailView } from './components/NoticeDetailView';
import { PortalLayout } from './components/PortalLayout';
import { SpecialPageAdminControls } from './components/SpecialPageAdminControls';
import { ToolsAndRtiView } from './components/ToolsAndRtiView';
import { UpdatesAndArchiveView } from './components/UpdatesAndArchiveView';
import { PortalProvider, usePortal } from './context/PortalContext';
import { DEFAULT_PORTAL_PAGES } from './data/defaultPortalData';
import { NoticeItem } from './types/portal';

function readHashRoute(): {
  route: string;
  noticeId: string | null;
  articleId: string | null;
} {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home', noticeId: null, articleId: null };
  if (raw.startsWith('notice/')) {
    return {
      route: 'news-detail',
      noticeId: raw.slice('notice/'.length),
      articleId: null,
    };
  }
  if (raw.startsWith('article/')) {
    return {
      route: 'article',
      noticeId: null,
      articleId: raw.slice('article/'.length),
    };
  }
  return { route: raw, noticeId: null, articleId: null };
}

function PortalRouter() {
  const { portalPages, notices, pageArticles } = usePortal();
  const initial = readHashRoute();
  const [currentRoute, setCurrentRoute] = useState<string>(initial.route);
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(
    initial.noticeId
  );
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    initial.articleId
  );
  const [cmsTarget, setCmsTarget] = useState<{
    tab: 'home-builder' | 'pages-cards' | 'notices' | 'settings' | 'inbox';
    pageSlug: string;
  } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = readHashRoute();
      setCurrentRoute(parsed.route);
      setSelectedNoticeId(parsed.noticeId);
      setSelectedArticleId(parsed.articleId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((routeOrUrl: string) => {
    if (!routeOrUrl) return;
    if (routeOrUrl.startsWith('http')) {
      return;
    }
    const clean = routeOrUrl.replace(/\.html$/, '').replace(/^\/+/, '') || 'home';
    if (clean.startsWith('article/')) {
      const id = clean.slice('article/'.length);
      window.location.hash = `#article/${id}`;
      setSelectedArticleId(id);
      setSelectedNoticeId(null);
      setCurrentRoute('article');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = clean === 'home' ? '' : `#${clean}`;
    setCurrentRoute(clean);
    setSelectedNoticeId(null);
    setSelectedArticleId(null);
    if (clean !== 'admin') {
      setCmsTarget(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openNotice = useCallback((notice: NoticeItem) => {
    window.location.hash = `#notice/${notice.id}`;
    setSelectedNoticeId(notice.id);
    setSelectedArticleId(null);
    setCurrentRoute('news-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openArticle = useCallback((articleId: string) => {
    window.location.hash = `#article/${articleId}`;
    setSelectedArticleId(articleId);
    setSelectedNoticeId(null);
    setCurrentRoute('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openAdminForPage = useCallback((slug: string) => {
    setCmsTarget({ tab: 'pages-cards', pageSlug: slug });
    window.location.hash = '#admin';
    setCurrentRoute('admin');
    setSelectedNoticeId(null);
    setSelectedArticleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeNotice = useMemo(
    () => notices.find((n) => n.id === selectedNoticeId) || notices[0] || null,
    [notices, selectedNoticeId]
  );

  const activeArticle = useMemo(
    () => pageArticles.find((a) => a.id === selectedArticleId) || null,
    [pageArticles, selectedArticleId]
  );

  const activePage = useMemo(
    () =>
      portalPages.find((p) => p.slug === currentRoute) ||
      DEFAULT_PORTAL_PAGES.find((p) => p.slug === currentRoute) ||
      portalPages.find((p) => p.slug === 'home')!,
    [currentRoute, portalPages]
  );

  const renderContent = () => {
    if (currentRoute === 'admin') {
      return (
        <AdminPanel
          onNavigate={navigate}
          initialTab={cmsTarget?.tab}
          initialPageSlug={cmsTarget?.pageSlug}
        />
      );
    }

    if (currentRoute === 'article') {
      return <ArticleReaderView article={activeArticle} onNavigate={navigate} />;
    }

    if (currentRoute === 'home' || !currentRoute) {
      return (
        <SpecialPageAdminControls
          page={activePage}
          onOpenArticle={openArticle}
          onOpenAdminForPage={openAdminForPage}
        >
          <HomeView
            onNavigate={navigate}
            onSelectNotice={openNotice}
            onOpenArticle={openArticle}
          />
        </SpecialPageAdminControls>
      );
    }

    if (currentRoute === 'updates' || currentRoute === 'notice-archive') {
      return (
        <SpecialPageAdminControls
          page={activePage}
          onOpenArticle={openArticle}
          onOpenAdminForPage={openAdminForPage}
        >
          <UpdatesAndArchiveView
            page={activePage}
            onNavigate={navigate}
            onSelectNotice={openNotice}
          />
        </SpecialPageAdminControls>
      );
    }

    if (currentRoute === 'news-detail') {
      return <NoticeDetailView notice={activeNotice} onNavigate={navigate} />;
    }

    if (currentRoute === 'tools' || currentRoute === 'rti') {
      return (
        <SpecialPageAdminControls
          page={activePage}
          onOpenArticle={openArticle}
          onOpenAdminForPage={openAdminForPage}
        >
          <ToolsAndRtiView mode={currentRoute} onNavigate={navigate} />
        </SpecialPageAdminControls>
      );
    }

    if (
      currentRoute === 'contact' ||
      currentRoute === 'feedback' ||
      currentRoute === 'student-login' ||
      currentRoute === 'student-dashboard'
    ) {
      return (
        <SpecialPageAdminControls
          page={activePage}
          onOpenArticle={openArticle}
          onOpenAdminForPage={openAdminForPage}
        >
          <ContactFeedbackStudentView
            mode={currentRoute}
            onNavigate={navigate}
            onSelectNotice={openNotice}
          />
        </SpecialPageAdminControls>
      );
    }

    return (
      <GenericPageView
        page={activePage}
        onNavigate={navigate}
        onOpenArticle={openArticle}
        onOpenAdminForPage={openAdminForPage}
      />
    );
  };

  return (
    <PortalLayout currentRoute={currentRoute} onNavigate={navigate}>
      {renderContent()}
    </PortalLayout>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortalProvider>
        <PortalRouter />
      </PortalProvider>
    </ErrorBoundary>
  );
}
