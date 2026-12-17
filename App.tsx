import React, { useState, useEffect, useRef } from 'react';
import { getSurveySteps, TRIP_INFO } from './constants';
import { QuestionType, SurveyResponse, Language } from './types';
import {
  SingleChoiceInput,
  MultipleChoiceInput,
  TextInput,
  TextAreaInput,
  GridInput,
  ScaleInput
} from './components/QuestionComponents';
import {
  ChevronLeft,
  ChevronRight,
  Send,
  ShieldCheck,
  RotateCcw,
  ArrowDown,
  Calendar,
  Clock,
  Star,
  PenLine
} from 'lucide-react';
import { TripDetailScreen, SurveySubmittedScreen } from './components/TripDetailScreens';
import { PhoneFrame } from './components/PhoneFrame';
import { TripTabKey } from './tripData';
import cheerfulIllustration from './src/assets/images/cheerful_survey_illustration_cutout.png';

type ScreenStage = 'trip_detail' | 'start_survey' | 'survey' | 'survey_submitted';

const STORAGE_KEY = 'panorama_jtb_csat_survey_draft';
const LANG_STORAGE_KEY = 'panorama_jtb_csat_survey_lang_v2';
const SUBMITTED_STORAGE_KEY = 'panorama_jtb_csat_survey_submitted_v1';

function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      return savedLang === 'id' ? 'id' : 'en';
    } catch {
      return 'en';
    }
  });
  const [screen, setScreen] = useState<ScreenStage>('trip_detail');
  const [tripTab, setTripTab] = useState<TripTabKey>('itinerary');
  const [hasSubmittedSurvey, setHasSubmittedSurvey] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SUBMITTED_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [responses, setResponses] = useState<SurveyResponse>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const isEn = lang === 'en';
  const surveySteps = getSurveySteps(lang);
  const tripInfo = TRIP_INFO[lang];

  // Persist language choice
  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {
      console.error('Failed to save language:', e);
    }
  }, [lang]);

  // Auto-save draft to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(responses));
    } catch (e) {
      console.error('Failed to save draft:', e);
    }
  }, [responses]);

  // Scroll to top of phone viewport on screen/step change
  useEffect(() => {
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentStepIndex, screen]);

  const currentStep = surveySteps[currentStepIndex];
  const totalSteps = surveySteps.length;

  // --- Logic: Check Conditionals ---
  const isQuestionVisible = (question: any) => {
    if (!question.conditionalOn) return true;
    const { questionId, value } = question.conditionalOn;
    const answeredValue = responses[questionId];
    if (Array.isArray(value)) {
      return value.includes(answeredValue);
    }
    return answeredValue === value;
  };

  // --- Logic: Check if a single question is answered ---
  const isQuestionAnswered = (q: any) => {
    const answer = responses[q.id];
    if (answer === undefined || answer === null) return false;
    if (q.type === QuestionType.MULTIPLE_CHOICE) {
      return Array.isArray(answer) && answer.length > 0;
    }
    if (q.type === QuestionType.GRID && q.rows) {
      const gridAnswer = (answer || {}) as Record<string, string>;
      return q.rows.every((row: any) => {
        const val = gridAnswer[row.id];
        if (!val) return false;
        return q.options ? q.options.some((opt: any) => opt.value === val) : true;
      });
    }
    if (typeof answer === 'string') {
      return answer.trim() !== '';
    }
    return true;
  };

  const visibleStepQuestions = currentStep.questions.filter(isQuestionVisible);

  // --- Logic: Missing required questions in current step ---
  const missingQuestionItems = visibleStepQuestions.filter((q) => q.required && !isQuestionAnswered(q));
  const isStepValid = missingQuestionItems.length === 0;

  // --- Overall survey progress metrics ---
  const allVisibleQuestions = surveySteps.flatMap((s) => s.questions.filter(isQuestionVisible));
  const totalAnsweredCount = allVisibleQuestions.filter(isQuestionAnswered).length;
  const overallProgressPercent = Math.round((totalAnsweredCount / Math.max(allVisibleQuestions.length, 1)) * 100);
  const stepAnsweredCount = visibleStepQuestions.filter(isQuestionAnswered).length;

  const handleAnswerChange = (questionId: string, value: any) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value
    }));
    if (highlightedQuestionId === questionId) {
      setHighlightedQuestionId(null);
    }
  };

  const scrollToFirstMissing = () => {
    const firstMissing = missingQuestionItems[0];
    if (!firstMissing) return;
    const el = document.getElementById(`question-${firstMissing.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedQuestionId(firstMissing.id);
      setTimeout(() => setHighlightedQuestionId(null), 1800);
    }
  };

  const handleNext = () => {
    if (!isStepValid) {
      scrollToFirstMissing();
      return;
    }
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      submitSurvey();
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    } else {
      setScreen('start_survey');
    }
  };

  const handleReset = () => {
    const confirmMessage = isEn
      ? 'Are you sure you want to reset the survey? Saved responses will be cleared.'
      : 'Apakah Anda yakin ingin mengulang pengisian survei dari awal? Jawaban yang tersimpan akan dihapus.';
    if (window.confirm(confirmMessage)) {
      localStorage.removeItem(STORAGE_KEY);
      setResponses({});
      setCurrentStepIndex(0);
      setHasSubmittedSurvey(false);
      setScreen('trip_detail');
    }
  };

  const submitSurvey = async () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setHasSubmittedSurvey(true);
      setScreen('survey_submitted');
      try {
        localStorage.setItem(SUBMITTED_STORAGE_KEY, 'true');
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    }, 1250);
  };

  // --- iOS 26 Segmented Language Switcher with Sliding Liquid Glass Thumb ---
  const renderLanguageSwitcher = () => (
    <div
      role="group"
      aria-label={isEn ? 'Select language' : 'Pilih bahasa'}
      className="ios-segmented-track inline-grid grid-cols-2 p-1 rounded-full w-[94px] shrink-0"
    >
      <span
        aria-hidden="true"
        className={`ios-segmented-thumb absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full pointer-events-none ${
          lang === 'en' ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className={`relative z-10 min-h-[30px] rounded-full text-xs font-bold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60 ${
          lang === 'id' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`relative z-10 min-h-[30px] rounded-full text-xs font-bold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60 ${
          lang === 'en' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        EN
      </button>
    </div>
  );

  // --- iOS 26 Liquid Glass Submitting Loader Overlay ---
  const renderSubmittingLoader = () => {
    if (!isSubmitting) return null;
    return (
      <div
        role="status"
        aria-live="polite"
        className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-orange-950/15 backdrop-blur-md"
      >
        <div className="alvis-glass-dock alvis-card-reveal rounded-[32px] px-8 py-7 max-w-xs w-full flex flex-col items-center text-center gap-4">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="ios-loader-halo absolute inset-0 rounded-full bg-[#FFAD75]/45 blur-md"
            />
            <div
              aria-hidden="true"
              className="ios-loader-ring absolute inset-0"
            />
            <div className="relative z-10 w-12 h-12 rounded-full bg-white/90 border border-white shadow-sm flex items-center justify-center text-[#F2762B]">
              <Send size={20} strokeWidth={2.2} />
            </div>
          </div>

          <div className="space-y-1">
            <p className="font-display font-bold text-base text-slate-900">
              {isEn ? 'Submitting Your Survey' : 'Mengirim Tanggapan Anda'}
            </p>
            <p className="text-xs text-slate-500">
              {isEn
                ? 'Preparing your Panorama JTB summary...'
                : 'Menyiapkan ringkasan survei Panorama JTB...'}
            </p>
          </div>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="ios-loader-dot w-2 h-2 rounded-full bg-[#F2762B]" />
            <span className="ios-loader-dot ios-loader-dot-2 w-2 h-2 rounded-full bg-[#FF934A]" />
            <span className="ios-loader-dot ios-loader-dot-3 w-2 h-2 rounded-full bg-[#FFB480]" />
          </div>
        </div>
      </div>
    );
  };

  // --- Shared Panorama JTB Orange Liquid Glass Hero Banner ---
  const renderStepHeroCard = () => (
    <section className="alvis-hero-orange rounded-[28px] p-5 sm:p-6 text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/25 blur-2xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-6 bottom-3 w-24 h-24 rounded-full bg-white/15 blur-lg pointer-events-none"
      />

      <div className="relative z-10">
        <div className="flex items-center gap-2 text-xs font-medium text-white/95 tabular-nums">
          <span>
            {currentStep.badge ||
              (isEn
                ? `Step ${currentStepIndex + 1} of ${totalSteps}`
                : `Langkah ${currentStepIndex + 1} dari ${totalSteps}`)}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {stepAnsweredCount}/{visibleStepQuestions.length} {isEn ? 'answered' : 'terjawab'}
          </span>
        </div>

        <h1 className="font-display text-xl sm:text-2xl font-bold leading-snug mt-1.5 [text-wrap:balance]">
          {currentStep.title}
        </h1>

        {currentStep.subtitle && (
          <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-md">
            {currentStep.subtitle}
          </p>
        )}

        {(isStepValid || visibleStepQuestions.length > 1) && (
          <div className="mt-4">
            {isStepValid ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={isSubmitting}
                className="ios-btn-glass inline-flex items-center gap-2.5 min-h-[42px] pl-4 pr-2 py-1.5 rounded-full text-[#DC5F16] font-semibold text-xs sm:text-sm"
              >
                <span>
                  {currentStepIndex === totalSteps - 1
                    ? isEn
                      ? 'Ready to submit'
                      : 'Siap kirim survei'
                    : isEn
                      ? 'Ready for next step'
                      : 'Siap lanjut langkah berikut'}
                </span>
                <span className="w-6 h-6 rounded-full bg-gradient-to-b from-[#FF934A] to-[#F2762B] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <ChevronRight size={14} strokeWidth={2.75} />
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={scrollToFirstMissing}
                className="ios-btn-glass inline-flex items-center gap-2.5 min-h-[42px] pl-4 pr-2 py-1.5 rounded-full text-[#DC5F16] font-semibold text-xs sm:text-sm"
              >
                <span className="tabular-nums">
                  {isEn
                    ? `Complete ${missingQuestionItems.length} required`
                    : `Lengkapi ${missingQuestionItems.length} pertanyaan wajib`}
                </span>
                <span className="w-6 h-6 rounded-full bg-gradient-to-b from-[#FF934A] to-[#F2762B] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <ArrowDown size={13} strokeWidth={2.75} />
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );

  const statusBarTheme: 'light' | 'dark' =
    screen === 'trip_detail' || screen === 'survey_submitted' || hasSubmittedSurvey
      ? 'light'
      : 'dark';

  const renderScreen = () => {
    // --- 0. Render Trip Detail Screen (Before Start Survey) ---
    if (screen === 'trip_detail') {
      return (
        <TripDetailScreen
          lang="en"
          hasSubmittedSurvey={hasSubmittedSurvey}
          initialTab={tripTab}
          onStartSurveyFlow={() =>
            setScreen(hasSubmittedSurvey ? 'survey_submitted' : 'start_survey')
          }
          onViewSubmittedReceipt={() => setScreen('survey_submitted')}
        />
      );
    }

    // --- 1. Render Completion View if already submitted (one-time submission, read-only) ---
    if (screen === 'survey_submitted' || hasSubmittedSurvey) {
      return (
        <SurveySubmittedScreen
          lang="en"
          onBackToTripDetail={(tab) => {
            if (tab) setTripTab(tab);
            setScreen('trip_detail');
          }}
        />
      );
    }

    // --- 2. Render Cheerful iOS 26 Liquid Glass Start Survey Screen ---
    if (screen === 'start_survey') {
      return (
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col">
            <div ref={topRef} />

            {/* iOS 26 Liquid Glass Top Header */}
            <header className="ios-glass-header sticky top-0 z-30 pt-[48px]">
              <div className="w-full px-4 h-12 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setScreen('trip_detail')}
                    aria-label={isEn ? 'Back to trip detail' : 'Kembali ke detail perjalanan'}
                    title={isEn ? 'Back to trip detail' : 'Kembali ke detail perjalanan'}
                    className="ios-btn-glass w-9 h-9 rounded-full text-[#F2762B] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60"
                  >
                    <ChevronLeft size={18} strokeWidth={2.5} />
                  </button>
                  <span className="font-display font-bold text-base tracking-tight text-slate-900 whitespace-nowrap">
                    Panorama <span className="text-[#F2762B]">JTB</span>
                  </span>
                </div>

                {renderLanguageSwitcher()}
              </div>
            </header>

            {/* Open, Cheerful, Liquid Glass Welcome Workspace */}
            <main className="flex-grow w-full px-4 pt-4 pb-28 flex flex-col justify-between gap-4 alvis-card-reveal">
              {/* Soft Pastel Peach Liquid Glass Trip Info Card */}
              <section className="alvis-pastel-trip rounded-[26px] p-4 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-[#F2762B]/12 blur-xl pointer-events-none"
                />
                <div className="relative z-10 space-y-2.5">
                  <p className="text-xs font-semibold text-[#DC5F16]">{tripInfo.kicker}</p>
                  <h1 className="font-display text-lg font-bold text-slate-900 leading-snug [text-wrap:balance]">
                    {tripInfo.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <span className="w-6 h-6 rounded-full bg-white/80 border border-white text-[#F2762B] shadow-sm flex items-center justify-center flex-shrink-0">
                        <Calendar size={12} />
                      </span>
                      <span className="font-medium tabular-nums">{tripInfo.dateRange}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-6 h-6 rounded-full bg-white/80 border border-white text-[#F2762B] shadow-sm flex items-center justify-center flex-shrink-0">
                        <Clock size={12} />
                      </span>
                      <span className="font-medium">{tripInfo.duration}</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Cheerful Transparent Cutout Illustration Floating Over Organic Pastel Glass Aura */}
              <div className="flex items-center justify-center relative py-1">
                <div
                  aria-hidden="true"
                  className="absolute w-64 h-64 rounded-full bg-gradient-to-tr from-[#FFCBA4]/45 via-[#FFE5D0]/45 to-[#CBE5FF]/45 blur-3xl pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="ios-pastel-blob absolute w-52 h-52 pointer-events-none"
                />
                {!imgError && !imgLoaded && (
                  <div
                    aria-hidden="true"
                    className="ios-glass-shimmer absolute w-52 h-52 rounded-full"
                  />
                )}
                {!imgError ? (
                  <img
                    src={cheerfulIllustration}
                    referrerPolicy="no-referrer"
                    alt={
                      isEn
                        ? 'Cheerful traveler rating customer experience on a smartphone'
                        : 'Ilustrasi ceria wisatawan memberikan rating pengalaman di ponsel'
                    }
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                    className={`ios-hero-float relative z-10 w-full max-w-[245px] aspect-square object-contain mx-auto drop-shadow-[0_18px_28px_rgba(242,118,43,0.16)] transition-opacity duration-300 ${
                      imgLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ) : (
                  <div className="relative z-10 alvis-glass w-full max-w-[245px] aspect-square rounded-[30px] flex flex-col items-center justify-center p-6 text-center gap-4">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} size={26} className="fill-[#F2762B] text-[#F2762B]" />
                      ))}
                    </div>
                    <p className="font-display font-bold text-slate-800 text-base">
                      {tripInfo.title}
                    </p>
                  </div>
                )}
              </div>

              {/* Friendly Welcome Copy */}
              <div className="space-y-1.5 text-center px-1">
                <p className="text-xs font-semibold text-[#DC5F16] tracking-wide">
                  {tripInfo.metaSummary}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {tripInfo.welcomeMessage}
                </p>
              </div>
            </main>
          </div>

          {/* Mobile Floating Liquid Glass Capsule CTA */}
          <footer className="absolute bottom-6 left-4 right-4 z-30">
            <div className="alvis-glass-dock rounded-full p-1.5">
              <button
                type="button"
                onClick={() => setScreen('survey')}
                className="ios-btn-primary w-full h-11 min-h-[44px] pl-6 pr-2 rounded-full text-white font-semibold text-sm flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60"
              >
                <span>
                  {totalAnsweredCount > 0 ? tripInfo.continueButton : tripInfo.startButton}
                </span>
                <span className="w-8 h-8 rounded-full bg-white/95 text-[#F2762B] shadow-sm flex items-center justify-center flex-shrink-0">
                  <ChevronRight size={18} strokeWidth={2.75} />
                </span>
              </button>
            </div>
          </footer>
        </div>
      );
    }

    // --- 3. Render Active Survey Steps (NO question numbering) ---
    return (
      <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
        {renderSubmittingLoader()}

        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col">
          <div ref={topRef} />

          {/* --- Compact iOS 26 Liquid Glass Top Header --- */}
          <header className="ios-glass-header sticky top-0 z-30 pt-[48px]">
            <div className="w-full px-4 h-12 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setScreen('start_survey')}
                  aria-label={isEn ? 'Back to start screen' : 'Kembali ke halaman awal'}
                  title={isEn ? 'Back to start screen' : 'Kembali ke halaman awal'}
                  className="ios-btn-glass w-9 h-9 rounded-full text-[#F2762B] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60"
                >
                  <ChevronLeft size={18} strokeWidth={2.5} />
                </button>
                <span className="font-display font-bold text-base tracking-tight text-slate-900 whitespace-nowrap">
                  Panorama <span className="text-[#F2762B]">JTB</span>
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  {overallProgressPercent}%
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  title={isEn ? 'Reset survey' : 'Reset pengisian survei'}
                  aria-label={isEn ? 'Reset survey' : 'Reset survei'}
                  className="ios-btn-glass w-9 h-9 rounded-full text-slate-600 hover:text-[#DC5F16] flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60"
                >
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>
          </header>

          {/* --- Mobile Main Workspace --- */}
          <main className="flex-grow w-full px-4 pt-4 pb-28">
            {currentStep.code === 'GRP009' ? (
              <div
                key={currentStep.id}
                className="space-y-4 alvis-card-reveal"
              >
                {visibleStepQuestions.map((question) => {
                  const isHighlighted = highlightedQuestionId === question.id;
                  return (
                    <section
                      key={question.id}
                      id={`question-${question.id}`}
                      className={`
                        alvis-glass rounded-[28px] p-5 space-y-4 transition-all duration-200
                        ${isHighlighted ? 'ring-2 ring-[#F2762B] bg-white/95' : ''}
                      `}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-10 h-10 rounded-2xl bg-[#FFF1E6] border border-white text-[#F2762B] shadow-sm flex items-center justify-center flex-shrink-0">
                          <PenLine size={18} strokeWidth={2.2} />
                        </span>
                        <span className="text-xs font-semibold text-slate-500 tabular-nums">
                          {currentStep.badge ||
                            (isEn
                              ? `Step ${currentStepIndex + 1} of ${totalSteps}`
                              : `Langkah ${currentStepIndex + 1} dari ${totalSteps}`)}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h1 className="font-display text-xl font-bold text-slate-900 leading-tight [text-wrap:balance]">
                          {question.text}
                          {question.required && (
                            <span
                              className="text-[#F2762B] ml-1"
                              aria-label={isEn ? 'Required' : 'Wajib diisi'}
                            >
                              *
                            </span>
                          )}
                        </h1>
                        {question.subtitle && (
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {question.subtitle}
                          </p>
                        )}
                      </div>

                      <TextAreaInput
                        question={question}
                        value={responses[question.id]}
                        onChange={(val) => handleAnswerChange(question.id, val)}
                        lang={lang}
                      />
                    </section>
                  );
                })}

                {/* Mandatory & Privacy Note */}
                <div className="alvis-glass rounded-2xl p-4 text-xs text-slate-600 space-y-1.5">
                  <p className="font-medium text-slate-700">
                    <span className="text-[#F2762B] font-bold mr-1">*</span>
                    {isEn ? 'Required (Mandatory)' : 'Wajib diisi (Mandatory)'}
                  </p>
                  <p className="flex items-start gap-2 text-slate-500">
                    <ShieldCheck size={14} className="text-[#F2762B] flex-shrink-0 mt-0.5" />
                    <span>
                      {isEn
                        ? 'Your feedback is kept confidential and used to improve Panorama JTB service quality.'
                        : 'Informasi/feedback yang Anda berikan akan kami jaga kerahasiaannya untuk peningkatan mutu layanan Panorama JTB.'}
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <div
                key={currentStep.id}
                className="space-y-4 alvis-card-reveal"
              >
                {/* Panorama JTB Orange Liquid Glass Hero Card */}
                {renderStepHeroCard()}

                {visibleStepQuestions.map((question) => {
                  const isHighlighted = highlightedQuestionId === question.id;
                  return (
                    <section
                      key={question.id}
                      id={`question-${question.id}`}
                      className={`
                        alvis-glass rounded-[28px] p-5 space-y-4 transition-all duration-200
                        ${isHighlighted ? 'ring-2 ring-[#F2762B] bg-white/95' : ''}
                      `}
                    >
                      <div className="space-y-1">
                        <h2 className="text-[15px] font-semibold text-slate-900 leading-snug">
                          {question.text}
                          {question.required && (
                            <span
                              className="text-[#F2762B] ml-1"
                              aria-label={isEn ? 'Required' : 'Wajib diisi'}
                            >
                              *
                            </span>
                          )}
                        </h2>
                        {question.subtitle && (
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {question.subtitle}
                          </p>
                        )}
                      </div>

                      <div>
                        {question.type === QuestionType.SINGLE_CHOICE && (
                          <SingleChoiceInput
                            question={question}
                            value={responses[question.id]}
                            onChange={(val) => handleAnswerChange(question.id, val)}
                            lang={lang}
                          />
                        )}
                        {question.type === QuestionType.MULTIPLE_CHOICE && (
                          <MultipleChoiceInput
                            question={question}
                            value={responses[question.id]}
                            onChange={(val) => handleAnswerChange(question.id, val)}
                            lang={lang}
                          />
                        )}
                        {question.type === QuestionType.BOOLEAN && (
                          <SingleChoiceInput
                            question={question}
                            value={responses[question.id]}
                            onChange={(val) => handleAnswerChange(question.id, val)}
                            lang={lang}
                          />
                        )}
                        {question.type === QuestionType.TEXT && (
                          <TextInput
                            question={question}
                            value={responses[question.id]}
                            onChange={(val) => handleAnswerChange(question.id, val)}
                            lang={lang}
                          />
                        )}
                        {question.type === QuestionType.TEXT_AREA && (
                          <TextAreaInput
                            question={question}
                            value={responses[question.id]}
                            onChange={(val) => handleAnswerChange(question.id, val)}
                            lang={lang}
                          />
                        )}
                        {question.type === QuestionType.GRID && (
                          <GridInput
                            question={question}
                            value={responses[question.id]}
                            onChange={(val) => handleAnswerChange(question.id, val)}
                            lang={lang}
                          />
                        )}
                        {question.type === QuestionType.SCALE && (
                          <ScaleInput
                            question={question}
                            value={responses[question.id]}
                            onChange={(val) => handleAnswerChange(question.id, val)}
                            lang={lang}
                          />
                        )}
                      </div>
                    </section>
                  );
                })}

                {/* Mobile Privacy Note */}
                <div className="alvis-glass rounded-2xl p-4 text-xs text-slate-600 space-y-1.5">
                  <p className="font-medium text-slate-700">
                    <span className="text-[#F2762B] font-bold mr-1">*</span>
                    {isEn
                      ? 'Asterisk indicates a required question.'
                      : 'Tanda bintang menandakan pertanyaan wajib diisi.'}
                  </p>
                  <p className="flex items-start gap-2 text-slate-500">
                    <ShieldCheck size={14} className="text-[#F2762B] flex-shrink-0 mt-0.5" />
                    <span>
                      {isEn
                        ? 'Your feedback is kept confidential and used to improve Panorama JTB service quality.'
                        : 'Masukan Anda bersifat rahasia dan digunakan untuk meningkatkan kualitas layanan Panorama JTB.'}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* --- Mobile Floating iOS 26 Liquid Glass Pill Dock --- */}
        <footer className="absolute bottom-6 left-3.5 right-3.5 z-30">
          <div className="alvis-glass-dock rounded-full p-1.5 flex items-center gap-2">
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              aria-label={isEn ? 'Previous step' : 'Langkah sebelumnya'}
              className="ios-btn-glass w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center flex-shrink-0 text-[#DC5F16]"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting}
              className={`
                flex-1 h-11 min-h-[44px] pl-4 pr-2 rounded-full font-semibold text-sm flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60
                ${isStepValid && !isSubmitting
                  ? 'ios-btn-primary text-white'
                  : 'ios-btn-glass text-slate-700'}
              `}
            >
              <span className="truncate">
                {isSubmitting
                  ? isEn
                    ? 'Submitting...'
                    : 'Mengirim survei...'
                  : !isStepValid
                    ? isEn
                      ? `Complete ${missingQuestionItems.length} required`
                      : `Lengkapi ${missingQuestionItems.length} wajib`
                    : currentStepIndex === totalSteps - 1
                      ? isEn
                        ? 'Submit Survey'
                        : 'Kirim Survei'
                      : isEn
                        ? 'Next Step'
                        : 'Lanjut Langkah Berikut'}
              </span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                  isStepValid ? 'bg-white/95 text-[#F2762B]' : 'bg-[#FFF1E6] text-[#DC5F16]'
                }`}
              >
                {isSubmitting ? (
                  <span className="ios-loader-ring w-3.5 h-3.5" />
                ) : !isStepValid ? (
                  <ArrowDown size={14} strokeWidth={2.5} />
                ) : currentStepIndex === totalSteps - 1 ? (
                  <Send size={13} />
                ) : (
                  <ChevronRight size={15} strokeWidth={2.75} />
                )}
              </span>
            </button>
          </div>
        </footer>
      </div>
    );
  };

  return <PhoneFrame statusBarTheme={statusBarTheme}>{renderScreen()}</PhoneFrame>;
}

export default App;
