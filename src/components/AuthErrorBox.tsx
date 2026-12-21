import React from 'react';
import { AlertTriangle, Check, Copy, ExternalLink } from 'lucide-react';
import firebaseConfig from '../../firebase-applet-config.json';
import { usePortal } from '../context/PortalContext';

export function AuthErrorBox({ className = '' }: { className?: string }) {
  const { authError, showToast } = usePortal();
  const [copied, setCopied] = React.useState(false);

  if (!authError) return null;

  const isUnauthorizedDomain = authError.code === 'auth/unauthorized-domain';
  const firebaseAuthSettingsUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`;

  const copyDomain = async () => {
    try {
      await navigator.clipboard.writeText(authError.hostname);
      setCopied(true);
      showToast('Domain कॉपी हो गया!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(`कृपया यह domain कॉपी करें: ${authError.hostname}`, 'info');
    }
  };

  return (
    <div
      className={`text-left rounded-xl border border-[#E53935]/40 bg-[#fff5f5] p-4 space-y-2.5 ${className}`}
    >
      <div className="flex items-start gap-2 text-[#B8322A]">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <p className="text-xs font-extrabold">लॉगिन में समस्या ({authError.code})</p>
          <p className="text-[11px] text-[#5C1A16] mt-0.5 leading-relaxed">
            {authError.message}
          </p>
        </div>
      </div>

      {isUnauthorizedDomain && (
        <div className="bg-white rounded-lg border border-[#F0D5D5] p-3 space-y-2 text-[11px] text-[#1F2340]">
          <p className="font-extrabold text-[#26306B]">कैसे ठीक करें (1 मिनट):</p>
          <ol className="list-decimal list-inside space-y-1 text-[#3B3A5A]">
            <li>नीचे दिया गया Domain कॉपी करें:</li>
          </ol>
          <div className="flex items-center gap-2 bg-[#FBF6EC] border border-[#E8DABB] rounded-lg px-2.5 py-1.5">
            <code className="text-[11px] font-bold text-[#26306B] break-all flex-1">
              {authError.hostname}
            </code>
            <button
              type="button"
              onClick={() => void copyDomain()}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#26306B] text-white text-[10px] font-bold shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <ol start={2} className="list-decimal list-inside space-y-1 text-[#3B3A5A]">
            <li>
              <strong>Firebase Console → Authentication → Settings → Authorized domains</strong>{' '}
              में जाकर <strong>Add domain</strong> पर क्लिक करें और इसे पेस्ट करके सेव करें।
            </li>
            <li>सेव करने के बाद इस पेज को रिफ्रेश करके दोबारा Login करें।</li>
          </ol>
          <a
            href={firebaseAuthSettingsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B8322A] hover:bg-[#9c2821] text-white text-[11px] font-extrabold transition"
          >
            <span>Firebase Authorized Domains खोलें</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </div>
  );
}
