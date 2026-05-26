import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { LogOut, Play, Headphones, Flag, ChevronLeft, ChevronRight, RotateCw, Bookmark, Send, MessageSquareText, ExternalLink, Check } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import { testQuestions, verseOptions } from "@/data/mockData";

export default function TestAttemptMobile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("a");
  const goBack = () => navigate(`/course/${id}`);

  return (
    <div className="page-surface bg-white" data-testid="test-attempt-screen">
      <DashboardHeader />
      <section className="bg-[#F7FBFC] border-b border-brand-gray-2 test-progress-mobile">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-full bg-brand-pink flex items-center justify-center shrink-0">
              <MessageSquareText size={18} strokeWidth={1.6} />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-display text-brand-dark truncate">Memorization</h1>
              <p className="text-xs text-brand-dark/55 truncate">Surah Al-Mulk (1–10)</p>
            </div>
          </div>
          <button data-testid="exit-test-btn" onClick={goBack} className="btn-pill ghost py-1.5 px-3 text-xs shrink-0"><LogOut size={12} /> Exit</button>
        </div>
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1"><span className="font-bold">4 of 10</span><span>40%</span></div>
          <div className="w-full bg-brand-gray-2 rounded-full h-1.5"><div className="bg-brand-green h-1.5 rounded-full" style={{ width: "40%" }} /></div>
        </div>
      </section>

      <main className="m-page w-full">
        <div className="bg-white rounded-[1.25em] border border-brand-gray-2 p-4 shadow-sm">
          <div className="flex flex-col gap-2 mb-4">
            <span className="bg-brand-pink/40 text-brand-dark px-3 py-1 rounded-full text-xs font-semibold w-fit">Question 4 of 10</span>
            <div className="flex items-center gap-2 text-brand-dark text-xs font-medium"><Headphones size={14} /> Listen and respond</div>
          </div>

          <div className="border border-brand-gray-2 rounded-xl p-4 bg-[#F7FBFC] mb-5">
            <div className="flex items-center gap-3 mb-3">
              <button className="h-11 w-11 rounded-full bg-brand-green flex items-center justify-center shrink-0"><Play size={18} strokeWidth={2} /></button>
              <div className="waveform-mobile-compact flex-1">
                {[...Array(40)].map((_, i) => (
                  <span key={i} style={{ height: `${8 + (i % 5) * 3}px` }} className={`w-[2px] rounded-full ${i < 16 ? "bg-brand-green" : "bg-brand-gray-2"}`} />
                ))}
              </div>
              <span className="text-[10px] text-brand-dark/50 shrink-0">0:00/0:32</span>
            </div>
            <p className="text-xs text-brand-dark/70 border-t border-brand-gray-2 pt-2">Surah Al-Mulk – Verse 4</p>
          </div>

          <h2 className="text-base font-display text-brand-dark mb-4 uppercase leading-snug">Write the next verse after the one you heard.</h2>
          <div className="space-y-3 mb-5">
            {verseOptions.map((o) => (
              <label key={o.id} data-testid={`verse-option-${o.id}`} className={`verse-option-mobile flex items-start gap-3 border-2 cursor-pointer ${selected === o.id ? "border-brand-green bg-brand-green/10" : "border-brand-gray-2"}`}>
                <input type="radio" checked={selected === o.id} onChange={() => setSelected(o.id)} name="verse_mcq" className="h-4 w-4 mt-1 accent-brand-green-deep shrink-0" />
                <span className="verse-text font-arabic text-brand-dark block w-full text-right" dir="rtl">{o.text}</span>
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-4 border-t border-brand-gray-2">
            <button className="btn-pill ghost py-2.5 text-sm w-full"><ChevronLeft size={14} /> Previous</button>
            <button className="btn-pill pink py-2.5 text-sm w-full">Next <ChevronRight size={14} /></button>
            <button data-testid="submit-test-btn" onClick={goBack} className="btn-pill green py-2.5 text-sm w-full font-semibold"><Send size={14} /> Submit</button>
          </div>
        </div>

        <details className="mt-4 bg-white rounded-xl border border-brand-gray-2 p-3" data-testid="test-sidebar">
          <summary className="text-sm font-bold text-brand-dark cursor-pointer">All questions</summary>
          <ol className="space-y-2 mt-3">
            {testQuestions.map((q) => (
              <li key={q.id} className="flex items-center gap-2 text-xs">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${q.status === "current" ? "bg-brand-green" : "bg-brand-gray-2"}`}>{q.id}</span>
                <span>Question {q.id} — {q.status === "answered" ? "Answered" : q.status === "current" ? "Current" : "Pending"}</span>
                {q.status === "answered" && <Check size={12} />}
              </li>
            ))}
          </ol>
        </details>
      </main>
    </div>
  );
}
