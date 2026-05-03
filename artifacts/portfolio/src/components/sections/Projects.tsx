import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Folder, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "SmartBite — AI-Powered Food Ordering Platform",
    featured: true,
    category: "AI/ML",
    description: "Full-stack food ordering app with Agentic AI Nutrition Chatbot. Uses ReAct reasoning loop, tool-use (menu search, nutrition calculator, order placement, history), JWT auth, admin dashboard, MongoDB persistence.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "LLM API", "Agentic AI", "Tool Use", "JWT"],
  },
  {
    id: 2,
    title: "TaxPulse — Automated Tax Deadline Notifier",
    featured: true,
    category: "Automation",
    description: "AI automation agent that monitors tax deadlines, sends personalized AI-written reminders via email/SMS, cron job scheduler, dashboard with deadline tracking, JWT auth.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "node-cron", "Nodemailer", "LLM API", "AI Agent"],
  },
  {
    id: 3,
    title: "AutoPublish — AI Content Publishing with N8N",
    featured: false,
    category: "Automation",
    description: "End-to-end content publishing automation workflow. N8N multi-step workflow with conditional branching, LLM content generation, AI review step, auto-publish to multiple platforms.",
    tags: ["N8N", "LLM API", "Workflow Automation", "REST APIs", "Webhooks"],
  },
  {
    id: 4,
    title: "RAG-Based Research Paper Synthesis",
    featured: false,
    category: "AI/ML",
    description: "RAG system processing research PDFs — chunking, embeddings, vector DB storage, LLM-powered context-aware Q&A, persistent chat history.",
    tags: ["Python", "RAG", "LLM", "Vector DB", "MongoDB", "Embeddings"],
  },
  {
    id: 5,
    title: "Customer Churn Prediction",
    featured: false,
    category: "AI/ML",
    description: "Trained 7+ ML models (Logistic Regression, XGBoost, Random Forest, etc.). Model selection using accuracy, ROC-AUC, confusion matrix.",
    tags: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Data Analysis"],
  },
  {
    id: 6,
    title: "AI-Based Sudoku Solver",
    featured: false,
    category: "AI/ML",
    description: "OCR digit extraction (PyTesseract) + Backtracking & Constraint Satisfaction solving. Computer vision meets AI search.",
    tags: ["Python", "PyTesseract", "NumPy", "Backtracking", "Computer Vision"],
  },
  {
    id: 7,
    title: "Netflix Movie Recommendation System",
    featured: false,
    category: "AI/ML",
    description: "Content-Based Filtering with Cosine Similarity. Personalized movie suggestions from user preferences.",
    tags: ["Python", "Pandas", "Scikit-learn", "Cosine Similarity", "Recommendation System"],
  }
];

export function Projects() {
  const [filter, setFilter] = useState("All");
  
  const filteredProjects = projects.filter(p => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-primary text-xl">04.</span>
          <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
          <div className="h-px bg-border flex-1 ml-4" />
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12">
          {["All", "AI/ML", "Automation"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-6 py-2 rounded-full font-mono text-sm transition-all duration-300 ${
                filter === tab 
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(0,212,255,0.4)]" 
                  : "bg-card border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -5 }}
                className="bg-card border border-border rounded-xl p-6 flex flex-col h-full group hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,212,255,0.15)] transition-all duration-300 relative overflow-hidden"
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <Folder className="w-10 h-10 text-primary stroke-1" />
                  <div className="flex gap-3 text-muted-foreground">
                    <a href="#" className="hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-primary transition-colors"><ExternalLink className="w-5 h-5" /></a>
                  </div>
                </div>

                {/* Title */}
                <div className="mb-4 relative z-10">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight mb-2">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className={`inline-block px-2 py-0.5 text-xs font-mono rounded bg-primary/10 border border-primary/20 ${project.category === 'Automation' ? 'text-secondary' : 'text-primary'}`}>
                      FEATURED · {project.category === 'Automation' ? 'AI Automation' : 'Agentic AI'}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow relative z-10">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground mt-auto relative z-10">
                  {project.tags.map(tag => (
                    <span key={tag} className="opacity-70 group-hover:opacity-100 transition-opacity">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
