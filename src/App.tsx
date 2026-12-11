import { useCallback, useEffect, useState } from 'react';
import { subjectsData } from './data/subjectsData';
import {
  finalRevisions,
  type RevisionProgressEntry,
  type RevisionProgressMap,
} from './data/revisions';
import { FinalRevisionView } from './components/FinalRevisionView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SectionReaderView } from './components/SectionReaderView';
import type { ProgressMap, SubjectData } from './types/curriculum';
import { exportCompleteProjectZip } from './utils/exportProject';

const THEME_STORAGE_KEY = 'sakashin-theme';
const PROGRESS_STORAGE_KEY = 'sakashin-progress-v1';
const REVISION_PROGRESS_KEY = 'sakashin-revisions-v1';

const EMPTY_REVISION_PROGRESS: RevisionProgressEntry = {
  tfAnswers: {},
  mcqAnswers: {},
  completedCheckedIds: [],
};

export default function App() {
  const subjects = subjectsData as SubjectData[];

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);
  const [activeRevisionId, setActiveRevisionId] = useState<string | null>(null);

  const [progressMap, setProgressMap] = useState<ProgressMap>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ProgressMap) : {};
    } catch {
      return {};
    }
  });

  const [revisionProgressMap, setRevisionProgressMap] = useState<RevisionProgressMap>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = localStorage.getItem(REVISION_PROGRESS_KEY);
      return raw ? (JSON.parse(raw) as RevisionProgressMap) : {};
    } catch {
      return {};
    }
  });

  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }
  }, [isDark]);

  // Persist progress locally
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [progressMap]);

  useEffect(() => {
    try {
      localStorage.setItem(REVISION_PROGRESS_KEY, JSON.stringify(revisionProgressMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [revisionProgressMap]);

  const handleMarkPageRead = useCallback((subjectId: string, pageId: string) => {
    setProgressMap((prev) => {
      const current = prev[subjectId] || { readPageIds: [] };
      if (current.readPageIds.includes(pageId)) {
        if (current.lastPageId === pageId) return prev;
        return {
          ...prev,
          [subjectId]: { ...current, lastPageId: pageId },
        };
      }
      return {
        ...prev,
        [subjectId]: {
          ...current,
          readPageIds: [...current.readPageIds, pageId],
          lastPageId: pageId,
        },
      };
    });
  }, []);

  const handleSaveQuizScore = useCallback(
    (subjectId: string, score: number, total: number) => {
      setProgressMap((prev) => {
        const current = prev[subjectId] || { readPageIds: [] };
        const bestScore =
          current.bestQuizScore !== undefined
            ? Math.max(current.bestQuizScore, score)
            : score;
        return {
          ...prev,
          [subjectId]: {
            ...current,
            bestQuizScore: bestScore,
            bestQuizTotal: total,
          },
        };
      });
    },
    []
  );

  const handleAnswerTF = useCallback((revisionId: string, questionId: string, choice: boolean) => {
    setRevisionProgressMap((prev) => {
      const current = prev[revisionId] || EMPTY_REVISION_PROGRESS;
      return {
        ...prev,
        [revisionId]: {
          ...current,
          tfAnswers: { ...current.tfAnswers, [questionId]: choice },
        },
      };
    });
  }, []);

  const handleAnswerMCQ = useCallback(
    (revisionId: string, questionId: string, optionIndex: number) => {
      setRevisionProgressMap((prev) => {
        const current = prev[revisionId] || EMPTY_REVISION_PROGRESS;
        return {
          ...prev,
          [revisionId]: {
            ...current,
            mcqAnswers: { ...current.mcqAnswers, [questionId]: optionIndex },
          },
        };
      });
    },
    []
  );

  const handleToggleCompleteChecked = useCallback((revisionId: string, questionId: string) => {
    setRevisionProgressMap((prev) => {
      const current = prev[revisionId] || EMPTY_REVISION_PROGRESS;
      const exists = current.completedCheckedIds.includes(questionId);
      const nextChecked = exists
        ? current.completedCheckedIds.filter((id) => id !== questionId)
        : [...current.completedCheckedIds, questionId];
      return {
        ...prev,
        [revisionId]: {
          ...current,
          completedCheckedIds: nextChecked,
        },
      };
    });
  }, []);

  const handleResetRevisionProgress = useCallback((revisionId: string) => {
    setRevisionProgressMap((prev) => ({
      ...prev,
      [revisionId]: {
        tfAnswers: {},
        mcqAnswers: {},
        completedCheckedIds: [],
      },
    }));
  }, []);

  const handleSelectSubject = (subjectId: string, jumpToQuiz = false) => {
    setActiveRevisionId(null);
    setActiveSubjectId(subjectId);
    if (jumpToQuiz) {
      setTimeout(() => {
        const el = document.getElementById('quiz-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  };

  const handleSelectRevision = (revisionId: string) => {
    setActiveSubjectId(null);
    setActiveRevisionId(revisionId);
  };

  const handleNavigateSubjects = () => {
    setActiveSubjectId(null);
    setActiveRevisionId(null);
    setTimeout(() => {
      const el = document.getElementById('subjects-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleNavigateRevisions = () => {
    setActiveSubjectId(null);
    setActiveRevisionId(null);
    setTimeout(() => {
      const el = document.getElementById('revisions-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleNavigateHome = () => {
    setActiveSubjectId(null);
    setActiveRevisionId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportProject = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportProgress(5);
    try {
      await exportCompleteProjectZip((pct) => setExportProgress(pct));
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
      }, 600);
    }
  };

  const activeSubject = subjects.find((s) => s.id === activeSubjectId) || null;
  const activeRevision = finalRevisions.find((r) => r.id === activeRevisionId) || null;

  return (
    <div className="min-h-screen bg-[#F9F8FC] text-slate-900 transition-colors dark:bg-[#13111C] dark:text-slate-100">
      <Header
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activeSubjectId={activeSubjectId}
        activeRevisionId={activeRevisionId}
        onNavigateHome={handleNavigateHome}
        onNavigateSubjects={handleNavigateSubjects}
        onNavigateRevisions={handleNavigateRevisions}
        onExportProject={handleExportProject}
      />

      {activeRevision ? (
        <FinalRevisionView
          revision={activeRevision}
          allRevisions={finalRevisions}
          progress={revisionProgressMap[activeRevision.id] || EMPTY_REVISION_PROGRESS}
          onSelectRevision={handleSelectRevision}
          onAnswerTF={handleAnswerTF}
          onAnswerMCQ={handleAnswerMCQ}
          onToggleCompleteChecked={handleToggleCompleteChecked}
          onResetRevisionProgress={handleResetRevisionProgress}
          onBackHome={handleNavigateHome}
        />
      ) : activeSubject ? (
        <SectionReaderView
          subject={activeSubject}
          progress={progressMap[activeSubject.id] || { readPageIds: [] }}
          onMarkPageRead={handleMarkPageRead}
          onSaveQuizScore={handleSaveQuizScore}
          onBackHome={handleNavigateHome}
        />
      ) : (
        <HomeView
          subjects={subjects}
          progressMap={progressMap}
          revisions={finalRevisions}
          revisionProgressMap={revisionProgressMap}
          onSelectSubject={handleSelectSubject}
          onSelectRevision={handleSelectRevision}
          onExportProject={handleExportProject}
          isExporting={isExporting}
          exportProgress={exportProgress}
        />
      )}

      <footer className="border-t border-slate-200/70 py-6 text-center text-xs text-slate-500 dark:border-violet-950/60 dark:text-slate-400">
        سكاشن التعاون الزراعي · المعهد العالي للتعاون الزراعي
      </footer>
    </div>
  );
}
