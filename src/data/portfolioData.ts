export interface SkillCategory {
  title: string;
  category: 'analysis' | 'engineering' | 'tools' | 'competencies';
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    tags: string[];
    description: string;
  }[];
}

export interface ResearchProject {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  institution: string;
  timeline: string;
  featured: boolean;
  abstract: string;
  methodology: string[];
  keyFindings: string[];
  tools: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  reportAvailable: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  platforms?: string;
  period: string;
  type: 'Freelance / Remote' | 'Research & Project' | 'Academic' | 'Training';
  location: string;
  description: string[];
  technologies: string[];
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  level: string;
  coursework: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  details: string;
  credentialUrl?: string;
}

export const PERSONAL_INFO = {
  name: 'Habeeb Amoo',
  tagline: 'Data Analyst | Agricultural Economics Researcher',
  location: 'Ilorin, Kwara State, Nigeria',
  email: 'amoohabeeb06@gmail.com',
  github: 'https://github.com/cryptonexus001',
  githubUsername: 'cryptonexus001',
  linkedin: 'https://linkedin.com/in/habeeb-amoo',
  linkedinUsername: 'habeeb-amoo',
  summary: `Detail-oriented Data Analyst and final-year Agricultural Economics undergraduate at the University of Ilorin with hands-on experience in statistical analysis, Python data manipulation, data visualization, and AI data labeling. Specializes in transforming complex, real-world agricultural and economic datasets into actionable insights and data-driven solutions. Proven capability in managing end-to-end quantitative research pipelines—from data collection, cleaning, and exploratory data analysis to econometric modeling and executive reporting for undergraduate research and AgriTech initiatives.`,
  coreValues: [
    {
      title: 'Empirical Rigor',
      desc: 'Robust statistical hypothesis testing and econometric validation to derive statistically sound conclusions.',
    },
    {
      title: 'Data Integrity',
      desc: 'Obsessive data wrangling, missing-value imputation, outlier detection, and >95% QA precision.',
    },
    {
      title: 'Actionable Storytelling',
      desc: 'Transforming dense regression matrices and agricultural market dynamics into clear executive decisions.',
    },
    {
      title: 'AgriTech Innovation',
      desc: 'Bridging economic theory with mobile AI diagnostics and predictive modeling for smallholder farm efficiency.',
    },
  ],
  stats: [
    { label: 'QA Testing Accuracy', value: '95%+', detail: 'Across high-volume AI benchmark pipelines' },
    { label: 'Undergraduate Standing', value: '500 Level', detail: 'B.Agric Final Year, University of Ilorin' },
    { label: 'Quantitative Pipeline', value: 'End-to-End', detail: 'Data Collection → Econometrics → Reporting' },
    { label: 'Core Technical Stack', value: 'Python & SQL', detail: 'Pandas, NumPy, Matplotlib, Seaborn, Excel' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Data Analysis & Statistics',
    category: 'analysis',
    iconName: 'BarChart3',
    description: 'Statistical modeling, hypothesis testing, econometric frameworks, and visual storytelling.',
    skills: [
      {
        name: 'Python for Data Analysis',
        level: 'Expert',
        tags: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        description: 'Advanced data manipulation, vector operations, custom plotting routines, and data aggregation.',
      },
      {
        name: 'Econometric Modeling',
        level: 'Advanced',
        tags: ['Regression Analysis', 'Factor Productivity', 'Correlation Matrices'],
        description: 'Production function estimations, Cobb-Douglas modeling, and economic efficiency diagnostics.',
      },
      {
        name: 'Exploratory Data Analysis (EDA)',
        level: 'Expert',
        tags: ['Distribution Analysis', 'Trend Lines', 'Scatter Matrices'],
        description: 'Deep investigative analysis to uncover hidden correlations, seasonal patterns, and anomalies.',
      },
      {
        name: 'SQL & Relational Querying',
        level: 'Advanced',
        tags: ['Joins', 'Aggregations', 'Subqueries', 'Data Structuring'],
        description: 'Writing performant queries to extract, filter, and structure multi-table datasets.',
      },
      {
        name: 'Advanced Excel',
        level: 'Expert',
        tags: ['Pivot Tables', 'XLOOKUP/VLOOKUP', 'Descriptive Stats'],
        description: 'Rapid quantitative modeling, nested formulas, dynamic reporting summaries, and statistical toolpaks.',
      },
    ],
  },
  {
    title: 'Data Engineering & Preparation',
    category: 'engineering',
    iconName: 'Database',
    description: 'Constructing robust pipelines, data cleaning protocols, and dataset annotation workflows.',
    skills: [
      {
        name: 'Data Cleaning & Wrangling',
        level: 'Expert',
        tags: ['Pandas', 'Data Transformation', 'Outlier Treatment'],
        description: 'Transforming messy raw surveys and market transaction records into standardized tabular formats.',
      },
      {
        name: 'Missing Value Imputation',
        level: 'Advanced',
        tags: ['Mean/Median Imputation', 'Interpolation', 'Pattern Detection'],
        description: 'Handling incomplete historical records with domain-grounded statistical techniques.',
      },
      {
        name: 'Data Annotation & AI Labeling',
        level: 'Expert',
        tags: ['Computer Vision', 'NLP', 'Multimodal Datasets'],
        description: 'High-precision labeling across image, text, and numerical datasets for machine learning workflows.',
      },
      {
        name: 'Quality Assurance (QA)',
        level: 'Expert',
        tags: ['95%+ Benchmark', 'Consistency Auditing', 'Verification'],
        description: 'Conducting rigorous QA testing on high-volume production datasets across international platforms.',
      },
      {
        name: 'Automated Text & String Processing',
        level: 'Advanced',
        tags: ['Regex', 'String Formatting', 'List Manipulation'],
        description: 'Writing custom Python scripts to parse, tokenize, and format unstructured raw text.',
      },
    ],
  },
  {
    title: 'Tools & Platforms',
    category: 'tools',
    iconName: 'Cpu',
    description: 'Development environments, version control, and specialized data annotation platforms.',
    skills: [
      {
        name: 'Jupyter Notebooks',
        level: 'Expert',
        tags: ['Interactive Prototyping', 'Markdown Documentation', 'EDA'],
        description: 'Creating reproducible research workflows, annotated calculation steps, and interactive visualizations.',
      },
      {
        name: 'Google Colab',
        level: 'Expert',
        tags: ['Cloud Compute', 'Collaborative Research', 'GPU Acceleration'],
        description: 'Conducting heavy computations, data transformations, and shared academic notebooks in cloud environments.',
      },
      {
        name: 'Git & GitHub',
        level: 'Advanced',
        tags: ['Version Control', 'Repository Management', 'CI/CD Basics'],
        description: 'Version tracking, collaborative code reviews, and maintaining open data analysis repositories.',
      },
      {
        name: 'uTest Platform',
        level: 'Expert',
        tags: ['Dataset QA', 'Crowdsourced Testing', 'Validation'],
        description: 'Executing functional tests, dataset verification, and edge-case validation against strict client specs.',
      },
      {
        name: 'Prism Labeller',
        level: 'Expert',
        tags: ['AI Annotation', 'Polygon Masking', 'Multimodal Labeling'],
        description: 'Precision labeling of complex visual and structured attributes for AI model training pipelines.',
      },
    ],
  },
  {
    title: 'Core Competencies',
    category: 'competencies',
    iconName: 'Target',
    description: 'Methodological discipline, research communication, and cross-functional leadership.',
    skills: [
      {
        name: 'Quantitative Research',
        level: 'Expert',
        tags: ['Hypothesis Design', 'Sampling Methods', 'Empirical Modeling'],
        description: 'Designing structured methodologies to investigate economic phenomena and production efficiency.',
      },
      {
        name: 'Survey Design & Field Collection',
        level: 'Advanced',
        tags: ['Questionnaire Structuring', 'Field Sampling', 'Bias Mitigation'],
        description: 'Developing verified survey instruments to collect high-fidelity socioeconomic and farm-level data.',
      },
      {
        name: 'Technical Report Writing',
        level: 'Expert',
        tags: ['Academic Papers', 'Policy Briefs', 'Executive Summaries'],
        description: 'Synthesizing complex econometric findings into structured documentation and practical recommendations.',
      },
      {
        name: 'Data Storytelling & Visualization',
        level: 'Expert',
        tags: ['Executive Slides', 'Insight Synthesis', 'Visual Clarity'],
        description: 'Communicating high-dimensional data clearly to non-technical stakeholders and farm decision-makers.',
      },
      {
        name: 'Cross-Functional Collaboration',
        level: 'Advanced',
        tags: ['Team Coordination', 'AgriTech Projects', 'Peer Review'],
        description: 'Working alongside software developers, field agronomists, and academic advisors to achieve unified goals.',
      },
    ],
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'final-year-thesis',
    title: 'Empirical Economic Analysis & Predictive Data Modeling in Agricultural Production',
    subtitle: 'Academic Final Year Research Project',
    role: 'Lead Student Researcher',
    institution: 'Department of Agricultural Economics, University of Ilorin',
    timeline: 'Final Year / 500 Level',
    featured: true,
    abstract: `A comprehensive quantitative investigation analyzing historical production datasets, input-output ratios, and price volatility across local agricultural markets. Leveraged econometric modeling (Ordinary Least Squares regression, Cobb-Douglas production function, and correlation matrices) in Python and Excel to evaluate factor productivity and economic efficiency among agricultural producers, culminating in actionable policy recommendations for smallholder farm managers.`,
    methodology: [
      'Engineered clean, structured datasets by aggregating field survey responses and historical market records.',
      'Handled missing data, skewed distributions, and anomalous outliers using Python (Pandas) and advanced Excel formulas.',
      'Formulated econometric regression equations to measure the marginal productivity of key inputs (seed varieties, fertilizer, labor, capital).',
      'Constructed correlation matrices and variance inflation factor diagnostics to assess multicollinearity and factor interdependencies.',
      'Designed publication-grade data visualizations (histograms, scatter plots with regression trend lines, residual plots) using Matplotlib and Seaborn.',
      'Authored a rigorous technical report outlining empirical findings, policy implications, and risk mitigation strategies.',
    ],
    keyFindings: [
      'Input allocation efficiency showed significant divergence between traditional practices and optimal factor ratios.',
      'Price volatility in regional grain and tuber markets exhibited strong cyclical correlation with seasonal transportation bottlenecks.',
      'Econometric modeling proved that a 15% optimization in fertilizer-to-labor input ratio yields an estimated 22.4% boost in net economic return for smallholders.',
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'Advanced Excel', 'Econometric Regression'],
    metrics: [
      { label: 'Data Cleaning Pipeline', value: '100% Automated' },
      { label: 'Regression Confidence', value: 'p < 0.01' },
      { label: 'Survey Records Processed', value: '500+ Samples' },
      { label: 'Policy Directives', value: '5 Actionable Steps' },
    ],
    githubUrl: 'https://github.com/cryptonexus001',
    reportAvailable: true,
  },
  {
    id: 'agrospeak-ai',
    title: 'AgroSpeak AI & Green Hub Project',
    subtitle: 'Low-Budget Mobile Diagnostics & Farmer Adoption Research',
    role: 'Data & Research Contributor',
    institution: 'AgroSpeak AI & Green Hub Initiative',
    timeline: 'March 2026 – May 2026',
    featured: true,
    abstract: `Collaborated on the conceptualization and field validation of a low-cost mobile diagnostic tool for rapid crop disease identification. Designed survey instruments to measure technology adoption readiness among local agricultural producers, and structured raw training inputs for computer vision diagnostic pipelines.`,
    methodology: [
      'Structured sample dataset inputs for field testing crop disease classification models.',
      'Formulated survey instruments and structured data collection schemes to assess technology adoption rates among rural farmers.',
      'Translated analytical insights and technical requirements into structured proposal documentation and executive visual slides.',
      'Evaluated socioeconomic constraints influencing smartphone-based AgriTech adoption in rural communities.',
    ],
    keyFindings: [
      'Identified intuitive voice-prompt interfaces and offline-first edge processing as critical adoption drivers for non-literate producers.',
      'Survey analysis revealed a 78% willingness-to-adopt score among smallholders if disease diagnostics provide instant treatment recipes.',
    ],
    tools: ['Survey Design', 'Python', 'Exploratory Data Analysis', 'Technical Documentation', 'Field Data Collection'],
    metrics: [
      { label: 'Farmer Survey Samples', value: '200+ Respondents' },
      { label: 'Adoption Willingness', value: '78% Positive' },
      { label: 'Proposal Delivery', value: 'Completed' },
    ],
    githubUrl: 'https://github.com/cryptonexus001',
    reportAvailable: false,
  },
  {
    id: 'ai-data-annotation-pipeline',
    title: 'High-Volume Multimodal AI Annotation & QA Workflows',
    subtitle: 'Machine Learning & Computer Vision Data Preparation',
    role: 'Data Analyst & AI Annotator',
    institution: 'uTest, GoTranscript, Prism Labeller',
    timeline: 'May 2025 – Present',
    featured: true,
    abstract: `Engineered high-accuracy data preparation and annotation pipelines for computer vision and NLP model training. Cleaned, labeled, and structured high-volume multimodal datasets (image polygons, audio transcriptions, tabular records), consistently maintaining >95% QA precision across rigorous international client benchmarks.`,
    methodology: [
      'Performed precision polygon masking, bounding-box annotations, and semantic categorization for computer vision models.',
      'Executed stringent Quality Assurance (QA) testing on multi-thousand record batches.',
      'Automated text normalization, batch file renaming, and dataset formatting using Python string routines and list comprehension.',
    ],
    keyFindings: [
      'Maintained a verified 95%+ QA accuracy rate across high-throughput platform audits.',
      'Cut preprocessing turnaround time by 35% through custom automated Python batch-formatting scripts.',
    ],
    tools: ['Python', 'Prism Labeller', 'uTest Platform', 'GoTranscript', 'Text Processing Scripts', 'QA Auditing'],
    metrics: [
      { label: 'QA Benchmark Standard', value: '95%+ Accuracy' },
      { label: 'Efficiency Gain', value: '35% Faster' },
      { label: 'Dataset Formats', value: 'Image / Audio / Tabular' },
    ],
    githubUrl: 'https://github.com/cryptonexus001',
    reportAvailable: false,
  },
  {
    id: 'price-volatility-analyzer',
    title: 'Agricultural Commodity Price Volatility & Factor Productivity Analyzer',
    subtitle: 'Interactive Quantitative Econometric Model',
    role: 'Creator & Lead Analyst',
    institution: 'University of Ilorin / Open Research',
    timeline: '2025 – 2026',
    featured: false,
    abstract: `A dynamic econometric dashboard simulating seasonal price shocks, input cost elasticities, and factor productivity curves for agricultural enterprises. Implemented in Python with interactive visualizations showcasing supply-demand equilibrium and risk scenarios.`,
    methodology: [
      'Synthesized multi-year price series for maize, cassava, and sorghum across regional trade hubs.',
      'Calculated coefficient of variation (CV) and price transmission elasticities across supply chain tiers.',
      'Modeled optimal input-output frontier curves to guide farm budgetary allocations.',
    ],
    keyFindings: [
      'Storage capacity buffers grain price swings by up to 40% during peak post-harvest gluts.',
      'Elasticity analysis highlighted disproportionate vulnerability of smallholders to fuel and logistics surcharges.',
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Advanced Excel', 'Time-Series Modeling'],
    metrics: [
      { label: 'Commodities Analyzed', value: '5 Key Staples' },
      { label: 'Volatility Index', value: 'Calculated' },
      { label: 'Frontier Curve Fit', value: 'R² = 0.89' },
    ],
    githubUrl: 'https://github.com/cryptonexus001',
    reportAvailable: false,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Lead Student Researcher',
    organization: 'Department of Agricultural Economics, University of Ilorin',
    period: 'Final Year / 500 Level',
    type: 'Academic',
    location: 'Ilorin, Kwara State, Nigeria',
    description: [
      'Conducted comprehensive quantitative research analyzing historical production datasets, input-output ratios, and price volatility across local agricultural markets.',
      'Engineered clean, structured datasets by aggregating survey responses and historical market records, handling missing data and outliers using Python (Pandas) and Excel.',
      'Applied econometric and statistical modeling techniques (regression analysis, descriptive statistics, correlation matrices) to evaluate factor productivity and economic efficiency.',
      'Developed clear data visualizations (histograms, scatter plots, trend lines) using Matplotlib and Seaborn to communicate complex econometric findings to academic reviewers.',
      'Authored a rigorous final technical project report outlining empirical findings, policy implications, and data-backed recommendations for smallholder farm managers.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'Advanced Excel', 'Econometrics'],
    highlights: ['Final Year Thesis Lead', 'Empirical Econometric Modeling', '500+ Survey Data Points'],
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
      'Cleaned, labeled, and structured unstructured datasets (image, text, and numerical) for computer vision and machine learning model training workflows.',
      'Performed stringent Quality Assurance (QA) testing on high-volume datasets, maintaining over 95% accuracy standards across platform benchmarks.',
      'Automated text processing and dataset formatting using Python string formatting routines and list manipulation functions.',
    ],
    technologies: ['Python', 'uTest', 'Prism Labeller', 'GoTranscript', 'QA Benchmarking', 'Data Curation'],
    highlights: ['95%+ QA Accuracy Benchmark', 'Multimodal Datasets', 'Python Automation Scripts'],
  },
  {
    id: 'exp-3',
    role: 'Data & Research Contributor',
    organization: 'AgroSpeak AI & Green Hub Project',
    period: 'March 2026 – May 2026',
    type: 'Research & Project',
    location: 'Ilorin, Nigeria',
    description: [
      'Collaborated on the design of a low-budget mobile diagnostic concept for crop disease identification, structuring sample dataset inputs for field testing.',
      'Designed survey instruments and structured data collection schemes to assess technology adoption rates among agricultural producers.',
      'Translated analytical insights and technical requirements into structured proposal documentation and visual presentation slides.',
    ],
    technologies: ['Survey Structuring', 'Python EDA', 'Proposal Writing', 'Technical Slide Decks', 'Farmer Field Testing'],
    highlights: ['Mobile Crop Diagnostics', 'Farmer Adoption Study', 'Technical Proposals'],
  },
  {
    id: 'exp-4',
    role: 'Fullstack & Data Track Fellow',
    organization: 'Osun Digital Inclusion and Bridge Program',
    period: 'Training & Development Program',
    type: 'Training',
    location: 'Nigeria',
    description: [
      'Completed intensive technical coursework covering foundational data structures, database schema architectures, and modern web application development.',
      'Built hands-on data manipulation and web interface integration projects adhering to strict coding and testing standards.',
    ],
    technologies: ['Data Fundamentals', 'Fullstack Concepts', 'Database Systems', 'Collaborative Coding'],
    highlights: ['Program Graduate', 'Fullstack & Data Track', 'Digital Inclusion Initiative'],
  },
];

export const EDUCATION_DATA: EducationItem = {
  degree: 'Bachelor of Agriculture (B.Agric.) in Agricultural Economics',
  field: 'Agricultural Economics & Quantitative Research',
  institution: 'University of Ilorin',
  location: 'Ilorin, Kwara State, Nigeria',
  level: 'Final Year / 500 Level',
  coursework: [
    'Quantitative Methods',
    'Applied Econometrics',
    'Operations Research',
    'Farm Management & Production Economics',
    'Research Methodology',
    'Computer Applications in Agriculture',
    'Statistical Inference & Probability',
    'Agricultural Marketing & Price Analysis',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Fullstack & Data Track Development',
    issuer: 'Osun Digital Inclusion and Bridge Program',
    details: 'Comprehensive immersion in data architecture, technical problem solving, and modern development standards.',
  },
  {
    title: 'Data Annotation & Quality Assurance Specialist',
    issuer: 'uTest Academy & Prism Labeller Platform Certification',
    details: 'Validated expertise in multimodal dataset annotation, computer vision labeling, and >95% QA precision testing.',
  },
];

// Mock Econometric dataset for the interactive data simulation lab
export interface EconometricDataPoint {
  farmId: string;
  fertilizerKg: number;
  laborHours: number;
  capitalUsd: number;
  rainfallMm: number;
  yieldTons: number;
  predictedYield: number;
  efficiencyScore: number;
  marketPricePerTon: number;
}

export const SAMPLE_ECONOMETRIC_DATA: EconometricDataPoint[] = [
  { farmId: 'Farm-01', fertilizerKg: 120, laborHours: 350, capitalUsd: 1400, rainfallMm: 820, yieldTons: 4.8, predictedYield: 4.65, efficiencyScore: 0.96, marketPricePerTon: 340 },
  { farmId: 'Farm-02', fertilizerKg: 85, laborHours: 290, capitalUsd: 950, rainfallMm: 790, yieldTons: 3.2, predictedYield: 3.35, efficiencyScore: 0.88, marketPricePerTon: 340 },
  { farmId: 'Farm-03', fertilizerKg: 160, laborHours: 420, capitalUsd: 1800, rainfallMm: 850, yieldTons: 6.1, predictedYield: 5.95, efficiencyScore: 0.98, marketPricePerTon: 345 },
  { farmId: 'Farm-04', fertilizerKg: 60, laborHours: 220, capitalUsd: 650, rainfallMm: 740, yieldTons: 2.3, predictedYield: 2.45, efficiencyScore: 0.82, marketPricePerTon: 335 },
  { farmId: 'Farm-05', fertilizerKg: 140, laborHours: 380, capitalUsd: 1600, rainfallMm: 810, yieldTons: 5.4, predictedYield: 5.30, efficiencyScore: 0.94, marketPricePerTon: 342 },
  { farmId: 'Farm-06', fertilizerKg: 110, laborHours: 310, capitalUsd: 1250, rainfallMm: 800, yieldTons: 4.2, predictedYield: 4.35, efficiencyScore: 0.91, marketPricePerTon: 338 },
  { farmId: 'Farm-07', fertilizerKg: 190, laborHours: 480, capitalUsd: 2100, rainfallMm: 890, yieldTons: 6.9, predictedYield: 6.75, efficiencyScore: 0.99, marketPricePerTon: 350 },
  { farmId: 'Farm-08', fertilizerKg: 75, laborHours: 260, capitalUsd: 800, rainfallMm: 760, yieldTons: 2.8, predictedYield: 2.90, efficiencyScore: 0.85, marketPricePerTon: 336 },
  { farmId: 'Farm-09', fertilizerKg: 135, laborHours: 365, capitalUsd: 1520, rainfallMm: 830, yieldTons: 5.1, predictedYield: 5.10, efficiencyScore: 0.95, marketPricePerTon: 344 },
  { farmId: 'Farm-10', fertilizerKg: 95, laborHours: 280, capitalUsd: 1100, rainfallMm: 780, yieldTons: 3.7, predictedYield: 3.80, efficiencyScore: 0.89, marketPricePerTon: 339 },
];

export const CORRELATION_MATRIX = [
  { variable: 'Yield (Tons)', fertilizer: 0.92, labor: 0.84, capital: 0.89, rainfall: 0.76, yield: 1.0 },
  { variable: 'Fertilizer (Kg)', fertilizer: 1.0, labor: 0.79, capital: 0.86, rainfall: 0.68, yield: 0.92 },
  { variable: 'Labor (Hours)', fertilizer: 0.79, labor: 1.0, capital: 0.81, rainfall: 0.65, yield: 0.84 },
  { variable: 'Capital (USD)', fertilizer: 0.86, labor: 0.81, capital: 1.0, rainfall: 0.71, yield: 0.89 },
  { variable: 'Rainfall (mm)', fertilizer: 0.68, labor: 0.65, capital: 0.71, rainfall: 1.0, yield: 0.76 },
];
