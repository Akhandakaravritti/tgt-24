import React from 'react';
import { Download, FileCheck2, FileText, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getBasePath } from '../utils/router';

const PDF_PACKS = [
  {
    file: 'UP-TGT-2026-Maths-Complete-Notes-Hindi.pdf',
    titleHi: '1. गणित संपूर्ण पाठ्यक्रम अध्ययन नोट्स (M1–M12 • विस्तृत PDF)',
    titleEn: '1. Complete Mathematics Syllabus Study Notes (M1–M12 • Detailed PDF)',
    descHi:
      'वाणिज्य गणित (बैंकिंग/कराधान), सांख्यिकी (जन्म-मृत्यु/सूचकांक), बीजगणित-आव्यूह, समूह सिद्धांत, वास्तविक विश्लेषण, त्रिकोणमिति, 2D व 3D (गोला/शंकु/बेलन), कलन, अवकल समीकरण, सदिश एवं स्थैतिकी-गतिकी के संपूर्ण सूत्र, प्रमेय, Trap Alerts व हल किए गए उदाहरण।',
    descEn:
      'Complete formulas, theorems, negative-marking Trap Alerts & solved examples across Commercial Maths, Statistics, Algebra/Matrices, Group Theory, Real Analysis, Trigonometry, 2D & 3D Geometry, Calculus, Differential Equations, Vectors, and Statics/Dynamics.',
    badgeHi: 'गणित 90 प्रश्न (270 अंक) संपूर्ण कवरेज',
    badgeEn: 'Full Maths 90 Qs (270 Marks) Coverage'
  },
  {
    file: 'UP-TGT-2026-GS-30Q-2026-Current-Affairs-Hindi.pdf',
    titleHi: '2. सामान्य ज्ञान (GS) 30-प्रश्न महा-कैप्सूल (2026 करंट अफेयर्स + UP विशेष + ICT)',
    titleEn: '2. General Studies (GS) 30-Question Mega Capsule (2026 Current Affairs + UP Special + ICT)',
    descHi:
      'UP बजट 2026-27 (₹9,12,696.35 करोड़), केंद्रीय बजट 2026-27, UP के 14 रामसर स्थल (अक्टूबर 2026 तक), पद्म व नोबेल पुरस्कार 2026, एशियन गेम्स व T20 विश्व कप 2026, अनुच्छेद 21A/RTE/NEP 2020, जनगणना 2011, विटामिन व शैक्षिक ICT।',
    descEn:
      'UP Budget 2026-27, Union Budget 2026-27, 14 UP Ramsar sites (Oct 2026), Padma & Nobel 2026, Asian Games & T20 World Cup 2026, Articles 21A/RTE/NEP 2020, Census 2011, Vitamins & Educational ICT.',
    badgeHi: 'अनिवार्य GS 30 प्रश्न (90 अंक) कैप्सूल',
    badgeEn: 'Compulsory GS 30 Qs (90 Marks) Capsule'
  },
  {
    file: 'UP-TGT-2026-120Q-Probable-Mock-And-PYQ-Bank-Hindi.pdf',
    titleHi: '3. 24 दिसंबर 120-प्रश्न संभावित मास्टर पेपर + 60 PYQ हल सहित PDF',
    titleEn: '3. 24 Dec 120-Question Probable Master Paper + 60 Solved PYQs PDF',
    descHi:
      'कुल 180 बहुविकल्पीय प्रश्न (120 संभावित मॉडल पेपर + 60 विगत वर्षों के UP TGT / LT Grade / UPESSC GS प्रश्न) — प्रत्येक प्रश्न के साथ उत्तर कुंजी, चरणबद्ध हिन्दी हल, समिति लॉजिक व Hinglish ट्रिक।',
    descEn:
      'Total 180 MCQs (120 Probable Model Paper + 60 Previous Year UP TGT / LT Grade / UPESSC GS questions) with answer keys, step-by-step solutions, committee logic & short tricks.',
    badgeHi: '180 प्रश्न + संपूर्ण हल + OMR उत्तर कुंजी',
    badgeEn: '180 Qs + Full Solutions + OMR Answer Key'
  },
  {
    file: 'UP-TGT-2026-Formula-Sheet-And-7Day-Tracker.pdf',
    titleHi: '4. अंतिम 48 घंटे सूत्र महा-शीट, समिति विश्लेषण व 7-दिवसीय ट्रैकर PDF',
    titleEn: '4. Final 48-Hour Formula Mega-Sheet, Committee Analysis & 7-Day Tracker PDF',
    descHi:
      'प्रिंट निकालकर मेज़ पर रखने योग्य कंडेंस्ड-मुक्त फॉर्मूला शीट, UPESSC प्रयागराज समिति के 6 पेपर-सेटिंग लॉजिक, −1/3 नेगेटिव मार्किंग OMR 3-पास रणनीति तथा 17–24 दिसंबर दैनिक चेकलिस्ट।',
    descEn:
      'Print-ready desk formula sheet, 6 UPESSC Prayagraj committee paper-setting logics, −1/3 negative marking 3-Pass OMR strategy & daily countdown checklist.',
    badgeHi: 'रिवीजन महा-शीट + परीक्षा हॉल चेकलिस्ट',
    badgeEn: 'Revision Mega-Sheet + Exam Hall Checklist'
  }
];

export const PdfsView: React.FC = () => {
  const { lang, t } = useLanguage();
  const base = getBasePath();
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950 to-slate-900 text-white p-5 sm:p-6 shadow-md">
        <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
          <FileText className="w-6 h-6 text-amber-300" />
          <span>
            {t(
              'प्रिंट-योग्य ऑफलाइन PDF डाउनलोड केंद्र (शुद्ध देवनागरी व गणितीय सूत्र)',
              'Printable Offline PDF Download Center (Devanagari & KaTeX Equations)'
            )}
          </span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed max-w-3xl">
          {t(
            'ये सभी PDF फाइलें उच्च-गुणवत्ता वाले देवनागरी टाइपोग्राफी और KaTeX गणितीय समीकरणों के साथ तैयार की गई हैं ताकि आप बिना इंटरनेट के मोबाइल पर पढ़ सकें या प्रिंट निकाल सकें।',
            'All PDFs are typeset with crisp Devanagari typography and KaTeX equations so you can study offline on mobile or print A4 copies.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PDF_PACKS.map((pdf) => {
          const pdfUrl = `${base}/pdfs/${pdf.file}`;
          return (
            <div
              key={pdf.file}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-indigo-300 transition"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 text-[11px] font-bold">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? pdf.badgeHi : pdf.badgeEn}</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  {lang === 'hi' ? pdf.titleHi : pdf.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === 'hi' ? pdf.descHi : pdf.descEn}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2 border-t border-slate-100">
                <a
                  href={pdfUrl}
                  download={pdf.file}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm py-2.5 px-4 transition"
                >
                  <Download className="w-4 h-4" />
                  <span>{t('PDF डाउनलोड करें', 'Download PDF')}</span>
                </a>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm py-2.5 px-3.5 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t('खोलें / प्रिंट', 'Open / Print')}</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
