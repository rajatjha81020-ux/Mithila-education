import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  LogOut,
  Mail,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { AuthErrorBox } from './AuthErrorBox';
import { CourseLevelType, NoticeItem } from '../types/portal';

interface ContactFeedbackStudentViewProps {
  mode: 'contact' | 'feedback' | 'student-login' | 'student-dashboard';
  onNavigate: (route: string) => void;
  onSelectNotice: (notice: NoticeItem) => void;
}

export function ContactFeedbackStudentView({
  mode,
  onNavigate,
  onSelectNotice,
}: ContactFeedbackStudentViewProps) {
  const {
    user,
    isAdmin,
    siteConfig,
    studentProfile,
    notices,
    submissions,
    pageCards,
    signInWithGoogle,
    signInWithGoogleRedirect,
    logout,
    submitInquiry,
    saveStudentProfile,
    toggleSaveNotice,
  } = usePortal();

  // Contact / Feedback Form State
  const [senderName, setSenderName] = useState(user?.displayName || '');
  const [category, setCategory] = useState(
    mode === 'feedback' ? 'गलत लिंक / त्रुटि सुधार' : 'सामान्य पूछताछ'
  );
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Student Profile State
  const [displayName, setDisplayName] = useState(
    studentProfile?.displayName || user?.displayName || ''
  );
  const [university, setUniversity] = useState(
    studentProfile?.university || 'Lalit Narayan Mithila University (LNMU)'
  );
  const [courseLevel, setCourseLevel] = useState<CourseLevelType>(
    studentProfile?.courseLevel || 'UG'
  );
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (user?.displayName && !senderName) {
      setSenderName(user.displayName);
    }
    if (studentProfile) {
      setDisplayName(studentProfile.displayName);
      setUniversity(studentProfile.university);
      setCourseLevel(studentProfile.courseLevel);
    }
  }, [senderName, studentProfile, user]);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      await submitInquiry({
        type: mode === 'feedback' ? 'feedback' : 'contact',
        category,
        subject,
        message,
        senderName: senderName || user?.displayName || 'Student',
      });
      setSubject('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await saveStudentProfile({ displayName, university, courseLevel });
    } finally {
      setSavingProfile(false);
    }
  };

  // CONTACT & FEEDBACK
  if (mode === 'contact' || mode === 'feedback') {
    const isFeedback = mode === 'feedback';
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
              / <span>{isFeedback ? 'Feedback' : 'Contact'}</span>
            </div>
            <h1 className="text-2xl sm:text-[30px] font-extrabold text-[#26306B]">
              {isFeedback ? 'Feedback & Report an Issue' : 'Contact'}
            </h1>
            <p className="text-xs sm:text-sm text-[#6B6478] mt-1.5">
              {isFeedback
                ? 'गलत लिंक, पुराने नोटिस या वेबसाइट सुधार संबंधी सुझाव भेजें।'
                : 'सुझाव, सुधार और संपर्क विवरण।'}
            </p>
          </div>
        </section>

        <section className="py-7">
          <div className="max-w-[1220px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-4">
              <div className="mn-card p-6">
                <h2 className="text-base font-extrabold text-[#26306B] flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#B8322A]" />
                  <span>संपर्क और सुझाव</span>
                </h2>
                <p className="text-xs text-[#6B6478] mt-2">
                  वेबसाइट में सुधार, गलत लिंक या नई शैक्षणिक अधिसूचना जोड़ने के लिए आप नीचे दिए विवरण या फॉर्म का उपयोग कर सकते हैं।
                </p>
                <div className="mt-4 bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-4 text-xs text-[#1F2340] space-y-1.5">
                  <p>
                    <strong>Email:</strong> {siteConfig.contactEmail}
                  </p>
                  <p>
                    <strong>Telegram:</strong>{' '}
                    {siteConfig.contactTelegram.startsWith('http') ? (
                      <a
                        href={siteConfig.contactTelegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#B8322A] font-bold hover:underline"
                      >
                        {siteConfig.contactTelegram}
                      </a>
                    ) : (
                      siteConfig.contactTelegram
                    )}
                  </p>
                </div>
              </div>

              {user && submissions.length > 0 && (
                <div className="mn-card p-5">
                  <h3 className="text-sm font-extrabold text-[#26306B] mb-3">
                    आपके द्वारा भेजे गए संदेश ({submissions.length})
                  </h3>
                  <div className="divide-y divide-[#F0E5CC]">
                    {submissions.slice(0, 5).map((sub) => (
                      <div key={sub.id} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1F2340]">
                            {sub.subject}
                          </span>
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                              sub.status === 'resolved'
                                ? 'bg-[#e9f7ef] text-[#2E7D4F]'
                                : 'bg-[#fff7e5] text-[#b96d00]'
                            }`}
                          >
                            {sub.status === 'resolved' ? 'Resolved' : 'Open'}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B6478] mt-0.5 line-clamp-2">
                          {sub.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mn-card p-6">
              <h2 className="text-base font-extrabold text-[#26306B] mb-3">
                {isFeedback ? 'सुझाव / त्रुटि रिपोर्ट फॉर्म' : 'संपर्क संदेश भेजें'}
              </h2>

              {!user ? (
                <div className="bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-5 text-center">
                  <p className="text-xs text-[#1F2340] font-semibold mb-3">
                    स्पैम से बचाव के लिए संदेश भेजने से पहले अपने Google खाते से साइन-इन करें।
                  </p>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="px-5 py-2.5 rounded-xl bg-[#26306B] hover:bg-[#1B2250] text-white text-xs font-extrabold cursor-pointer transition"
                  >
                    Google से Sign In करें
                  </button>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogleRedirect()}
                    className="block mx-auto mt-2 text-[11px] font-bold text-[#26306B] underline cursor-pointer"
                  >
                    Popup ब्लॉक हो तो Redirect से Login करें
                  </button>
                  <AuthErrorBox className="mt-4" />
                </div>
              ) : (
                <form onSubmit={(e) => void handleInquirySubmit(e)} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#26306B] mb-1">
                      आपका नाम
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="पूरा नाम"
                      className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#26306B] mb-1">
                      श्रेणी
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                    >
                      <option>सामान्य पूछताछ</option>
                      <option>गलत लिंक / त्रुटि सुधार</option>
                      <option>नया नोटिस सुझाव</option>
                      <option>विश्वविद्यालय / परीक्षा सहायता</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#26306B] mb-1">
                      विषय
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={180}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="सुझाव / सुधार का विषय"
                      className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#26306B] mb-1">
                      संदेश
                    </label>
                    <textarea
                      required
                      rows={4}
                      maxLength={1500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="अपना संदेश विस्तार से लिखें..."
                      className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'भेजा जा रहा है...' : 'संदेश भेजें'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // STUDENT LOGIN & STUDENT DASHBOARD
  const savedNotices = notices.filter((n) =>
    studentProfile?.savedNoticeIds.includes(n.id)
  );
  const dashboardShortcuts = pageCards
    .filter((c) => c.pageSlug === 'student-dashboard' && c.visible)
    .sort((a, b) => a.order - b.order);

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
            <span>
              {mode === 'student-login' ? 'Student Login' : 'Student Dashboard'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-[30px] font-extrabold text-[#26306B]">
            {mode === 'student-login' ? 'Student Login' : 'Student Dashboard'}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6478] mt-1.5">
            {mode === 'student-login'
              ? 'अपने Google खाते से साइन-इन करके नोटिस बुकमार्क और विश्वविद्यालय प्रोफ़ाइल सहेजें।'
              : 'विद्यार्थी के लिए प्रवेश, परीक्षा, परिणाम, बुकमार्क और दस्तावेज़ के शॉर्टकट।'}
          </p>
        </div>
      </section>

      <section className="py-7">
        <div className="max-w-[1220px] mx-auto px-4 space-y-6">
          {!user ? (
            <div className="mn-card p-8 max-w-lg mx-auto text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#FCEFD2] text-[#B8322A] grid place-items-center">
                <UserCheck className="w-7 h-7" />
              </div>
              <h2 className="text-lg font-extrabold text-[#26306B]">
                Mithilanetwork Student Portal
              </h2>
              <p className="text-xs text-[#6B6478] mt-2 mb-5">
                अपने नोटिस सेव करने, विश्वविद्यालय चयन सहेजने और हेल्पडेस्क संदेश ट्रैक करने के लिए Google से साइन-इन करें।
              </p>
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="w-full py-3 rounded-xl bg-[#26306B] hover:bg-[#1B2250] text-white text-sm font-extrabold cursor-pointer transition"
              >
                Google से Sign In करें
              </button>
              <button
                type="button"
                onClick={() => void signInWithGoogleRedirect()}
                className="w-full mt-2.5 py-2.5 rounded-xl border border-[#E8DABB] bg-[#FBF6EC] hover:bg-[#FCEFD2] text-[#26306B] text-xs font-bold cursor-pointer transition"
              >
                Popup ब्लॉक हो तो Redirect से Login करें
              </button>
              <AuthErrorBox className="mt-4" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Profile Settings Card */}
              <div className="mn-card p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F0E5CC]">
                  <div>
                    <p className="text-sm font-extrabold text-[#26306B]">
                      {user.displayName || 'Student'}
                    </p>
                    <p className="text-[11px] text-[#6B6478]">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E8DABB] text-xs font-bold text-[#B8322A] hover:bg-[#FCEFD2] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="mt-3 w-full py-2 rounded-xl bg-[#26306B] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Admin Drag &amp; Drop CMS खोलें</span>
                  </button>
                )}

                <form
                  onSubmit={(e) => void handleProfileSave(e)}
                  className="mt-4 space-y-3"
                >
                  <div>
                    <label className="block text-xs font-bold text-[#26306B] mb-1">
                      नाम
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full p-2 rounded-xl border border-[#E8DABB] text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#26306B] mb-1">
                      विश्वविद्यालय / बोर्ड
                    </label>
                    <input
                      type="text"
                      maxLength={140}
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      className="w-full p-2 rounded-xl border border-[#E8DABB] text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#26306B] mb-1">
                      स्तर (Course Level)
                    </label>
                    <select
                      value={courseLevel}
                      onChange={(e) =>
                        setCourseLevel(e.target.value as CourseLevelType)
                      }
                      className="w-full p-2 rounded-xl border border-[#E8DABB] text-xs bg-white"
                    >
                      <option value="UG">UG (स्नातक)</option>
                      <option value="PG">PG (स्नातकोत्तर)</option>
                      <option value="PhD">PhD / Research</option>
                      <option value="Board">Board (BSEB / CBSE)</option>
                      <option value="NET">UGC NET / CSIR NET</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="w-full py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{savingProfile ? 'सेव हो रहा है...' : 'प्रोफ़ाइल अपडेट करें'}</span>
                  </button>
                </form>
              </div>

              {/* Saved Bookmarks + Shortcuts */}
              <div className="lg:col-span-2 space-y-5">
                <div className="mn-card p-5">
                  <h2 className="text-base font-extrabold text-[#26306B] flex items-center gap-2 mb-3">
                    <Bookmark className="w-4 h-4 text-[#B8322A]" />
                    <span>सेव किए गए नोटिस ({savedNotices.length})</span>
                  </h2>
                  {savedNotices.length === 0 ? (
                    <p className="text-xs text-[#6B6478]">
                      अभी कोई नोटिस सेव नहीं है। Updates पेज से महत्वपूर्ण नोटिस बुकमार्क करें।
                    </p>
                  ) : (
                    <div className="divide-y divide-[#F0E5CC]">
                      {savedNotices.map((n) => (
                        <div
                          key={n.id}
                          className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                        >
                          <button
                            type="button"
                            onClick={() => onSelectNotice(n)}
                            className="text-left text-xs font-bold text-[#1F2340] hover:text-[#B8322A] cursor-pointer"
                          >
                            {n.title}
                          </button>
                          <button
                            type="button"
                            onClick={() => void toggleSaveNotice(n.id)}
                            className="text-[11px] font-bold text-[#B8322A] shrink-0 cursor-pointer"
                          >
                            हटाएँ
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {dashboardShortcuts.map((sc) => (
                    <div key={sc.id} className="mn-card p-4">
                      <h3 className="text-sm font-extrabold text-[#26306B]">
                        {sc.title}
                      </h3>
                      <p className="text-xs text-[#6B6478] mt-1 mb-2.5">
                        {sc.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate(sc.targetRoute)}
                        className="text-xs font-extrabold text-[#B8322A] hover:underline cursor-pointer"
                      >
                        {sc.linkLabel || 'Open →'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
