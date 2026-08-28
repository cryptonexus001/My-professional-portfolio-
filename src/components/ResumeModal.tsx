import React, { useState } from 'react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION_DATA, CERTIFICATIONS, SKILL_CATEGORIES } from '../data/portfolioData';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  Download, 
  FileText, 
  ExternalLink, 
  MapPin, 
  Mail, 
  Linkedin, 
  Github 
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const resumeText = `
# HABEEB AMOO
Data Analyst | Agricultural Economics Research
Ilorin, Kwara State, Nigeria | ${PERSONAL_INFO.email} | ${PERSONAL_INFO.linkedin} | ${PERSONAL_INFO.github}

## PROFESSIONAL SUMMARY
${PERSONAL_INFO.summary}

## TECHNICAL SKILLS & TOOLS
- Data Analysis & Stats: Python (Pandas, NumPy, Matplotlib, Seaborn), SQL, Advanced Excel (Pivot Tables, VLOOKUP/XLOOKUP, Descriptive Statistics), Exploratory Data Analysis (EDA), Econometric Modeling
- Data Engineering & Prep: Data Cleaning, Data Wrangling, Missing Value Imputation, Data Annotation, Quality Assurance (QA)
- Tools & Platforms: Jupyter Notebooks, Google Colab, Git/GitHub, uTest, Prism Labeller
- Core Competencies: Quantitative Research, Survey Design, Technical Report Writing, Data Storytelling, Cross-Functional Collaboration

## ACADEMIC FINAL YEAR PROJECT & RESEARCH
Lead Student Researcher — Department of Agricultural Economics, University of Ilorin
Project Title: Empirical Economic Analysis & Predictive Data Modeling in Agricultural Production
- Conducted comprehensive quantitative research analyzing historical production datasets, input-output ratios, and price volatility across local agricultural markets.
- Engineered clean, structured datasets by aggregating survey responses and historical market records, handling missing data and outliers using Python (Pandas) and Excel.
- Applied econometric and statistical modeling techniques (regression analysis, descriptive statistics, correlation matrices) to evaluate factor productivity and economic efficiency.
- Developed clear data visualizations (histograms, scatter plots, trend lines) using Matplotlib and Seaborn to communicate complex econometric findings to academic reviewers.
- Authored a rigorous final technical project report outlining empirical findings, policy implications, and data-backed recommendations for smallholder farm managers.

## EXPERIENCE & KEY PROJECTS
Data Analyst & AI Annotator (Freelance / Remote) | May 2025 – Present
Platforms: uTest, GoTranscript, Prism Labeller
- Cleaned, labeled, and structured unstructured datasets (image, text, and numerical) for computer vision and machine learning model training workflows.
- Performed stringent Quality Assurance (QA) testing on high-volume datasets, maintaining over 95% accuracy standards across platform benchmarks.
- Automated text processing and dataset formatting using Python string formatting routines and list manipulation functions.

Data & Research Contributor | March 2026 – May 2026
AgroSpeak AI & Green Hub Project
- Collaborated on the design of a low-budget mobile diagnostic concept for crop disease identification, structuring sample dataset inputs for field testing.
- Designed survey instruments and structured data collection schemes to assess technology adoption rates among agricultural producers.
- Translated analytical insights and technical requirements into structured proposal documentation and visual presentation slides.

## EDUCATION
Bachelor of Agriculture (B.Agric.) in Agricultural Economics — Final Year / 500 Level
University of Ilorin, Kwara State, Nigeria
Relevant Coursework: Quantitative Methods, Applied Econometrics, Operations Research, Farm Management & Production Economics, Research Methodology, Computer Applications in Agriculture.

## CERTIFICATIONS & TRAINING
- Fullstack & Data Track Development – Osun Digital Inclusion and Bridge Program
- Data Annotation & Quality Assurance Specialist – uTest Academy & Prism Labeller Platform Certification
`;

    navigator.clipboard.writeText(resumeText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl overflow-hidden my-auto">
        
        {/* Modal Top Action Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-stone-950 border-b border-stone-800 shrink-0">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-stone-100 text-sm">Habeeb Amoo — Curriculum Vitae</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMarkdown}
              id="resume-copy-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-xs text-stone-200 hover:text-white transition-all cursor-pointer"
              title="Copy resume text to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Text' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              id="resume-print-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white shadow transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              id="resume-close-btn"
              className="p-1.5 rounded-lg bg-stone-900 text-stone-400 hover:text-white hover:bg-stone-800 transition-colors ml-2 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document Container */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-white text-stone-900 font-sans print:p-0 print:m-0 print:text-black">
          
          {/* Header */}
          <div className="text-center pb-6 border-b-2 border-emerald-900/40">
            <h1 className="text-3xl font-extrabold tracking-tight text-stone-950 uppercase">
              HABEEB AMOO
            </h1>
            <p className="text-sm font-semibold text-emerald-800 mt-1">
              Data Analyst | Agricultural Economics Research
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-stone-700 mt-2 font-mono">
              <span>{PERSONAL_INFO.location}</span>
              <span>•</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-emerald-700 hover:underline">
                {PERSONAL_INFO.email}
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                linkedin.com/in/habeeb-amoo
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                github.com/cryptonexus001
              </a>
            </div>
          </div>

          {/* Section: Professional Summary */}
          <div className="mt-6 space-y-2">
            <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-900 uppercase border-b border-stone-300 pb-1">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs text-stone-800 leading-relaxed text-justify">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Section: Technical Skills & Tools */}
          <div className="mt-6 space-y-2.5">
            <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-900 uppercase border-b border-stone-300 pb-1">
              TECHNICAL SKILLS & TOOLS
            </h2>
            <div className="text-xs space-y-1.5 text-stone-800">
              <div>
                <strong className="text-stone-950 font-semibold">Data Analysis & Stats:</strong> Python (Pandas, NumPy, Matplotlib, Seaborn), SQL, Advanced Excel (Pivot Tables, VLOOKUP/XLOOKUP, Descriptive Statistics), Exploratory Data Analysis (EDA), Econometric Modeling
              </div>
              <div>
                <strong className="text-stone-950 font-semibold">Data Engineering & Prep:</strong> Data Cleaning, Data Wrangling, Missing Value Imputation, Data Annotation, Quality Assurance (QA)
              </div>
              <div>
                <strong className="text-stone-950 font-semibold">Tools & Platforms:</strong> Jupyter Notebooks, Google Colab, Git/GitHub, uTest, Prism Labeller
              </div>
              <div>
                <strong className="text-stone-950 font-semibold">Core Competencies:</strong> Quantitative Research, Survey Design, Technical Report Writing, Data Storytelling, Cross-Functional Collaboration
              </div>
            </div>
          </div>

          {/* Section: Academic Final Year Project & Research */}
          <div className="mt-6 space-y-2.5">
            <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-900 uppercase border-b border-stone-300 pb-1">
              ACADEMIC FINAL YEAR PROJECT & RESEARCH
            </h2>
            
            <div>
              <div className="flex justify-between items-baseline text-xs">
                <span className="font-bold text-stone-950">Lead Student Researcher</span>
                <span className="text-stone-600 italic">Department of Agricultural Economics, University of Ilorin</span>
              </div>
              <p className="text-xs font-semibold text-emerald-900 italic mt-0.5">
                Project Title: Empirical Economic Analysis & Predictive Data Modeling in Agricultural Production
              </p>
              <ul className="mt-2 space-y-1 text-xs text-stone-800 list-disc list-outside pl-4">
                <li>Conducted comprehensive quantitative research analyzing historical production datasets, input-output ratios, and price volatility across local agricultural markets.</li>
                <li>Engineered clean, structured datasets by aggregating survey responses and historical market records, handling missing data and outliers using Python (Pandas) and Excel.</li>
                <li>Applied econometric and statistical modeling techniques (regression analysis, descriptive statistics, correlation matrices) to evaluate factor productivity and economic efficiency.</li>
                <li>Developed clear data visualizations (histograms, scatter plots, trend lines) using Matplotlib and Seaborn to communicate complex econometric findings to academic reviewers.</li>
                <li>Authored a rigorous final technical project report outlining empirical findings, policy implications, and data-backed recommendations for smallholder farm managers.</li>
              </ul>
            </div>
          </div>

          {/* Section: Experience & Key Projects */}
          <div className="mt-6 space-y-4">
            <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-900 uppercase border-b border-stone-300 pb-1">
              EXPERIENCE & KEY PROJECTS
            </h2>

            <div>
              <div className="flex justify-between items-baseline text-xs">
                <span className="font-bold text-stone-950">Data Analyst & AI Annotator (Freelance / Remote)</span>
                <span className="text-stone-600 font-mono">May 2025 – Present</span>
              </div>
              <p className="text-xs text-stone-600 italic">Platforms: uTest, GoTranscript, Prism Labeller</p>
              <ul className="mt-1.5 space-y-1 text-xs text-stone-800 list-disc list-outside pl-4">
                <li>Cleaned, labeled, and structured unstructured datasets (image, text, and numerical) for computer vision and machine learning model training workflows.</li>
                <li>Performed stringent Quality Assurance (QA) testing on high-volume datasets, maintaining over 95% accuracy standards across platform benchmarks.</li>
                <li>Automated text processing and dataset formatting using Python string formatting routines and list manipulation functions.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-baseline text-xs">
                <span className="font-bold text-stone-950">Data & Research Contributor</span>
                <span className="text-stone-600 font-mono">March 2026 – May 2026</span>
              </div>
              <p className="text-xs text-stone-600 italic">AgroSpeak AI & Green Hub Project</p>
              <ul className="mt-1.5 space-y-1 text-xs text-stone-800 list-disc list-outside pl-4">
                <li>Collaborated on the design of a low-budget mobile diagnostic concept for crop disease identification, structuring sample dataset inputs for field testing.</li>
                <li>Designed survey instruments and structured data collection schemes to assess technology adoption rates among agricultural producers.</li>
                <li>Translated analytical insights and technical requirements into structured proposal documentation and visual presentation slides.</li>
              </ul>
            </div>
          </div>

          {/* Section: Education */}
          <div className="mt-6 space-y-2">
            <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-900 uppercase border-b border-stone-300 pb-1">
              EDUCATION
            </h2>
            <div>
              <div className="flex justify-between items-baseline text-xs">
                <span className="font-bold text-stone-950">Bachelor of Agriculture (B.Agric.) in Agricultural Economics</span>
                <span className="text-stone-600 font-mono">Final Year / 500 Level</span>
              </div>
              <p className="text-xs text-stone-700">University of Ilorin, Kwara State, Nigeria</p>
              <p className="text-xs text-stone-800 mt-1">
                <strong className="font-semibold text-stone-950">Relevant Coursework:</strong> Quantitative Methods, Applied Econometrics, Operations Research, Farm Management & Production Economics, Research Methodology, Computer Applications in Agriculture.
              </p>
            </div>
          </div>

          {/* Section: Certifications & Training */}
          <div className="mt-6 space-y-2">
            <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-900 uppercase border-b border-stone-300 pb-1">
              CERTIFICATIONS & TRAINING
            </h2>
            <ul className="text-xs text-stone-800 space-y-1 list-disc list-outside pl-4">
              <li><strong className="text-stone-950 font-semibold">Fullstack & Data Track Development</strong> – Osun Digital Inclusion and Bridge Program</li>
              <li><strong className="text-stone-950 font-semibold">Data Annotation & Quality Assurance Specialist</strong> – uTest Academy & Prism Labeller Platform Certification</li>
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400 shrink-0">
          <span>Official Resume of Habeeb Amoo</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>
  );
};
