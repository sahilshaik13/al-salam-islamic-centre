import React from "react";
import { Play, Headphones } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { pickLocalized } from "@/lib/i18n";

export default function TestAssessmentQuestion({ session, compact = false }) {
  const { currentQuestion, currentQuestionId, totalCount, selected, optionClassName, selectOption } =
    session;
  const { t, lang } = useApp();

  if (!currentQuestion) return null;

  const showAudio = currentQuestion.type === "listen_mcq" && currentQuestion.audioLabel;
  const prompt = pickLocalized(currentQuestion, "prompt", lang);
  const audioLabel = pickLocalized(currentQuestion, "audioLabel", lang);

  return (
    <>
      <div className={`flex flex-wrap items-center gap-2 ${compact ? "mb-4" : "mb-8"}`}>
        <span
          className={`bg-brand-pink/40 text-brand-dark rounded-full font-semibold ${
            compact ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm"
          }`}
        >
          {t("questionOfTotal", {
            n: session.currentQuestionNumber || currentQuestionId,
            total: totalCount,
          })}
        </span>
        {showAudio && (
          <div
            className={`flex items-center gap-2 text-brand-dark font-medium ${
              compact ? "text-xs" : "text-sm"
            }`}
          >
            <Headphones size={compact ? 14 : 16} /> {t("listenRespond")}
          </div>
        )}
      </div>

      {showAudio && (
        <div
          className={`border border-brand-gray-2 bg-[#F7FBFC] mb-5 ${
            compact ? "rounded-xl p-4 mb-5" : "rounded-[1.875em] p-6 mb-10"
          }`}
        >
          <div className={`flex items-center gap-3 ${compact ? "" : "gap-5 mb-4"}`}>
            <button
              type="button"
              className={`rounded-full bg-brand-green flex items-center justify-center shrink-0 ${
                compact ? "h-11 w-11" : "h-14 w-14"
              }`}
            >
              <Play size={compact ? 18 : 20} strokeWidth={2} className={compact ? "" : "ms-0.5"} />
            </button>
            <div
              className={`flex items-center overflow-hidden gap-[2px] flex-1 ${
                compact ? "waveform-mobile-compact h-8" : "waveform-mobile h-10"
              }`}
            >
              {[...Array(compact ? 40 : 80)].map((_, i) => (
                <span
                  key={i}
                  style={{
                    height: compact
                      ? `${8 + (i % 5) * 3}px`
                      : `${Math.max(4, Math.round(Math.sin(i * 0.6) * 12 + 14))}px`,
                  }}
                  className={`${compact ? "w-[2px]" : "w-[3px]"} rounded-full ${
                    i < (compact ? 16 : 32) ? "bg-brand-green" : "bg-brand-gray-2"
                  }`}
                />
              ))}
            </div>
            <span
              className={`text-brand-dark/50 shrink-0 ${compact ? "text-[10px]" : "text-sm font-medium w-24 text-end"}`}
            >
              0:00 / 0:32
            </span>
          </div>
          <p
            className={`text-brand-dark/70 border-t border-brand-gray-2 pt-2 ${
              compact ? "text-xs" : "text-sm"
            }`}
          >
            {audioLabel}
          </p>
        </div>
      )}

      <h2
        className={`font-display text-brand-dark uppercase ${
          compact ? "text-base mb-4 leading-snug" : "text-2xl mb-6"
        }`}
      >
        {prompt}
      </h2>

      <div className={`space-y-3 ${compact ? "mb-5" : "space-y-4 mb-8"}`}>
        {currentQuestion.options.map((o) => (
          <label
            key={o.id}
            data-testid={`verse-option-${o.id}`}
            className={`flex items-start gap-3 border-2 cursor-pointer ${
              compact
                ? `verse-option-mobile ${optionClassName(o.id)}`
                : `items-center p-5 rounded-[1.875em] ${optionClassName(o.id)}`
            }`}
          >
            <input
              type="radio"
              checked={selected === o.id}
              onChange={() => selectOption(o.id)}
              name={`assessment_${currentQuestionId}`}
              className={`accent-brand-green-deep shrink-0 ${
                compact ? "h-4 w-4 mt-1" : "h-5 w-5"
              }`}
            />
            <span
              className={`block w-full ${
                o.text && /[\u0600-\u06FF]/.test(o.text)
                  ? "font-arabic text-right"
                  : ""
              } ${compact ? "verse-text text-brand-dark" : "ms-5 text-brand-dark text-base"}`}
              dir={/[\u0600-\u06FF]/.test(o.text) ? "rtl" : undefined}
            >
              {pickLocalized(o, "text", lang) || o.text}
            </span>
          </label>
        ))}
      </div>
    </>
  );
}
