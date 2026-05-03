import { motion } from "framer-motion";
import { 
  SiPython, SiTensorflow, SiScikitlearn, SiNumpy, SiPandas, 
  SiN8N, SiReact, SiNodedotjs, SiExpress, SiMongodb, 
  SiHtml5, SiCss3, SiJavascript, SiGit, SiGithub, SiDocker, SiPostman
} from "react-icons/si";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "Machine Learning" },
      { name: "Deep Learning" },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "RAG Systems" },
      { name: "NumPy", icon: SiNumpy },
      { name: "Pandas", icon: SiPandas },
      { name: "Data Visualization" }
    ]
  },
  {
    title: "Agentic AI & Automation",
    skills: [
      { name: "Agentic AI" },
      { name: "N8N", icon: SiN8N },
      { name: "LLM Tool Use" },
      { name: "Autonomous Agents" },
      { name: "Workflow Automation" },
      { name: "API Integration" }
    ]
  },
  {
    title: "Web & Backend",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "REST APIs" },
      { name: "HTML/CSS", icon: SiHtml5 },
      { name: "JavaScript", icon: SiJavascript }
    ]
  },
  {
    title: "Tools & DevOps",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Docker", icon: SiDocker },
      { name: "Postman", icon: SiPostman },
      { name: "VS Code" },
      { name: "Jupyter Notebook" },
      { name: "Google Colab" },
      { name: "MongoDB Atlas" }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-card/20">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-primary text-xl">03.</span>
          <h2 className="text-3xl md:text-4xl font-bold">Skills</h2>
          <div className="h-px bg-border flex-1 ml-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card border border-border rounded-xl p-8 hover:border-primary/30 transition-colors"
            >
              <h3 className="text-xl font-bold mb-6 text-foreground border-b border-border pb-4">{category.title}</h3>
              
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-lg text-sm text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.2)] transition-all cursor-default"
                  >
                    {skill.icon && <skill.icon className="w-4 h-4" />}
                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
