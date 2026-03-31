/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Crown, BookOpen, Palette, Compass, Heart, HandHelping, Laugh, Trophy, AlertOctagon, Zap, Send, Loader2, Car, GraduationCap, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- CONFIGURATION ---
const BOT_TOKEN = "8260200134:AAFlf6xMu9DAYAKWDJVoLFczYRRzWVqijnY";
const CHAT_ID = "6789535208";

const ARCHETYPES = [
 { id: 'warrior', name: 'Warrior', icon: <Shield className="w-8 h-8" />, color: 'bg-red-500' },
 { id: 'leader', name: 'Leader', icon: <Crown className="w-8 h-8" />, color: 'bg-yellow-500' },
 { id: 'sage', name: 'Sage', icon: <BookOpen className="w-8 h-8" />, color: 'bg-blue-500' },
 { id: 'creator', name: 'Creator', icon: <Palette className="w-8 h-8" />, color: 'bg-purple-500' },
 { id: 'explorer', name: 'Explorer', icon: <Compass className="w-8 h-8" />, color: 'bg-green-500' },
 { id: 'lover', name: 'Lover', icon: <Heart className="w-8 h-8" />, color: 'bg-pink-500' },
 { id: 'caregiver', name: 'Caregiver', icon: <HandHelping className="w-8 h-8" />, color: 'bg-orange-500' },
 { id: 'jester', name: 'Jester', icon: <Laugh className="w-8 h-8" />, color: 'bg-indigo-500' },
];

const PASSAGE_1_QUESTIONS = [
  {
    id: "q20",
    text: "Question 20: Select the best fit for blank (20):",
    options: [
      { key: "A", text: "fully compatible with the dynamic and interdisciplinary skills demanded in the modern world" },
      { key: "B", text: "directly related to the traditional roles of memorization and examination performance" },
      { key: "C", text: "widely accepted by teachers who prefer standardized instruction over innovative practices" },
      { key: "D", text: "sufficiently supported by current infrastructure and administrative regulations" }
    ]
  },
  {
    id: "q21",
    text: "Question 21: Select the best fit for blank (21):",
    options: [
      { key: "A", text: "despite efforts to improve accessibility, there remains a digital divide that disadvantages some learners" },
      { key: "B", text: "although these methods promote creativity, they require skills not typically taught in early education" },
      { key: "C", text: "while wealthier students benefit from enrichment, others may struggle with unfamiliar methodologies" },
      { key: "D", text: "even though the curriculum has changed, the expectations of teachers and parents remain static" }
    ]
  },
  {
    id: "q22",
    text: "Question 22: Select the best fit for blank (22):",
    options: [
      { key: "A", text: "As a consequence of these shifting expectations" },
      { key: "B", text: "With the increasing popularity of virtual education" },
      { key: "C", text: "Because many educational reforms are poorly implemented" },
      { key: "D", text: "Although many teachers embrace innovation in the classroom" }
    ]
  },
  {
    id: "q23",
    text: "Question 23: Select the best fit for blank (23):",
    options: [
      { key: "A", text: "On the one hand, such systems promote equity and ensure consistent academic outcomes" },
      { key: "B", text: "Nevertheless, there is a growing consensus that test results cannot fully reflect student potential" },
      { key: "C", text: "While this debate continues, test scores remain the most visible measure of school effectiveness" },
      { key: "D", text: "On the other hand, some critics argue that tests standardize learning and inhibit original thought" }
    ]
  },
  {
    id: "q24",
    text: "Question 24: Select the best fit for blank (24):",
    options: [
      { key: "A", text: "Without broad participation and alignment of goals" },
      { key: "B", text: "Unless students are involved in shaping their learning experiences" },
      { key: "C", text: "When top-down policies ignore cultural and regional differences" },
      { key: "D", text: "If schools rely too heavily on external consultants and private funding" }
    ]
  },
  {
    id: "q25",
    text: "Question 25: Select the best fit for blank (25):",
    options: [
      { key: "A", text: "Consequently, it is essential to continuously update educational strategies and methodologies" },
      { key: "B", text: "Therefore, global organizations have increased funding for education in low-income countries" },
      { key: "C", text: "As a result, many teachers have chosen to leave the profession due to lack of flexibility" },
      { key: "D", text: "For this reason, assessments should be redesigned to reflect a broader set of competencies" }
    ]
  }
];
const PASSAGE_2_QUESTIONS = [
  {
    id: "q26",
    text: "Question 26. Where in paragraph 1 does the following sentence best fit? 'There is also a growing number of consumers installing home charging stations to support their EVs.'",
    options: [
      { key: "A", text: "[I]" },
      { key: "B", text: "[II]" },
      { key: "C", text: "[III]" },
      { key: "D", text: "[IV]" }
    ]
  },
  {
    id: "q27",
    text: "Question 27. The word 'range anxiety' in paragraph 1 most likely means:",
    options: [
      { key: "A", text: "fear of high vehicle prices" },
      { key: "B", text: "worry about running out of battery power" },
      { key: "C", text: "concern about driving speed limits" },
      { key: "D", text: "fear of electric vehicle accidents" }
    ]
  },
  {
    id: "q28",
    text: "Question 28. The word 'pilot programs' in paragraph 2 is OPPOSITE in meaning to:",
    options: [
      { key: "A", text: "large-scale implementation" },
      { key: "B", text: "small-scale testing" },
      { key: "C", text: "government incentives" },
      { key: "D", text: "advanced research" }
    ]
  },
  {
    id: "q29",
    text: "Question 29. The word 'these' in paragraph 2 refers to:",
    options: [
      { key: "A", text: "electric vehicles" },
      { key: "B", text: "charging stations" },
      { key: "C", text: "challenges to EV adoption" },
      { key: "D", text: "environmental concerns" }
    ]
  },
  {
    id: "q30",
    text: "Question 30. Which of the following is NOT mentioned as a benefit of electric vehicles?",
    options: [
      { key: "A", text: "Reduced emissions compared to fossil-fuel cars" },
      { key: "B", text: "Increased affordability due to battery advances" },
      { key: "C", text: "Elimination of the need for charging infrastructure" },
      { key: "D", text: "Government incentives encouraging adoption" }
    ]
  },
  {
    id: "q31",
    text: "Question 31. Which of the following best summarizes paragraph 2?",
    options: [
      { key: "A", text: "Despite EV popularity, infrastructure and environmental challenges remain." },
      { key: "B", text: "Electric vehicles have no environmental impact." },
      { key: "C", text: "The transition to EVs is complete in urban and rural areas." },
      { key: "D", text: "Battery recycling is the only challenge faced by EV manufacturers." }
    ]
  },
  {
    id: "q32",
    text: "Question 32. Which of the following is TRUE according to the passage?",
    options: [
      { key: "A", text: "Charging infrastructure expansion is unnecessary for EV adoption." },
      { key: "B", text: "EV battery production relies on certain minerals raising ethical issues." },
      { key: "C", text: "Governments discourage the use of electric vehicles." },
      { key: "D", text: "Pilot programs are a thing of the past in EV development." }
    ]
  },
  {
    id: "q33",
    text: "Question 33. Which of the following best paraphrases the underlined sentence in paragraph 1?",
    options: [
      { key: "A", text: "Improvements in battery technology are making EVs cheaper and more practical." },
      { key: "B", text: "Charging infrastructure is irrelevant to EV success." },
      { key: "C", text: "Research and development do not focus on vehicle performance." },
      { key: "D", text: "Governments are not involved in encouraging EV use." }
    ]
  },
  {
    id: "q34",
    text: "Question 34. Which of the following can be inferred about the future of electric vehicles?",
    options: [
      { key: "A", text: "Technological and infrastructure advancements will likely continue." },
      { key: "B", text: "EVs will be abandoned due to unresolved challenges." },
      { key: "C", text: "Fossil fuel-powered cars will remain the only option." },
      { key: "D", text: "Consumer interest in EVs will decline soon." }
    ]
  },
  {
    id: "q35",
    text: "Question 35. What is the main idea of the final paragraph?",
    options: [
      { key: "A", text: "To outline ongoing challenges and efforts to promote EV adoption." },
      { key: "B", text: "To explain why electric vehicles are no longer produced." },
      { key: "C", text: "To describe the history of fossil-fuel vehicles." },
      { key: "D", text: "To discourage investment in EV technology." }
    ]
  }
];

const READING_PASSAGE_1 = {
  title: "EDUCATION SYSTEMS",
  content: "In recent years, education systems around the world have come under increasing pressure to adapt to the rapid changes brought about by technology and globalization. Educators and policymakers alike are reevaluating traditional classroom structures, as the demands of the 21st-century workforce require more than just memorization and basic literacy. Today's learners are expected to demonstrate creativity, critical thinking, and the ability to collaborate across diverse settings—skills that are not always (20) …….. by conventional academic models.\n\nTo address this gap, many schools have begun to integrate project-based learning, interdisciplinary curricula, and digital platforms into their programs. These approaches are designed to foster engagement and help students apply knowledge in meaningful ways. However, such innovations also raise important questions about assessment and equity. For instance, (21) ………, students from underprivileged backgrounds may face additional challenges when adapting to unfamiliar learning environments.\n\nMoreover, as classrooms become increasingly reliant on technology, the role of the teacher is evolving. Rather than serving as the sole source of knowledge, educators are now expected to act as facilitators and guides, helping students navigate complex sources of information. (22) ………., many teachers report feeling overwhelmed or inadequately trained to handle these new responsibilities. Without proper support and resources, even the most well-intentioned reforms may fail to achieve their intended outcomes.\n\nAnother concern is the growing emphasis on standardized testing, which some argue limits creativity and imposes a narrow definition of academic success. (23) ……… others believe such tests provide a necessary benchmark for measuring educational progress and holding schools accountable. Striking the right balance between innovation and accountability remains one of the greatest challenges facing modern education systems.\n\nUltimately, successful reform requires input from all stakeholders—teachers, students, parents, and policymakers. (24) ________, long-term improvements are unlikely to occur if initiatives are introduced without sufficient consultation or community support. Change must be both strategic and inclusive, recognizing the complex realities faced by different schools and regions.\n\nIn this evolving landscape, one thing remains clear: education must be flexible and forward-thinking to remain relevant. (25) ________, systems that continue to rely solely on outdated practices risk failing the very students they are meant to serve."
};

const READING_PASSAGE_2 = {
  title: "THE RISE OF ELECTRIC VEHICLES (EVs)",
  content: "The global transportation sector is undergoing a significant transformation due to the rise of electric vehicles (EVs). As governments worldwide implement stricter emission regulations and consumers become more environmentally conscious, the demand for EVs has surged dramatically. [I] Firstly, this shift is fueled by advances in battery technology, making EVs more affordable and practical for everyday use. [II] Secondly, the expansion of charging infrastructure is crucial, enabling drivers to recharge conveniently and reducing range anxiety. [III] To address these changes, manufacturers are investing heavily in research and development to improve vehicle range, reduce charging times, and enhance overall performance. [IV] Governments are also offering incentives such as tax credits and rebates to encourage EV adoption and accelerate the transition from fossil fuel-powered cars.\n\nDespite their growing popularity, several challenges remain. Many rural and remote areas still lack sufficient charging stations, hindering EV uptake. Battery disposal and recycling pose environmental concerns that need urgent solutions. Moreover, the production of EV batteries relies heavily on certain minerals, raising ethical and supply chain issues. However, ongoing innovations and international cooperation aim to overcome these hurdles. Pilot programs testing new technologies and infrastructure improvements are underway in many countries, signaling a promising future for electric mobility."
};

const ANSWERS = {
  q20: "A", q21: "C", q22: "A", q23: "D", q24: "A", q25: "A",
  q26: "C", q27: "B", q28: "A", q29: "C", q30: "C", q31: "A", q32: "B", q33: "A", q34: "A", q35: "A",
  w1: "colourful", w2: "back", w3: "shield", w4: "deliberately", w5: "chance", w6: "body", w7: "employers", w8: "tattoos", w9: "dyed", w10: "generations",
  f1: "composers", f2: "expected", f3: "completely", f4: "musicians", f5: "exactly"
};

type AppState = 'WELCOME' | 'READING' | 'WRITING' | 'COMPLETION';

export default function App() {
  const [state, setState] = useState<AppState>('WELCOME');
  const [readingPart, setReadingPart] = useState(1);
  const [name, setName] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState<any>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && (state === 'READING' || state === 'WRITING')) {
        alert("SECURITY BREACH: Kỷ luật 1A bị vi phạm! Quay về màn hình xuất phát.");
        setState('WELCOME');
        setUserAnswers({});
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [state]);

  const handleStart = async () => {
    if (!name.trim() || !selectedArchetype) {
      alert("Chiến binh cần danh tính và Archetype để xuất quân!");
      return;
    }
    try {
      if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      setState('READING');
    } catch (err) { setState('READING'); }
  };

  const handleAnswerChange = (id: string, val: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: val }));
  };

  const calculateFinalScore = () => {
    let score = 0;
    Object.keys(ANSWERS).forEach(key => {
      const u = (userAnswers[key] || "").trim().toLowerCase();
      const a = (ANSWERS[key] as string).toLowerCase();
      if (u === a) score++;
    });
    return score;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const score = calculateFinalScore();
    setFinalScore(score);

    const message = `📊 BÁO CÁO KẾT QUẢ ĐỀ TỔNG HỢP\n👤 Học viên: ${name}\n🎭 Archetype: ${selectedArchetype.name}\n✅ ĐIỂM SỐ: ${score}/31\n📈 Tỷ lệ: ${((score/31)*100).toFixed(1)}%`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
      });
      setState('COMPLETION');
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } catch (err) { console.error(err); }
    finally { setIsSubmitting(false); }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {state === 'WELCOME' && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center min-h-screen p-6 max-w-4xl mx-auto">
            <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl text-center backdrop-blur-md w-full">
              <AlertOctagon className="w-16 h-16 text-red-500 mx-auto mb-6 animate-pulse" />
              <h1 className="text-4xl font-black tracking-tighter mb-2 uppercase italic text-white leading-none">Honor Class <span className="text-emerald-500">1A</span></h1>
              <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs mb-10">BATTLEGROUND: EDUCATION & MOBILITY</p>

              <div className="max-w-md mx-auto space-y-8 text-left">
                <div>
                  <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Warrior ID</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nhập tên của em..." className="w-full bg-black border border-zinc-800 rounded-2xl px-6 py-4 mt-2 focus:border-emerald-500 outline-none transition-all font-bold text-emerald-400" />
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  {ARCHETYPES.map(a => (
                    <button key={a.id} onClick={() => setSelectedArchetype(a)} className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-center ${selectedArchetype?.id === a.id ? 'border-emerald-500 bg-emerald-500/10' : 'border-zinc-800'}`}>
                      {a.icon}
                    </button>
                  ))}
                </div>

                <button onClick={handleStart} className="w-full bg-emerald-600 hover:bg-emerald-500 py-5 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-900/20">Initialize Mission</button>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'READING' && (
          <motion.div key="reading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto px-6 py-12">
            <div className="sticky top-4 z-50 bg-[#111111]/80 backdrop-blur-xl p-5 rounded-3xl border border-white/5 flex justify-between items-center mb-10 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-black font-black ${selectedArchetype?.color || 'bg-emerald-500'}`}>{selectedArchetype?.icon}</div>
                <div>
                  <h2 className="text-lg font-black uppercase leading-none">{name}</h2>
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Phase 1: Reading Intel — Part {readingPart}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 bg-black/40 p-1 rounded-2xl border border-white/5">
                <button onClick={() => setReadingPart(1)} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${readingPart === 1 ? 'bg-emerald-500 text-black' : 'text-zinc-500 hover:text-zinc-300'}`}>Part I</button>
                <button onClick={() => setReadingPart(2)} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${readingPart === 2 ? 'bg-emerald-500 text-black' : 'text-zinc-500 hover:text-zinc-300'}`}>Part II</button>
              </div>

              <button onClick={() => setState('WRITING')} className="bg-zinc-800 hover:bg-zinc-700 px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest transition-all">Next Phase (Writing)</button>
            </div>

            <div className="mb-12">
              <div className="flex justify-between text-[10px] font-black uppercase text-zinc-500 mb-2 tracking-widest">
                <span>Mission Progress</span>
                <span>{Math.round((Object.keys(userAnswers).filter(k => k.startsWith('q')).length / 16) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                <motion.div initial={{ width: 0 }} animate={{ width: `${(Object.keys(userAnswers).filter(k => k.startsWith('q')).length / 16) * 100}%` }} className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {readingPart === 1 ? (
                <motion.div key="part1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className="bg-[#111111] p-10 rounded-[2.5rem] border border-white/5 lg:sticky lg:top-32">
                    <div className="flex items-center gap-3 mb-6"><GraduationCap className="text-emerald-500" /><h3 className="text-xl font-black uppercase tracking-widest text-emerald-500">{READING_PASSAGE_1.title}</h3></div>
                    <p className="text-zinc-400 leading-relaxed text-lg font-serif whitespace-pre-wrap">{READING_PASSAGE_1.content}</p>
                  </div>
                  <div className="space-y-8">
                    <h4 className="text-xs font-black uppercase text-zinc-500 tracking-[0.3em] mb-4">Reading Quiz (20-25)</h4>
                    {PASSAGE_1_QUESTIONS.map((q) => (
                      <div key={q.id} className="bg-[#111111] p-8 rounded-[2rem] border border-white/5 shadow-xl space-y-6">
                        <p className="text-sm font-bold text-zinc-200 leading-relaxed">{q.text}</p>
                        <div className="space-y-3">
                          {q.options.map(opt => (
                            <button key={opt.key} onClick={() => handleAnswerChange(q.id, opt.key)} className={`w-full text-left p-4 rounded-xl text-xs transition-all border flex gap-4 items-center ${userAnswers[q.id] === opt.key ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg' : 'bg-black/40 border-white/5 text-zinc-500 hover:border-emerald-500/50'}`}>
                              <span className="font-black text-emerald-500">{opt.key}.</span>
                              <span>{opt.text}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button onClick={() => setReadingPart(2)} className="w-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 py-6 rounded-2xl font-black uppercase tracking-widest text-emerald-500 transition-all">Proceed to Part II</button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="part2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className="bg-[#111111] p-10 rounded-[2.5rem] border border-white/5 lg:sticky lg:top-32">
                    <div className="flex items-center gap-3 mb-6"><Car className="text-blue-500" /><h3 className="text-xl font-black uppercase tracking-widest text-blue-500">{READING_PASSAGE_2.title}</h3></div>
                    <p className="text-zinc-400 leading-relaxed text-lg font-serif whitespace-pre-wrap">{READING_PASSAGE_2.content}</p>
                  </div>
                  <div className="space-y-8">
                    <h4 className="text-xs font-black uppercase text-zinc-500 tracking-[0.3em] mb-4">Reading Quiz (26-35)</h4>
                    {PASSAGE_2_QUESTIONS.map((q) => (
                      <div key={q.id} className="bg-[#111111] p-8 rounded-[2rem] border border-white/5 shadow-xl space-y-6">
                        <p className="text-sm font-bold text-zinc-200 leading-relaxed">{q.text}</p>
                        <div className="space-y-3">
                          {q.options.map(opt => (
                            <button key={opt.key} onClick={() => handleAnswerChange(q.id, opt.key)} className={`w-full text-left p-4 rounded-xl text-xs transition-all border flex gap-4 items-center ${userAnswers[q.id] === opt.key ? 'bg-blue-600 border-blue-400 text-white shadow-lg' : 'bg-black/40 border-white/5 text-zinc-500 hover:border-blue-500/50'}`}>
                              <span className="font-black text-blue-500">{opt.key}.</span>
                              <span>{opt.text}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button onClick={() => setState('WRITING')} className="w-full bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 py-6 rounded-2xl font-black uppercase tracking-widest text-blue-500 transition-all">Proceed to Writing Phase</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {state === 'WRITING' && (
          <motion.div key="writing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto px-6 py-12">
            <div className="sticky top-4 z-50 bg-[#111111]/80 backdrop-blur-xl p-5 rounded-3xl border border-white/5 flex justify-between items-center mb-10 shadow-2xl">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white">{selectedArchetype?.icon}</div>
                <div><h2 className="text-lg font-black uppercase leading-none">{name}</h2><p className="text-[10px] text-blue-500 font-bold uppercase">Phase 2: Writing & Grammar</p></div>
              </div>
              <button onClick={handleSubmit} disabled={isSubmitting} className="bg-emerald-600 hover:bg-emerald-500 px-8 py-3 rounded-2xl font-black uppercase text-xs tracking-widest transition-all flex items-center gap-2">
                {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <><Send size={14}/> Submit Final Report</>}
              </button>
            </div>

            <div className="space-y-16">
              <section className="bg-[#111111] p-10 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xl font-black uppercase text-blue-500 mb-6 flex items-center gap-2"><Zap size={18}/> I. Word Bank Cloze</h3>
                <div className="bg-black/50 p-4 rounded-2xl mb-8 flex flex-wrap gap-2">
                  {["deliberately", "shield", "generations", "tattoos", "back", "dyed", "colourful", "chance", "body", "employers"].map(w => (
                    <span key={w} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-500">{w}</span>
                  ))}
                </div>
                <div className="text-zinc-400 text-lg leading-loose font-serif">
                  Amanda recently had a (1) <input onChange={e => handleAnswerChange('w1', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> butterfly tattooed on her wrist. Brad had the names of his two daughters tattooed on his neck under his hair. His friend Doug had his (2) <input onChange={e => handleAnswerChange('w2', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> decorated with a large tattoo of a (3) <input onChange={e => handleAnswerChange('w3', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" />. For the people themselves, these examples of body art are meaningful and important. Nevertheless, they (4) <input onChange={e => handleAnswerChange('w4', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> had them done in places that can easily be hidden. Why? Because they want to give themselves the best possible (5) <input onChange={e => handleAnswerChange('w5', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> of getting a job, and many employers have a negative attitude towards tattoos and other forms of (6) <input onChange={e => handleAnswerChange('w6', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> art. That is because many (7) <input onChange={e => handleAnswerChange('w7', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> do not think that decorating yourself with (8) <input onChange={e => handleAnswerChange('w8', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> is acceptable. But when these employers were young themselves, back in the 1980s, they probably had their hair (9) <input onChange={e => handleAnswerChange('w9', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> a bright colour to shock their parents! Fashions change, but younger (10) <input onChange={e => handleAnswerChange('w10', e.target.value)} className="bg-transparent border-b border-zinc-700 w-32 outline-none text-blue-400 font-bold px-2" /> always have the desire to be different.
                </div>
              </section>

              <section className="bg-[#111111] p-10 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xl font-black uppercase text-purple-500 mb-10 flex items-center gap-2"><Cpu size={18}/> II. Word Formation</h3>
                <div className="space-y-8">
                  {[
                    { id: 'f1', text: "Most ... want their music to contain something different.", bracket: "compose" },
                    { id: 'f2', text: "He went inside a special soundproof room and ... to hear nothing.", bracket: "expect" },
                    { id: 'f3', text: "Cage realised that nowhere is ... silent - you can always hear something.", bracket: "complete" },
                    { id: 'f4', text: "They're both great ... I especially like Ed Sheeran's songwriting style.", bracket: "music" },
                    { id: 'f5', text: "Nobody knows ... when to he came into being.", bracket: "exact" },
                  ].map((f, i) => (
                    <div key={f.id} className="flex flex-col md:flex-row md:items-center gap-4">
                      <span className="text-zinc-600 font-black">{i+1}.</span>
                      <p className="flex-1 text-zinc-300 font-medium">{f.text} <span className="text-zinc-600 italic">({f.bracket})</span></p>
                      <input onChange={e => handleAnswerChange(f.id, e.target.value)} className="bg-black border border-zinc-800 rounded-xl px-4 py-2 w-full md:w-48 text-purple-400 font-bold focus:border-purple-500 outline-none transition-all shadow-inner" placeholder="..." />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        )}

        {state === 'COMPLETION' && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
             <Trophy size={80} className="text-yellow-500 mb-6 drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]" />
             <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter">Nhiệm vụ Hoàn tất</h2>
             <p className="text-zinc-500 mb-10 max-w-md mx-auto text-lg italic tracking-tight italic">Chiến báo đã được đồng bộ về trụ sở HQ của Thầy Trường.</p>
             
             <div className="bg-[#111111] border-4 border-emerald-500/30 rounded-[2.5rem] p-10 mb-12 w-full max-w-xl shadow-2xl">
                <div className="text-9xl font-black text-emerald-500 mb-2">{finalScore}<span className="text-zinc-700 text-4xl">/31</span></div>
                <div className="text-xs text-zinc-500 uppercase font-black tracking-[0.3em] border-t border-white/5 pt-6">Accuracy Intel Rating</div>
             </div>

             <button onClick={() => { if(document.fullscreenElement) document.exitFullscreen(); setState('WELCOME'); setUserAnswers({}); setReadingPart(1); }} className="text-zinc-500 hover:text-white font-bold uppercase tracking-widest underline underline-offset-8 transition-all hover:scale-110">Return to Headquarters</button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
