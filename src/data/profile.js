// Every piece of copy on the site lives here.
// Sources: Usama's CV and his previous site (usama-portfolio-pi.vercel.app).

export const profile = {
  name: 'M. Usama',
  nickname: 'Sam',
  shortName: 'Usama (Sam)',
  title: 'Senior Full-Stack AI/ML Engineer',
  eyebrow: 'AI/ML ENGINEER · FULL-STACK · LAHORE',
  email: 'dev.usama.rehman@gmail.com',
  now: { role: 'Senior AI/ML Engineer', company: 'Virtusa', city: 'Lahore' },
  // booking link carried over from his previous site (usama-portfolio-pi.vercel.app)
  bookCall: 'https://calendar.google.com/calendar/u/0/r/eventedit?add=dev.usama.rehman@gmail.com&text=Demo%20Meeting%20with%20Usama',
  office: 'Office 276B, Phase 4 DHA, Lahore',
  location: 'Lahore, Pakistan',
  timeZone: 'Asia/Karachi',
  cv: '/usama-cv.pdf',
}

export const heroModes = {
  ai: {
    label: 'AI / ML',
    line: 'Generative AI, LLMs, RAG and multi-agent systems, taken from notebook to production.',
  },
  fs: {
    label: 'Full-Stack',
    line: 'React, Next.js, FastAPI and Node microservices, deployed on AWS and Azure.',
  },
}

/*
  The hero editor types these three files in a loop.
  Each line is a list of [text, colourClass] segments (classes live in styles.css: .tk-*).
*/
const kv = (k, v) => [['  ' + k, 'tk-key'], [': ', 'tk-punc'], [v, 'tk-str'], [',', 'tk-punc']]
const proj = (name, tag) => [['    Project', 'tk-fn'], ['(', 'tk-punc'], [`"${name}"`, 'tk-str'], [', ', 'tk-punc'], [`"${tag}"`, 'tk-str'], ['),', 'tk-punc']]

export const editorFiles = [
  {
    name: 'about.ts',
    badge: ['TS', 'tk-str'],
    lang: 'TypeScript',
    crumbs: 'src › about.ts › sam',
    lines: [
      [['// hello, I am Sam', 'tk-comment']],
      [['export const ', 'tk-kw'], ['sam', 'tk-var'], [' = {', 'tk-punc']],
      kv('name', '"M. Usama (Sam)"'),
      kv('role', '"Senior Full-Stack AI/ML Engineer"'),
      kv('based', '"Lahore, Pakistan"'),
      kv('experience', '"7+ years · 75+ projects shipped"'),
      kv('focus', '["GenAI", "LLMs", "RAG", "Agents"]'),
      kv('stack', '["Python", "FastAPI", "React", "Next.js"]'),
      kv('cloud', '["AWS", "Azure", "Kubernetes"]'),
      kv('now', '"Senior AI/ML Engineer @ Virtusa"'),
      [['};', 'tk-punc']],
      [['', 'tk-punc']],
      [['sam', 'tk-var'], ['.', 'tk-punc'], ['ship', 'tk-fn'], ['(', 'tk-punc'], ['"your next product"', 'tk-str'], [');', 'tk-punc']],
    ],
  },
  {
    name: 'projects.py',
    badge: ['py', 'tk-num'],
    lang: 'Python',
    crumbs: 'src › projects.py › projects',
    lines: [
      [['# shipped to production', 'tk-comment']],
      [['from ', 'tk-kw'], ['sam ', 'tk-var'], ['import ', 'tk-kw'], ['Project', 'tk-fn']],
      [['', 'tk-punc']],
      [['projects ', 'tk-var'], ['= [', 'tk-punc']],
      proj('Sapling', 'Healthcare RAG Platform'),
      proj('CareViso', 'AI Voicebot'),
      proj('FinBot', 'FinTech Multi-Agent System'),
      proj('AgriWise', 'Agricultural NLP Chatbot'),
      proj('EduAssist', 'EdTech AI Automation'),
      proj('AI Marketplace', 'Multi-tenant SaaS'),
      [[']', 'tk-punc']],
      [['', 'tk-punc']],
      [['clients ', 'tk-var'], ['= ', 'tk-punc'], ['["Charity Stars", "Foods Home", "Hotel Treats", ...]', 'tk-str']],
    ],
  },
  {
    name: 'README.md',
    badge: ['md', 'tk-key'],
    lang: 'Markdown',
    crumbs: 'README.md',
    lines: [
      [['# ', 'tk-kw'], ['Sam · AI/ML + Full-Stack Engineer', 'tk-head']],
      [['', 'tk-punc']],
      [['> ', 'tk-punc'], ['Models that think. Products that ship.', 'tk-quote']],
      [['', 'tk-punc']],
      [['## ', 'tk-kw'], ['Quick start', 'tk-head']],
      [['$ ', 'tk-punc'], ['sam build --idea "yours" --deploy aws', 'tk-str']],
      [['', 'tk-punc']],
      [['## ', 'tk-kw'], ['Highlights', 'tk-head']],
      [['- ', 'tk-punc'], ['7+ years, 75+ projects shipped', 'tk-text']],
      [['- ', 'tk-punc'], ['RAG, multi-agent and voice AI in production', 'tk-text']],
      [['- ', 'tk-punc'], ['BS Computer Science, UET (scholarship)', 'tk-text']],
      [['', 'tk-punc']],
      [['## ', 'tk-kw'], ['Contact ', 'tk-head'], ['→ dev.usama.rehman@gmail.com', 'tk-fn']],
    ],
  },
]

export const stats = [
  { value: 7, suffix: '+', label: 'Years building software' },
  { value: 75, suffix: '+', label: 'Projects shipped' },
]

export const about = {
  whoami:
    'AI/ML engineer and full-stack developer. I design, build and scale AI-driven SaaS for startups and enterprises, from concept to deployment.',
  focus: [
    { key: 'ai_ml', value: 'Generative AI, LLMs, NLP, automation' },
    { key: 'full_stack', value: 'MERN, Python, FastAPI, Next.js' },
    { key: 'cloud', value: 'AWS, Azure, serverless, CI/CD, Docker' },
    { key: 'product', value: 'Scalable SaaS, APIs, microservices' },
  ],
  education:
    'BS Computer Science, University of Engineering and Technology (scholarship holder) · Cert: Fundamentals of Predictive Project Management',
}

// pipeline: [icon, step, tech] drawn left to right in the Projects section.
export const projects = [
  {
    file: 'sapling.py', accent: '#c4b5fd', image: '/projects/sapling.webp', line: 'Medical answers you can trust, grounded in patient data.', cls: 'Sapling', name: 'Sapling', tag: 'Healthcare RAG Platform',
    desc: 'Production GenAI healthcare assistant. Multi-stage RAG pipelines with MCP server orchestration over patient data. Hybrid dense and sparse retrieval, query rewriting and response validation to minimize hallucinations.',
    stack: ['LangChain', 'RAG', 'MCP', 'Hybrid search'],
    pipeline: [['?', 'Patient query', 'input'], ['↻', 'Query rewrite', 'LLM'], ['⌕', 'Hybrid retrieval', 'dense + sparse'], ['✦', 'LLM + MCP tools', 'LangChain'], ['✓', 'Validation', 'guardrails']],
  },
  {
    file: 'careviso.py', accent: '#fb923c', image: '/projects/careviso.webp', line: 'Every call transcribed, summarised and turned into tasks.', cls: 'CareViso', name: 'CareViso', tag: 'AI Voicebot and Meeting Assistant',
    desc: 'Enterprise voicebot for real-time call handling. Whisper transcription, GPT-4 summarization and task extraction, Twilio telephony, a React dashboard for call analytics, auto-scaling on Kubernetes.',
    stack: ['Whisper', 'GPT-4', 'Twilio', 'React', 'Kubernetes'],
    pipeline: [['☎', 'Live call', 'Twilio'], ['◌', 'Transcription', 'Whisper'], ['✦', 'Summary', 'GPT-4'], ['☑', 'Task extraction', 'GPT-4'], ['▦', 'Call analytics', 'React']],
  },
  {
    file: 'finbot.py', accent: '#a78bfa', image: '/projects/finbot.webp', line: 'Agents that read the filings, check compliance and write the report.', cls: 'FinBot', name: 'FinBot', tag: 'FinTech Multi-Agent System',
    desc: 'Multi-agent system on LangGraph for financial document analysis, regulatory compliance checks and automated reports. MCP servers let agents query databases, run calculations and generate visualizations on their own.',
    stack: ['LangGraph', 'MCP', 'Multi-agent'],
    pipeline: [['▤', 'Financial docs', 'input'], ['◇', 'Planner agent', 'LangGraph'], ['⚙', 'MCP tools', 'DB · calc'], ['⚖', 'Compliance agent', 'rules'], ['▦', 'Auto report', 'charts']],
  },
  {
    file: 'agriwise.py', accent: '#5eead4', image: '/projects/agriwise.webp', line: 'Field-ready advice for farmers, right inside WhatsApp.', cls: 'AgriWise', name: 'AgriWise', tag: 'Agricultural NLP Chatbot',
    desc: 'Advisory chatbot for farmers combining weather APIs, soil analysis and crop databases. Custom NER for agricultural entities, RAG over research papers, delivered through the WhatsApp Business API.',
    stack: ['NER', 'RAG', 'WhatsApp API'],
    pipeline: [['✉', 'WhatsApp msg', 'Business API'], ['⌗', 'Custom NER', 'crop entities'], ['⌕', 'RAG', 'research papers'], ['☁', 'Weather + soil', 'APIs'], ['➤', 'Advice reply', 'WhatsApp']],
  },
  {
    file: 'eduassist.py', accent: '#fcd34d', image: '/projects/eduassist.webp', line: 'Quizzes, grading and learning paths on autopilot.', cls: 'EduAssist', name: 'EduAssist', tag: 'EdTech AI Automation Platform',
    desc: 'Automated quiz generation, essay grading with feedback and personalized learning paths. Next.js frontend, FastAPI backend, PostgreSQL and Redis data layer.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis'],
    pipeline: [['▤', 'Course content', 'input'], ['?', 'Quiz generator', 'LLM'], ['✎', 'Essay grader', 'feedback'], ['↗', 'Learning path', 'personalized'], ['▣', 'Next.js app', 'FastAPI']],
  },
  {
    file: 'marketplace.py', accent: '#f472b6', image: '/projects/ai-marketplace.webp', line: 'One platform to publish, deploy and bill AI models.', cls: 'AIMarketplace', name: 'AI Marketplace', tag: 'Enterprise Multi-tenant SaaS',
    desc: 'Multi-tenant AI platform on a Kubernetes microservices architecture. Model marketplace, automated deployment pipelines, usage-based billing and Terraform plus Grafana observability.',
    stack: ['Kubernetes', 'Terraform', 'Grafana', 'Microservices'],
    pipeline: [['⇪', 'Model upload', 'tenant'], ['⟳', 'Deploy pipeline', 'CI/CD'], ['☸', 'Microservices', 'Kubernetes'], ['$', 'Usage billing', 'metered'], ['◔', 'Monitoring', 'Grafana']],
  },
]

export const clientWork = ['Charity Stars', 'Challenger Mode', 'Foods Home', 'Lemon Tart', 'Hotel Treats', 'Epic Consultants']

// Client builds from his previous site, with cover images.
export const clients = [
  // url: null = no public link (his old site pointed this one at Hotel Treats by mistake)
  { name: 'Epic Consultants', kind: 'Consultancy site', image: '/clients/epic-consultants.webp', url: null },
  { name: 'Hotel Treats', kind: 'Hotel booking', image: '/clients/hotel-treats.webp', url: 'https://www.hoteltreats.com/en' },
  { name: 'Challenger Mode', kind: 'Esports platform', image: '/clients/challenger-mode.webp', url: 'https://www.challengermode.com/' },
  { name: 'Charity Stars', kind: 'Charity auctions', image: '/clients/charity-stars.webp', url: 'https://www.charitystars.com/' },
  { name: 'Foods Home', kind: 'Food ordering', image: '/clients/foods-home.webp', url: 'https://foods-user-side.vercel.app/' },
  { name: 'Lemon Tart', kind: 'Bakery store', image: '/clients/lemon-tart.webp', url: 'https://lemontart.pk/' },
]

// Skills marquee: three rows, each mixing two areas. Colour = dot colour.
export const skillRows = [
  { label: 'GenAI + ML', color: '#c4b5fd', items: ['LangChain', 'LangGraph', 'LlamaIndex', 'OpenAI API', 'Claude API', 'RAG', 'MCP servers', 'Multi-agent', 'spaCy', 'PyTorch', 'TensorFlow', 'Hugging Face', 'LoRA / QLoRA', 'Scikit-Learn', 'XGBoost', 'OpenCV', 'YOLO'] },
  { label: 'Web + Voice', color: '#5eead4', items: ['React', 'Next.js', 'Vue.js', 'Tailwind', 'FastAPI', 'Django', 'Flask', 'Node.js', 'Express', 'GraphQL', 'WebSockets', 'Whisper', 'Twilio', 'AWS Polly', 'AWS Transcribe'] },
  { label: 'Data + Cloud', color: '#fda4af', items: ['Spark', 'Airflow', 'Pandas', 'PostgreSQL', 'MongoDB', 'Redis', 'Pinecone', 'Qdrant', 'FAISS', 'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions', 'MLflow', 'Grafana'] },
]

// Career. x / y = position on the growth curve (% of the chart, y from the top). diff: '+' added, '~' changed.
export const checkpoints = [
  {
    id: 'ckpt_01', x: 2, y: 88, company: 'Nextbridge Ltd.', role: 'Software Engineer', dates: 'Apr 2018 · Nov 2019',
    diff: [['+', 'full-stack features: MERN, Python, Next.js'], ['+', 'microservice components'], ['+', 'first LLM and automation integrations'], ['+', 'AWS/Azure deploys with Docker and CI/CD']],
  },
  {
    id: 'ckpt_02', x: 23, y: 58, company: 'Arbisoft', role: 'Software Engineer', dates: 'Dec 2019 · Jun 2021 · Remote',
    diff: [['+', 'enterprise REST APIs and microservices'], ['+', 'performance tuning, production issue resolution'], ['~', 'fully remote, cross-team Agile with QA and PM'], ['+', 'owns cloud deploys end to end']],
  },
  {
    id: 'ckpt_03', x: 43, y: 38, company: 'CureMD', role: 'Backend Engineer, Python', dates: 'Jul 2021 · Nov 2023 · Lahore',
    diff: [['+', 'Python backends: FastAPI and Express'], ['+', 'authentication, caching, speed work'], ['+', 'third-party and internal integrations'], ['+', 'code reviews and architecture planning']],
  },
  {
    id: 'ckpt_04', x: 70, y: 21, company: 'Mindvista', role: 'Generative AI Engineer', dates: 'Dec 2023 · Apr 2024',
    diff: [['+', 'Generative AI workflows and LLM features'], ['+', 'embeddings and ML pipelines'], ['+', 'backends for model operations'], ['~', 'role: backend → GenAI engineer']],
  },
  {
    id: 'ckpt_05', x: 88, y: 12, company: 'Virtusa', role: 'Senior AI/ML Engineer', dates: 'Dec 2023 · present',
    diff: [['+', 'leads architecture of AI-powered apps'], ['+', 'React and Next.js frontends'], ['+', 'CI/CD on AWS/Azure with Docker'], ['+', 'mentors junior engineers']],
  },
]

// git log --graph. lane 1 = side branch.
export const commits = [
  { hash: 'a7f3e21', ref: 'HEAD → main', msg: 'Senior AI/ML Engineer @ Virtusa', when: 'Dec 2023 · present', lane: 0, head: true },
  { hash: '4c19b08', ref: 'merge', msg: 'Merge branch mindvista', when: 'Apr 2024', lane: 0 },
  { hash: '5d02c11', ref: 'mindvista', msg: 'Generative AI Engineer @ Mindvista', when: 'Dec 2023 · Apr 2024', lane: 1 },
  { hash: '9e02d5c', ref: '', msg: 'Backend Engineer, Python @ CureMD', when: 'Jul 2021 · Nov 2023', lane: 0 },
  { hash: '61ad7f4', ref: '', msg: 'Software Engineer @ Arbisoft', when: 'Dec 2019 · Jun 2021', lane: 0 },
  { hash: '0b5e9a2', ref: 'initial', msg: 'Software Engineer @ Nextbridge', when: 'Apr 2018 · Nov 2019', lane: 0 },
]


// cx / cy = cluster centre in % of the plot box.
export const skillClusters = [
  { name: 'GENAI', color: '#c4b5fd', cx: 12, cy: 18, items: ['LangChain', 'LangGraph', 'LlamaIndex', 'OpenAI API', 'Claude API', 'MCP servers'] },
  { name: 'ML', color: '#f0abfc', cx: 44, cy: 16, items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'LoRA / QLoRA', 'XGBoost', 'YOLO'] },
  { name: 'VOICE', color: '#38bdf8', cx: 76, cy: 18, items: ['Whisper', 'Twilio', 'AWS Polly', 'Transcribe'] },
  { name: 'WEB', color: '#5eead4', cx: 12, cy: 64, items: ['React', 'Next.js', 'FastAPI', 'Node.js', 'Django', 'GraphQL'] },
  { name: 'DATA', color: '#a3e635', cx: 44, cy: 64, items: ['Spark', 'Airflow', 'PostgreSQL', 'MongoDB', 'Pinecone', 'Qdrant'] },
  { name: 'MLOPS', color: '#fda4af', cx: 76, cy: 64, items: ['Kubernetes', 'Terraform', 'Docker', 'MLflow', 'Grafana', 'AWS / Azure'] },
]

// Sections, in page order. `file` is the tab name each section header shows.
export const sections = [
  { id: 'top', file: 'about.ts', label: 'Intro' },
  { id: 'about', file: 'about.md', label: 'About' },
  { id: 'work', file: 'projects/', label: 'Projects' },
  { id: 'career', file: 'career.log', label: 'Career' },
  { id: 'stack', file: 'skills.vec', label: 'Skills' },
  { id: 'contact', file: 'contact.sh', label: 'Contact' },
]
