import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative bg-card/20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-primary text-xl">05.</span>
          <h2 className="text-3xl md:text-4xl font-bold">Certifications</h2>
          <div className="h-px bg-border flex-1 ml-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Glow effect behind */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl opacity-50 rounded-2xl" />
          
          <div className="relative bg-card border-2 border-primary/20 p-8 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full" />
            
            <div className="bg-gradient-to-br from-[#ffd700]/20 to-[#ffd700]/5 p-4 rounded-full border border-[#ffd700]/30 shrink-0">
              <Trophy className="w-12 h-12 text-[#ffd700]" />
            </div>
            
            <div className="space-y-2 z-10">
              <h3 className="text-2xl font-bold text-foreground">Data Analysis Bootcamp: Master Data Science Skills</h3>
              <p className="text-primary font-mono">Udemy</p>
              <div className="pt-4 mt-4 border-t border-border/50">
                <p className="text-sm font-mono text-muted-foreground break-all">
                  Certificate ID: <span className="text-secondary">UC-266858c6-b790-472e-ad02-7c59e2dce872</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
