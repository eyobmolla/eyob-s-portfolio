import { GraduationCap, Target, Briefcase, Award, Code2, Users } from 'lucide-react';

const stats = [
  { value: '10+', label: 'Projects', icon: Code2 },
  { value: '3rd', label: 'Year Student', icon: GraduationCap },
  { value: '6+', label: 'Technologies', icon: Award },
];

const infoCards = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Bachelor of Science in Software Engineering',
    detail: 'Bahir Dar University • Expected 2026',
  },
  {
    icon: Target,
    title: 'Focus Area',
    description: 'Frontend Development with expertise in React, modern JavaScript, and responsive design principles.',
    detail: null,
  },
  {
    icon: Briefcase,
    title: 'Experience',
    description: 'Currently building my portfolio through academic projects and personal endeavors. Eager for internship opportunities.',
    detail: null,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-shape w-[400px] h-[400px] bg-primary/10 top-0 right-0" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm tracking-widest uppercase font-medium mb-6">
            <Users className="w-4 h-4" />
            About Me
          </span>
          <h2 className="section-title">
            Building Digital
            <br />
            <span className="text-gradient">Experiences</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div>
            <div className="glass-card p-8 mb-8">
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I am a dedicated Software Engineering student at Bahir Dar University, currently in my 3rd year 
                with an expected graduation in 2026. My journey in technology began with a curiosity about how 
                websites work, which evolved into a deep passion for frontend development.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I specialize in creating clean, responsive, and user-friendly interfaces using modern web 
                technologies. My goal is to bridge the gap between design and functionality, ensuring every 
                project I work on delivers an exceptional user experience.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="glass-card p-6 text-center group hover:border-primary/50 transition-all duration-500"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-3xl font-bold font-display text-gradient mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Cards */}
          <div className="space-y-5">
            {infoCards.map((card, index) => (
              <div
                key={card.title}
                className="service-card group"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex items-start gap-5">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <card.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    {/* Glow effect */}
                    <div className="absolute inset-0 w-14 h-14 rounded-2xl bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold font-display mb-2 group-hover:text-primary transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {card.description}
                    </p>
                    {card.detail && (
                      <p className="text-sm text-primary mt-3 font-medium">
                        {card.detail}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
