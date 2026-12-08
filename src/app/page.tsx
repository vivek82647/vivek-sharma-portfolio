'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BrainCircuit,
  BriefcaseBusiness, CheckCircle2, Code2, Database, Download, ExternalLink,
  Github, GraduationCap, Linkedin, Mail, Menu, Moon, Network, Phone,
  ShieldCheck, Sparkles, Sun, Terminal, X, Zap,
} from 'lucide-react';

const github = 'https://github.com/vivek82647';
const linkedin = 'https://www.linkedin.com/in/vivek-sharma-83711a302';
const email = 'viveksharma82647@gmail.com';
const phone = '+91-7249892871';

const projects = [
  {
    number: '01', name: 'AIRA', subtitle: 'Face-Recognition Attendance System', category: 'Computer Vision',
    description: 'Face-recognition attendance platform with student self-registration, CCTV agent integration and student records.',
    stack: ['InsightFace', 'Flask / FastAPI', 'Neon PostgreSQL', 'Docker'],
    repo: 'https://github.com/vivek82647/AIRA', type: 'aira', featured: true,
    detail: 'Built and deployed on Hugging Face Spaces with a custom Dockerfile. Added student self-registration links, CCTV agent integration and an Android WebView APK; addressed SQLite concurrency and duplicate-registration issues.',
  },
  {
    number: '02', name: 'INTERVEX AI', subtitle: 'AI Mock Interview & Assessment Platform', category: 'LLM Applications',
    description: 'Mock-interview and assessment platform with voice interaction, live monitoring and AI-assisted coding evaluation.',
    stack: ['FastAPI', 'Next.js 14', 'SQLite / PostgreSQL', 'Groq / LLaMA'],
    repo: 'https://github.com/vivek82647/INTERVEX-AI-', type: 'intervex', featured: true,
    detail: 'The repository README describes a Groq-powered AI interview and assessment platform with browser speech input/output, OTP authentication in the broader project work, WebSocket live monitoring and an LLM-based coding-answer evaluator with partial marking. The current public README documents a local SQLite setup.',
  },
  {
    number: '03', name: 'TRIKAL', subtitle: 'Custom LLM & Real-Time Vision Assistant', category: 'Deep Learning',
    description: 'A from-scratch GPT-style transformer and real-time conversational assistant combining webcam/screen input with speech and language components.',
    stack: ['PyTorch', 'Transformer', 'Custom BPE', 'FastAPI / WebSocket'],
    repo: 'https://github.com/vivek82647/TRIKAL', type: 'trikal', featured: true,
    detail: 'The repository describes a real-time vision assistant with webcam and screen capture, custom vision, STT, LLM and TTS services. Your resume also describes an approximately 110M-parameter GPT-style transformer with RoPE, RMSNorm and SwiGLU, trained on over one billion tokens, plus a Mini-ResNet / CenterNet-style vision module.',
  },
  {
    number: '04', name: 'VisionGuard AI', subtitle: 'AI Surveillance Platform', category: 'Computer Vision',
    description: 'AI surveillance platform designed for fire, smoke, violence and theft detection from live camera streams.',
    stack: ['YOLOv8', 'FastAPI', 'Next.js', 'WebSocket'],
    repo: '', type: 'vision', featured: true,
    detail: 'Your resume describes live camera streaming over WebSocket, footfall analytics and PDF / CSV reporting. No matching public repository was found in the connected GitHub account, so this project is presented without an invented repository link.',
  },
  {
    number: '05', name: 'AI Learning & Placement Platform', subtitle: 'Faculty Portal · Phase 3', category: 'EdTech + AI',
    description: 'Faculty portal built as part of a five-developer team, supporting AI-assisted academic workflows.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Gemini API'],
    repo: '', type: 'learning', featured: true,
    detail: 'Your resume describes an AI-assisted question bank, student analytics, mock-interview evaluation and PDF / Excel report export. This was a team project; no public repository link was supplied.',
  },
  {
    number: '06', name: 'MedVerify', subtitle: 'AI-Assisted Medicine Verification', category: 'AI / ML',
    description: 'Medicine verification using database matching, QR/barcode scanning and OCR, with optional CNN checks.',
    stack: ['FastAPI', 'OCR', 'QR / Barcode', 'Python'],
    repo: 'https://github.com/vivek82647/medverify', type: 'medverify', featured: true,
    detail: 'The repository documents fuzzy-match medicine verification, QR/barcode and OCR scanning, optional CNN anomaly/classifier checks, input validation, upload security, rate limiting and automated tests.',
  },
  {
    number: '07', name: 'Nexus-Gen', subtitle: 'Autonomous Media Generation Platform', category: 'AI / ML',
    description: 'Turns Hindi, Hinglish and English prompts into short cinematic videos using generated scenes, voiceover and music.',
    stack: ['Python', 'FastAPI', 'MoviePy', 'FFmpeg', 'WebSocket'],
    repo: 'https://github.com/vivek82647/Nexus-Gen-', type: 'nexus', featured: true,
    detail: 'The repository describes multilingual prompt processing, parallel image generation, gTTS voiceover, synthesized ambient music, MoviePy editing, transitions and WebSocket progress updates.',
  },
  {
    number: '08', name: 'DataSense AI', subtitle: 'AI-Powered Data Analyzer', category: 'Data',
    description: 'CSV analysis workflow with automated cleaning, exploratory analysis, visualizations, AutoML and natural-language data chat.',
    stack: ['FastAPI', 'Pandas', 'Scikit-learn', 'Plotly'],
    repo: 'https://github.com/vivek82647/DATA-SCIENTIST-AI-AGENT', type: 'datasense', featured: true,
    detail: 'The repository README documents CSV upload, data cleaning, EDA, classification/regression AutoML, feature importance, confusion matrices, Hinglish insights, chat with data and cleaned CSV export.',
  },
  {
    number: '09', name: 'Data Annotator Agent', subtitle: 'Human-in-the-Loop Annotation System', category: 'Data',
    description: 'AI-assisted annotation workflow for text, CSV and images with auditing and human review.',
    stack: ['Python', 'AI Agents', 'Streamlit', 'COCO / YOLO'],
    repo: 'https://github.com/vivek82647/Data-Annotator-Agent', type: 'annotator', featured: false,
    detail: 'The repository describes ingestion, annotation and auditor agents, asynchronous batch processing, cost estimation, a human-in-the-loop Streamlit dashboard and CSV/Excel, COCO and YOLO exporters.',
  },
  {
    number: '10', name: 'MeetShare', subtitle: 'Collaborative Video Meetings', category: 'Web Development',
    description: 'Video meeting app with simultaneous screen sharing, chat, meeting controls, captions and an AI copilot.',
    stack: ['Node.js', 'WebRTC', 'WebSocket', 'Groq'],
    repo: '', type: 'meetshare', featured: false,
    detail: 'The project documentation describes multi-participant video meetings, simultaneous screen sharing, chat, host controls, browser captions, local recording and a Groq-powered AI copilot. The repository is private, so no public source link is displayed.',
  },
  {
    number: '11', name: 'Student Performance Analysis', subtitle: 'Data Analysis & Visualization', category: 'Data',
    description: 'Explores student performance data to identify patterns and factors associated with academic results.',
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    repo: 'https://github.com/vivek82647/Student-Performance-Analysis-System', type: 'student', featured: false,
    detail: 'The repository describes structured dataset analysis, visualizations and insights into factors such as study time, attendance and student scores.',
  },
  {
    number: '12', name: 'StealthPro AI', subtitle: 'AI Writing Analysis & Naturalizer', category: 'AI / ML',
    description: 'Writing analysis and rewriting application with document export capabilities.',
    stack: ['Python', 'FastAPI', 'React', 'OpenAI API'],
    repo: 'https://github.com/vivek82647/StealthPro-AI-Writing-Naturalizer', type: 'stealth', featured: false,
    detail: 'The repository README describes text analysis, natural-style rewriting and PDF/DOCX export through API endpoints.',
  },
];

const moreRepositories = [
  ['Live Voice Translator', 'Live-Voice-Translator'],
  ['AIRA Beats', 'AIRA-beats-'],
  ['Automated WhatsApp Agent', 'Automated-Whatspp-Agent'],
  ['Mock Interview Agent', 'Mock-Interview-Agent'],
  ['Web Creation AI Agent', 'Web-Creation--AI-Agent'],
  ['AirWriteAI', 'AirWriteAI'],
  ['Student Portal – Intervex', 'student-portal-intervex-'],
  ['Movie Recommender', 'movie-recommender'],
  ['Online Attendance App', 'online-attendence-app'],
  ['Marsk System', 'Marsk-system'],
  ['Virtual Light Effect', 'Virtual-Light-Effect'],
];

const skillGroups = [
  { icon: Code2, title: 'Programming', items: 'Python · SQL · JavaScript fundamentals', tone: 'violet' },
  { icon: BrainCircuit, title: 'AI & Machine Learning', items: 'PyTorch · YOLOv8 · OpenCV · NLP · LLM APIs', tone: 'blue' },
  { icon: Network, title: 'Backend & APIs', items: 'FastAPI · Flask · REST APIs · WebSocket', tone: 'green' },
  { icon: Terminal, title: 'Frontend', items: 'React · Next.js · HTML · CSS', tone: 'pink' },
  { icon: Database, title: 'Databases', items: 'PostgreSQL · SQLite · MySQL', tone: 'cyan' },
  { icon: ShieldCheck, title: 'Data & Quality', items: 'Data annotation · AI evaluation · Quality review · Reporting', tone: 'orange' },
  { icon: Zap, title: 'Tools & Deployment', items: 'Git · GitHub · Docker · Vercel · Render · Hugging Face Spaces', tone: 'violet' },
  { icon: Sparkles, title: 'Product Thinking', items: 'Prompt engineering · Excel reporting · Iterative problem solving', tone: 'blue' },
];

const experience = [
  { date: '6 months', role: 'Data Science Intern', org: 'Vigo Technoworld · Nagpur', desc: 'Worked on machine-learning model building and training, data preparation and AI project data operations.' },
  { date: '3 months', role: 'Data Annotation', org: 'Shift · Remote', desc: 'Annotated and reviewed data for AI training projects, following client guidelines and quality standards.' },
  { date: '3 months', role: 'Freelance AI Evaluator', org: 'Outlier · Remote', desc: 'Evaluated AI model responses for quality, accuracy and guideline compliance.' },
];

function ProjectVisual({ type }: { type: string }) {
  return <div className={`project-visual ${type}`} aria-hidden="true">
    <div className="visual-top"><span className="visual-dot"/><span className="visual-brand">{type === 'aira' ? 'AIRA / ADMIN' : type === 'intervex' ? 'INTERVEX / LIVE' : type === 'trikal' ? 'TRIKAL / MODEL' : type === 'vision' ? 'VISIONGUARD / FEED' : type === 'learning' ? 'FACULTY / PORTAL' : type === 'medverify' ? 'MEDVERIFY / SCAN' : type === 'nexus' ? 'NEXUS-GEN / STUDIO' : type === 'datasense' ? 'DATASENSE / ANALYTICS' : type === 'annotator' ? 'ANNOTATOR / REVIEW' : type === 'meetshare' ? 'MEETSHARE / ROOM' : type === 'student' ? 'STUDENT / INSIGHTS' : 'STEALTHPRO / EDITOR'}</span><span className="visual-menu">•••</span></div>
    {type === 'aira' && <><div className="aira-layout"><div className="visual-side"><i/><i/><i/><i/></div><div className="aira-main"><div className="visual-greeting">Attendance overview</div><div className="metric-row"><b>Live<small>Attendance</small></b><b>Student<small>Records</small></b><b>Daily<small>Reports</small></b></div><div className="bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div></div></>}
    {type === 'intervex' && <><div className="interview-panel"><div className="avatar-orbit"><BrainCircuit size={31}/></div><div><strong>AI Interview Session</strong><small>Live assessment · Connected</small><div className="wave-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div></div><div className="visual-pills"><i/> Candidate connected <i/> AI evaluation ready</div></>}
    {type === 'trikal' && <><div className="code-lines"><span>01&nbsp; model = Transformer(config)</span><span>02&nbsp; tokens = tokenizer.encode(text)</span><span>03&nbsp; logits = model(tokens)</span><span>04&nbsp; loss.backward()</span><span className="code-highlight">05&nbsp; inference.generate()</span></div><div className="model-chip">110M <small>parameter-scale model · as described in resume</small></div></>}
    {type === 'vision' && <><div className="camera-frame"><div className="scan-box"><span>DETECTION REGION</span></div><div className="scan-line"/></div><div className="detection-list"><span>● Camera stream</span><span>● Event analytics</span><span>● Report export</span></div></>}
    {type === 'learning' && <><div className="learning-grid"><b><GraduationCap/>Question bank</b><b><Database/>Student analytics</b><b><BrainCircuit/>AI evaluation</b><b><Download/>Reports</b></div><div className="learning-progress"><i/></div></>}
    {type === 'medverify' && <div className="generic-visual"><div className="scan-card"><span>MEDICINE VERIFICATION</span><b>Product match found</b><small>Database · OCR · QR / Barcode</small><div className="scan-progress"><i/></div></div><div className="mini-stat-row"><b>OCR <small>Text scan</small></b><b>QR <small>Decode</small></b><b>AI <small>Optional CNN</small></b></div></div>}
    {type === 'nexus' && <div className="generic-visual"><div className="scene-row"><i/><i/><i/><i/></div><div className="code-lines"><span>01&nbsp; prompt = "Create a cinematic story"</span><span>02&nbsp; scenes = generate_scenes(prompt)</span><span>03&nbsp; voice = synthesize_voiceover()</span><span className="code-highlight">04&nbsp; video = render_timeline()</span></div></div>}
    {type === 'datasense' && <div className="generic-visual"><div className="metric-row"><b>EDA<small>Explore</small></b><b>AutoML<small>Train</small></b><b>CSV<small>Export</small></b></div><div className="bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="visual-pills"><i/> Data cleaned <i/> Insights ready</div></div>}
    {type === 'annotator' && <div className="generic-visual"><div className="annotation-row"><span>INPUT</span><b>Text · CSV · Image</b></div><div className="annotation-row"><span>AGENT</span><b>Annotator + Auditor</b></div><div className="annotation-row"><span>REVIEW</span><b>Human-in-the-loop</b></div><div className="visual-pills"><i/> COCO <i/> YOLO <i/> CSV / Excel</div></div>}
    {type === 'meetshare' && <div className="generic-visual"><div className="meeting-grid"><i/><i/><i/><i/></div><div className="visual-pills"><i/> Live meeting <i/> Screen sharing <i/> AI copilot</div></div>}
    {type === 'student' && <div className="generic-visual"><div className="metric-row"><b>Study<small>Time</small></b><b>Attendance<small>Patterns</small></b><b>Scores<small>Trends</small></b></div><div className="bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>}
    {type === 'stealth' && <div className="generic-visual"><div className="editor-lines"><i/><i/><i/><i/><i/></div><div className="visual-pills"><i/> Analyze <i/> Rewrite <i/> Export</div></div>}
  </div>;
}

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState<number | null>(null);
  const filters = ['All', 'AI / ML', 'Web Development', 'Data'];
  const filtered = projects.filter((p) => activeFilter === 'All' || (activeFilter === 'AI / ML' && ['Computer Vision','LLM Applications','Deep Learning','AI / ML'].includes(p.category)) || (activeFilter === 'Web Development' && p.category === 'Web Development') || (activeFilter === 'Data' && p.category === 'Data'));

  return <main className={dark ? 'site dark' : 'site light'}>
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Vivek Sharma home"><span>VS</span><b>Vivek Sharma</b></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['Home','Projects','About','Experience','Achievements','Contact'].map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{n}</a>)}
      </nav>
      <div className="nav-actions"><button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero section-wrap" id="home">
      <div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES</div><p className="hello">Hi, I’m</p><h1>Vivek <em>Sharma</em></h1><div className="hero-role">AI &amp; Machine Learning Engineer <span aria-hidden="true">|</span> Python Developer</div><p className="hero-desc">I build Python-powered applications and practical AI/ML solutions, from computer vision systems to data-driven tools.</p><div className="hero-actions"><a className="btn primary" href="#projects">View Projects <ArrowRight size={16}/></a><a className="btn secondary" href="/resume.pdf" download>Download Resume <Download size={15}/></a></div><div className="socials"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${email}`} aria-label="Email"><Mail/></a></div></div>
      <div className="hero-art"><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/><div className="hero-grid"/><Image src="/images/vivek-cutout.webp" alt="Vivek Sharma in a blazer" className="portrait" width={1125} height={1239} priority/><div className="hero-caption"><span className="caption-icon"><Code2 size={18}/></span><span><b>AI & Software</b><small>Building practical products</small></span></div></div>
      <a className="scroll-cue" href="#projects"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    </section>

    <section className="intro-strip"><div><strong>AI & ML</strong><span>Intelligent systems</span></div><div><strong>Development</strong><span>Web applications</span></div><div><strong>Data</strong><span>Insights & analytics</span></div><div><strong>Quality</strong><span>Reliable experiences</span></div></section>

    <section className="projects-section section-wrap" id="projects">
      <div className="section-heading"><div><span className="section-kicker">01 / SELECTED WORK</span><h2>Things I’ve <em>built.</em></h2><p>Selected projects demonstrating Python development, AI/ML engineering and applied problem-solving.</p></div><a className="text-link" href={github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={16}/></a></div>
      <div className="filters">{filters.map((f) => <button key={f} onClick={() => setActiveFilter(f)} className={activeFilter === f ? 'filter active' : 'filter'}>{f}</button>)}</div>
      <div className="project-grid">{filtered.map((p) => <article className="project-card" key={p.name}><button className="project-open" onClick={() => setSelected(projects.findIndex(x => x.name === p.name))} aria-label={`View ${p.name} details`}><ArrowUpRight size={18}/></button><ProjectVisual type={p.type}/><div className="project-meta"><span>{p.number} / {p.category}</span><span className="project-indicator"/></div><h3>{p.name}</h3><h4>{p.subtitle}</h4><p>{p.description}</p><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-bottom"><button className="details-link" onClick={() => setSelected(projects.findIndex(x => x.name === p.name))}>Explore project <ArrowRight size={15}/></button>{p.repo && <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.name} GitHub repository`}><Github size={17}/></a>}</div></article>)}</div>
      <div className="more-repos"><div className="more-repos-heading"><div><span className="section-kicker">MORE ON GITHUB</span><h3>More experiments & repositories</h3><p>Additional repositories from my GitHub profile. Open each repository for source code and current details.</p></div><a className="text-link" href={github} target="_blank" rel="noreferrer">View all repositories <ArrowUpRight size={16}/></a></div><div className="repo-chip-grid">{moreRepositories.map(([label, repo]) => <a key={repo} href={`https://github.com/vivek82647/${repo}`} target="_blank" rel="noreferrer"><Github size={15}/>{label}<ArrowUpRight size={13}/></a>)}</div></div>
    </section>

    <section className="about-section section-wrap" id="about"><div className="about-photo-wrap"><div className="about-photo-bg"/><Image src="/images/vivek-cutout.webp" alt="Vivek Sharma portrait" width={1125} height={1239} className="about-photo"/><div className="about-stamp"><Sparkles size={16}/> CURIOUS BY NATURE</div></div><div className="about-copy"><span className="section-kicker">02 / A LITTLE ABOUT ME</span><h2>Curiosity meets <em>execution.</em></h2><p className="about-lead">I’m a Computer Science graduate interested in building useful technology — from AI-powered applications to data-driven tools and dependable software.</p><p>My work has exposed me to AI data operations, annotation, model-response evaluation and full-stack product development. I enjoy learning by building, understanding how systems behave, and improving the details that make software useful.</p><div className="about-pill-grid"><div><BrainCircuit/><b>AI & ML</b><small>Models & applications</small></div><div><Code2/><b>Development</b><small>APIs & web products</small></div><div><Database/><b>Data</b><small>Preparation & insights</small></div><div><ShieldCheck/><b>Quality</b><small>Review & evaluation</small></div></div><a className="text-link" href="#experience">Explore my journey <ArrowUpRight size={16}/></a></div></section>

    <section className="skills-section" id="skills"><div className="section-wrap"><div className="section-heading centered"><div><span className="section-kicker">03 / TOOLKIT</span><h2>My technical <em>skills.</em></h2><p>Technologies and working areas reflected in my projects and experience.</p></div></div><div className="skills-grid">{skillGroups.map((s) => {const Icon = s.icon; return <article className={`skill-card ${s.tone}`} key={s.title}><div className="skill-icon"><Icon size={21}/></div><h3>{s.title}</h3><p>{s.items}</p></article>})}</div></div></section>

    <section className="experience-section section-wrap" id="experience"><div className="section-heading"><div><span className="section-kicker">04 / MY JOURNEY</span><h2>Experience & <em>education.</em></h2><p>A snapshot of my professional experience and academic background.</p></div></div><div className="journey-layout"><div className="timeline">{experience.map((e) => <article className="timeline-item" key={e.role}><div className="timeline-marker"><BriefcaseBusiness size={16}/></div><div className="timeline-content"><span className="timeline-date">{e.date}</span><h3>{e.role}</h3><h4>{e.org}</h4><p>{e.desc}</p></div></article>)}</div><aside className="education-card"><div className="edu-icon"><GraduationCap size={27}/></div><span className="section-kicker">EDUCATION</span><h3>B.Tech in Computer Science Engineering</h3><p>Priyadarshini Bhagwati College of Engineering</p><p>RTMNU · Nagpur</p><div className="edu-divider"/><div className="edu-row"><span>Graduation</span><b>2026</b></div><div className="edu-row"><span>CGPA</span><b>6.9 / 10</b></div><div className="edu-row"><span>12th</span><b>78%</b></div><div className="edu-row"><span>10th</span><b>84.20%</b></div></aside></div></section>

    <section className="achievements-section" id="achievements"><div className="section-wrap"><div className="section-heading"><div><span className="section-kicker">05 / MILESTONES</span><h2>Recognition & <em>milestones.</em></h2><p>Academic, professional and project milestones.</p></div></div><div className="achievement-grid"><article className="achievement-feature"><div className="award-icon"><Award size={28}/></div><div><span className="section-kicker">RESEARCH MILESTONE</span><h3>IEEE ICCMRAI 2026</h3><p>Paper accepted for presentation and publication, as shared in my academic record.</p></div><span className="award-mark">IEEE</span></article><article className="achievement-card"><Sparkles/><h3>Hands-on building</h3><p>Experience across AI applications, data workflows and full-stack project delivery.</p></article><article className="achievement-card"><CheckCircle2/><h3>AI data operations</h3><p>Annotation, quality review and AI response evaluation experience.</p></article></div></div></section>

    <section className="contact-section section-wrap" id="contact"><div className="contact-copy"><span className="section-kicker">06 / GET IN TOUCH</span><h2>Let’s build something <em>meaningful.</em></h2><p>Have a role, project or idea in mind? I’m interested in AI/ML engineering and Python development opportunities.</p><div className="contact-links"><a href={`mailto:${email}`}><span><Mail/></span><div><small>Email</small><b>{email}</b></div><ArrowUpRight/></a><a href={linkedin} target="_blank" rel="noreferrer"><span><Linkedin/></span><div><small>LinkedIn</small><b>Connect professionally</b></div><ArrowUpRight/></a><a href={github} target="_blank" rel="noreferrer"><span><Github/></span><div><small>GitHub</small><b>Explore repositories</b></div><ArrowUpRight/></a><a href={`tel:${phone}`}><span><Phone/></span><div><small>Phone</small><b>{phone}</b></div><ArrowUpRight/></a></div></div><div className="contact-panel"><div className="contact-panel-glow"/><span className="section-kicker">OPEN TO THE NEXT CHALLENGE</span><div className="contact-orbit"><div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><div className="orbit-core">VS</div><Sparkles className="orbit-spark spark-a"/><Sparkles className="orbit-spark spark-b"/></div><h3>Let’s connect.</h3><p>Good work starts with a conversation.</p><a className="btn primary" href={`mailto:${email}?subject=Let's%20connect`}>Send me an email <ArrowUpRight size={16}/></a></div></section>

    <footer className="footer"><a className="brand" href="#home"><span>VS</span><b>Vivek Sharma</b></a><p>AI &amp; Machine Learning Engineer · Python Developer</p><div className="footer-links"><a href="#home">Home</a><a href="#projects">Projects</a><a href="#about">About</a><a href="#contact">Contact</a></div><div className="footer-bottom"><span>© 2026 Vivek Sharma. Built with care.</span><span>Designed to make ideas visible <HeartIcon/></span></div></footer>

    {selected !== null && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="project-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X/></button><span className="section-kicker">PROJECT / {projects[selected].number}</span><h2>{projects[selected].name}</h2><h3>{projects[selected].subtitle}</h3><p>{projects[selected].detail}</p><div className="tags">{projects[selected].stack.map(s => <span key={s}>{s}</span>)}</div>{projects[selected].repo && <a className="btn primary" href={projects[selected].repo} target="_blank" rel="noreferrer">View GitHub repository <ExternalLink size={15}/></a>}</div></div>}
  </main>;
}

function HeartIcon() { return <span className="heart">♥</span>; }
