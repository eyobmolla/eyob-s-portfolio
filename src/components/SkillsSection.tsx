import { Code2, Palette, Layers, Terminal, Globe, Sparkles, Zap } from 'lucide-react';

const skills = [
  {
    name: 'HTML5',
    icon: Code2,
    level: 95,
    description: 'Semantic markup & accessibility',
  },
  {
    name: 'CSS3',
    icon: Palette,
    level: 90,
    description: 'Animations & modern layouts',
  },
  {
    name: 'JavaScript',
    icon: Terminal,
    level: 85,
    description: 'ES6+ & async programming',
  },
  {
    name: 'React',
    icon: Sparkles,
    level: 80,
    description: 'Components & hooks',
  },
  {
    name: 'Tailwind CSS',
    icon: Layers,
    level: 90,
    description: 'Utility-first styling',
  },
  {
    name: 'Bootstrap',
    icon: Globe,
    level: 85,
    description: 'Responsive frameworks',
  },
];

const additionalSkills = ['jQuery', 'Git', 'Responsive Design', 'UI/UX Principles', 'REST APIs', 'TypeScript', 'Figma', 'VS Code'];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-shape w-[500px] h-[500px] bg-blue-500/10 -bottom-48 -left-48 animate-float-slow" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm tracking-widest uppercase font-medium mb-6">
            <Zap className="w-4 h-4" />
            My Expertise
          </span>
          <h2 className="section-title">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
            Proficient in modern web technologies with a focus on creating beautiful, 
            responsive, and user-friendly interfaces.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <skill.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg group-hover:text-primary transition-colors duration-300">{skill.name}</h3>
                    <p className="text-sm text-muted-foreground">{skill.description}</p>
                  </div>
                </div>
                <span className="text-2xl font-bold font-display text-gradient">{skill.level}%</span>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-2 bg-muted/50 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
                  style={{ 
                    width: `${skill.level}%`,
                    background: 'var(--gradient-primary)'
                  }}
                />
                {/* Shine effect */}
                <div 
                  className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="glass-card p-8 text-center">
          <p className="text-muted-foreground mb-6 font-medium">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((skill, index) => (
              <span
                key={skill}
                className="px-5 py-2.5 rounded-full border border-border/50 bg-background/50 text-sm text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
