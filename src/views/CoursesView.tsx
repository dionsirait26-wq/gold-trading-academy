import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Lock, PlayCircle } from 'lucide-react';
import type { AcademyState, Lesson } from '../types';
import { ALL_LEVELS, getLessonById, getLessonsByLevel } from '../data/curriculum';
import { isLessonUnlocked, isLevelUnlocked } from '../lib/calculations';
import { LessonDiagram } from '../components/LessonDiagram';

interface CoursesViewProps {
  state: AcademyState;
  selectedLessonId: string | null;
  onSelectLesson: (lessonId: string | null) => void;
  onCompleteLesson: (lessonId: string, checkPassed: boolean) => void;
  onStartLevelQuiz: (levelId: number) => void;
  onAskMentor: (topicPrompt: string) => void;
}

export function CoursesView({
  state,
  selectedLessonId,
  onSelectLesson,
  onCompleteLesson,
  onStartLevelQuiz,
  onAskMentor,
}: CoursesViewProps) {
  const activeLesson: Lesson | undefined = selectedLessonId ? getLessonById(selectedLessonId) : undefined;
  const [activeLevelTab, setActiveLevelTab] = useState<number>(activeLesson?.levelId ?? 1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedCheck, setSubmittedCheck] = useState(false);
  const [checkedGuided, setCheckedGuided] = useState<boolean>(false);
  const [checkedIndependent, setCheckedIndependent] = useState<boolean>(false);

  useEffect(() => {
    setSelectedOption(null);
    setSubmittedCheck(false);
    setCheckedGuided(false);
    setCheckedIndependent(false);
    if (activeLesson) {
      setActiveLevelTab(activeLesson.levelId);
    }
  }, [selectedLessonId, activeLesson]);

  if (activeLesson) {
    const levelLessons = getLessonsByLevel(activeLesson.levelId);
    const alreadyDone = state.completedLessonIds.includes(activeLesson.id);
    const nextInLevel = levelLessons.find((l) => l.order === activeLesson.order + 1);
    const isCorrect = selectedOption === activeLesson.knowledgeCheck.correctIndex;
    const allLevelLessonsDone = levelLessons.every(
      (l) => state.completedLessonIds.includes(l.id) || (l.id === activeLesson.id && submittedCheck && isCorrect)
    );

    const handleSubmitCheck = () => {
      if (selectedOption === null) return;
      setSubmittedCheck(true);
      if (selectedOption === activeLesson.knowledgeCheck.correctIndex) {
        onCompleteLesson(activeLesson.id, true);
      }
    };

    return (
      <article className="space-y-8 max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1A2230]">
          <button
            type="button"
            onClick={() => onSelectLesson(null)}
            className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-[#CBD5E1] hover:text-[#F2D675] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Daftar Materi
          </button>
          <div className="text-xs text-[#8B98AC] flex items-center gap-2">
            <span>Level {activeLesson.levelId}</span>
            <span aria-hidden="true">·</span>
            <span>{activeLesson.topicTag}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{activeLesson.durationMin} menit</span>
          </div>
        </div>

        <header className="space-y-3">
          <div className="text-xs font-medium text-[#D4AF37]">
            Pelajaran {activeLesson.levelId}.{activeLesson.order}
            {alreadyDone && ' · Selesai'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6] leading-tight">
            {activeLesson.title}
          </h1>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            <strong className="text-[#F3F4F6]">Tujuan belajar:</strong> {activeLesson.objective}
          </p>
        </header>

        {/* 1. Penjelasan Konsep */}
        <section className="space-y-3 rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
          <h2 className="text-base font-semibold text-[#F3F4F6]">01. Penjelasan Konsep</h2>
          <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-7">{activeLesson.conceptExplanation}</p>
          <div className="mt-4 pt-4 border-t border-[#1A2230] text-sm text-[#E2E8F0]">
            <span className="font-semibold text-[#F2D675]">Analogi sederhana: </span>
            {activeLesson.analogy}
          </div>
        </section>

        {/* 2. Mengapa Konsep Ini Penting */}
        <section className="space-y-2 rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
          <h2 className="text-base font-semibold text-[#F3F4F6]">02. Mengapa Konsep Ini Penting</h2>
          <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-7">{activeLesson.whyItMatters}</p>
        </section>

        {/* 3. Bagaimana Cara Kerjanya */}
        <section className="space-y-3 rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
          <h2 className="text-base font-semibold text-[#F3F4F6]">03. Bagaimana Cara Kerjanya</h2>
          <ol className="space-y-2.5 text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed list-decimal list-inside">
            {activeLesson.howItWorks.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </section>

        {/* 4. Contoh Visual */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-[#F3F4F6]">04. Contoh Visual</h2>
          <LessonDiagram lesson={activeLesson} />
        </section>

        {/* 5. Kesalahan Umum */}
        <section className="space-y-3 rounded-xl border border-[#D14B59]/30 bg-[#0F141E] p-6">
          <h2 className="text-base font-semibold text-[#FDA4AF]">05. Kesalahan Umum yang Harus Dihindari</h2>
          <ul className="space-y-2 text-sm text-[#CBD5E1] leading-relaxed list-disc list-inside">
            {activeLesson.commonMistakes.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </section>

        {/* 6. Latihan Terpandu */}
        <section className="space-y-4 rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
          <h2 className="text-base font-semibold text-[#F3F4F6]">06. Latihan Terpandu</h2>
          <p className="text-sm text-[#E2E8F0]">{activeLesson.guidedExercise.prompt}</p>
          <ol className="space-y-2 text-sm text-[#CBD5E1] list-decimal list-inside">
            {activeLesson.guidedExercise.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="text-xs text-[#6EE7B7]">
            Inti pemahaman: {activeLesson.guidedExercise.expectedInsight}
          </p>
          <label className="flex items-center gap-3 pt-2 text-sm text-[#CBD5E1] cursor-pointer min-h-[40px]">
            <input
              type="checkbox"
              checked={checkedGuided}
              onChange={(e) => setCheckedGuided(e.target.checked)}
              className="w-4 h-4 accent-[#D4AF37] rounded"
            />
            Saya sudah menelusuri langkah latihan terpandu di atas.
          </label>
        </section>

        {/* 7. Latihan Mandiri */}
        <section className="space-y-3 rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
          <h2 className="text-base font-semibold text-[#F3F4F6]">07. Latihan Mandiri</h2>
          <p className="text-sm text-[#E2E8F0]">{activeLesson.independentExercise.prompt}</p>
          <ul className="space-y-1.5 text-sm text-[#CBD5E1] list-disc list-inside">
            {activeLesson.independentExercise.checklist.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <label className="flex items-center gap-3 pt-2 text-sm text-[#CBD5E1] cursor-pointer min-h-[40px]">
            <input
              type="checkbox"
              checked={checkedIndependent}
              onChange={(e) => setCheckedIndependent(e.target.checked)}
              className="w-4 h-4 accent-[#D4AF37] rounded"
            />
            Saya sudah mengerjakan atau mencatat latihan mandiri ini.
          </label>
        </section>

        {/* 8. Cek Pemahaman (never reveals answer before submission) */}
        <section className="space-y-4 rounded-xl border border-[#D4AF37]/40 bg-[#0F141E] p-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold text-[#F2D675]">08. Cek Pemahaman</h2>
            <span className="text-xs text-[#8B98AC]">Wajib dijawab benar untuk membuka pelajaran berikutnya</span>
          </div>
          <p className="text-sm sm:text-[15px] text-[#F3F4F6] font-medium leading-relaxed">
            {activeLesson.knowledgeCheck.question}
          </p>

          <fieldset className="space-y-2.5">
            <legend className="sr-only">Pilihan jawaban cek pemahaman</legend>
            {activeLesson.knowledgeCheck.options.map((opt, idx) => {
              const selected = selectedOption === idx;
              const isRightOption = submittedCheck && idx === activeLesson.knowledgeCheck.correctIndex;
              const isWrongSelection = submittedCheck && selected && !isRightOption;

              let borderStyle = 'border-[#243043] bg-[#141B27] hover:border-[#D4AF37]/50';
              if (isRightOption) borderStyle = 'border-[#22A06B] bg-[#22A06B]/12 text-[#ECFDF5]';
              else if (isWrongSelection) borderStyle = 'border-[#D14B59] bg-[#D14B59]/12 text-[#FFE4E6]';
              else if (selected) borderStyle = 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#FEF3C7]';

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (!submittedCheck) setSelectedOption(idx);
                  }}
                  className={`w-full min-h-[48px] text-left rounded-lg border px-4 py-3 text-sm transition-colors ${borderStyle}`}
                >
                  <span className="font-mono text-xs mr-2 opacity-75">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              );
            })}
          </fieldset>

          {!submittedCheck ? (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmitCheck}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#090C11] text-sm font-semibold hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Periksa Jawaban
              </button>
              <button
                type="button"
                onClick={() => onAskMentor(`Jelaskan dengan analogi sederhana tentang ${activeLesson.title}`)}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#2A3447] bg-[#141B27] text-sm text-[#CBD5E1] hover:border-[#D4AF37]/50 transition-colors"
              >
                Tanya Guru tentang Materi Ini
              </button>
            </div>
          ) : (
            <div
              className={`rounded-lg border p-4 space-y-3 ${
                isCorrect ? 'border-[#22A06B]/50 bg-[#22A06B]/10' : 'border-[#D14B59]/50 bg-[#D14B59]/10'
              }`}
            >
              <div className={`text-sm font-semibold ${isCorrect ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                {isCorrect ? 'Jawaban tepat! Pelajaran ditandai selesai.' : 'Jawaban belum tepat. Mari pahami penjelasannya.'}
              </div>
              <p className="text-sm text-[#E2E8F0] leading-relaxed">{activeLesson.knowledgeCheck.explanation}</p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {!isCorrect ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedCheck(false);
                      setSelectedOption(null);
                    }}
                    className="min-h-[40px] px-4 py-2 rounded-lg bg-[#D4AF37] text-[#090C11] text-xs font-semibold hover:bg-[#E5C158]"
                  >
                    Coba Jawab Lagi
                  </button>
                ) : nextInLevel ? (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(nextInLevel.id)}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#22A06B] text-white text-xs font-semibold hover:bg-[#1E8E5E]"
                  >
                    Pelajaran Berikutnya
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : allLevelLessonsDone ? (
                  <button
                    type="button"
                    onClick={() => onStartLevelQuiz(activeLesson.levelId)}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D4AF37] text-[#090C11] text-xs font-semibold hover:bg-[#E5C158]"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Ikuti Kuis Level {activeLesson.levelId}
                  </button>
                ) : null}
              </div>
            </div>
          )}
        </section>
      </article>
    );
  }

  const currentLevel = ALL_LEVELS.find((l) => l.id === activeLevelTab) ?? ALL_LEVELS[0];
  const currentLevelLessons = getLessonsByLevel(currentLevel.id);
  const currentLevelUnlocked = isLevelUnlocked(currentLevel.id, state.passedLevelIds);
  const currentLevelPassed = state.passedLevelIds.includes(currentLevel.id);
  const allCurrentLessonsDone = currentLevelLessons.every((l) => state.completedLessonIds.includes(l.id));

  return (
    <div className="space-y-6">
      <header className="space-y-2 pb-4 border-b border-[#1A2230]">
        <p className="text-xs font-medium text-[#D4AF37]">Kurikulum Terstruktur</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">7 Level Edukasi XAUUSD</h1>
        <p className="text-sm text-[#94A3B8] max-w-2xl">
          Selesaikan pelajaran berurutan dan lulus kuis evaluasi di akhir setiap level (minimal skor lulus tertera) untuk membuka level berikutnya.
        </p>
      </header>

      {/* Level Selector Tabs */}
      <div className="overflow-x-auto pb-1">
        <div role="tablist" aria-label="Pilih level kurikulum" className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#0F141E] border border-[#1E2736]">
          {ALL_LEVELS.map((level) => {
            const active = level.id === activeLevelTab;
            const unlocked = isLevelUnlocked(level.id, state.passedLevelIds);
            const passed = state.passedLevelIds.includes(level.id);
            return (
              <button
                key={level.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveLevelTab(level.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#D4AF37] text-[#090C11]'
                    : unlocked
                    ? 'text-[#CBD5E1] hover:bg-[#141B27]'
                    : 'text-[#64748B] hover:bg-[#141B27]/60'
                }`}
              >
                {passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : !unlocked ? <Lock className="w-3 h-3" /> : null}
                <span>Level {level.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Level Detail */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#1A2230]">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs text-[#8B98AC] flex items-center gap-2 flex-wrap">
              <span>{currentLevel.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Target lulus kuis: {currentLevel.passingScore}%</span>
              <span aria-hidden="true">·</span>
              <span className={currentLevelPassed ? 'text-[#6EE7B7]' : currentLevelUnlocked ? 'text-[#F2D675]' : 'text-[#64748B]'}>
                {currentLevelPassed ? 'Lulus' : currentLevelUnlocked ? 'Terbuka' : `Terkunci (lulus Level ${currentLevel.id - 1})`}
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#F3F4F6]">{currentLevel.title}</h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">{currentLevel.description}</p>
          </div>

          <button
            type="button"
            disabled={!currentLevelUnlocked || !allCurrentLessonsDone}
            onClick={() => onStartLevelQuiz(currentLevel.id)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <ClipboardCheck className="w-4 h-4" />
            {currentLevelPassed ? 'Ulangi Kuis Level' : `Kuis Level ${currentLevel.id}`}
          </button>
        </div>

        {/* Learning Objectives */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-[#CBD5E1]">Tujuan Pembelajaran Level {currentLevel.id}</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#94A3B8]">
            {currentLevel.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#D4AF37] font-mono tabular-nums">{idx + 1}.</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Lessons List */}
        <div className="divide-y divide-[#1A2230] border-t border-[#1A2230]">
          {currentLevelLessons.map((lesson) => {
            const done = state.completedLessonIds.includes(lesson.id);
            const unlocked = isLessonUnlocked(
              lesson.levelId,
              lesson.order,
              currentLevel.lessonIds,
              state.completedLessonIds,
              state.passedLevelIds
            );
            return (
              <div key={lesson.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="text-xs text-[#8B98AC] flex items-center gap-2">
                    <span className="font-mono tabular-nums">{lesson.levelId}.{lesson.order}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.topicTag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{lesson.durationMin} mnt</span>
                  </div>
                  <h4 className={`text-sm sm:text-base font-semibold ${unlocked ? 'text-[#F3F4F6]' : 'text-[#64748B]'}`}>
                    {lesson.title}
                  </h4>
                  <p className="text-xs text-[#94A3B8] line-clamp-2">{lesson.objective}</p>
                </div>

                <div className="shrink-0">
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onSelectLesson(lesson.id)}
                      className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        done
                          ? 'border border-[#22A06B]/40 bg-[#22A06B]/10 text-[#6EE7B7] hover:bg-[#22A06B]/20'
                          : 'bg-[#141B27] border border-[#2A3447] text-[#F2D675] hover:border-[#D4AF37]/60'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                      {done ? 'Buka Ulang' : 'Pelajari'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#1E2736] bg-[#0B0F17] text-xs text-[#64748B] cursor-not-allowed whitespace-nowrap"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Terkunci
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {currentLevelUnlocked && !allCurrentLessonsDone && (
          <p className="text-xs text-[#8B98AC]">
            Selesaikan seluruh cek pemahaman di Level {currentLevel.id} untuk mengaktifkan Kuis Evaluasi Level {currentLevel.id}.
          </p>
        )}
      </section>
    </div>
  );
}
