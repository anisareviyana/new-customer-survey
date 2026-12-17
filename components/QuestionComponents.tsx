import React, { useState } from 'react';
import { Question, GridRow, Language } from '../types';
import { Check, Star } from 'lucide-react';

interface BaseProps {
  question: Question;
  value: any;
  onChange: (value: any) => void;
  lang?: Language;
}

// --- Single Choice & Boolean ---
export const SingleChoiceInput: React.FC<BaseProps> = ({ question, value, onChange }) => {
  return (
    <div className="flex flex-col gap-2.5">
      {question.options?.map((option) => {
        const isSelected = value === option.value;
        return (
          <button
            type="button"
            key={option.value}
            onClick={() => onChange(option.value)}
            aria-pressed={isSelected}
            className={`
              ios-option-tile relative w-full min-h-[52px] px-4 py-3.5 text-left rounded-2xl flex items-center justify-between gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60
              ${isSelected ? 'ios-option-tile-active text-slate-900' : 'text-slate-700'}
            `}
          >
            <div className="flex flex-col min-w-0">
              <span className="font-semibold text-sm sm:text-[15px] leading-snug text-slate-900">
                {option.label}
              </span>
              {option.description && (
                <span className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {option.description}
                </span>
              )}
            </div>
            <div
              className={`
                w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-150 flex-shrink-0
                ${isSelected
                  ? 'border-[#F2762B] bg-gradient-to-b from-[#FF934A] to-[#F2762B] text-white shadow-sm shadow-[#F2762B]/30 scale-105'
                  : 'border-slate-300/90 bg-white/80 group-hover:border-[#F2762B]/60'}
              `}
            >
              {isSelected && <Check size={14} strokeWidth={3} />}
            </div>
          </button>
        );
      })}
    </div>
  );
};

// --- Multiple Choice (Checkboxes) ---
export const MultipleChoiceInput: React.FC<BaseProps> = ({ question, value = [], onChange, lang = 'id' }) => {
  const currentSelections: string[] = Array.isArray(value) ? value : [];
  const isEn = lang === 'en';

  const handleToggle = (optionValue: string) => {
    if (currentSelections.includes(optionValue)) {
      onChange(currentSelections.filter((v) => v !== optionValue));
    } else {
      onChange([...currentSelections, optionValue]);
    }
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-2 text-xs text-slate-500 px-0.5 font-medium">
        <span>{isEn ? 'Select one or more' : 'Bisa pilih lebih dari satu'}</span>
        {currentSelections.length > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-[#DC5F16] font-semibold tabular-nums">
              {currentSelections.length} {isEn ? 'selected' : 'terpilih'}
            </span>
          </>
        )}
      </div>
      {question.options?.map((option) => {
        const isSelected = currentSelections.includes(option.value);
        return (
          <button
            type="button"
            key={option.value}
            onClick={() => handleToggle(option.value)}
            aria-pressed={isSelected}
            className={`
              ios-option-tile relative w-full min-h-[52px] px-4 py-3.5 text-left rounded-2xl flex items-center justify-between gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60
              ${isSelected ? 'ios-option-tile-active text-slate-900' : 'text-slate-700'}
            `}
          >
            <div className="flex flex-col min-w-0">
              <span className="font-semibold text-sm sm:text-[15px] leading-snug text-slate-900">
                {option.label}
              </span>
              {option.description && (
                <span className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {option.description}
                </span>
              )}
            </div>
            <div
              className={`
                w-6 h-6 rounded-lg border flex items-center justify-center transition-all duration-150 flex-shrink-0
                ${isSelected
                  ? 'border-[#F2762B] bg-gradient-to-b from-[#FF934A] to-[#F2762B] text-white shadow-sm shadow-[#F2762B]/30 scale-105'
                  : 'border-slate-300/90 bg-white/80 group-hover:border-[#F2762B]/60'}
              `}
            >
              {isSelected && <Check size={14} strokeWidth={3} />}
            </div>
          </button>
        );
      })}
    </div>
  );
};

// --- Text Input ---
export const TextInput: React.FC<BaseProps> = ({ question, value, onChange, lang = 'id' }) => {
  const isEn = lang === 'en';
  return (
    <div className="relative">
      <input
        type={question.inputType || 'text'}
        className="w-full min-h-[48px] px-4 py-3.5 text-sm sm:text-base border border-white/85 rounded-2xl bg-white/75 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(160,96,46,0.06),0_4px_12px_-6px_rgba(160,96,46,0.08)] focus:bg-white/95 focus:border-[#F2762B] focus:ring-4 focus:ring-[#F2762B]/15 outline-none transition-all text-slate-900 placeholder:text-slate-400"
        placeholder={question.placeholder || (isEn ? 'Type your answer...' : 'Ketik jawaban Anda...')}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

// --- Text Area Input ---
export const TextAreaInput: React.FC<BaseProps> = ({ question, value, onChange, lang = 'id' }) => {
  const isEn = lang === 'en';
  const textValue = typeof value === 'string' ? value : '';
  return (
    <div className="relative">
      <textarea
        className={`w-full px-4 py-4 text-sm border border-white/85 rounded-2xl bg-white/75 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(160,96,46,0.06),0_4px_12px_-6px_rgba(160,96,46,0.08)] focus:bg-white/95 focus:border-[#F2762B] focus:ring-4 focus:ring-[#F2762B]/15 outline-none transition-all text-slate-900 placeholder:text-slate-400 resize-y leading-relaxed ${
          question.isLarge ? 'min-h-[250px] pb-12' : 'min-h-[118px]'
        }`}
        placeholder={
          question.placeholder ||
          (isEn ? 'Share your experience or feedback here...' : 'Tuliskan pengalaman atau penjelasan Anda di sini...')
        }
        value={textValue}
        onChange={(e) => onChange(e.target.value)}
      />
      {question.isLarge && (
        <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/85 backdrop-blur-sm border border-slate-200/70 text-[11px] font-medium text-slate-400 tabular-nums">
          {textValue.trim().length} {isEn ? 'chars' : 'karakter'}
        </span>
      )}
    </div>
  );
};

// --- Grid Input (Matrix / Star Scale Grid) ---
export const GridInput: React.FC<BaseProps> = ({ question, value = {}, onChange, lang = 'id' }) => {
  const [hoveredStar, setHoveredStar] = useState<{ rowId: string; index: number } | null>(null);
  const isEn = lang === 'en';

  const handleRowChange = (rowId: string, val: string) => {
    onChange({ ...value, [rowId]: val });
  };

  if (question.displayStyle === 'stars') {
    const totalStars = question.options?.length || 5;

    return (
      <div className="divide-y divide-slate-200/60">
        {question.rows?.map((row: GridRow) => {
          const selectedValue = value[row.id];
          const selectedIndex = question.options?.findIndex((o) => o.value === selectedValue) ?? -1;
          const activeHoverIndex = hoveredStar?.rowId === row.id ? hoveredStar.index : -1;
          const displayIndex = activeHoverIndex >= 0 ? activeHoverIndex : selectedIndex;
          const activeOption = displayIndex >= 0 ? question.options?.[displayIndex] : undefined;

          return (
            <div key={row.id} className="py-4 first:pt-1 last:pb-1">
              <div className="flex justify-between items-baseline gap-2 mb-2.5">
                <p className="font-semibold text-slate-900 text-sm">{row.label}</p>
                {activeOption ? (
                  <span className="text-xs font-semibold text-[#DC5F16] tabular-nums whitespace-nowrap">
                    {displayIndex + 1}/{totalStars} · {activeOption.label}
                  </span>
                ) : (
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    {isEn ? `Rate 1–${totalStars} stars` : `Pilih 1–${totalStars} bintang`}
                  </span>
                )}
              </div>

              <div
                className="flex items-center justify-center gap-2.5 sm:gap-3 pt-0.5"
                onMouseLeave={() => setHoveredStar(null)}
                role="radiogroup"
                aria-label={row.label}
              >
                {question.options?.map((opt, idx) => {
                  const isFilled = idx <= displayIndex;
                  const isSelected = selectedValue === opt.value;

                  return (
                    <button
                      type="button"
                      key={opt.value}
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`${idx + 1} ${isEn ? 'stars' : 'bintang'} - ${opt.label}`}
                      onMouseEnter={() => setHoveredStar({ rowId: row.id, index: idx })}
                      onClick={() => handleRowChange(row.id, opt.value)}
                      className={`
                        ios-option-tile w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60
                        ${isFilled ? 'ios-option-tile-active' : ''}
                      `}
                    >
                      <Star
                        size={21}
                        className={`transition-transform duration-150 ${
                          isFilled
                            ? 'fill-[#F2762B] text-[#F2762B] scale-110'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-200/60">
      {question.rows?.map((row: GridRow) => {
        const selectedOpt = question.options?.find((o) => o.value === value[row.id]);
        return (
          <div key={row.id} className="py-4 first:pt-1 last:pb-1">
            <div className="flex justify-between items-baseline gap-2 mb-2.5">
              <p className="font-semibold text-slate-900 text-sm">{row.label}</p>
              {selectedOpt && (
                <span className="text-xs font-semibold text-[#DC5F16] whitespace-nowrap">
                  {selectedOpt.label}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {question.options?.map((opt) => {
                const isSelected = value[row.id] === opt.value;
                return (
                  <button
                    type="button"
                    key={opt.value}
                    onClick={() => handleRowChange(row.id, opt.value)}
                    aria-pressed={isSelected}
                    className={`
                      min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60
                      ${isSelected ? 'ios-btn-primary text-white' : 'ios-option-tile text-slate-700'}
                    `}
                  >
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// --- Linear Scale ---
export const ScaleInput: React.FC<BaseProps> = ({ question, value, onChange, lang = 'id' }) => {
  const [hoverIdx, setHoverIdx] = useState<number>(-1);
  const isEn = lang === 'en';

  if (question.displayStyle === 'stars') {
    const selectedIndex = question.options?.findIndex((o) => o.value === value) ?? -1;
    const displayIndex = hoverIdx >= 0 ? hoverIdx : selectedIndex;
    const activeOption = displayIndex >= 0 ? question.options?.[displayIndex] : undefined;

    return (
      <div className="pt-1 space-y-2.5">
        <div
          className="flex items-center justify-center gap-2.5 sm:gap-3"
          onMouseLeave={() => setHoverIdx(-1)}
          role="radiogroup"
          aria-label={question.text}
        >
          {question.options?.map((opt, idx) => {
            const isFilled = idx <= displayIndex;
            const isSelected = value === opt.value;
            return (
              <button
                type="button"
                key={opt.value}
                role="radio"
                aria-checked={isSelected}
                aria-label={`${idx + 1} ${isEn ? 'stars' : 'bintang'} - ${opt.label}`}
                onMouseEnter={() => setHoverIdx(idx)}
                onClick={() => onChange(opt.value)}
                className={`
                  ios-option-tile w-11 h-11 sm:w-12 sm:h-12 min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60
                  ${isFilled ? 'ios-option-tile-active' : ''}
                `}
              >
                <Star
                  size={21}
                  className={`transition-transform duration-150 ${
                    isFilled ? 'fill-[#F2762B] text-[#F2762B] scale-110' : 'text-slate-300'
                  }`}
                />
              </button>
            );
          })}
        </div>
        <div className="text-xs font-medium text-slate-500 text-center">
          {activeOption ? (
            <span className="text-[#DC5F16] font-semibold tabular-nums">
              {displayIndex + 1}/{question.options?.length} · {activeOption.label}
            </span>
          ) : (
            <span>{question.minLabel || (isEn ? 'Select star rating' : 'Pilih rating bintang')}</span>
          )}
        </div>
      </div>
    );
  }

  const selectedIndex = question.options?.findIndex((o) => o.value === value) ?? -1;

  return (
    <div className="pt-1">
      <div className="flex justify-between text-xs text-slate-500 font-medium mb-2.5 px-0.5">
        <span>{question.minLabel || (isEn ? 'Low' : 'Rendah')}</span>
        <span>{question.maxLabel || (isEn ? 'High' : 'Tinggi')}</span>
      </div>
      <div
        className="grid grid-cols-11 gap-1 sm:gap-1.5"
        onMouseLeave={() => setHoverIdx(-1)}
        role="radiogroup"
        aria-label={question.text}
      >
        {question.options?.map((opt, idx) => {
          const isSelected = value === opt.value;
          const isInSelectedRange = selectedIndex >= 0 && idx <= selectedIndex;
          const isHoveredRange = hoverIdx >= 0 && idx <= hoverIdx && idx > selectedIndex;

          return (
            <button
              type="button"
              key={opt.value}
              role="radio"
              aria-checked={isSelected}
              onMouseEnter={() => setHoverIdx(idx)}
              onClick={() => onChange(opt.value)}
              className={`
                h-11 min-h-[44px] w-full px-0 rounded-xl border flex items-center justify-center text-xs sm:text-sm font-semibold tabular-nums whitespace-nowrap transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2762B]/60
                ${isSelected
                  ? 'bg-gradient-to-b from-[#FF934A] to-[#DC5F16] border-white/60 text-white shadow-md shadow-[#F2762B]/35 ring-2 ring-[#F2762B]/30'
                  : isInSelectedRange
                    ? 'bg-gradient-to-b from-[#FF9E5D]/90 to-[#F2762B]/90 border-white/45 text-white shadow-sm'
                    : isHoveredRange
                      ? 'bg-[#FFF1E6]/90 border-[#F2762B]/45 text-[#DC5F16]'
                      : 'ios-option-tile text-slate-700'}
              `}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
