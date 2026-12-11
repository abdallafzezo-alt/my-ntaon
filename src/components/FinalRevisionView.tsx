import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Layers,
  ListChecks,
  RotateCcw,
  Table2,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { RevisionProgressEntry, RevisionSubjectData } from '../data/revisions';
import { DiagramFrame } from './DiagramFrame';
import { SmartTTSController } from './SmartTTSController';

type RevisionTabId = 'tf' | 'mcq' | 'written' | 'summaries' | 'diagrams';

interface FinalRevisionViewProps {
  revision: RevisionSubjectData;
  allRevisions: RevisionSubjectData[];
  progress: RevisionProgressEntry;
  onSelectRevision: (revisionId: string) => void;
  onAnswerTF: (revisionId: string, questionId: string, choice: boolean) => void;
  onAnswerMCQ: (revisionId: string, questionId: string, optionIndex: number) => void;
  onToggleCompleteChecked: (revisionId: string, questionId: string) => void;
  onResetRevisionProgress: (revisionId: string) => void;
  onBackHome: () => void;
}

export const FinalRevisionView: React.FC<FinalRevisionViewProps> = ({
  revision,
  allRevisions,
  progress,
  onSelectRevision,
  onAnswerTF,
  onAnswerMCQ,
  onToggleCompleteChecked,
  onResetRevisionProgress,
  onBackHome,
}) => {
  const [activeTab, setActiveTab] = useState<RevisionTabId>('tf');
  const [tfFilter, setTfFilter] = useState<'all' | 'unanswered' | 'wrong'>('all');
  const [revealedCompleteIds, setRevealedCompleteIds] = useState<Record<string, boolean>>({});
  const [revealedQAIds, setRevealedQAIds] = useState<Record<string, boolean>>({});
  const [qaFilter, setQaFilter] = useState<string>('الكل');

  const [ttsSpeechText, setTtsSpeechText] = useState<string>('');
  const [ttsLabel, setTtsLabel] = useState<string>('بنك المراجعة النهائية');
  const [ttsTriggerId, setTtsTriggerId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveTab('tf');
    setTfFilter('all');
    setQaFilter('الكل');
    setRevealedCompleteIds({});
    setRevealedQAIds({});
  }, [revision.id]);

  // Compute live scores
  const tfAnsweredCount = Object.keys(progress.tfAnswers).length;
  const tfCorrectCount = revision.tfQuestions.reduce((acc, q) => {
    const ans = progress.tfAnswers[q.id];
    return ans !== undefined && ans === q.isTrue ? acc + 1 : acc;
  }, 0);

  const mcqAnsweredCount = Object.keys(progress.mcqAnswers).length;
  const mcqCorrectCount = revision.mcqQuestions.reduce((acc, q) => {
    const ans = progress.mcqAnswers[q.id];
    return ans !== undefined && ans === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const totalInteractive = revision.tfQuestions.length + revision.mcqQuestions.length;
  const totalAnswered = tfAnsweredCount + mcqAnsweredCount;
  const totalCorrect = tfCorrectCount + mcqCorrectCount;
  const progressPercent =
    totalInteractive > 0 ? Math.round((totalAnswered / totalInteractive) * 100) : 0;

  // Filtered T/F
  const filteredTF = useMemo(() => {
    return revision.tfQuestions.filter((q) => {
      const userAns = progress.tfAnswers[q.id];
      if (tfFilter === 'unanswered') return userAns === undefined;
      if (tfFilter === 'wrong') return userAns !== undefined && userAns !== q.isTrue;
      return true;
    });
  }, [revision.tfQuestions, progress.tfAnswers, tfFilter]);

  // QA categories
  const qaCategories = useMemo(() => {
    const cats = Array.from(new Set(revision.qaItems.map((i) => i.category)));
    return ['الكل', ...cats];
  }, [revision.qaItems]);

  const filteredQA = useMemo(() => {
    if (qaFilter === 'الكل') return revision.qaItems;
    return revision.qaItems.filter((item) => item.category === qaFilter);
  }, [revision.qaItems, qaFilter]);

  // Default speech text per active tab
  const defaultTabSpeech = useMemo(() => {
    if (activeTab === 'tf') {
      return revision.tfQuestions
        .slice(0, 12)
        .map((q) => `السؤال ${q.number}: ${q.statement} الإجابة: ${q.isTrue ? 'صح' : 'خطأ'}. ${q.explanation}`)
        .join(' ');
    }
    if (activeTab === 'mcq') {
      return revision.mcqQuestions
        .slice(0, 10)
        .map((q) => `سؤال ${q.number}: ${q.question} الإجابة الصحيحة: ${q.options[q.correctIndex]}.`)
        .join(' ');
    }
    if (activeTab === 'written') {
      const qaText = revision.qaItems
        .slice(0, 8)
        .map((q) => `${q.question} الإجابة: ${q.answer}`)
        .join(' ');
      return qaText || revision.description;
    }
    if (activeTab === 'summaries') {
      const mathText = revision.mathProblems
        .map((m) => `${m.title}. الناتج النهائي: ${m.finalAnswer}`)
        .join(' ');
      const cardsText = revision.summaryCards
        .map((c) => `${c.title}. ${c.bullets.join(' ')}`)
        .join(' ');
      return `${mathText} ${cardsText}`.trim() || revision.description;
    }
    return revision.diagrams.map((d) => `${d.title}. ${d.caption}`).join(' ');
  }, [activeTab, revision]);

  const speakCustomText = (id: string, title: string, text: string) => {
    setTtsLabel(title);
    setTtsSpeechText(text);
    setTtsTriggerId(`${id}-${Date.now()}`);
  };

  const tabs: Array<{ id: RevisionTabId; label: string; count: number; icon: React.ReactNode }> = [
    {
      id: 'tf',
      label: 'صح وخطأ',
      count: revision.tfQuestions.length,
      icon: <CheckCircle2 className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'mcq',
      label: 'اختيار من متعدد',
      count: revision.mcqQuestions.length,
      icon: <ListChecks className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'written',
      label: 'أكمل ومقالي وعلل',
      count: revision.completeQuestions.length + revision.qaItems.length,
      icon: <BookOpenCheck className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'summaries',
      label:
        revision.mathProblems.length > 0 ? 'المسائل والتلخيص والجداول' : 'التلخيص والجداول',
      count:
        revision.mathProblems.length +
        revision.summaryCards.length +
        revision.summaryTables.length,
      icon:
        revision.mathProblems.length > 0 ? (
          <Calculator className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Table2 className="h-4 w-4" aria-hidden="true" />
        ),
    },
    {
      id: 'diagrams',
      label: 'الرسومات والمخططات',
      count: revision.diagrams.length,
      icon: <Layers className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  return (
    <div className="pb-28">
      {/* Sticky Sub-Header with Progress & Quick Subject Switcher */}
      <div className="sticky top-[61px] z-30 border-b border-slate-200/80 glass-surface dark:border-violet-950/60">
        <div className="h-1 w-full bg-slate-200/70 dark:bg-violet-950/60">
          <div
            className="h-full bg-gradient-to-l from-[#6D28D9] via-[#881337] to-[#059669] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:border-[#6D28D9] hover:text-[#6D28D9] dark:border-violet-900/60 dark:bg-[#1E1A2E] dark:text-slate-200 shrink-0 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span>الرئيسية</span>
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#881337] dark:text-rose-300">
                  <span>المراجعة النهائية</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{revision.sourceLabel}</span>
                </div>
                <h1 className="font-display text-base font-extrabold text-slate-900 dark:text-white truncate sm:text-lg">
                  {revision.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/80 px-3 py-1.5 text-xs font-bold text-[#059669] dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                <span className="font-mono-num">
                  {totalCorrect} / {totalAnswered}
                </span>{' '}
                إجابة صحيحة
              </div>
            </div>
          </div>

          {/* Quick Revision Subject Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {allRevisions.map((item) => {
              const isActive = item.id === revision.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectRevision(item.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#6D28D9] text-white shadow-xs'
                      : 'border border-slate-200/80 bg-white/80 text-slate-600 hover:border-violet-300 hover:text-[#6D28D9] dark:border-violet-900/50 dark:bg-[#1C1829] dark:text-slate-300'
                  }`}
                >
                  {item.title.replace(' (المراجعة النهائية)', '')}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Intro Banner */}
        <section className="rounded-3xl border border-violet-200/80 glass-surface p-5 shadow-xs dark:border-violet-900/50 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold text-[#6D28D9] dark:text-violet-300">
                {revision.subtitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {revision.description}
              </p>
            </div>

            {totalAnswered > 0 && (
              <button
                type="button"
                onClick={() => onResetRevisionProgress(revision.id)}
                className="inline-flex h-10 items-center gap-1.5 self-start rounded-xl border border-rose-200 bg-rose-50 px-3.5 text-xs font-bold text-[#881337] transition-colors hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تصفير إجاباتي</span>
              </button>
            )}
          </div>
        </section>

        {/* Tabs Navigation */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="أقسام المراجعة النهائية"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-2xl px-4 py-2 text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-l from-[#6D28D9] to-[#8B5CF6] text-white shadow-sm'
                    : 'border border-slate-200/90 bg-white/85 text-slate-700 hover:border-violet-300 dark:border-violet-900/50 dark:bg-[#191625] dark:text-slate-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  className={`font-mono-num text-xs ${
                    active ? 'text-violet-100' : 'text-slate-400 dark:text-slate-400'
                  }`}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: True / False Bank */}
        {activeTab === 'tf' && (
          <section className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 dark:border-violet-900/50 dark:bg-[#191625]">
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                بنك صح وخطأ:{' '}
                <span className="font-mono-num text-[#059669] dark:text-emerald-400">
                  {tfCorrectCount} صحيح
                </span>{' '}
                من{' '}
                <span className="font-mono-num">
                  {tfAnsweredCount} / {revision.tfQuestions.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {(
                  [
                    { id: 'all', label: 'الكل' },
                    { id: 'unanswered', label: 'غير مجاب' },
                    { id: 'wrong', label: 'أخطائي' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setTfFilter(f.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      tfFilter === f.id
                        ? 'bg-[#6D28D9] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#241F35] dark:text-slate-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredTF.length === 0 ? (
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-8 text-center text-sm text-slate-500 dark:border-violet-900/50 dark:bg-[#191625] dark:text-slate-400">
                لا توجد أسئلة مطابقة لهذا الفلتر حالياً.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3.5">
                {filteredTF.map((q) => {
                  const userAns = progress.tfAnswers[q.id];
                  const isAnswered = userAns !== undefined;
                  const isCorrect = isAnswered && userAns === q.isTrue;

                  return (
                    <article
                      key={q.id}
                      className={`rounded-2xl border p-4 transition-all sm:p-5 ${
                        !isAnswered
                          ? 'border-slate-200/90 glass-surface dark:border-violet-900/50'
                          : isCorrect
                          ? 'border-emerald-300/90 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/25'
                          : 'border-rose-300/90 bg-rose-50/70 dark:border-rose-800/70 dark:bg-rose-950/25'
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                            <span className="font-mono-num text-[#6D28D9] dark:text-violet-300">
                              سؤال {q.number}
                            </span>
                            {isAnswered && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={
                                    isCorrect
                                      ? 'text-[#059669] dark:text-emerald-400'
                                      : 'text-[#BE123C] dark:text-rose-400'
                                  }
                                >
                                  {isCorrect
                                    ? 'إجابة صحيحة'
                                    : `خطأ — الصحيح: (${q.isTrue ? 'صح' : 'خطأ'})`}
                                </span>
                              </>
                            )}
                          </div>

                          <p className="mt-1.5 text-[15.5px] font-semibold leading-relaxed text-slate-900 dark:text-white">
                            {q.statement}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onAnswerTF(revision.id, q.id, true)}
                            className={`inline-flex min-h-[42px] min-w-[74px] items-center justify-center gap-1 rounded-xl px-3.5 text-sm font-bold transition-all cursor-pointer ${
                              userAns === true
                                ? q.isTrue
                                  ? 'bg-[#059669] text-white shadow-xs'
                                  : 'bg-[#BE123C] text-white shadow-xs'
                                : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-400 dark:border-violet-800 dark:bg-[#221D35] dark:text-slate-200'
                            }`}
                          >
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>صح</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onAnswerTF(revision.id, q.id, false)}
                            className={`inline-flex min-h-[42px] min-w-[74px] items-center justify-center gap-1 rounded-xl px-3.5 text-sm font-bold transition-all cursor-pointer ${
                              userAns === false
                                ? !q.isTrue
                                  ? 'bg-[#059669] text-white shadow-xs'
                                  : 'bg-[#BE123C] text-white shadow-xs'
                                : 'border border-slate-200 bg-white text-slate-700 hover:border-rose-400 dark:border-violet-800 dark:bg-[#221D35] dark:text-slate-200'
                            }`}
                          >
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>خطأ</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              speakCustomText(
                                q.id,
                                `سؤال ${q.number}`,
                                `${q.statement} الإجابة: ${q.isTrue ? 'صح' : 'خطأ'}. ${q.explanation}`
                              )
                            }
                            aria-label={`استماع للسؤال ${q.number}`}
                            className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-[#6D28D9] dark:border-violet-800 dark:bg-[#221D35] dark:text-slate-300 cursor-pointer"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {isAnswered && (
                        <div className="mt-3 border-t border-slate-200/70 pt-3 text-sm leading-relaxed text-slate-700 dark:border-violet-900/40 dark:text-slate-300">
                          <span className="font-bold text-[#6D28D9] dark:text-violet-300">
                            التوضيح:{' '}
                          </span>
                          {q.explanation}
                          {q.note && (
                            <p className="mt-1.5 rounded-xl bg-amber-50/90 px-3 py-2 text-xs font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                              {q.note}
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: Multiple Choice Questions */}
        {activeTab === 'mcq' && (
          <section className="mt-5 space-y-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3 text-sm font-bold text-slate-800 dark:border-violet-900/50 dark:bg-[#191625] dark:text-slate-100">
              بنك الاختيار من متعدد:{' '}
              <span className="font-mono-num text-[#059669] dark:text-emerald-400">
                {mcqCorrectCount} صحيح
              </span>{' '}
              من{' '}
              <span className="font-mono-num">
                {mcqAnsweredCount} / {revision.mcqQuestions.length}
              </span>
            </div>

            {revision.mcqQuestions.length === 0 ? (
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-8 text-center text-sm text-slate-500 dark:border-violet-900/50 dark:bg-[#191625]">
                لا توجد أسئلة اختيار من متعدد في هذه المراجعة؛ انتقل إلى تبويب «أكمل ومقالي وعلل».
              </div>
            ) : (
              revision.mcqQuestions.map((q) => {
                const chosenIdx = progress.mcqAnswers[q.id];
                const isAnswered = chosenIdx !== undefined;

                return (
                  <article
                    key={q.id}
                    className="rounded-2xl border border-slate-200/90 glass-surface p-5 dark:border-violet-900/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono-num text-xs font-bold text-[#6D28D9] dark:text-violet-300">
                          سؤال {q.number}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                          {q.question}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          speakCustomText(
                            q.id,
                            `سؤال اختيار ${q.number}`,
                            `${q.question}. الإجابة الصحيحة: ${q.options[q.correctIndex]}. ${q.explanation}`
                          )
                        }
                        aria-label={`استماع لسؤال ${q.number}`}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-[#6D28D9] dark:border-violet-800 dark:bg-[#221D35] dark:text-slate-300 shrink-0 cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const isChosen = chosenIdx === idx;
                        const isRightOpt = idx === q.correctIndex;

                        let btnStyle =
                          'border-slate-200 bg-white/90 text-slate-800 hover:border-violet-400 dark:border-violet-900/60 dark:bg-[#221D35] dark:text-slate-200';
                        if (isAnswered) {
                          if (isRightOpt) {
                            btnStyle =
                              'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200';
                          } else if (isChosen) {
                            btnStyle =
                              'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-200';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => onAnswerMCQ(revision.id, q.id, idx)}
                            className={`flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-right text-sm font-semibold transition-all cursor-pointer ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isAnswered && isRightOpt && (
                              <CheckCircle2
                                className="h-4 w-4 text-[#059669] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {isAnswered && isChosen && !isRightOpt && (
                              <XCircle
                                className="h-4 w-4 text-[#BE123C] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="mt-3.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 dark:bg-[#141120] dark:text-slate-300">
                        <span className="font-bold text-[#059669] dark:text-emerald-400">
                          التفسير:{' '}
                        </span>
                        {q.explanation}
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </section>
        )}

        {/* TAB 3: Complete & Written Q&A */}
        {activeTab === 'written' && (
          <section className="mt-5 space-y-8">
            {/* Complete Questions */}
            {revision.completeQuestions.length > 0 && (
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                    أولاً: أسئلة أكمل ما يأتي ({revision.completeQuestions.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      const allOpen = revision.completeQuestions.every(
                        (q) => revealedCompleteIds[q.id]
                      );
                      const next: Record<string, boolean> = {};
                      if (!allOpen) {
                        revision.completeQuestions.forEach((q) => {
                          next[q.id] = true;
                        });
                      }
                      setRevealedCompleteIds(next);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:underline dark:text-violet-300 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>تبديل إظهار جميع الإجابات</span>
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3">
                  {revision.completeQuestions.map((cq) => {
                    const isOpen = !!revealedCompleteIds[cq.id];
                    const isChecked = progress.completedCheckedIds.includes(cq.id);

                    return (
                      <article
                        key={cq.id}
                        className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                          isChecked
                            ? 'border-emerald-300/80 bg-emerald-50/50 dark:border-emerald-800/60 dark:bg-emerald-950/20'
                            : 'border-slate-200/90 glass-surface dark:border-violet-900/50'
                        }`}
                      >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                          <div className="flex-1">
                            <span className="font-mono-num text-xs font-bold text-[#881337] dark:text-rose-300">
                              أكمل ({cq.number})
                            </span>
                            <p className="mt-1 text-[15px] font-semibold leading-relaxed text-slate-900 dark:text-white">
                              {cq.prompt}
                            </p>
                            {cq.hint && !isOpen && (
                              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                تلميح: {cq.hint}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedCompleteIds((prev) => ({
                                  ...prev,
                                  [cq.id]: !prev[cq.id],
                                }))
                              }
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-violet-50 px-3.5 text-xs font-bold text-[#6D28D9] transition-colors hover:bg-violet-100 dark:bg-violet-950/60 dark:text-violet-200 cursor-pointer"
                            >
                              {isOpen ? (
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>{isOpen ? 'إخفاء' : 'إظهار الإجابة'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleCompleteChecked(revision.id, cq.id)}
                              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold transition-colors cursor-pointer ${
                                isChecked
                                  ? 'bg-[#059669] text-white'
                                  : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 dark:border-violet-800 dark:bg-[#221D35] dark:text-slate-300'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{isChecked ? 'تم الحفظ' : 'حفظتها'}</span>
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="mt-3 rounded-xl border border-emerald-200/80 bg-emerald-50/80 px-4 py-2.5 text-sm font-bold text-[#059669] dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
                            الإجابة: {cq.answer}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Q&A Items */}
            {revision.qaItems.length > 0 && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                    ثانياً: الأسئلة المقالية والتعريفات وعلل ({filteredQA.length})
                  </h2>

                  <div className="flex flex-wrap items-center gap-2">
                    {qaCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setQaFilter(cat)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          qaFilter === cat
                            ? 'bg-[#881337] text-white'
                            : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-[#1E1A2E] dark:text-slate-300 dark:ring-violet-900/50'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 space-y-3">
                  {filteredQA.map((item) => {
                    const isOpen = revealedQAIds[item.id] ?? true;

                    return (
                      <article
                        key={item.id}
                        className="rounded-2xl border border-slate-200/90 glass-surface p-5 dark:border-violet-900/50"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="text-xs font-bold text-[#881337] dark:text-rose-300">
                              {item.category}
                            </span>
                            <h3 className="mt-1 whitespace-pre-line font-display text-base font-bold text-slate-900 dark:text-white">
                              {item.question}
                            </h3>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                speakCustomText(
                                  item.id,
                                  item.category,
                                  `${item.question}. الإجابة: ${item.answer}`
                                )
                              }
                              aria-label="قراءة السؤال والإجابة"
                              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-[#6D28D9] dark:border-violet-800 dark:bg-[#221D35] dark:text-slate-300 cursor-pointer"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setRevealedQAIds((prev) => ({
                                  ...prev,
                                  [item.id]: !isOpen,
                                }))
                              }
                              className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 dark:border-violet-800 dark:bg-[#221D35] dark:text-slate-200 cursor-pointer"
                            >
                              {isOpen ? (
                                <EyeOff className="h-3.5 w-3.5" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" />
                              )}
                              <span>{isOpen ? 'طي' : 'عرض'}</span>
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="mt-3 whitespace-pre-line border-t border-slate-200/70 pt-3 text-sm leading-[1.85] text-slate-700 dark:border-violet-900/40 dark:text-slate-300">
                            {item.answer}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 4: Math Problems + Summary Cards + Tables */}
        {activeTab === 'summaries' && (
          <section className="mt-5 space-y-8">
            {/* Math Problems */}
            {revision.mathProblems.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  المسائل الحسابية المحلولة ({revision.mathProblems.length})
                </h2>

                {revision.mathProblems.map((prob) => (
                  <article
                    key={prob.id}
                    className="rounded-3xl border border-emerald-200/90 glass-surface p-5 dark:border-emerald-900/50 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
                        {prob.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          speakCustomText(
                            prob.id,
                            prob.title,
                            `${prob.title}. القانون: ${prob.formula}. الخطوات: ${prob.steps.join(' ')}. الناتج النهائي: ${prob.finalAnswer}`
                          )
                        }
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-xs font-bold text-[#059669] dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>قراءة الحل</span>
                      </button>
                    </div>

                    <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <div className="font-bold text-slate-800 dark:text-slate-200">المعطيات:</div>
                      {prob.given.map((g, idx) => (
                        <div key={idx}>• {g}</div>
                      ))}
                    </div>

                    <div className="mt-3 rounded-xl bg-violet-50/90 px-4 py-2.5 text-sm font-bold text-[#6D28D9] dark:bg-violet-950/50 dark:text-violet-200">
                      القانون: {prob.formula}
                    </div>

                    <ol className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {prob.steps.map((st, idx) => (
                        <li key={idx}>
                          <span className="font-mono-num font-bold text-[#6D28D9] dark:text-violet-300">
                            {idx + 1}.{' '}
                          </span>
                          {st}
                        </li>
                      ))}
                    </ol>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white">
                      <span>الناتج النهائي:</span>
                      <span className="font-mono-num">{prob.finalAnswer}</span>
                    </div>

                    {prob.note && (
                      <p className="mt-3 rounded-xl bg-amber-50/90 px-3.5 py-2.5 text-xs font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                        {prob.note}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Summary Cards */}
            {revision.summaryCards.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  ملخصات وقواعد الحفظ السريع ({revision.summaryCards.length})
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {revision.summaryCards.map((card) => (
                    <article
                      key={card.id}
                      className="rounded-2xl border border-violet-200/80 glass-surface p-5 dark:border-violet-900/50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-white">
                          {card.title}
                        </h3>
                        {card.badge && (
                          <span className="text-xs font-bold text-[#881337] dark:text-rose-300 shrink-0">
                            {card.badge}
                          </span>
                        )}
                      </div>

                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {card.bullets.map((b, i) => (
                          <li key={i}>• {b}</li>
                        ))}
                      </ul>

                      {card.codeSnippet && (
                        <pre
                          dir="ltr"
                          className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-3.5 font-mono-num text-xs leading-relaxed text-emerald-300"
                        >
                          <code>{card.codeSnippet}</code>
                        </pre>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Summary Tables */}
            {revision.summaryTables.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                  جداول المقارنة والتلخيص ({revision.summaryTables.length})
                </h2>

                {revision.summaryTables.map((tbl) => (
                  <article
                    key={tbl.id}
                    className="overflow-hidden rounded-2xl border border-slate-200/90 glass-surface dark:border-violet-900/50"
                  >
                    <div className="border-b border-slate-200/80 bg-violet-50/70 px-5 py-3.5 dark:border-violet-900/50 dark:bg-violet-950/30">
                      <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-white">
                        {tbl.title}
                      </h3>
                      {tbl.subtitle && (
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {tbl.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[540px] text-right text-sm">
                        <thead className="bg-slate-50/90 text-xs font-extrabold text-[#6D28D9] dark:bg-[#1E1A2E] dark:text-violet-300">
                          <tr>
                            {tbl.headers.map((h) => (
                              <th key={h} className="px-4 py-3 border-b border-slate-200/80 dark:border-violet-900/40">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70 dark:divide-violet-950/50">
                          {tbl.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-violet-50/30 dark:hover:bg-violet-950/20"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-bold text-slate-900 dark:text-white'
                                      : 'text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 5: Diagrams */}
        {activeTab === 'diagrams' && (
          <section className="mt-5 space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <HelpCircle className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
              <span>اضغط على «تكبير المخطط» لعرض أي رسم بوضوح كامل مع التحكم في التكبير.</span>
            </div>

            {revision.diagrams.map((diag) => (
              <DiagramFrame
                key={diag.id}
                diagramType={diag.diagramType}
                title={diag.title}
                caption={diag.caption}
              />
            ))}
          </section>
        )}
      </main>

      {/* Native Android / Web Smart TTS Floating Controller */}
      <SmartTTSController
        activePageTitle={`${revision.title.replace(' (المراجعة النهائية)', '')} · ${ttsLabel}`}
        activePageNumber={tabs.findIndex((t) => t.id === activeTab) + 1}
        activeSpeechText={ttsSpeechText || defaultTabSpeech}
        externalTriggerId={ttsTriggerId}
        onClearExternalTrigger={() => setTtsTriggerId(null)}
      />
    </div>
  );
};
