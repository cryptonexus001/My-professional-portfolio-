export type SkillTier = 'Core' | 'Proficient' | 'Working Knowledge';

export interface SkillItem {
  name: string;
  tier: SkillTier;
  tools: string[];
  summary: string;
}

export interface SkillCategory {
  title: string;
  category: 'analysis' | 'engineering' | 'tools' | 'competencies';
  description: string;
  skills: SkillItem[];
}

export interface ResearchProject {
  id: string;
  category: 'academic' | 'agritech' | 'ai';
  title: string;
  subtitle: string;
  role: string;
  institution: string;
  timeline: string;
  status: string;
  featured: boolean;
  abstract: string;
  problem: string;
  methodology: string[];
  keyFindings: string[];
  caveat?: string;
  tools: string[];
  metrics: { label: string; value: string }[];
  repoUrl?: string;
  reportUrl?: string;
  artifactNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  platforms?: string;
  period: string;
  type: 'Academic Research' | 'Freelance / Remote' | 'Applied Project' | 'Training Program';
  location: string;
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  level: string;
  expectedCompletion?: string;
  coursework: string[];
  researchFocus: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period?: string;
  details: string;
  credentialUrl?: string;
}

export const SITE_CONFIG = {
  // Optional: place a formal headshot at /public/headshot.jpg and set '/headshot.jpg'
  avatarUrl: '' as string,
  // Optional: place a compiled PDF CV at /public/Habeeb_Amoo_CV.pdf and set '/Habeeb_Amoo_CV.pdf'
  resumePdfUrl: '' as string,
  // Optional: Formspree / Web3Forms endpoint to submit inquiries directly without opening mailto
  contactFormEndpoint: '' as string,
};

export const PERSONAL_INFO = {
  name: 'Habeeb Amoo',
  monogram: 'HA',
  tagline: 'Data Analyst & Agricultural Economics Researcher',
  headline: 'Quantitative research and applied data analysis for agriculture and AI systems.',
  location: 'Ilorin, Kwara State, Nigeria',
  availability: 'Available for Analyst Roles & Research Collaborations',
  email: 'amoohabeeb06@gmail.com',
  github: 'https://github.com/cryptonexus001',
  githubUsername: 'cryptonexus001',
  linkedin: 'https://linkedin.com/in/habeeb-amoo',
  linkedinUsername: 'habeeb-amoo',
  heroLead:
    'Final-year Agricultural Economics undergraduate (500 Level) at the University of Ilorin working with Python, SQL, Excel, and econometric methods. Experienced in end-to-end research pipelines, smallholder production modeling, and high-precision AI data quality assurance.',
  summary:
    'Detail-oriented Data Analyst and final-year Agricultural Economics undergraduate at the University of Ilorin with hands-on experience in statistical analysis, Python data manipulation, SQL querying, data visualization, and AI data annotation. Specializes in turning real-world agricultural and economic datasets into structured analyses and clear policy or operational recommendations. Experienced across the full quantitative research workflow—from survey design, data cleaning, and exploratory analysis to econometric modeling and technical reporting.',
  coreValues: [
    {
      title: 'Methodological Rigor',
      desc: 'Applying transparent sampling, diagnostic checks (multicollinearity, heteroskedasticity), and well-specified econometric models rather than ad-hoc summaries.',
    },
    {
      title: 'Data Integrity & QA',
      desc: 'Structured wrangling, documented missing-value treatment, outlier review, and sustained >95% QA accuracy on multimodal AI datasets.',
    },
    {
      title: 'Clear Communication',
      desc: 'Translating regression outputs, elasticities, and field-survey findings into concise charts, briefs, and executive recommendations.',
    },
    {
      title: 'Practical AgriTech Focus',
      desc: 'Connecting economic analysis with low-cost digital tools aimed at measurable value for smallholder producers and agribusiness teams.',
    },
  ],
  keyFacts: [
    { label: 'Academic Standing', value: '500 Level', detail: 'B.Agric. Agricultural Economics, Unilorin' },
    { label: 'QA Accuracy Benchmark', value: '95%+', detail: 'uTest, GoTranscript & Prism Labeller' },
    { label: 'Core Toolkit', value: 'Python · SQL', detail: 'Pandas, NumPy, Statsmodels, Excel' },
    { label: 'Research Focus', value: 'Econometrics', detail: 'Production efficiency & price volatility' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Data Analysis & Econometrics',
    category: 'analysis',
    description: 'Statistical estimation, exploratory analysis, and structured querying.',
    skills: [
      {
        name: 'Python for Data Analysis',
        tier: 'Core',
        tools: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        summary: 'Data cleaning, aggregation, feature engineering, and publication-ready plotting.',
      },
      {
        name: 'Econometric Modeling',
        tier: 'Proficient',
        tools: ['OLS', 'Cobb-Douglas', 'VIF Diagnostics'],
        summary: 'Production function estimation, factor productivity, and robust standard errors.',
      },
      {
        name: 'Exploratory Data Analysis',
        tier: 'Core',
        tools: ['Distributions', 'Correlation', 'Trend Analysis'],
        summary: 'Investigating seasonal shifts, skewness, anomalies, and variable relationships.',
      },
      {
        name: 'SQL & Relational Queries',
        tier: 'Proficient',
        tools: ['Joins', 'Aggregations', 'Subqueries'],
        summary: 'Extracting, filtering, and reshaping multi-table analytical datasets.',
      },
      {
        name: 'Microsoft Excel',
        tier: 'Core',
        tools: ['Pivot Tables', 'XLOOKUP', 'Analysis ToolPak'],
        summary: 'Rapid quantitative summaries, lookup workflows, and stakeholder reporting.',
      },
    ],
  },
  {
    title: 'Data Preparation & Quality Assurance',
    category: 'engineering',
    description: 'Dataset cleaning, annotation standards, and automated preprocessing.',
    skills: [
      {
        name: 'Data Cleaning & Wrangling',
        tier: 'Core',
        tools: ['Pandas', 'Standardization', 'Outlier Review'],
        summary: 'Converting raw survey responses and market logs into analysis-ready tables.',
      },
      {
        name: 'Missing-Value Handling',
        tier: 'Proficient',
        tools: ['Imputation', 'Interpolation', 'Missingness Checks'],
        summary: 'Applying domain-aware imputation while documenting assumptions and impact.',
      },
      {
        name: 'Multimodal AI Data Annotation',
        tier: 'Core',
        tools: ['Computer Vision', 'NLP', 'Audio Transcripts'],
        summary: 'Structured labeling across image, text, audio, and tabular ML training sets.',
      },
      {
        name: 'Quality Assurance Auditing',
        tier: 'Core',
        tools: ['95%+ Target', 'Rubric Checks', 'Edge Cases'],
        summary: 'Reviewing high-volume deliveries against strict platform and client guidelines.',
      },
      {
        name: 'Text & Batch Processing',
        tier: 'Working Knowledge',
        tools: ['Regex', 'String Formatting', 'Python Scripts'],
        summary: 'Lightweight scripts to normalize text files and speed up repetitive prep work.',
      },
    ],
  },
  {
    title: 'Tools & Platforms',
    category: 'tools',
    description: 'Reproducible research environments, version control, and annotation suites.',
    skills: [
      {
        name: 'Jupyter Notebooks',
        tier: 'Core',
        tools: ['Markdown Docs', 'Reproducible EDA'],
        summary: 'Documented analysis notebooks combining narrative, equations, and plots.',
      },
      {
        name: 'Google Colab',
        tier: 'Core',
        tools: ['Cloud Notebooks', 'Shared Workflows'],
        summary: 'Collaborative notebook execution and sharing with research teams.',
      },
      {
        name: 'Git & GitHub',
        tier: 'Working Knowledge',
        tools: ['Version Control', 'Repositories'],
        summary: 'Tracking project history and publishing structured codebases.',
      },
      {
        name: 'uTest & Prism Labeller',
        tier: 'Core',
        tools: ['Polygon Masking', 'Dataset Validation'],
        summary: 'Production QA testing and precision annotation for vision and AI pipelines.',
      },
    ],
  },
  {
    title: 'Research & Communication',
    category: 'competencies',
    description: 'Study design, synthesis, and cross-functional collaboration.',
    skills: [
      {
        name: 'Quantitative Research Design',
        tier: 'Proficient',
        tools: ['Hypotheses', 'Sampling', 'Empirical Design'],
        summary: 'Structuring testable economic studies aligned with available field data.',
      },
      {
        name: 'Survey Instruments',
        tier: 'Proficient',
        tools: ['Questionnaires', 'Field Collection', 'Bias Checks'],
        summary: 'Building clear socioeconomic and technology-adoption survey forms.',
      },
      {
        name: 'Technical Report Writing',
        tier: 'Core',
        tools: ['Research Papers', 'Policy Briefs', 'Slide Decks'],
        summary: 'Writing structured findings with transparent caveats and recommendations.',
      },
      {
        name: 'Stakeholder Collaboration',
        tier: 'Proficient',
        tools: ['AgriTech Teams', 'Academic Review'],
        summary: 'Coordinating across developers, agronomists, and faculty supervisors.',
      },
    ],
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'final-year-thesis',
    category: 'academic',
    title: 'Empirical Economic Analysis & Predictive Data Modeling in Agricultural Production',
    subtitle: 'B.Agric. Final-Year Research Project',
    role: 'Lead Student Researcher',
    institution: 'Department of Agricultural Economics, University of Ilorin',
    timeline: 'Final Year · 500 Level',
    status: 'Undergraduate Thesis',
    featured: true,
    abstract:
      'A quantitative investigation of production records, input-output ratios, and price variation across local agricultural markets. Using Ordinary Least Squares (OLS) regression on a linearized Cobb-Douglas production specification alongside descriptive and correlation diagnostics, the study evaluates factor productivity and economic efficiency to inform practical guidance for smallholder farm managers.',
    problem:
      'Smallholder producers face volatile input costs and post-harvest price swings, often allocating fertilizer, labor, and capital by convention rather than measured marginal return.',
    methodology: [
      'Compiled and standardized field survey responses alongside historical market price records into a single analytical table.',
      'Audited missingness, skewed distributions, and outliers in Python (Pandas) and Excel with explicit documentation of every cleaning decision.',
      'Specified a log-log Cobb-Douglas OLS regression to estimate output elasticities for fertilizer, labor, capital, and rainfall.',
      'Checked multicollinearity (VIF) and estimated heteroskedasticity-robust standard errors (HC3) to evaluate model reliability.',
      'Produced diagnostic and summary visuals (distributions, scatter plots with fitted lines, residual plots) using Matplotlib and Seaborn.',
      'Synthesized empirical results, limitations, and operational recommendations in a structured technical report.',
    ],
    keyFindings: [
      'Observed input allocation showed notable gaps relative to cost-minimizing fertilizer-to-labor ratios across sampled producers.',
      'Regional grain and tuber price fluctuations tracked seasonal post-harvest supply peaks and transport bottlenecks.',
      'Scenario estimates from the model suggested rebalancing fertilizer-to-labor inputs could materially improve net returns (approx. +15% shift → ~22.4% modeled gain, subject to local soil and price conditions).',
    ],
    caveat:
      'Elasticity magnitudes and scenario gains reflect the final-year study context and depend on cross-sectional survey assumptions; raw survey tables and full regression outputs can be shared upon academic or hiring request.',
    tools: ['Python', 'Pandas', 'NumPy', 'Statsmodels', 'Matplotlib', 'Seaborn', 'Excel', 'OLS Econometrics'],
    metrics: [
      { label: 'Records Processed', value: '500+' },
      { label: 'Model Framework', value: 'OLS / Cobb-Douglas' },
      { label: 'Error Treatment', value: 'HC3 Robust SE' },
      { label: 'Deliverable', value: 'Technical Report' },
    ],
    artifactNote: 'Executive summary, methodology notes, and sanitized notebook available upon request.',
  },
  {
    id: 'agrospeak-ai',
    category: 'agritech',
    title: 'AgroSpeak AI & Green Hub Project',
    subtitle: 'Mobile Diagnostics & Farmer Adoption Study',
    role: 'Data & Research Contributor',
    institution: 'AgroSpeak AI & Green Hub Initiative',
    timeline: 'March 2026 – May 2026',
    status: 'Applied Research',
    featured: true,
    abstract:
      'Contributed to the concept design and adoption research for a low-cost mobile tool aimed at rapid crop disease identification. Structured farmer-facing survey instruments and sample dataset inputs to support computer vision prototyping and proposal documentation.',
    problem:
      'Rural farmers frequently lack timely agronomic extension access, yet smartphone diagnostic tools often fail when connectivity, cost, or literacy barriers are overlooked.',
    methodology: [
      'Designed structured questionnaires measuring smartphone access, literacy barriers, and willingness to adopt diagnostic tools.',
      'Prepared and organized sample crop-image and label inputs for early field-testing of classification workflows.',
      'Analyzed socioeconomic response patterns and translated findings into proposal documentation and concise visual briefs.',
    ],
    keyFindings: [
      'Voice-prompted workflows and offline-first design emerged as top priorities for usability among producers with limited formal literacy.',
      'Among surveyed respondents (200+), 78% indicated willingness to adopt when diagnostics paired disease ID with immediate, actionable treatment steps.',
    ],
    caveat:
      'Reflects pre-deployment adoption research and concept validation; not yet a longitudinal field-trial impact study.',
    tools: ['Survey Design', 'Python EDA', 'Field Collection', 'Proposal Writing'],
    metrics: [
      { label: 'Survey Respondents', value: '200+' },
      { label: 'Adoption Interest', value: '78%' },
      { label: 'Outcome', value: 'Concept Proposal' },
    ],
    artifactNote: 'Survey instrument summary and proposal outline available upon request.',
  },
  {
    id: 'ai-data-annotation-pipeline',
    category: 'ai',
    title: 'Multimodal AI Data Annotation & QA Operations',
    subtitle: 'Computer Vision, Audio & Tabular Pipelines',
    role: 'Data Analyst & AI Annotator',
    institution: 'uTest, GoTranscript & Prism Labeller',
    timeline: 'May 2025 – Present',
    status: 'Ongoing Work',
    featured: true,
    abstract:
      'Executed structured data labeling, transcription, and quality assurance workflows across image, audio, text, and tabular datasets supporting machine learning training pipelines, sustaining >95% QA pass rates on platform benchmarks.',
    problem:
      'Downstream computer vision and NLP models degrade quickly when training batches suffer inconsistent polygon boundaries, formatting drift, or unreviewed edge cases.',
    methodology: [
      'Applied polygon masking, bounding-box annotation, and attribute tagging according to strict client taxonomy guides.',
      'Performed multi-pass QA audits on delivered batches to catch label ambiguity and structural errors before submission.',
      'Wrote reusable Python string-formatting and batch-renaming helpers to reduce manual preprocessing overhead.',
    ],
    keyFindings: [
      'Sustained >95% QA benchmark accuracy across recurring evaluation cycles on freelance platforms.',
      'Automated formatting scripts reduced repetitive text- and file-preparation time by roughly 35% on qualifying batches.',
    ],
    caveat:
      'Individual client datasets and rubrics are confidential under platform NDAs; workflow samples use synthetic records.',
    tools: ['Python', 'Prism Labeller', 'uTest', 'GoTranscript', 'QA Auditing'],
    metrics: [
      { label: 'QA Accuracy', value: '95%+' },
      { label: 'Prep Time Saved', value: '~35%' },
      { label: 'Modalities', value: 'Image · Audio · Text' },
    ],
    artifactNote: 'Public code and anonymized QA checklist available upon request.',
  },
  {
    id: 'price-volatility-analyzer',
    category: 'agritech',
    title: 'Commodity Price Volatility & Factor Productivity Framework',
    subtitle: 'Exploratory Econometric Analysis',
    role: 'Creator & Lead Analyst',
    institution: 'Independent / Academic Study',
    timeline: '2025 – 2026',
    status: 'Analytical Prototype',
    featured: false,
    abstract:
      'An analytical framework examining seasonal price swings, input cost sensitivity, and production-frontier trade-offs across staple agricultural commodities—focused on illustrating how storage capacity and logistics costs reshape smallholder margins.',
    problem:
      'Evaluating farm profitability at a single average market price hides severe downside risk during post-harvest gluts and transport-cost spikes.',
    methodology: [
      'Structured multi-period price series for staple crops (including maize, cassava, and sorghum) for descriptive volatility comparison.',
      'Computed coefficients of variation (CV) and scenario sensitivity tables to test margin exposure to price and input shocks.',
      'Built an interactive pedagogical Cobb-Douglas simulator (included below) to demonstrate diminishing marginal returns.',
    ],
    keyFindings: [
      'Illustrative scenario analysis demonstrates how post-harvest storage reduces forced-sale exposure during peak seasonal gluts.',
      'Margin sensitivity highlights high vulnerability of low-capital producers to transport and input-price shocks.',
    ],
    caveat:
      'Interactive simulator uses explicitly documented illustrative parameters for demonstration rather than live market feeds.',
    tools: ['Python', 'Pandas', 'NumPy', 'Excel', 'Time-Series Analysis'],
    metrics: [
      { label: 'Focus Crops', value: '5 Staples' },
      { label: 'Key Metric', value: 'Coeff. of Variation' },
      { label: 'Interactive Demo', value: 'Included Below' },
    ],
    artifactNote: 'Interactive simulation is available directly in the Model Simulator section.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Lead Student Researcher',
    organization: 'Department of Agricultural Economics, University of Ilorin',
    period: 'Final Year · 500 Level',
    type: 'Academic Research',
    location: 'Ilorin, Kwara State, Nigeria',
    description: [
      'Led quantitative investigation into agricultural production datasets, input-output ratios, and seasonal market price variation.',
      'Cleaned and merged survey and historical market records in Python (Pandas) and Excel, documenting missing-value and outlier handling.',
      'Applied descriptive statistics, correlation diagnostics, and OLS Cobb-Douglas regression to assess factor productivity and input efficiency.',
      'Produced clear charts and tables with Matplotlib and Seaborn and authored the final technical report with practical farm-management recommendations.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Statsmodels', 'Matplotlib', 'Seaborn', 'Excel', 'OLS'],
  },
  {
    id: 'exp-2',
    role: 'Data Analyst & AI Annotator',
    organization: 'Freelance / Remote Platforms',
    platforms: 'uTest, GoTranscript, Prism Labeller',
    period: 'May 2025 – Present',
    type: 'Freelance / Remote',
    location: 'Remote',
    description: [
      'Cleaned, annotated, and structured image, audio, text, and tabular datasets used in machine learning and computer vision training workflows.',
      'Maintained >95% quality assurance accuracy across recurring high-volume platform audits and edge-case testing tasks.',
      'Built lightweight Python text-processing and batch-formatting scripts to streamline repetitive data preparation.',
    ],
    technologies: ['Python', 'uTest', 'Prism Labeller', 'GoTranscript', 'QA Auditing'],
  },
  {
    id: 'exp-3',
    role: 'Data & Research Contributor',
    organization: 'AgroSpeak AI & Green Hub Project',
    period: 'March 2026 – May 2026',
    type: 'Applied Project',
    location: 'Ilorin, Nigeria',
    description: [
      'Contributed to the concept design of a low-cost mobile crop-disease diagnostic tool and organized sample dataset inputs for testing.',
      'Designed structured farmer survey instruments to evaluate technology adoption readiness, constraints, and usability priorities.',
      'Translated survey takeaways and technical requirements into structured proposal documents and presentation slides.',
    ],
    technologies: ['Survey Design', 'Python EDA', 'Technical Writing', 'Slide Decks'],
  },
  {
    id: 'exp-4',
    role: 'Fullstack & Data Track Fellow',
    organization: 'Osun Digital Inclusion and Bridge Program',
    period: 'Training Cohort',
    type: 'Training Program',
    location: 'Nigeria',
    description: [
      'Completed structured coursework in foundational data structures, relational database design, and modern web application development.',
      'Delivered collaborative exercises combining data handling with basic web interface implementation and testing practices.',
    ],
    technologies: ['Databases', 'Data Fundamentals', 'Web Development', 'Git'],
  },
];

export const EDUCATION_DATA: EducationItem = {
  degree: 'Bachelor of Agriculture (B.Agric.) in Agricultural Economics',
  field: 'Agricultural Economics & Quantitative Research',
  institution: 'University of Ilorin',
  location: 'Ilorin, Kwara State, Nigeria',
  level: 'Final Year · 500 Level',
  coursework: [
    'Applied Econometrics',
    'Quantitative Methods',
    'Operations Research',
    'Farm Management & Production Economics',
    'Research Methodology',
    'Statistical Inference & Probability',
    'Agricultural Marketing & Price Analysis',
    'Computer Applications in Agriculture',
  ],
  researchFocus:
    'Quantitative production modeling, resource-use efficiency, agricultural market price dynamics, and applied AI data workflows.',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Fullstack & Data Track Development',
    issuer: 'Osun Digital Inclusion and Bridge Program',
    details: 'Structured training in database architecture, problem solving, data fundamentals, and web development.',
  },
  {
    title: 'Data Annotation & Quality Assurance Specialist',
    issuer: 'uTest Academy & Prism Labeller',
    details: 'Applied training in multimodal dataset annotation, computer vision labeling, and QA rubric validation.',
  },
];

// Runnable, syntactically accurate Python specification matching the thesis methodology tab
export const THESIS_CODE_SNIPPET = `import numpy as np
import pandas as pd
import statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor

# 1. Load cleaned analytical dataset
df = pd.read_csv("agricultural_production_clean.csv")

# 2. Log-transform Cobb-Douglas inputs and output
model_df = pd.DataFrame({
    "ln_yield": np.log(df["yield_tons"]),
    "ln_fertilizer": np.log(df["fertilizer_kg"]),
    "ln_labor": np.log(df["labor_hours"]),
    "ln_capital": np.log(df["capital_usd"]),
    "rainfall_mm": df["rainfall_mm"],
}).dropna()

X = sm.add_constant(model_df[["ln_fertilizer", "ln_labor", "ln_capital", "rainfall_mm"]])
y = model_df["ln_yield"]

# 3. OLS estimation with heteroskedasticity-robust (HC3) standard errors
ols_model = sm.OLS(y, X).fit(cov_type="HC3")
print(ols_model.summary())

# 4. Multicollinearity check (VIF)
vif_table = pd.DataFrame({
    "variable": X.columns,
    "vif": [variance_inflation_factor(X.values, i) for i in range(X.shape[1])],
})`;

// Explicitly labeled ILLUSTRATIVE demonstration dataset (NOT raw thesis survey data)
export interface IllustrativeFarmRecord {
  farmId: string;
  fertilizerKg: number;
  laborHours: number;
  capitalUsd: number;
  rainfallMm: number;
  yieldTons: number;
}

export const ILLUSTRATIVE_FARM_DATASET: IllustrativeFarmRecord[] = [
  { farmId: 'Demo-01', fertilizerKg: 120, laborHours: 350, capitalUsd: 1400, rainfallMm: 820, yieldTons: 4.8 },
  { farmId: 'Demo-02', fertilizerKg: 85, laborHours: 290, capitalUsd: 950, rainfallMm: 790, yieldTons: 3.2 },
  { farmId: 'Demo-03', fertilizerKg: 160, laborHours: 420, capitalUsd: 1800, rainfallMm: 850, yieldTons: 6.1 },
  { farmId: 'Demo-04', fertilizerKg: 60, laborHours: 220, capitalUsd: 650, rainfallMm: 740, yieldTons: 2.3 },
  { farmId: 'Demo-05', fertilizerKg: 140, laborHours: 380, capitalUsd: 1600, rainfallMm: 810, yieldTons: 5.4 },
  { farmId: 'Demo-06', fertilizerKg: 110, laborHours: 310, capitalUsd: 1250, rainfallMm: 800, yieldTons: 4.2 },
  { farmId: 'Demo-07', fertilizerKg: 190, laborHours: 480, capitalUsd: 2100, rainfallMm: 890, yieldTons: 6.9 },
  { farmId: 'Demo-08', fertilizerKg: 75, laborHours: 260, capitalUsd: 800, rainfallMm: 760, yieldTons: 2.8 },
  { farmId: 'Demo-09', fertilizerKg: 135, laborHours: 365, capitalUsd: 1520, rainfallMm: 830, yieldTons: 5.1 },
  { farmId: 'Demo-10', fertilizerKg: 95, laborHours: 280, capitalUsd: 1100, rainfallMm: 780, yieldTons: 3.7 },
];

export function computePearsonCorrelation(xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n === 0 || n !== ys.length) return 0;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  const denom = Math.sqrt(denX * denY);
  return denom === 0 ? 0 : num / denom;
}

export const CORRELATION_VARIABLES: { key: keyof Omit<IllustrativeFarmRecord, 'farmId'>; label: string }[] = [
  { key: 'yieldTons', label: 'Yield (t)' },
  { key: 'fertilizerKg', label: 'Fertilizer (kg)' },
  { key: 'laborHours', label: 'Labor (hrs)' },
  { key: 'capitalUsd', label: 'Capital ($)' },
  { key: 'rainfallMm', label: 'Rainfall (mm)' },
];
