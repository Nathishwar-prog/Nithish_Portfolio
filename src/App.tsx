import { ReactNode, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Terminal as TerminalIcon, 
  Cpu, 
  Database, 
  Code2, 
  BrainCircuit,
  GraduationCap,
  Award,
  ChevronRight,
  Download,
  BarChart3,
  PieChart,
  LineChart as LineChartIcon,
  Search,
  Table,
  Layers,
  FileJson
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Terminal = ({ children }: { children: ReactNode }) => (
  <div className="terminal-window font-mono text-sm">
    <div className="terminal-header">
      <div className="terminal-dot bg-red-500" />
      <div className="terminal-dot bg-yellow-500" />
      <div className="terminal-dot bg-green-500" />
      <span className="ml-2 text-zinc-500 text-xs">nithish-r ~ data-analysis</span>
    </div>
    <div className="p-4 text-zinc-300">
      {children}
    </div>
  </div>
);

const SkillChart = () => {
  const data = [
    { name: 'Python', value: 95, color: '#fafafa' },
    { name: 'SQL', value: 90, color: '#a1a1aa' },
    { name: 'EDA', value: 85, color: '#71717a' },
    { name: 'ML', value: 80, color: '#52525b' },
    { name: 'FastAPI', value: 75, color: '#3f3f46' },
  ];

  return (
    <div className="h-[300px] w-full mt-8">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: -20, right: 20 }}>
          <XAxis type="number" hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#71717a', fontSize: 12, fontFamily: 'JetBrains Mono' }}
          />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '8px' }}
            itemStyle={{ color: '#fafafa', fontFamily: 'JetBrains Mono' }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Background Grid */}
      <div className="fixed inset-0 technical-grid pointer-events-none z-0" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-mono font-bold text-lg tracking-tighter"
          >
            NITHISH<span className="text-zinc-500">.ANALYTICS</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            {["Overview", "Analysis", "Projects", "Education"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="font-mono">
                <Download className="w-4 h-4 mr-2" />
                RESUME.PDF
              </Button>
              <Avatar className="w-8 h-8 border border-zinc-800">
                <AvatarImage src="https://picsum.photos/seed/nithish-avatar/100/100" />
                <AvatarFallback>NR</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section id="overview" className="mb-32">
          <div className="grid lg:grid-cols-[1fr_450px] gap-12 items-start">
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <div className="flex items-center gap-6 mb-8">
                <motion.div variants={fadeIn} className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-zinc-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <Avatar className="w-20 h-20 border-2 border-zinc-800 relative">
                    {/* REPLACE_PHOTO_HERE: Replace the src below with your profile photo URL */}
                    <AvatarImage 
                      src="https://picsum.photos/seed/nithish-profile/200/200" 
                      alt="Nithish R" 
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-zinc-900 text-zinc-500">NR</AvatarFallback>
                  </Avatar>
                </motion.div>
                <div>
                  <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400 mb-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    Data-Driven Decision Support
                  </motion.div>
                  <motion.div variants={fadeIn} className="text-sm font-mono text-zinc-500">
                    Based in Tamil Nadu, India
                  </motion.div>
                </div>
              </div>
              
              <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 glow-text leading-[0.9]">
                Data Analyst<br />
                <span className="text-zinc-500">& AI Engineer</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg text-zinc-400 max-w-2xl mb-8 leading-relaxed">
                Detail-oriented Data Analyst with strong skills in Python and SQL. 
                Experienced in data cleaning, exploratory analysis, and building 
                predictive models. Strong foundation in statistics and machine learning.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-wrap gap-4 mb-12">
                <Button className="rounded-full px-8 bg-white text-black hover:bg-zinc-200">
                  View Analysis
                </Button>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-900">
                    <Github className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-900">
                    <Linkedin className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-900">
                    <Mail className="w-5 h-5" />
                  </Button>
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="stat-card">
                  <div className="data-label">Datasets Cleaned</div>
                  <div className="data-value">500+</div>
                </div>
                <div className="stat-card">
                  <div className="data-label">Accuracy Rate</div>
                  <div className="data-value">94.2%</div>
                </div>
                <div className="stat-card">
                  <div className="data-label">SQL Queries</div>
                  <div className="data-value">10k+</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <Terminal>
                <div className="flex gap-2 mb-2">
                  <span className="text-green-400">➜</span>
                  <span className="text-blue-400">~</span>
                  <span className="text-zinc-100">python analyze_profile.py</span>
                </div>
                <div className="space-y-1 text-xs text-zinc-500">
                  <div>[INFO] Loading skills matrix...</div>
                  <div className="text-zinc-300">Python (Pandas, NumPy) - [██████████] 95%</div>
                  <div className="text-zinc-300">SQL (PostgreSQL, Redis) - [█████████░] 90%</div>
                  <div className="text-zinc-300">EDA & Statistical Analysis - [████████░░] 85%</div>
                  <div className="text-zinc-300">Machine Learning (Scikit-learn) - [████████░░] 80%</div>
                  <div className="mt-4 text-green-400">Analysis complete. High proficiency in data extraction.</div>
                </div>
              </Terminal>

              <Card className="bg-zinc-950/50 border-zinc-800 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-widest text-zinc-500">Skill Distribution</h3>
                  <BarChart3 className="w-4 h-4 text-zinc-500" />
                </div>
                <SkillChart />
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Analytical Approach Section */}
        <section id="analysis" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Analytical Workflow</h2>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Data Extraction",
                desc: "Expertise in complex SQL queries and data retrieval from PostgreSQL and Redis databases.",
                icon: <Search className="w-6 h-6" />,
                tools: ["SQL", "PostgreSQL", "Redis"]
              },
              {
                title: "Cleaning & Processing",
                desc: "Automating data cleaning pipelines using Python, Pandas, and NumPy for high-quality datasets.",
                icon: <Table className="w-6 h-6" />,
                tools: ["Pandas", "NumPy", "Python"]
              },
              {
                title: "Statistical Modeling",
                desc: "Applying regression and classification models to extract actionable business insights.",
                icon: <LineChartIcon className="w-6 h-6" />,
                tools: ["Scikit-learn", "Statistics", "EDA"]
              }
            ].map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="p-8 rounded-2xl bg-zinc-950/50 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    {step.icon}
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 text-zinc-400 group-hover:text-white transition-colors">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">{step.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.tools.map(tool => (
                      <Badge key={tool} variant="outline" className="text-[10px] border-zinc-800 text-zinc-500">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Data Projects</h2>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>

          <div className="grid gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-zinc-950/50 border-zinc-800 overflow-hidden group">
                <div className="grid md:grid-cols-2">
                  <div className="p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-4">
                      <span className="text-blue-500">01.</span>
                      RAG & DATA RETRIEVAL
                    </div>
                    <CardTitle className="text-4xl mb-4 group-hover:text-primary transition-colors tracking-tight">
                      AI Knowledge Assistant
                    </CardTitle>
                    <CardDescription className="text-lg text-zinc-400 mb-8 leading-relaxed">
                      Built a RAG system capable of processing 500+ documents. 
                      Implemented semantic search using FAISS vector database and 
                      integrated HuggingFace models for contextual response generation.
                    </CardDescription>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
                        <div className="text-[10px] font-mono text-zinc-500 uppercase mb-1">Vector DB</div>
                        <div className="text-sm font-bold">FAISS</div>
                      </div>
                      <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
                        <div className="text-[10px] font-mono text-zinc-500 uppercase mb-1">Backend</div>
                        <div className="text-sm font-bold">FastAPI</div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Button variant="outline" className="gap-2 rounded-full px-6">
                        <Github className="w-4 h-4" /> View Code
                      </Button>
                      <Button className="gap-2 rounded-full px-6 bg-white text-black hover:bg-zinc-200">
                        <ExternalLink className="w-4 h-4" /> Case Study
                      </Button>
                    </div>
                  </div>
                  <div className="bg-zinc-900/30 border-l border-zinc-800 p-10 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 data-grid-pattern opacity-20" />
                    <div className="relative z-10 w-full space-y-6">
                      <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800 shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-xs font-mono text-zinc-500">RETRIEVAL_LATENCY.ms</span>
                          <Badge variant="outline" className="text-[10px] text-green-500 border-green-500/20 bg-green-500/5">OPTIMIZED</Badge>
                        </div>
                        <div className="h-[150px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[
                              { t: 1, v: 45 }, { t: 2, v: 52 }, { t: 3, v: 48 }, 
                              { t: 4, v: 61 }, { t: 5, v: 55 }, { t: 6, v: 42 }, 
                              { t: 7, v: 38 }, { t: 8, v: 41 }
                            ]}>
                              <defs>
                                <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#fafafa" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#fafafa" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <Area type="monotone" dataKey="v" stroke="#fafafa" fillOpacity={1} fill="url(#colorV)" />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                        <div className="mt-4 flex justify-between text-[10px] font-mono text-zinc-500">
                          <span>AVG: 47ms</span>
                          <span>P99: 61ms</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Education & Certs */}
        <section id="education" className="mb-32">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight">Academic Background</h2>
                <div className="h-px flex-1 bg-zinc-800" />
              </div>
              
              <div className="space-y-12">
                {[
                  {
                    degree: "B.Tech Artificial Intelligence & Data Science",
                    school: "Dhanalakshmi Srinivasan Engineering College",
                    period: "Aug 2023 - May 2027",
                    details: "CGPA (Till 5th Sem): 74%",
                    icon: <GraduationCap className="w-5 h-5" />
                  },
                  {
                    degree: "S M H HR SEC SCHOOL",
                    school: "Bio Mathematics",
                    period: "Jun 2021 - May 2023",
                    details: "Higher Secondary Education",
                    icon: <GraduationCap className="w-5 h-5" />
                  }
                ].map((edu, idx) => (
                  <motion.div 
                    key={edu.degree}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l border-zinc-800"
                  >
                    <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-500">
                      {edu.icon}
                    </div>
                    <div className="text-xs font-mono text-zinc-500 mb-1">{edu.period}</div>
                    <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                    <p className="text-zinc-400 text-sm mb-2">{edu.school}</p>
                    <Badge variant="secondary" className="bg-zinc-900 text-zinc-500 border-zinc-800">
                      {edu.details}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight">Certifications</h2>
                <div className="h-px flex-1 bg-zinc-800" />
              </div>

              <div className="grid gap-4">
                {[
                  { name: "Programming in Python", issuer: "Simplilearn" },
                  { name: "Machine Learning", issuer: "Unified Mentor" },
                  { name: "Problem Solving", issuer: "HackerRank" },
                  { name: "ChatGPT & AI Tools Workshop", issuer: "ben10x" }
                ].map((cert, idx) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="p-4 rounded-xl bg-zinc-950/50 border border-zinc-800 flex items-center justify-between group hover:border-zinc-700 transition-all duration-300">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-500 group-hover:text-white transition-colors">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{cert.name}</h4>
                          <p className="text-xs text-zinc-500">{cert.issuer}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-20 border-t border-zinc-800">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter mb-6">Let's analyze your<br />data challenges.</h2>
              <p className="text-zinc-500 mb-8 max-w-md">
                Currently open for Data Analyst and AI Engineer roles. 
                Specialized in turning raw data into actionable intelligence.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-zinc-400">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm font-mono">nithi3823@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-mono">+91 9626811176</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-mono">Tamil Nadu, India</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-end items-start md:items-end">
              <div className="flex gap-4 mb-8">
                <Button variant="outline" size="icon" className="rounded-full w-12 h-12 hover:bg-zinc-900">
                  <Github className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full w-12 h-12 hover:bg-zinc-900">
                  <Linkedin className="w-5 h-5" />
                </Button>
              </div>
              <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.2em]">
                © 2026 NITHISH R // ANALYTICAL PORTFOLIO
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
