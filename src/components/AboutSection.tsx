import { GraduationCap, Target, Briefcase } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-primary text-sm tracking-widest uppercase font-medium">About Me</span>
            <h2 className="section-title mt-4 mb-6">
              Building Digital
              <br />
              <span className="text-gradient">Experiences</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              I am a dedicated Software Engineering student at Bahir Dar University, currently in my 3rd year 
              with an expected graduation in 2026. My journey in technology began with a curiosity about how 
              websites work, which evolved into a deep passion for frontend development.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              I specialize in creating clean, responsive, and user-friendly interfaces using modern web 
              technologies. My goal is to bridge the gap between design and functionality, ensuring every 
              project I work on delivers an exceptional user experience.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-2xl bg-card/30 border border-border/30">
                <div className="text-3xl font-bold font-display text-gradient">10+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-card/30 border border-border/30">
                <div className="text-3xl font-bold font-display text-gradient">3rd</div>
                <div className="text-sm text-muted-foreground mt-1">Year Student</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-card/30 border border-border/30">
                <div className="text-3xl font-bold font-display text-gradient">6+</div>
                <div className="text-sm text-muted-foreground mt-1">Technologies</div>
              </div>
            </div>
          </div>

          {/* Right Content - Cards */}
          <div className="space-y-6">
            {/* Education Card */}
            <div className="service-card group">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0">
                  <GraduationCap className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2">Education</h3>
                  <p className="text-muted-foreground">
                    Bachelor of Science in Software Engineering
                  </p>
                  <p className="text-sm text-primary mt-2">
                    Bahir Dar University • Expected 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Focus Card */}
            <div className="service-card group">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0">
                  <Target className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2">Focus Area</h3>
                  <p className="text-muted-foreground">
                    Frontend Development with expertise in React, modern JavaScript, and responsive design principles.
                  </p>
                </div>
              </div>
            </div>

            {/* Experience Card */}
            <div className="service-card group">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0">
                  <Briefcase className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2">Experience</h3>
                  <p className="text-muted-foreground">
                    Currently building my portfolio through academic projects and personal endeavors. Eager for internship opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
