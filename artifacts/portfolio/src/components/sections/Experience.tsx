import { motion } from "framer-motion";

const experiences = [
  {
    company: "MorpheLab",
    role: "AI Automation Engineer",
    duration: "2024 – Present",
    bullets: [
      "Built end-to-end AI automation pipelines using N8N.",
      "Integrated LLMs and external APIs for business workflow automation.",
      "Designed agentic systems with autonomous decision-making.",
      "Delivered measurable efficiency gains across client workflows."
    ],
    tags: ["N8N", "Agentic AI", "LLMs", "Workflow Automation", "API Integration"]
  },
  {
    company: "NeuroAPP",
    role: "ML Intern",
    duration: "2024",
    bullets: [
      "Applied ML techniques to real-world datasets.",
      "Built and evaluated predictive models.",
      "Contributed to AI feature development within a product team.",
      "Analyzed model performance using accuracy, ROC-AUC metrics."
    ],
    tags: ["Python", "Scikit-learn", "Machine Learning", "Data Analysis", "Model Evaluation"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-primary text-xl">02.</span>
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
          <div className="h-px bg-border flex-1 ml-4" />
        </motion.div>

        <div className="relative pl-8 md:pl-0">
          {/* Vertical Line */}
          <div className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-1/2 origin-top">
            <motion.div 
              className="absolute top-0 w-full bg-primary"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-21px] md:left-1/2 top-6 w-4 h-4 rounded-full bg-background border-2 border-primary md:-translate-x-1/2 z-10 ring-4 ring-background" />

                {/* Content Card */}
                <div className="md:w-1/2 bg-card border border-border p-6 rounded-xl hover:border-primary/50 transition-colors group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 mb-4 text-sm font-mono">
                      <span className="text-primary">{exp.company}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{exp.duration}</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <span className="text-secondary mt-1">▹</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-mono border border-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
