import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BarChart3, BookOpen, CheckCircle2, ClipboardList, Download, ShieldCheck, Target, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const AMAZON_BOOK_URL = "https://www.amazon.com/";

const scale = [
  { label: "Strongly Disagree", value: 1 },
  { label: "Disagree", value: 2 },
  { label: "Neutral", value: 3 },
  { label: "Agree", value: 4 },
  { label: "Strongly Agree", value: 5 },
];

const categories = [
  { name: "Leadership Credibility", icon: ShieldCheck, description: "Trust, reliability, informal influence, consistency, and ownership before or beyond formal authority." },
  { name: "Operational Awareness", icon: BarChart3, description: "Recognition of workflow pressure, staffing risk, throughput barriers, and systems impact." },
  { name: "Accountability", icon: ClipboardList, description: "Ability to set expectations, address performance, delegate, and maintain standards consistently." },
  { name: "Communication", icon: Users, description: "Clear messaging across frontline staff, peers, physicians, and executive leaders." },
  { name: "Strategic Readiness", icon: Target, description: "Long-term systems thinking, leadership development, and operational sustainability." },
];

const questions = [
  { id: 1, text: "Team members regularly come to me for guidance even when I am not officially in charge.", categories: ["Leadership Credibility"] },
  { id: 2, text: "I stay calm and focused during operational pressure or unexpected problems.", categories: ["Operational Awareness"] },
  { id: 3, text: "I am comfortable making decisions even when I do not have all the information.", categories: ["Strategic Readiness"] },
  { id: 4, text: "I naturally notice workflow inefficiencies and operational bottlenecks.", categories: ["Operational Awareness"] },
  { id: 5, text: "I hold people accountable even when the conversation may be uncomfortable.", categories: ["Accountability"] },
  { id: 6, text: "I prioritize long-term operational improvement over temporary quick fixes.", categories: ["Strategic Readiness"] },
  { id: 7, text: "I communicate differently depending on whether I am speaking to executives, peers, physicians, or frontline staff.", categories: ["Communication"] },
  { id: 8, text: "I tend to take ownership of problems instead of waiting for direction.", categories: ["Leadership Credibility"] },
  { id: 9, text: "I can separate emotion from operational decision-making.", categories: ["Communication"] },
  { id: 10, text: "I am respected for consistency, not just technical skill.", categories: ["Leadership Credibility"] },
  { id: 11, text: "I proactively identify staffing, throughput, or workflow risks before they escalate.", categories: ["Operational Awareness"] },
  { id: 12, text: "I can lead former peers without avoiding accountability.", categories: ["Accountability"] },
  { id: 13, text: "I understand how operational decisions affect patient experience, finances, staffing, and department performance.", categories: ["Operational Awareness"] },
  { id: 14, text: "I delegate effectively instead of trying to personally solve everything.", categories: ["Accountability"] },
  { id: 15, text: "I can maintain standards without becoming controlling or micromanaging.", categories: ["Accountability", "Communication"] },
  { id: 16, text: "I actively invest in developing future leaders around me.", categories: ["Leadership Credibility", "Communication", "Strategic Readiness"] },
];

const resultProfiles = [
  {
    name: "Emerging Operator",
    range: "20%–49%",
    banner: "Building Leadership Foundations",
    statement: "You are beginning the shift from being technically strong to becoming operationally responsible.",
    interpretation: "You likely have strong technical skills, a solid work ethic, and growing leadership potential, but leadership situations involving accountability, delegation, or decision-making under pressure may still feel uncomfortable. Your next step is to move from doing the work well to understanding how leadership influences the entire operation.",
    strengths: ["Strong technical foundation", "Dependability and work ethic", "Willingness to help", "Early leadership potential"],
    blindSpots: ["Waiting for permission", "Avoiding difficult conversations", "Over-relying on technical expertise", "Taking ownership without building authority"],
    focus: ["Build credibility before authority", "Practice accountability conversations", "Develop comfort leading peers", "Study daily operations beyond your assigned task"],
    modules: ["Module 1: Leadership Starts Before the Title", "Module 2: Transitioning From Peer to Leader"],
    action: "Identify one area where others already come to you for help. Begin treating that responsibility with the same discipline you would if it were officially assigned to you.",
  },
  {
    name: "Reliable Coordinator",
    range: "50%–69%",
    banner: "Stabilizing Operations",
    statement: "You are becoming the person others rely on to keep the operation moving.",
    interpretation: "You likely have influence beyond your job description. Leaders may come to you for updates, clarification, or help stabilizing daily workflow. Your next level is converting reliability into leadership authority by building systems, accountability, and sustainable delegation.",
    strengths: ["Organization and follow-through", "Team influence", "Operational dependability", "Strong daily communication"],
    blindSpots: ["Over-functioning for others", "Solving problems instead of building systems", "Difficulty delegating", "Avoiding escalation until issues grow"],
    focus: ["Build repeatable operational processes", "Strengthen delegation", "Reinforce standards consistently", "Move from task execution to workflow ownership"],
    modules: ["Module 2: Transitioning From Peer to Leader", "Module 3: Operational Awareness and Throughput Thinking", "Module 4: Accountability, Standards, and Team Culture"],
    action: "Choose one recurring operational problem and stop solving it as a one-time issue. Build a repeatable process around it.",
  },
  {
    name: "Operational Leader",
    range: "70%–87%",
    banner: "Driving Operational Performance",
    statement: "You understand that leadership is about people, process, pressure, and performance working together.",
    interpretation: "You are likely already functioning as a leader in practice. You understand how staffing, throughput, communication, accountability, patient experience, and financial performance connect. Your next stage is expanding your influence beyond daily execution into mentoring, executive communication, and long-term systems development.",
    strengths: ["Operational awareness", "Decision-making under pressure", "Accountability and standards", "Credibility with staff and leadership"],
    blindSpots: ["Becoming the operational bottleneck", "Carrying too much personally", "Limited succession planning", "Not always translating insight into executive-level language"],
    focus: ["Develop other leaders", "Create scalable systems", "Strengthen executive communication", "Protect against leadership fatigue"],
    modules: ["Module 3: Operational Awareness and Throughput Thinking", "Module 4: Accountability, Standards, and Team Culture", "Module 5: Communication That Drives Operations"],
    action: "Identify one area where the team depends too heavily on you. Create a checklist, ownership model, or escalation path that allows others to execute without waiting for you.",
  },
  {
    name: "Strategic Builder",
    range: "88%–100%",
    banner: "Building Systems and Future Leaders",
    statement: "You are leading beyond the daily operation and thinking in systems, culture, and long-term capacity.",
    interpretation: "You likely see leadership at a broader level than most emerging leaders. You understand that sustainable departments are built through systems, standards, communication, accountability, and leadership development. Your challenge is scaling your leadership without becoming the bottleneck.",
    strengths: ["Strategic operational thinking", "Systems awareness", "Executive presence", "Leadership development focus"],
    blindSpots: ["Overextension", "Holding too much decision authority", "Limited succession depth", "Assuming others see the operation the way you do"],
    focus: ["Build leadership pipelines", "Delegate authority, not only tasks", "Scale communication systems", "Develop strategic influence beyond your direct team"],
    modules: ["Module 5: Communication That Drives Operations", "Module 6: Developing Your Leadership Identity", "Bonus Module: Staffing, Change, and Operational Strategy"],
    action: "Choose one person you can intentionally develop over the next 90 days. Give them responsibility, coaching, and visibility instead of only giving them tasks.",
  },
];

function getResultProfile(percent) {
  if (percent >= 88) return resultProfiles[3];
  if (percent >= 70) return resultProfiles[2];
  if (percent >= 50) return resultProfiles[1];
  return resultProfiles[0];
}

function getCategoryInterpretation(percent) {
  if (percent >= 88) return "Advanced strength";
  if (percent >= 70) return "Strong capability";
  if (percent >= 50) return "Developing capability";
  return "Foundational focus";
}

function createReportText({ lead, results }) {
  const { rawScore, overallPercent, profile, categoryScores } = results;
  return `Operational Leadership Readiness Report\n\nName: ${lead.name || "Assessment Participant"}\nEmail: ${lead.email || "Not provided"}\n\nOverall Score: ${rawScore}/80\nLeadership Readiness: ${overallPercent}%\nResult Type: ${profile.name}\nTheme: ${profile.banner}\n\nSummary\n${profile.interpretation}\n\nCategory Scores\n${categoryScores.map((c) => `${c.name}: ${c.percent}% — ${getCategoryInterpretation(c.percent)}`).join("\n")}\n\nCore Strengths\n${profile.strengths.map((s) => `- ${s}`).join("\n")}\n\nLikely Blind Spots\n${profile.blindSpots.map((s) => `- ${s}`).join("\n")}\n\nRecommended Focus\n${profile.focus.map((s) => `- ${s}`).join("\n")}\n\nRecommended Modules\n${profile.modules.map((s) => `- ${s}`).join("\n")}\n\nImmediate Action Step\n${profile.action}\n\nCompanion Book\nOperational Leadership in Healthcare: What They Don’t Teach You Before You Get the Title\n\nProduction note: This MVP exports a structured text report. For deployment, connect this same result object to React PDF, jsPDF, or a server-side PDF renderer.`;
}

export default function OperationalLeadershipDiagnosticApp() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [lead, setLead] = useState({ name: "", email: "" });

  const currentQuestion = questions[currentIndex];
  const completedCount = Object.keys(answers).length;
  const progress = Math.round((completedCount / questions.length) * 100);
  const allAnswered = completedCount === questions.length;

  const results = useMemo(() => {
    const rawScore = questions.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    const overallPercent = Math.round((rawScore / 80) * 100);
    const profile = getResultProfile(overallPercent);
    const categoryScores = categories.map((category) => {
      const relevant = questions.filter((q) => q.categories.includes(category.name));
      const raw = relevant.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
      const max = relevant.length * 5;
      const percent = max ? Math.round((raw / max) * 100) : 0;
      return { ...category, raw, max, percent };
    });
    return {
      rawScore,
      overallPercent,
      profile,
      categoryScores,
      strongest: [...categoryScores].sort((a, b) => b.percent - a.percent).slice(0, 2),
      growth: [...categoryScores].sort((a, b) => a.percent - b.percent).slice(0, 2),
    };
  }, [answers]);

  const downloadReport = () => {
    const reportText = createReportText({ lead, results });
    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "operational-leadership-readiness-report.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setStarted(false);
    setShowResults(false);
    setCurrentIndex(0);
    setAnswers({});
  };

  if (showResults) {
    return <ResultsPage lead={lead} results={results} onDownload={downloadReport} onReset={reset} />;
  }

  if (started) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Operational Leadership Readiness Assessment</span>
              <span>{progress}% complete</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-amber-500 transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <Card className="border-slate-800 bg-slate-900 shadow-2xl">
            <CardContent className="p-6 sm:p-8">
              <div className="mb-5 inline-flex rounded-full bg-amber-400/10 px-3 py-1 text-sm font-medium text-amber-300">
                {currentQuestion.categories.join(" + ")}
              </div>
              <h1 className="text-2xl font-semibold leading-snug text-white sm:text-3xl">
                {currentQuestion.text}
              </h1>
              <div className="mt-8 grid gap-3">
                {scale.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option.value }))}
                    className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${answers[currentQuestion.id] === option.value ? "border-amber-400 bg-amber-400/15 text-white" : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500 hover:bg-slate-800"}`}
                  >
                    <span>{option.label}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm">{option.value}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="outline" className="border-slate-600 bg-transparent text-white hover:bg-slate-800" onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))} disabled={currentIndex === 0}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            <div className="text-center text-sm text-slate-400">Question {currentIndex + 1} of {questions.length}</div>
            {currentIndex < questions.length - 1 ? (
              <Button className="bg-amber-500 text-slate-950 hover:bg-amber-400" onClick={() => setCurrentIndex((i) => i + 1)} disabled={!answers[currentQuestion.id]}>
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button className="bg-amber-500 text-slate-950 hover:bg-amber-400" onClick={() => setShowResults(true)} disabled={!allAnswered}>
                View Results <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </main>
    );
  }

  return <LandingPage lead={lead} setLead={setLead} onStart={() => setStarted(true)} />;
}

function LandingPage({ lead, setLead, onStart }) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.22),transparent_35%),radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_35%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200">Personalized leadership diagnostic</div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Operational Leadership Readiness Assessment</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Discover how prepared you are to lead under real operational pressure. This assessment identifies your leadership type, category strengths, blind spots, and next steps as you move from technical expert to operational leader.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <MiniStat value="16" label="Questions" />
              <MiniStat value="5" label="Scored dimensions" />
              <MiniStat value="4" label="Leadership profiles" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <Card className="border-slate-700 bg-white/10 shadow-2xl backdrop-blur">
              <CardContent className="p-6 sm:p-8">
                <h2 className="text-2xl font-semibold text-white">Get your personalized report</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">Enter your information to begin. In production, connect this to your CRM, email platform, or database.</p>
                <div className="mt-6 space-y-4">
                  <label className="block"><span className="text-sm font-medium text-slate-200">Name</span><input value={lead.name} onChange={(e) => setLead((p) => ({ ...p, name: e.target.value }))} placeholder="Your name" className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-amber-400" /></label>
                  <label className="block"><span className="text-sm font-medium text-slate-200">Email</span><input type="email" value={lead.email} onChange={(e) => setLead((p) => ({ ...p, email: e.target.value }))} placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-amber-400" /></label>
                  <Button onClick={onStart} className="w-full bg-amber-500 py-6 text-base font-semibold text-slate-950 hover:bg-amber-400">Start Assessment <ArrowRight className="ml-2 h-5 w-5" /></Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Scored dimensions" title="Five areas that define operational leadership readiness" description="Built as an operational leadership assessment, not a generic personality quiz." />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon;
            return <Card key={category.name} className="border-slate-800 bg-slate-900/80"><CardContent className="p-5"><Icon className="h-8 w-8 text-amber-400" /><h3 className="mt-4 font-semibold text-white">{category.name}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{category.description}</p></CardContent></Card>;
          })}
        </div>
      </section>
      <BookSection />
    </main>
  );
}

function ResultsPage({ lead, results, onDownload, onReset }) {
  const { rawScore, overallPercent, profile, categoryScores, strongest, growth } = results;
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-slate-800 bg-slate-900 shadow-2xl"><CardContent className="p-6 sm:p-8"><div className="mb-4 inline-flex rounded-full bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300">{profile.range} readiness range</div><h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{lead.name ? `${lead.name}, y` : "Y"}ou are a {profile.name}</h1><p className="mt-5 text-xl leading-8 text-slate-300">{profile.statement}</p><div className="mt-8 grid gap-4 sm:grid-cols-3"><ScoreCard label="Overall Score" value={`${rawScore}/80`} /><ScoreCard label="Readiness" value={`${overallPercent}%`} /><ScoreCard label="Profile" value={profile.name} compact /></div></CardContent></Card>
          <Card className="border-amber-400/20 bg-amber-400/10 shadow-2xl"><CardContent className="p-6 sm:p-8"><h2 className="text-2xl font-semibold text-white">{profile.banner}</h2><p className="mt-4 leading-7 text-slate-300">{profile.interpretation}</p><div className="mt-6 flex flex-col gap-3"><Button onClick={onDownload} className="bg-amber-500 text-slate-950 hover:bg-amber-400"><Download className="mr-2 h-4 w-4" /> Download Report</Button><Button variant="outline" onClick={onReset} className="border-slate-600 bg-transparent text-white hover:bg-slate-800">Retake Assessment</Button></div></CardContent></Card>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <Card className="border-slate-800 bg-slate-900"><CardContent className="p-6 sm:p-8"><h2 className="text-2xl font-semibold text-white">Leadership Dimension Scores</h2><div className="mt-6 space-y-5">{categoryScores.map((c) => <CategoryBar key={c.name} category={c} />)}</div></CardContent></Card>
          <Card className="border-slate-800 bg-slate-900"><CardContent className="p-6 sm:p-8"><h2 className="text-2xl font-semibold text-white">Personalized Insight</h2><div className="mt-6 grid gap-5"><InsightBlock title="Strongest Areas" items={strongest.map((i) => `${i.name}: ${i.percent}%`)} /><InsightBlock title="Development Opportunities" items={growth.map((i) => `${i.name}: ${i.percent}%`)} /></div></CardContent></Card>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3"><ResultList title="Core Strengths" items={profile.strengths} /><ResultList title="Likely Blind Spots" items={profile.blindSpots} /><ResultList title="Recommended Focus" items={profile.focus} /></div>

        <Card className="mt-8 border-slate-800 bg-slate-900"><CardContent className="p-6 sm:p-8"><h2 className="text-2xl font-semibold text-white">Immediate Action Step</h2><p className="mt-4 text-lg leading-8 text-slate-300">{profile.action}</p><h3 className="mt-8 text-xl font-semibold text-white">Recommended Course Modules</h3><div className="mt-4 grid gap-3 md:grid-cols-3">{profile.modules.map((m) => <div key={m} className="rounded-2xl border border-slate-700 bg-slate-950 p-4 text-slate-300">{m}</div>)}</div></CardContent></Card>

        <ReportStructure results={results} />
        <BookSection />
      </div>
    </main>
  );
}

function MiniStat({ value, label }) { return <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-2xl font-semibold text-amber-300">{value}</div><div className="text-sm text-slate-400">{label}</div></div>; }
function SectionHeading({ eyebrow, title, description }) { return <div className="max-w-3xl"><div className="text-sm font-semibold uppercase tracking-widest text-amber-300">{eyebrow}</div><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>{description && <p className="mt-4 text-base leading-7 text-slate-400">{description}</p>}</div>; }
function ScoreCard({ label, value, compact }) { return <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5"><div className="text-sm text-slate-400">{label}</div><div className={`${compact ? "text-xl" : "text-3xl"} mt-2 font-semibold text-amber-300`}>{value}</div></div>; }
function CategoryBar({ category }) { return <div><div className="flex items-center justify-between gap-4"><div><div className="font-semibold text-white">{category.name}</div><div className="text-sm text-slate-400">{category.raw}/{category.max} · {getCategoryInterpretation(category.percent)}</div></div><div className="text-lg font-semibold text-amber-300">{category.percent}%</div></div><div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-amber-500" style={{ width: `${Math.max(0, Math.min(100, category.percent))}%` }} /></div></div>; }
function InsightBlock({ title, items }) { return <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5"><h3 className="font-semibold text-white">{title}</h3><div className="mt-4 space-y-3">{items.map((item) => <div key={item} className="flex items-center gap-3 text-slate-300"><CheckCircle2 className="h-5 w-5 shrink-0 text-amber-400" /><span>{item}</span></div>)}</div></div>; }
function ResultList({ title, items }) { return <Card className="border-slate-800 bg-slate-900"><CardContent className="p-6"><h3 className="text-xl font-semibold text-white">{title}</h3><ul className="mt-5 space-y-3">{items.map((item) => <li key={item} className="flex gap-3 text-slate-300"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" /><span>{item}</span></li>)}</ul></CardContent></Card>; }

function ReportStructure({ results }) {
  return <Card className="mt-8 border-slate-800 bg-slate-900"><CardContent className="p-6 sm:p-8"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><h2 className="text-2xl font-semibold text-white">Report Download Structure</h2><p className="mt-3 max-w-3xl leading-7 text-slate-400">The current MVP downloads a structured text report. For deployment, connect this same result object to React PDF, jsPDF, or a server-side PDF service for a polished branded PDF.</p></div><Download className="h-8 w-8 text-amber-400" /></div><div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{["Cover page with leadership type", "Overall score and readiness percentage", "Five category score bars", "Strengths and blind spots", "Recommended modules", "30-day action plan", "Amazon book section", "Course or coaching CTA"].map((item) => <div key={item} className="rounded-2xl border border-slate-700 bg-slate-950 p-4 text-sm text-slate-300">{item}</div>)}</div><div className="mt-6 rounded-2xl border border-slate-700 bg-slate-950 p-5"><div className="text-sm font-semibold uppercase tracking-widest text-amber-300">Current report object</div><div className="mt-3 text-sm leading-6 text-slate-400">Overall: {results.rawScore}/80 · {results.overallPercent}% · {results.profile.name}</div></div></CardContent></Card>;
}

function BookSection() {
  return <section className="mx-auto max-w-7xl px-0 py-12 sm:px-0 lg:px-0"><Card className="overflow-hidden border-slate-800 bg-slate-900"><CardContent className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]"><div className="flex min-h-64 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-800 to-slate-950 p-8"><div className="w-full max-w-xs rounded-2xl border border-amber-400/30 bg-slate-950 p-6 shadow-2xl"><BookOpen className="h-10 w-10 text-amber-400" /><div className="mt-6 text-sm uppercase tracking-widest text-amber-300">Companion Book</div><h3 className="mt-3 text-2xl font-semibold leading-tight text-white">Operational Leadership in Healthcare</h3><p className="mt-3 text-sm text-slate-400">What They Don’t Teach You Before You Get the Title</p></div></div><div className="flex flex-col justify-center"><div className="text-sm font-semibold uppercase tracking-widest text-amber-300">Continue your development</div><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Companion resource for emerging healthcare leaders</h2><p className="mt-4 leading-7 text-slate-300">The assessment connects directly to your recently released book, written for emerging healthcare leaders learning to lead under real operational pressure.</p><div className="mt-6 flex flex-wrap gap-3 text-sm"><span className="rounded-full bg-white/10 px-4 py-2 text-slate-300">Kindle: $5.99</span><span className="rounded-full bg-white/10 px-4 py-2 text-slate-300">Paperback: $10.99</span><span className="rounded-full bg-white/10 px-4 py-2 text-slate-300">Hardcover: $20.99</span></div><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href={AMAZON_BOOK_URL} target="_blank" rel="noreferrer"><Button className="bg-amber-500 text-slate-950 hover:bg-amber-400">Get the Book on Amazon <ArrowRight className="ml-2 h-4 w-4" /></Button></a><Button variant="outline" className="border-slate-600 bg-transparent text-white hover:bg-slate-800">Join Course Waitlist</Button></div></div></CardContent></Card></section>;
}
