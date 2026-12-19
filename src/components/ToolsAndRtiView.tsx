import React, { useMemo, useState } from 'react';
import { Calculator, Copy, FileText } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

interface ToolsAndRtiViewProps {
  mode: 'tools' | 'rti';
  onNavigate: (route: string) => void;
}

export function ToolsAndRtiView({ mode, onNavigate }: ToolsAndRtiViewProps) {
  const { showToast, siteConfig } = usePortal();

  // Percentage Calculator
  const [marks, setMarks] = useState('');
  const [total, setTotal] = useState('');
  const [percentResult, setPercentResult] = useState('परिणाम यहाँ दिखेगा।');

  // Age Calculator
  const [dob, setDob] = useState('');
  const [ageResult, setAgeResult] = useState('आयु यहाँ दिखेगी।');

  // CGPA Helper
  const [cgpa, setCgpa] = useState('');
  const cgpaPercent = useMemo(() => {
    const val = Number(cgpa);
    if (!cgpa || Number.isNaN(val) || val <= 0 || val > 10) return null;
    return `${(val * 9.5).toFixed(2)}% (सामान्य 9.5× सूत्र)`;
  }, [cgpa]);

  // RTI Draft Generator
  const [rtiName, setRtiName] = useState('');
  const [rtiAddress, setRtiAddress] = useState('');
  const [rtiOffice, setRtiOffice] = useState(
    'Lalit Narayan Mithila University, Darbhanga'
  );
  const [rtiQuestions, setRtiQuestions] = useState('');
  const [rtiOutput, setRtiOutput] = useState('आपका प्रारूप यहाँ दिखाई देगा।');

  const calculatePercent = () => {
    const a = Number(marks);
    const b = Number(total);
    if (b > 0 && a >= 0) {
      setPercentResult(`${((a / b) * 100).toFixed(2)}%`);
    } else {
      setPercentResult('कुल अंक सही भरें');
    }
  };

  const calculateAge = () => {
    if (!dob) return;
    const d = new Date(dob);
    if (Number.isNaN(d.getTime())) return;
    const n = new Date();
    let y = n.getFullYear() - d.getFullYear();
    const m = n.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && n.getDate() < d.getDate())) y--;
    setAgeResult(`आयु: ${y} वर्ष`);
  };

  const makeRTI = () => {
    const n = rtiName.trim() || '[आपका नाम]';
    const a = rtiAddress.trim() || '[आपका पता]';
    const q = rtiQuestions
      .split('\n')
      .filter((x) => x.trim())
      .map((x, i) => `${i + 1}. ${x.trim()}`)
      .join('\n');

    setRtiOutput(
      `सेवा में,\nजन सूचना अधिकारी,\n${rtiOffice}\n\nविषय: सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के अंतर्गत आवेदन।\n\nमहोदय/महोदया,\nकृपया निम्नलिखित सूचनाएँ उपलब्ध कराने की कृपा करें:\n${
        q || '1. [अपनी सूचना का विवरण लिखें]'
      }\n\nभवदीय,\n${n}\n${a}`
    );
  };

  const copyRtiDraft = async () => {
    try {
      await navigator.clipboard.writeText(rtiOutput);
      showToast('RTI प्रारूप क्लिपबोर्ड पर कॉपी हो गया।', 'success');
    } catch {
      showToast('कृपया टेक्स्ट चुनकर मैन्युअल कॉपी करें।', 'info');
    }
  };

  if (mode === 'tools') {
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
              / <span>Student Tools</span>
            </div>
            <h1 className="text-2xl sm:text-[30px] font-extrabold text-[#26306B]">
              Student Tools
            </h1>
            <p className="text-xs sm:text-sm text-[#6B6478] mt-1.5">
              अंक प्रतिशत और आयु की गणना के लिए उपयोगी टूल।
            </p>
          </div>
        </section>

        <section className="py-7">
          <div className="max-w-[1220px] mx-auto px-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[20px] font-extrabold text-[#26306B] flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#B8322A]" />
                <span>Student Calculators</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="mn-card p-5">
                <h3 className="text-base font-extrabold text-[#26306B]">
                  Percentage Calculator
                </h3>
                <label className="block text-xs font-bold text-[#26306B] mt-3 mb-1">
                  प्राप्त अंक
                </label>
                <input
                  type="number"
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  placeholder="जैसे 420"
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white tabular-nums"
                />
                <label className="block text-xs font-bold text-[#26306B] mt-3 mb-1">
                  कुल अंक
                </label>
                <input
                  type="number"
                  value={total}
                  onChange={(e) => setTotal(e.target.value)}
                  placeholder="जैसे 500"
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white tabular-nums"
                />
                <button
                  type="button"
                  onClick={calculatePercent}
                  className="mt-4 w-full py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold cursor-pointer transition"
                >
                  Calculate
                </button>
                <p className="mt-3.5 bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3 text-xs font-bold text-[#26306B] tabular-nums">
                  {percentResult}
                </p>
              </div>

              <div className="mn-card p-5">
                <h3 className="text-base font-extrabold text-[#26306B]">
                  Age Calculator
                </h3>
                <label className="block text-xs font-bold text-[#26306B] mt-3 mb-1">
                  जन्मतिथि
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white tabular-nums"
                />
                <button
                  type="button"
                  onClick={calculateAge}
                  className="mt-4 w-full py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold cursor-pointer transition"
                >
                  Calculate Age
                </button>
                <p className="mt-3.5 bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3 text-xs font-bold text-[#26306B] tabular-nums">
                  {ageResult}
                </p>
              </div>

              <div className="mn-card p-5">
                <h3 className="text-base font-extrabold text-[#26306B]">
                  CGPA / SGPA से प्रतिशत
                </h3>
                <label className="block text-xs font-bold text-[#26306B] mt-3 mb-1">
                  CGPA / SGPA (10 में से)
                </label>
                <input
                  type="number"
                  step="0.01"
                  max="10"
                  min="0"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  placeholder="जैसे 8.4"
                  className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white tabular-nums"
                />
                <p className="mt-3.5 bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3 text-xs font-bold text-[#26306B] tabular-nums">
                  {cgpaPercent || 'अनुमानित प्रतिशत यहाँ दिखेगा।'}
                </p>
                <p className="mt-3 text-[11px] text-[#6B6478]">
                  नोट: प्रत्येक विश्वविद्यालय के grading नियम अलग हो सकते हैं; आधिकारिक रूपांतरण नियम अवश्य जाँचें।
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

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
            / <span>RTI — Bihar &amp; Central</span>
          </div>
          <h1 className="text-2xl sm:text-[30px] font-extrabold text-[#26306B]">
            RTI — Bihar &amp; Central
          </h1>
          <p className="text-xs sm:text-sm text-[#6B6478] mt-1.5">
            सूचना का अधिकार आवेदन का प्रारूप और मार्गदर्शन।
          </p>
        </div>
      </section>

      <section className="py-7">
        <div className="max-w-[1220px] mx-auto px-4">
          <div className="mn-card p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-1">
              <FileText className="w-5 h-5 text-[#B8322A]" />
              <h2 className="text-lg font-extrabold text-[#26306B]">
                RTI Draft Generator
              </h2>
            </div>
            <p className="text-xs text-[#6B6478] mb-4">
              नीचे जानकारी भरकर RTI आवेदन का प्रारूप तैयार करें। आवेदन भेजने से पहले संबंधित PIO, शुल्क और नियमों की पुष्टि करें।
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#26306B] mb-1">
                    आपका नाम
                  </label>
                  <input
                    type="text"
                    value={rtiName}
                    onChange={(e) => setRtiName(e.target.value)}
                    placeholder="पूरा नाम"
                    className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26306B] mb-1">
                    पता
                  </label>
                  <input
                    type="text"
                    value={rtiAddress}
                    onChange={(e) => setRtiAddress(e.target.value)}
                    placeholder="डाक पता"
                    className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26306B] mb-1">
                    किस कार्यालय को
                  </label>
                  <select
                    value={rtiOffice}
                    onChange={(e) => setRtiOffice(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                  >
                    <option>Lalit Narayan Mithila University, Darbhanga</option>
                    <option>Bihar School Examination Board, Patna</option>
                    <option>Education Department, Government of Bihar</option>
                    <option>University Grants Commission (UGC)</option>
                    <option>National Testing Agency (NTA)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26306B] mb-1">
                    आपके सवाल (हर लाइन में एक)
                  </label>
                  <textarea
                    rows={4}
                    value={rtiQuestions}
                    onChange={(e) => setRtiQuestions(e.target.value)}
                    placeholder="1. मांगी गई सूचना का विवरण..."
                    className="w-full p-2.5 rounded-xl border border-[#E8DABB] text-sm bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={makeRTI}
                  className="px-5 py-2.5 rounded-xl bg-[#B8322A] hover:bg-[#9c2821] text-white text-xs font-extrabold cursor-pointer transition"
                >
                  Draft तैयार करें
                </button>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold text-[#26306B]">
                    तैयार आवेदन प्रारूप
                  </span>
                  <button
                    type="button"
                    onClick={() => void copyRtiDraft()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FCEFD2] text-[#26306B] text-xs font-bold hover:bg-[#f7dfb0] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>कॉपी करें</span>
                  </button>
                </div>
                <div className="flex-1 bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-4 text-xs text-[#1F2340] whitespace-pre-wrap leading-relaxed min-h-[240px]">
                  {rtiOutput}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#fff8e8] border border-[#E8DABB] rounded-xl p-3.5 text-xs text-[#6B6478] mt-4">
            {siteConfig.disclaimerText}
          </div>
        </div>
      </section>
    </div>
  );
}
