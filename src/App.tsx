import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Brain,
  CalendarCheck2,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  Sparkles
} from 'lucide-react';
import { FlashcardsView } from './components/FlashcardsView';
import { IntelligenceView } from './components/IntelligenceView';
import { MockTestView } from './components/MockTestView';
import { NotesView } from './components/NotesView';
import { PdfsView } from './components/PdfsView';
import { QuestionBankView } from './components/QuestionBankView';
import { TrackerView } from './components/TrackerView';

type TabId = 'intel' | 'notes' | 'bank' | 'mock' | 'cards' | 'tracker' | 'pdfs';

const TABS: Array<{ id: TabId; label: string; shortLabel: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'intel', label: 'समिति विश्लेषण', shortLabel: 'रणनीति', icon: Brain },
  { id: 'notes', label: 'अध्ययन नोट्स', shortLabel: 'नोट्स', icon: BookOpen },
  { id: 'bank', label: '180 प्रश्न बैंक', shortLabel: 'प्रश्न', icon: Sparkles },
  { id: 'mock', label: 'OMR मॉक टेस्ट', shortLabel: 'मॉक', icon: Clock },
  { id: 'cards', label: 'फ्लैशकार्ड्स', shortLabel: 'कार्ड्स', icon: Layers },
  { id: 'tracker', label: '7-दिन ट्रैकर', shortLabel: 'ट्रैकर', icon: CalendarCheck2 },
  { id: 'pdfs', label: 'PDF डाउनलोड', shortLabel: 'PDF', icon: FileText }
];

function readLocalList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('intel');
  const [revisedUnits, setRevisedUnits] = useState<string[]>(() => readLocalList('tgt24_revised_units'));
  const [masteredIds, setMasteredIds] = useState<string[]>(() => readLocalList('tgt24_mastered_cards'));
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() => readLocalList('tgt24_done_tasks'));

  useEffect(() => {
    window.localStorage.setItem('tgt24_revised_units', JSON.stringify(revisedUnits));
  }, [revisedUnits]);

  useEffect(() => {
    window.localStorage.setItem('tgt24_mastered_cards', JSON.stringify(masteredIds));
  }, [masteredIds]);

  useEffect(() => {
    window.localStorage.setItem('tgt24_done_tasks', JSON.stringify(completedTaskIds));
  }, [completedTaskIds]);

  const toggleItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 pb-20 md:pb-8">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-700 to-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                UP TGT गणित 2026 (24 Dec)
              </h1>
              <p className="text-[11px] text-slate-500 truncate hidden sm:block">
                UPESSC Advt. 07/2026 • 30 GS + 90 गणित • +3 / −1 नेगेटिव मार्किंग
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 overflow-x-auto">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleTabChange(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6">
        {activeTab === 'intel' && <IntelligenceView />}
        {activeTab === 'notes' && (
          <NotesView
            revisedUnits={revisedUnits}
            onToggleRevised={(id) => toggleItem(setRevisedUnits, id)}
          />
        )}
        {activeTab === 'bank' && <QuestionBankView />}
        {activeTab === 'mock' && <MockTestView />}
        {activeTab === 'cards' && (
          <FlashcardsView
            masteredIds={masteredIds}
            onToggleMastered={(id) => toggleItem(setMasteredIds, id)}
          />
        )}
        {activeTab === 'tracker' && (
          <TrackerView
            completedTaskIds={completedTaskIds}
            onToggleTask={(id) => toggleItem(setCompletedTaskIds, id)}
            revisedUnits={revisedUnits}
            onToggleRevised={(id) => toggleItem(setRevisedUnits, id)}
          />
        )}
        {activeTab === 'pdfs' && <PdfsView />}
      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 border-t border-slate-200 text-center text-xs text-slate-500">
        UPESSC प्रयागराज विज्ञापन संख्या 07/2026 (24 दिसंबर 2026) — गणित (विषय कोड 07) व अनिवार्य सामान्य ज्ञान परीक्षा तैयारी पोर्टल। आधिकारिक प्रवेश पत्र व अंतिम सूचना हेतु{' '}
        <a
          href="https://upessc.up.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-700 font-semibold underline"
        >
          upessc.up.gov.in
        </a>{' '}
        अवश्य जांचें।
      </footer>

      {/* Mobile Bottom Sticky Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 py-1.5 grid grid-cols-7 gap-0.5 shadow-lg">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => handleTabChange(t.id)}
              className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold cursor-pointer transition ${
                active ? 'text-indigo-700 bg-indigo-50' : 'text-slate-600'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="truncate max-w-full px-0.5">{t.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
