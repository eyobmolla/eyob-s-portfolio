import { Code2, Palette, Layers, Terminal, Globe, Sparkles } from 'lucide-react';

const skills = [
  {
    name: 'HTML5',
    icon: Code2,
    level: 95,
    color: 'from-orange-500 to-orange-600',
  },
  {
    name: 'CSS3',
    icon: Palette,
    level: 90,
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'JavaScript',
    icon: Terminal,
    level: 85,
    color: 'from-yellow-500 to-yellow-600',
  },
  {
    name: 'React',
    icon: Sparkles,
    level: 80,
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    name: 'Tailwind CSS',
    icon: Layers,
    level: 90,
    color: 'from-teal-500 to-teal-600',
  },
  {
    name: 'Bootstrap',
    icon: Globe,
    level: 85,
    color: 'from-purple-500 to-purple-600',
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-widest uppercase font-medium">My Expertise</span>
          <h2 className="section-title mt-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
            Proficient in modern web technologies with a focus on creating beautiful, 
            responsive, and user-friendly interfaces.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center`}>
                  <skill.icon className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{skill.name}</h3>
                  <span className="text-sm text-muted-foreground">{skill.level}% Proficiency</span>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-6">Also experienced with:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['jQuery', 'Git', 'Responsive Design', 'UI/UX Principles', 'REST APIs', 'TypeScript'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full border border-border/50 bg-card/30 text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-all duration-300"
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
