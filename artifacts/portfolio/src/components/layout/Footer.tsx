import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background relative mt-20 pb-8 pt-12 text-center footer-border">
      <div className="container mx-auto px-6 flex flex-col items-center justify-center gap-6">
        <div className="flex items-center gap-6">
          <a 
            href="https://github.com/abuzarfarid" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
            data-testid="link-footer-github"
          >
            <Github className="w-6 h-6" />
          </a>
          <a 
            href="#" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
            data-testid="link-footer-linkedin"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a 
            href="mailto:22pwbcs0907@uetpeshawar.edu.pk" 
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
            data-testid="link-footer-email"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
        <div className="font-mono text-sm text-muted-foreground">
          <p>Designed & Built by Abu Zar Farid</p>
          <p className="mt-2 text-xs opacity-60">© 2026 All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
