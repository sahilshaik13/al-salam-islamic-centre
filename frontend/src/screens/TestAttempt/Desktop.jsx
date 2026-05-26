import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { LogOut, Play, Headphones, Flag, ChevronLeft, ChevronRight, RotateCw, Bookmark, Send, MessageSquareText, ExternalLink, Check } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import { testQuestions, verseOptions } from "@/data/mockData";

export default function TestAttemptDesktop() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("a");
  const goBack = () => navigate(`/course/${id}`);

  return (
    <div className="page-surface min-h-screen flex flex-col bg-white" data-testid="test-attempt-screen">
      <DashboardHeader />
      <section className="bg-[#F7FBFC] border-b border-brand-gray-2">
        <div className="max-w-[1440px] mx-auto px-10 py-7 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-brand-pink flex items-center justify-center text-brand-dark border border-white shadow-sm shrink-0">
              <MessageSquareText size={22} strokeWidth={1.6} />
            </div>
            <div>
              <h1 className="text-4xl font-display text-brand-dark mb-1">Memorization Submission</h1>
              <p className="text-brand-dark/55 font-medium">Surah Al-Mulk (1–10)</p>
            </div>
          </div>
          <button data-testid="exit-test-btn" onClick={goBack} className="btn-pill ghost py-2 px-5 text-sm"><LogOut size={14} className="opacity-60" /> Exit test</button>
        </div>
      </section>
      <main className="flex-grow max-w-[1440px] w-full mx-auto p-8 grid grid-cols-12 gap-7 items-start">
        <aside className="col-span-3 bg-white rounded-[1.5em] border border-brand-gray-2 p-6 shadow-sm sticky top-24" data-testid="test-sidebar">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-brand-dark">Test progress</h3>
            <span className="text-xs text-brand-dark/60">4 of 10 answered</span>
          </div>
          <div className="w-full bg-brand-gray-2 rounded-full h-2 mb-1 overflow-hidden"><div className="bg-brand-green h-2 rounded-full" style={{ width: "40%" }} /></div>
          <p className="text-xs text-brand-dark/55 text-end mb-5">40%</p>
          <ol className="space-y-3 relative">
            <div className="absolute start-3 top-3 bottom-3 w-px bg-brand-gray-2 -z-0" />
            {testQuestions.map((q) => {
              const isCurrent = q.status === "current";
              const isAnswered = q.status === "answered";
              return (
                <li key={q.id} className="flex items-center gap-3 relative z-10">
                  <span className={`w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center border-2 ${isCurrent ? "bg-brand-green border-brand-green" : isAnswered ? "bg-brand-green/40 border-brand-green" : "bg-white border-brand-gray-2 text-brand-dark/50"}`}>{q.id}</span>
                  <div className={`flex-1 ${isCurrent ? "bg-brand-green/20 rounded-xl py-2 px-3 -ms-3 ps-6" : ""}`}>
                    <p className={`text-sm font-medium ${isCurrent ? "text-brand-dark" : "text-brand-dark/75"}`}>Question {q.id}</p>
                    <p className="text-xs text-brand-dark/50">{isAnswered ? "Answered" : isCurrent ? "Current" : "Not answered"}</p>
                  </div>
                  {isAnswered && <Check size={14} strokeWidth={2.2} className="text-brand-dark/60" />}
                </li>
              );
            })}
          </ol>
        </aside>
        <div className="col-span-9 bg-white rounded-[1.875em] border border-brand-gray-2 p-10 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <span className="bg-brand-pink/40 text-brand-dark px-4 py-1.5 rounded-full text-sm font-semibold">Question 4 of 10</span>
              <div className="flex items-center gap-2 text-brand-dark font-medium text-sm"><Headphones size={16} /> Listen and respond</div>
            </div>
            <button className="flex items-center gap-2 text-brand-dark/60 font-medium text-sm"><Flag size={15} /> Flag question</button>
          </div>
          <div className="border border-brand-gray-2 rounded-[1.875em] p-6 bg-[#F7FBFC] mb-10">
            <div className="flex items-center gap-5 mb-4">
              <button className="h-14 w-14 rounded-full bg-brand-green flex items-center justify-center shrink-0"><Play size={20} strokeWidth={2} className="ms-0.5" /></button>
              <div className="waveform-mobile flex-grow flex items-center h-10 overflow-hidden gap-[2px]">
                {[...Array(80)].map((_, i) => (
                  <span key={i} style={{ height: `${Math.max(4, Math.round(Math.sin(i * 0.6) * 12 + 14))}px` }} className={`w-[3px] rounded-full ${i < 32 ? "bg-brand-green" : "bg-brand-gray-2"}`} />
                ))}
              </div>
              <div className="text-sm font-medium text-brand-dark/50 shrink-0 w-24 text-end">00:00 / 00:32</div>
            </div>
          </div>
          <h2 className="text-2xl font-display text-brand-dark mb-6 uppercase">Write the next verse after the one you heard.</h2>
          <div className="space-y-4 mb-8">
            {verseOptions.map((o) => (
              <label key={o.id} data-testid={`verse-option-${o.id}`} className={`flex items-center p-5 border-2 rounded-[1.875em] cursor-pointer ${selected === o.id ? "border-brand-green bg-brand-green/10" : "border-brand-gray-2 hover:border-brand-blue"}`}>
                <input type="radio" checked={selected === o.id} onChange={() => setSelected(o.id)} name="verse_mcq" className="h-5 w-5 accent-brand-green-deep" />
                <span className="ms-5 font-arabic text-xl text-brand-dark block w-full text-right" dir="rtl">{o.text}</span>
              </label>
            ))}
          </div>
          <div className="mt-6 pt-8 border-t border-brand-gray-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-3 flex-wrap">
              <button className="btn-pill ghost py-2.5 px-5 text-sm"><ChevronLeft size={14} /> Previous question</button>
              <button className="btn-pill ghost py-2.5 px-5 text-sm"><RotateCw size={14} /> Clear answer</button>
            </div>
            <div className="flex gap-3 flex-wrap">
              <button className="btn-pill pink py-2.5 px-6 text-sm">Next question <ChevronRight size={14} /></button>
              <button data-testid="submit-test-btn" onClick={goBack} className="btn-pill green py-2.5 px-8 text-sm font-semibold"><Send size={14} /> Submit</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
