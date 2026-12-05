import React from "react";
import type { Metadata } from "next";
import TalentTestHero from "@/components/TalentTestHero";
import { talentTestConfig } from "@/config/talentTest";
import {
  Trophy,
  Award,
  Clock,
  MapPin,
  Calendar,
  Phone,
  LineChart,
  FileCheck2,
  FileText,
  AlertCircle,
  Atom,
  FlaskConical,
  Calculator,
  Dna,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "MB Talent Test 2027 | Win ₹10,000 & Scholarships | MB PU Science College",
  description:
    "Register for MB Talent Test 2027 for 10th standard students. Compete for ₹10,000 cash prizes, merit scholarships, and join Maganur Basappa PU Science College Davanagere.",
};

export default function TalentTestPage() {
  const testBenefits = [
    {
      icon: Trophy,
      title: "₹10,000 Cash Prizes",
      description:
        "Top 10 state and district rankers receive cash awards of ₹10,000 each along with honorary merit trophies.",
    },
    {
      icon: Award,
      title: "Merit Scholarships",
      description:
        "High performers qualify for substantial tuition fee concessions and scholarships for I & II PUC science admissions.",
    },
    {
      icon: FileCheck2,
      title: "OMR Competitive Experience",
      description:
        "Simulates actual competitive board, KCET, and NEET testing environments to eliminate exam anxiety.",
    },
    {
      icon: LineChart,
      title: "Self Analization",
      description:
        "Every participant receives a personalized subject-wise analytical evaluation highlighting key areas of improvement and strengths.",
    },
  ];

  const previousPapers = [
    {
      id: "model-qp-1",
      year: "2026-27",
      title: "MB TALENT TEST - MODEL QP 01",
      medium: "English Medium",
      subtitle: "Official Model Question Paper (Set 01)",
      questions: "60 MCQs",
      duration: "60 Mins",
      marks: "240 Marks",
      hasAnswerKey: false,
      fileUrl: "/papers/MB%20TALENT%20TEST%20MODEL%20QP-1_WITH_FRONT_COVER.pdf",
      fileName: "MB TALENT TEST MODEL QP-1_WITH_FRONT_COVER.pdf",
      badge: "Model QP - 01",
      badgeColor: "bg-purple-100 text-purple-900 border-purple-300",
      themeBorder: "hover:border-purple-400 hover:shadow-purple-100/60",
    },
    {
      id: "model-qp-2",
      year: "2026 - 2027",
      title: "MB TALENT TEST - MODEL QP 02",
      medium: "English Medium",
      subtitle: "Official Model Question Paper (Set 02)",
      questions: "60 MCQs",
      duration: "60 Mins",
      marks: "240 Marks",
      hasAnswerKey: false,
      fileUrl: "/papers/MB%20TALENT%20TEST%20MODEL%20QP-2_WITH_FRONT_COVER.pdf",
      fileName: "MB TALENT TEST MODEL QP-2_WITH_FRONT_COVER.pdf",
      badge: "Model QP - 02",
      badgeColor: "bg-indigo-100 text-indigo-900 border-indigo-300",
      themeBorder: "hover:border-indigo-400 hover:shadow-indigo-100/60",
    },
    {
      id: "model-qp-3",
      year: "2026-2027",
      title: "MB TALENT TEST - MODEL QP 03",
      medium: "English Medium",
      subtitle: "Official Model Question Paper (Set 03)",
      questions: "60 MCQs",
      duration: "60 Mins",
      marks: "240 Marks",
      hasAnswerKey: false,
      fileUrl: "/papers/MB%20TALENT%20TEST%20MODEL%20QP-3_WITH_FRONT_COVER.pdf",
      fileName: "MB TALENT TEST MODEL QP-3_WITH_FRONT_COVER.pdf",
      badge: "Model QP - 03",
      badgeColor: "bg-rose-100 text-rose-900 border-rose-300",
      themeBorder: "hover:border-rose-400 hover:shadow-rose-100/60",
    },
    {
      id: "qp-1-em",
      year: "2025-2026",
      title: "MB TALENT TEST - 01",
      medium: "English Medium",
      subtitle: "Official Question Paper (2025–26)",
      questions: "60 MCQs",
      duration: "60 Mins",
      marks: "240 Marks",
      hasAnswerKey: false,
      fileUrl: "/papers/TALENT%20TEST%20QP%20-%201%20(EM).pdf",
      fileName: "TALENT TEST QP - 1 (EM).pdf",
      badge: "2025–26 (EM)",
      badgeColor: "bg-amber-100 text-amber-900 border-amber-300",
      themeBorder: "hover:border-amber-400 hover:shadow-amber-100/60",
    },
    {
      id: "qp-1-km",
      year: "2025-2026",
      title: "MB TALENT TEST - 01",
      medium: "Kannada Medium",
      subtitle: "Official Question Paper (2025–26)",
      questions: "60 MCQs",
      duration: "60 Mins",
      marks: "240 Marks",
      hasAnswerKey: false,
      fileUrl: "/papers/TALENT%20TEST%20QP%20-%201%20(KM).pdf",
      fileName: "TALENT TEST QP - 1 (KM).pdf",
      badge: "2025–26 (KM)",
      badgeColor: "bg-blue-100 text-blue-900 border-blue-300",
      themeBorder: "hover:border-blue-400 hover:shadow-blue-100/60",
    },
    {
      id: "qp-2-em",
      year: "2024-2025",
      title: "MB TALENT TEST - 02",
      medium: "English Medium",
      subtitle: "Official Question Paper (2024–25)",
      questions: "60 MCQs",
      duration: "60 Mins",
      marks: "240 Marks",
      hasAnswerKey: false,
      fileUrl: "/papers/TALENT%20TEST%20QP%20-%202%20(EM).pdf",
      fileName: "TALENT TEST QP - 2 (EM).pdf",
      badge: "2024–25 (EM)",
      badgeColor: "bg-emerald-100 text-emerald-900 border-emerald-300",
      themeBorder: "hover:border-emerald-400 hover:shadow-emerald-100/60",
    },
  ];

  const syllabusData = [
    {
      subject: "Physics",
      icon: Atom,
      theme: {
        badge: "bg-blue-100 text-blue-800 border-blue-200",
        iconBg: "bg-blue-50 text-blue-600 border-blue-200",
        cardBorder: "hover:border-blue-300",
        dot: "bg-blue-500",
      },
      topics: [
        "Light - Reflection and Refraction",
        "Electricity",
        "Human Eye and the Colourful World",
        "Force and Laws of Motion",
        "Work & Energy",
      ],
    },
    {
      subject: "Chemistry",
      icon: FlaskConical,
      theme: {
        badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
        iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200",
        cardBorder: "hover:border-emerald-300",
        dot: "bg-emerald-500",
      },
      topics: [
        "Carbon and its compounds",
        "Chemical Reactions & Equation",
        "Metals & Non-Metals",
        "Acid, Bases & Salts",
      ],
    },
    {
      subject: "Mathematics",
      icon: Calculator,
      theme: {
        badge: "bg-amber-100 text-amber-900 border-amber-200",
        iconBg: "bg-amber-50 text-amber-600 border-amber-200",
        cardBorder: "hover:border-amber-300",
        dot: "bg-amber-500",
      },
      topics: [
        "Real Numbers",
        "Polynomials (9th & 10th)",
        "Linear Equation in Two Variables",
        "Coordinate Geometry",
        "Quadratic Equations",
        "Triangles: Congruence and Similarity",
        "Trigonometry & Its Applications",
        "Arithmetic Progression",
        "Mensuration",
        "Circles",
      ],
    },
    {
      subject: "Biology",
      icon: Dna,
      theme: {
        badge: "bg-rose-100 text-rose-800 border-rose-200",
        iconBg: "bg-rose-50 text-rose-600 border-rose-200",
        cardBorder: "hover:border-rose-300",
        dot: "bg-rose-500",
      },
      topics: [
        "Life Processes",
        "Control and Coordination",
        "How do Organisms Reproduce",
        "Tissues in Action",
        "Cells - The Building Block of Life",
      ],
    },
    {
      subject: "English",
      icon: BookOpen,
      theme: {
        badge: "bg-purple-100 text-purple-800 border-purple-200",
        iconBg: "bg-purple-50 text-purple-600 border-purple-200",
        cardBorder: "hover:border-purple-300",
        dot: "bg-purple-500",
      },
      topics: ["Basic Grammar"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100/60 pb-12 sm:pb-16 overflow-hidden">
      {/* Full Screen Talent Test Hero Section */}
      <TalentTestHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 mt-6 sm:mt-8">
        {/* Previous Years Question Papers & Download Section */}
        <section className="bg-white rounded-[24px] p-5 sm:p-8 border border-slate-200/80 shadow-md space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 pb-5">
            <div>
              <span className="text-xs font-black text-amber-600 uppercase tracking-widest block mb-1">
                Free Download • Model & Previous Question Papers
              </span>
              <h3 className="text-2xl sm:text-3xl font-[900] text-[#0b1f44] uppercase tracking-tight">
                Model & Previous Years Question Papers
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                Download official MB Talent Test model papers and previous years question papers to practice speed, accuracy, and OMR exam patterns.
              </p>
            </div>
            <div className="inline-flex items-center space-x-2 text-xs font-black text-emerald-900 bg-emerald-100 border border-emerald-300 px-3.5 py-1.5 rounded-full w-fit shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>{previousPapers.length} Sets Available</span>
            </div>
          </div>

          {/* 3 Question Papers Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {previousPapers.map((paper) => (
              <div
                key={paper.id}
                className={`bg-slate-50/70 hover:bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 ${paper.themeBorder} transition-all duration-200 shadow-xs hover:shadow-lg flex flex-col justify-between`}
              >
                <div className="space-y-4">
                  {/* Top Bar with Badge & PDF indicator */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${paper.badgeColor}`}>
                      {paper.badge}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                      <FileText className="h-3.5 w-3.5 text-red-500" />
                      PDF Format
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h4 className="text-lg sm:text-xl font-black text-[#0b1f44] tracking-tight">
                      {paper.title}
                    </h4>
                    <p className="text-xs text-slate-600 font-medium mt-1">
                      {paper.subtitle}
                    </p>
                  </div>

                  {/* Highlights Specs Grid */}
                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="bg-white/90 p-2.5 rounded-xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">Questions</span>
                      <strong className="text-[#0b1f44] font-black">{paper.questions}</strong>
                    </div>
                    <div className="bg-white/90 p-2.5 rounded-xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">Duration</span>
                      <strong className="text-[#0b1f44] font-black">{paper.duration}</strong>
                    </div>
                    <div className="bg-white/90 p-2.5 rounded-xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">Marks</span>
                      <strong className="text-[#0b1f44] font-black">{paper.marks}</strong>
                    </div>
                    <div className="bg-slate-100 p-2.5 rounded-xl border border-slate-200/80">
                      <span className="text-[10px] text-slate-500 block uppercase font-bold">Medium</span>
                      <strong className="text-[#0b1f44] font-black">{paper.medium}</strong>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Official 60-question paper covering Physics, Chemistry, Mathematics, Biology & English.
                  </p>
                </div>

                {/* Actions: Download PDF & View Online */}
                <div className="pt-5 mt-4 border-t border-slate-200/80 flex flex-col sm:flex-row gap-2">
                  <a
                    href={paper.fileUrl}
                    download={paper.fileName}
                    className="flex-1 inline-flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-[#0b1f44] hover:bg-[#142d5f] text-white text-xs font-black uppercase tracking-wider transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <Download className="h-4 w-4 text-[#ffc233]" />
                    <span>Download PDF</span>
                  </a>

                  <a
                    href={paper.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 py-2.5 px-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0b1f44] border border-slate-300 text-xs font-bold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    title="Preview in browser"
                  >
                    <Eye className="h-4 w-4 text-slate-600" />
                    <span>View</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Exam Practice Tip Box */}
          <div className="bg-gradient-to-r from-amber-50 via-orange-50/60 to-amber-50 border border-amber-200/80 rounded-2xl p-4 sm:p-5 flex items-start space-x-3.5">
            <div className="p-2 bg-amber-200/70 text-amber-800 rounded-xl shrink-0 mt-0.5">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="space-y-1">
              <h5 className="text-xs sm:text-sm font-extrabold text-[#0b1f44] uppercase tracking-wide">
                How to Practice with Previous Year Papers:
              </h5>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                Print out the question paper, set a strict timer for 60 minutes without textbooks or calculators, and bubble your answers on an OMR sheet. Regular practice with authentic previous papers builds exam confidence and time management for the actual scholarship test!
              </p>
              <p className="text-[11px] text-amber-800 font-semibold pt-0.5">
                Note: Answer keys are released on examination day or available directly at the college admissions office.
              </p>
            </div>
          </div>
        </section>

        {/* Official Exam Syllabus Section */}
        <section className="bg-white rounded-[24px] p-5 sm:p-8 border border-slate-200/80 shadow-md space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 pb-5">
            <div>
              <span className="text-xs font-black text-amber-600 uppercase tracking-widest block mb-1">
                60 Questions • 60 Minutes • +4 Marks
              </span>
              <h3 className="text-2xl sm:text-3xl font-[900] text-[#0b1f44] uppercase tracking-tight">
                Official Exam Syllabus
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                Detailed subject-wise topics for 10th standard (including foundational 9th standard chapters).
              </p>
            </div>
            <div className="inline-flex items-center space-x-2 text-xs font-black text-emerald-900 bg-emerald-100 border border-emerald-300 px-3.5 py-1.5 rounded-full w-fit shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
              <span>5 Subjects Covered</span>
            </div>
          </div>

          {/* Subject-Wise Syllabus Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
            {syllabusData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`bg-slate-50/70 hover:bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 ${item.theme.cardBorder} transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between`}
                >
                  <div>
                    {/* Subject Card Header */}
                    <div className="flex items-center justify-between pb-3.5 border-b border-slate-200/80 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2.5 rounded-xl border ${item.theme.iconBg}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h5 className="text-base sm:text-lg font-black text-[#0b1f44] uppercase tracking-tight">
                            {item.subject}
                          </h5>
                          <span className="text-[11px] font-bold text-slate-500 block">
                            {item.topics.length} {item.topics.length === 1 ? "Topic" : "Chapters"}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${item.theme.badge}`}
                      >
                        {item.subject}
                      </span>
                    </div>

                    {/* Topic List */}
                    <ul className="space-y-2">
                      {item.topics.map((topic, tIdx) => (
                        <li
                          key={tIdx}
                          className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700 font-medium leading-snug"
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${item.theme.dot} mt-1.5 shrink-0`} />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Why Take the MB Talent Test? */}
        <section className="space-y-5 sm:space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-xs font-black text-amber-600 uppercase tracking-widest mb-1.5">
              Why Take The Test?
            </h2>
            <h3 className="text-2xl sm:text-3xl font-[900] text-[#0b1f44] tracking-tight uppercase">
              Proven Stepping Stone for PU Science Success
            </h3>
            <p className="text-sm sm:text-base text-slate-700 font-medium mt-1.5 leading-relaxed">
              Designed by senior faculty at MB PU Science College to benchmark conceptual clarity in Class 10 Science and Mathematics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {testBenefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-[#0b1f44] mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Schedule & Venue Information Card */}
        <section className="bg-[#0b1f44] text-white rounded-[24px] p-6 sm:p-8 relative overflow-hidden shadow-2xl border border-white/20">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2 space-y-3.5">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#ffc233] text-[#0b1f44] shadow-sm">
                <Calendar className="h-3.5 w-3.5" />
                <span>Test Day Schedule</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-[900] text-white uppercase tracking-tight">
                Sunday, 13 December 2026
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed font-normal">
                Reporting time is 09:00 AM IST for document verification and roll number allotment. The test commences strictly at 10:00 AM IST.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-xs sm:text-sm">
                <div className="flex items-center space-x-2 bg-white/10 px-3.5 py-2.5 rounded-xl border border-white/15">
                  <Clock className="h-4 w-4 text-[#ffc233] shrink-0" />
                  <span className="text-white">
                    <strong className="text-[#ffc233]">Test Time: </strong>10:00 AM - 11:00 AM
                  </span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 px-3.5 py-2.5 rounded-xl border border-white/15">
                  <MapPin className="h-4 w-4 text-[#ffc233] shrink-0" />
                  <span className="truncate text-white">
                    <strong className="text-[#ffc233]">Venue: </strong>MB PU Science College, Davanagere
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 border border-white/20 p-5 rounded-2xl flex flex-col items-center text-center space-y-3 shadow-md">
              <span className="text-xs uppercase font-black tracking-widest text-[#ffc233]">
                Need Help Registering?
              </span>
              <p className="text-xs text-slate-200 font-medium">
                Call the official admissions desk to confirm your seat immediately:
              </p>
              <a
                href={talentTestConfig.registerHref}
                className="w-full inline-flex items-center justify-center space-x-2 py-3 px-5 rounded-full bg-[#ffc233] hover:bg-amber-300 text-[#0b1f44] font-black text-sm uppercase tracking-wider transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Phone className="h-4 w-4" />
                <span>Call +91 9180602860</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
