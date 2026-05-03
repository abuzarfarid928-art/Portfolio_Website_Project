import { motion } from "framer-motion";

const skills = [
  { name: "Machine Learning", progress: 88 },
  { name: "Agentic AI Systems", progress: 85 },
  { name: "AI Automation (N8N)", progress: 82 },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-mono text-primary text-xl">01.</span>
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <div className="h-px bg-border flex-1 ml-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
          {/* Left: Photo / Avatar placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 relative group"
          >
            <div className="aspect-square rounded-2xl relative z-10 overflow-hidden bg-card border border-border flex items-center justify-center bg-gradient-to-br from-card to-background">
              <span className="text-8xl font-bold text-muted-foreground/20 select-none">AF</span>
            </div>
            {/* Glowing ring under photo */}
            <div className="absolute inset-0 bg-primary rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0 translate-x-4 translate-y-4"></div>
            <div className="absolute inset-0 border-2 border-primary rounded-2xl z-0 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
          </motion.div>

          {/* Right: Bio & Skills */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-3 space-y-8"
          >
            <div className="text-muted-foreground text-lg leading-relaxed space-y-4">
              <p>
                I'm a Final Year Computer Science student at UET Peshawar, passionate about building AI-powered products that solve real-world problems. I specialize in Machine Learning, Deep Learning, and RAG Systems.
              </p>
              <p>
                Beyond traditional ML, I engineer Agentic AI systems — autonomous agents that reason, plan, and take actions using tools. I'm also an AI Automation Engineer, building intelligent workflows with N8N that eliminate repetitive tasks and unlock new capabilities.
              </p>
            </div>

            {/* Progress Bars */}
            <div className="space-y-5">
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm font-mono">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-primary">{skill.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-card rounded-full overflow-hidden border border-border">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary to-secondary relative"
                    >
                      <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            {/* Education Card */}
            <div className="bg-card/50 border border-border p-6 rounded-xl hover:border-primary/50 transition-colors duration-300">
              <div className="flex items-start gap-4">
                <span className="text-3xl">🎓</span>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">UET Peshawar</h3>
                  <p className="text-primary font-mono text-sm mb-2">B.Sc. Computer Science (2022–Present, 8th Semester)</p>
                  <p className="text-muted-foreground text-sm">Coursework: DSA, ML, AI, Data Science, OOP</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
