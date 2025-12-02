import { ArrowDown, Github, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Top Label */}
          <div className="animate-fade-up mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm text-sm text-muted-foreground">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Software Engineering Student
            </span>
          </div>

          {/* Main Title */}
          <div className="space-y-2 mb-8">
            <h1 className="hero-title animate-fade-up" style={{ animationDelay: '0.1s' }}>
              FRONTEND
            </h1>
            <h1 className="hero-title text-outline animate-fade-up" style={{ animationDelay: '0.2s' }}>
              DEVELOPER
            </h1>
          </div>

          {/* Subtitle */}
          <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-10 animate-fade-in-delayed">
            Hi, I'm <span className="text-foreground font-semibold">Eyob Molla</span> — a passionate 3rd-year 
            Software Engineering student at Bahir Dar University, specializing in crafting 
            intuitive and responsive user interfaces.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <a href="#projects">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity rounded-full px-8 gap-2">
                View My Work
                <ArrowDown className="w-4 h-4" />
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="outline" className="rounded-full px-8 border-border/50 hover:bg-card/50">
                Connect With Me
              </Button>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
            <span className="text-xs tracking-widest uppercase">Scroll Down</span>
            <ArrowDown className="w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
