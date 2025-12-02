import { ArrowDown, Github, Linkedin, Send, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large gradient orbs */}
        <div className="floating-shape w-[600px] h-[600px] bg-primary/30 top-1/4 -left-48 animate-float" />
        <div className="floating-shape w-[500px] h-[500px] bg-purple-500/20 bottom-1/4 -right-32 animate-float-delayed" />
        <div className="floating-shape w-[300px] h-[300px] bg-blue-500/15 top-1/2 left-1/3 animate-float-slow" />
        
        {/* Morphing shape */}
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-primary/20 to-purple-500/10 animate-morph blur-2xl" />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/50 to-background" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Top Label */}
          <div className="animate-fade-up mb-8">
            <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm text-sm text-foreground/80">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for Opportunities
              <Sparkles className="w-4 h-4 text-primary" />
            </span>
          </div>

          {/* Main Title */}
          <div className="space-y-4 mb-8">
            <h1 className="hero-title animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-gradient">FRONTEND</span>
            </h1>
            <h1 className="hero-title text-outline animate-fade-up flex items-center justify-center gap-4" style={{ animationDelay: '0.2s' }}>
              DEV<span className="text-foreground">ELOPER</span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-12 animate-fade-in-delayed leading-relaxed">
            Hi, I'm <span className="text-foreground font-semibold">Eyob Molla</span> — a passionate 3rd-year 
            Software Engineering student at <span className="text-primary">Bahir Dar University</span>, specializing in crafting 
            intuitive and responsive user interfaces.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <a href="#projects">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-all duration-300 rounded-full px-8 gap-2 shadow-lg hover:shadow-primary/25 hover:scale-105">
                View My Work
                <ArrowDown className="w-4 h-4" />
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="outline" className="rounded-full px-8 border-border/50 hover:bg-primary/10 hover:border-primary/50 backdrop-blur-sm transition-all duration-300 hover:scale-105">
                Let's Connect
              </Button>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <span className="text-sm text-muted-foreground mr-2">Find me on</span>
            <div className="flex gap-3">
              {[
                { icon: Github, href: 'https://github.com', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: Send, href: 'https://t.me', label: 'Telegram' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-12 h-12 rounded-xl border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 backdrop-blur-sm hover:bg-primary/5"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute -bottom-8 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-muted-foreground">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-xs tracking-widest uppercase text-muted-foreground/70">Scroll</span>
            <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
              <div className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
