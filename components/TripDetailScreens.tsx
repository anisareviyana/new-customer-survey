import React, { useState } from 'react';
import { Language } from '../types';
import { TRIP_INFO } from '../constants';
import { getTripDetailContent, TripTabKey } from '../tripData';
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Bell,
  ThumbsUp,
  X,
  Check,
  MapPin,
  FileText
} from 'lucide-react';
import heroBannerImg from '../src/assets/images/west_europe_hero_banner_1797489563517.jpg';

interface TripDetailProps {
  lang: Language;
  hasSubmittedSurvey: boolean;
  initialTab?: TripTabKey;
  onStartSurveyFlow: () => void;
  onViewSubmittedReceipt: () => void;
}

export const TripDetailScreen: React.FC<TripDetailProps> = ({
  lang,
  hasSubmittedSurvey,
  initialTab = 'itinerary',
  onStartSurveyFlow,
  onViewSubmittedReceipt
}) => {
  const isEn = lang === 'en';
  const tripInfo = TRIP_INFO[lang];
  const content = getTripDetailContent(lang);

  const [activeTab, setActiveTab] = useState<TripTabKey>(initialTab);
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [expandedDays, setExpandedDays] = useState<number[]>([1, 3]);
  const [showSurveyCard, setShowSurveyCard] = useState<boolean>(true);
  const [heroBroken, setHeroBroken] = useState<boolean>(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const toggleDay = (dayNum: number) => {
    setExpandedDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const handleDaySelect = (dayNum: number) => {
    setSelectedDay(dayNum);
    setExpandedDays((prev) => (prev.includes(dayNum) ? prev : [...prev, dayNum]));
    const el = document.getElementById(`itinerary-day-${dayNum}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col">
      {/* Experience West Europe Hero Header with Twilight Photography & Measured Navy Scrim */}
      <header className="relative shrink-0 overflow-hidden bg-gradient-to-br from-[#1C213D] via-[#222644] to-[#2E2D4A] text-white">
        {!heroBroken && (
          <img
            src={heroBannerImg}
            alt={tripInfo.title}
            referrerPolicy="no-referrer"
            onError={() => setHeroBroken(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14182D]/90 via-[#1B203B]/55 to-[#161A30]/50"
        />

        <div className="relative z-10 w-full px-4 pt-[56px] pb-10">
          {/* Top Action Bar */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('itinerary')}
              aria-label={isEn ? 'Trip overview' : 'Ringkasan perjalanan'}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-[#FF944D] hover:bg-white/30 active:scale-95 transition-all flex items-center justify-center flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={() => setShowSurveyCard((prev) => !prev)}
              aria-label={isEn ? 'Toggle survey reminder' : 'Tampilkan pengingat survei'}
              title={isEn ? 'Survey reminder' : 'Pengingat survei'}
              className="relative w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-[#FF944D] hover:bg-white/30 active:scale-95 transition-all flex items-center justify-center flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <Bell size={18} className="fill-[#FF944D]/90" />
              {!hasSubmittedSurvey && !showSurveyCard && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F2762B] ring-2 ring-[#272B47]"
                />
              )}
            </button>
          </div>

          {/* Trip Title & Metadata */}
          <div className="mt-6 space-y-1">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
              {tripInfo.title}
            </h1>
            <p className="text-xs text-white/90 font-medium tabular-nums">
              {tripInfo.dateRange} · {tripInfo.duration}
            </p>
            <p className="text-xs text-white/80 font-medium flex items-center gap-1.5 pt-0.5">
              <MapPin size={13} className="text-[#FF944D] flex-shrink-0" />
              <span>{content.location}</span>
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-grow w-full px-4 pb-12 -mt-6 relative z-20 alvis-card-reveal">
        <div className="space-y-5">
          {/* Floating Liquid Glass Thank You / Survey Invitation Card */}
          {showSurveyCard && (
            <section>
              <div className="alvis-glass rounded-[28px] p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#FFF1E6] border border-white text-[#F2762B] flex items-center justify-center shadow-sm flex-shrink-0">
                      <ThumbsUp size={16} strokeWidth={2.2} />
                    </span>
                    <h2 className="font-display font-bold text-base text-slate-900">
                      {content.promptTitle}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowSurveyCard(false)}
                    aria-label={isEn ? 'Dismiss notice' : 'Tutup pesan'}
                    className="w-7 h-7 rounded-full border border-[#F2762B]/40 text-[#F2762B] hover:bg-[#FFF1E6] flex items-center justify-center transition-colors flex-shrink-0"
                  >
                    <X size={14} strokeWidth={2.4} />
                  </button>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {content.promptBody}
                </p>

                <button
                  type="button"
                  onClick={hasSubmittedSurvey ? onViewSubmittedReceipt : onStartSurveyFlow}
                  className={`w-full min-h-[46px] px-5 py-2.5 rounded-full font-semibold text-sm flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60 ${
                    hasSubmittedSurvey
                      ? 'bg-[#FFF3E8] border border-[#F2762B]/30 text-[#C95210]'
                      : 'ios-btn-glass text-slate-900'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-gradient-to-b from-[#FF934A] to-[#F2762B] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>
                    {hasSubmittedSurvey ? content.promptDoneCta : content.promptCta}
                  </span>
                </button>
              </div>
            </section>
          )}

          {/* 4 Clean Navigation Tabs + Tab Content */}
          <div className="space-y-4">
            <nav
              aria-label={isEn ? 'Trip sections' : 'Bagian detail perjalanan'}
              className={`flex items-center justify-between border-b border-slate-200/70 px-2 ${
                showSurveyCard ? 'pt-1' : 'pt-8'
              }`}
            >
              {(['detail', 'itinerary', 'notes', 'photos'] as TripTabKey[]).map((tabKey) => {
                const isActive = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => setActiveTab(tabKey)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative pb-3 pt-1 text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-[#F2762B] ${
                      isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    {content.tabs[tabKey]}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#F2762B]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Tab 1: Itinerary */}
            {activeTab === 'itinerary' && (
              <div className="space-y-4">
                {/* Day Filter Pills */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                  {content.days.map((d) => {
                    const isSelected = selectedDay === d.day;
                    return (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => handleDaySelect(d.day)}
                        className={`min-h-[38px] px-4 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60 ${
                          isSelected
                            ? 'bg-[#FFE6D4] border border-[#F2762B]/35 text-[#DC5F16] shadow-sm'
                            : 'ios-btn-glass text-slate-600'
                        }`}
                      >
                        {isEn ? `Day ${d.day}` : `Hari ${d.day}`}
                      </button>
                    );
                  })}
                </div>

                {/* Day Accordion Cards */}
                <div className="space-y-3">
                  {content.days.map((dayItem) => {
                    const isExpanded = expandedDays.includes(dayItem.day);
                    return (
                      <section
                        key={dayItem.day}
                        id={`itinerary-day-${dayItem.day}`}
                        className="alvis-glass rounded-[24px] overflow-hidden transition-all"
                      >
                        <button
                          type="button"
                          onClick={() => toggleDay(dayItem.day)}
                          aria-expanded={isExpanded}
                          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-white/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60"
                        >
                          <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                            {dayItem.title}
                          </h3>
                          <span className="w-7 h-7 rounded-full bg-[#FFF1E6] text-[#F2762B] flex items-center justify-center flex-shrink-0">
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="px-5 pb-5 space-y-4">
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {dayItem.description}
                            </p>

                            {dayItem.meals && dayItem.meals.length > 0 && (
                              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#DC5F16]">
                                {dayItem.meals.map((meal, idx) => (
                                  <React.Fragment key={meal}>
                                    {idx > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
                                    <span>{meal}</span>
                                  </React.Fragment>
                                ))}
                              </div>
                            )}

                            {dayItem.landmarks && dayItem.landmarks.length > 0 && (
                              <div className="grid grid-cols-2 gap-3 pt-1">
                                {dayItem.landmarks.map((landmark, lIdx) => {
                                  const key = `${dayItem.day}-${lIdx}`;
                                  return (
                                    <div key={key} className="space-y-1.5">
                                      <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFE3CE] to-[#E9DDFB] border border-white/80 shadow-sm">
                                        {!brokenImages[key] ? (
                                          <img
                                            src={landmark.image}
                                            alt={landmark.name}
                                            referrerPolicy="no-referrer"
                                            onError={() =>
                                              setBrokenImages((prev) => ({ ...prev, [key]: true }))
                                            }
                                            className="w-full h-full object-cover"
                                          />
                                        ) : (
                                          <div className="w-full h-full flex items-center justify-center p-3 text-center">
                                            <MapPin size={24} className="text-[#F2762B]" />
                                          </div>
                                        )}
                                      </div>
                                      <p className="text-xs font-bold text-slate-900 truncate">
                                        {landmark.name}
                                      </p>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 2: Detail */}
            {activeTab === 'detail' && (
              <div className="alvis-glass rounded-[28px] p-5 sm:p-6 divide-y divide-slate-200/60">
                {content.detailItems.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-1 last:pb-1">
                    <p className="text-xs font-medium text-slate-500">{item.label}</p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 mt-0.5">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Notes */}
            {activeTab === 'notes' && (
              <div className="space-y-3">
                {content.notes.map((note) => (
                  <div key={note.title} className="alvis-glass rounded-[24px] p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-[#DC5F16]">
                      <FileText size={16} />
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900">
                        {note.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 4: Photos */}
            {activeTab === 'photos' && (
              <div className="grid grid-cols-2 gap-3">
                {content.gallery.map((photo, idx) => {
                  const key = `gallery-${idx}`;
                  return (
                    <div key={photo.title} className="alvis-glass rounded-[24px] p-3 space-y-2.5">
                      <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFE3CE] to-[#E9DDFB]">
                        {!brokenImages[key] ? (
                          <img
                            src={photo.image}
                            alt={photo.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [key]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-4">
                            <MapPin size={28} className="text-[#F2762B]" />
                          </div>
                        )}
                      </div>
                      <div className="px-1 pb-1">
                        <p className="font-display font-bold text-sm text-slate-900">
                          {photo.title}
                        </p>
                        <p className="text-xs text-slate-500">{photo.location}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

interface SurveySubmittedProps {
  lang: Language;
  onBackToTripDetail: (tab?: TripTabKey) => void;
}

export const SurveySubmittedScreen: React.FC<SurveySubmittedProps> = ({
  lang,
  onBackToTripDetail
}) => {
  const isEn = lang === 'en';
  const tripInfo = TRIP_INFO[lang];
  const content = getTripDetailContent(lang);
  const [heroBroken, setHeroBroken] = useState<boolean>(false);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col">
      {/* Experience West Europe Hero Header with Twilight Photography & Measured Navy Scrim */}
      <header className="relative shrink-0 overflow-hidden bg-gradient-to-br from-[#1C213D] via-[#222644] to-[#2E2D4A] text-white">
        {!heroBroken && (
          <img
            src={heroBannerImg}
            alt={tripInfo.title}
            referrerPolicy="no-referrer"
            onError={() => setHeroBroken(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14182D]/90 via-[#1B203B]/55 to-[#161A30]/50"
        />

        <div className="relative z-10 w-full px-4 pt-[56px] pb-10">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onBackToTripDetail()}
              aria-label={isEn ? 'Back to trip detail' : 'Kembali ke detail perjalanan'}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-[#FF944D] hover:bg-white/30 active:scale-95 transition-all flex items-center justify-center flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={() => onBackToTripDetail()}
              aria-label={isEn ? 'View trip notifications' : 'Lihat detail perjalanan'}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-[#FF944D] hover:bg-white/30 active:scale-95 transition-all flex items-center justify-center flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <Bell size={18} className="fill-[#FF944D]/90" />
            </button>
          </div>

          <div className="mt-6 space-y-1">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
              {tripInfo.title}
            </h1>
            <p className="text-xs text-white/90 font-medium tabular-nums">
              {tripInfo.dateRange} · {tripInfo.duration}
            </p>
            <p className="text-xs text-white/80 font-medium flex items-center gap-1.5 pt-0.5">
              <MapPin size={13} className="text-[#FF944D] flex-shrink-0" />
              <span>{content.location}</span>
            </p>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full px-4 pt-6 pb-12 alvis-card-reveal">
        {/* Muted Clickable Trip Tabs Row Matching Reference */}
        <div className="flex items-center justify-between px-3 pb-6">
          {(['detail', 'itinerary', 'notes', 'photos'] as TripTabKey[]).map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              onClick={() => onBackToTripDetail(tabKey)}
              className="text-sm font-bold text-slate-400/75 hover:text-slate-700 transition-colors whitespace-nowrap"
            >
              {content.tabs[tabKey]}
            </button>
          ))}
        </div>

        {/* Centered Liquid Glass Submitted Card */}
        <div className="alvis-glass rounded-[28px] px-6 py-10 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-b from-[#FFE5CF] to-[#FFC89B] border border-white text-[#E0651D] shadow-md shadow-[#F2762B]/20 flex items-center justify-center">
            <Check size={34} strokeWidth={3.2} />
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            {content.submittedMessage}
          </p>
        </div>
      </main>
    </div>
  );
};
