import { FolderOpen, ExternalLink, Github, Clock, Rocket, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const placeholderProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern online shopping experience with React and Tailwind CSS.',
    tags: ['React', 'Tailwind', 'JavaScript'],
    status: 'In Progress',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'Portfolio Dashboard',
    description: 'Analytics dashboard for tracking portfolio performance.',
    tags: ['React', 'Charts', 'API'],
    status: 'In Progress',
    color: 'from-purple-500/20 to-pink-500/20',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task manager with real-time updates.',
    tags: ['React', 'State Management', 'UI/UX'],
    status: 'In Progress',
    color: 'from-orange-500/20 to-yellow-500/20',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-shape w-[500px] h-[500px] bg-primary/10 -top-48 -left-48 animate-float-slow" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm tracking-widest uppercase font-medium mb-6">
            <Rocket className="w-4 h-4" />
            My Work
          </span>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of projects showcasing my frontend development skills and creative problem-solving abilities.
          </p>
        </div>

        {/* Coming Soon Notice */}
        <div className="mb-12 glass-card p-8 text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-semibold font-display mb-3">Projects Being Documented</h3>
          <p className="text-muted-foreground">
            My 10+ projects are currently in the process of being documented with detailed case studies. 
            Stay tuned for comprehensive project showcases!
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {placeholderProjects.map((project, index) => (
            <div
              key={project.title}
              className="project-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Placeholder Image */}
              <div className={`aspect-video bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                <FolderOpen className="w-16 h-16 text-foreground/20 group-hover:text-foreground/40 transition-all duration-500 group-hover:scale-110" />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Corner decoration */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-foreground/10 flex items-center justify-center group-hover:border-primary/50 transition-colors duration-300">
                  <ArrowUpRight className="w-4 h-4 text-foreground/30 group-hover:text-primary transition-colors duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary font-medium">
                    {project.status}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-xl mb-2 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full border border-border/50 text-muted-foreground bg-background/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="rounded-full flex-1 border-border/50 hover:border-primary/50 hover:bg-primary/5" disabled>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full flex-1 border-border/50 hover:border-primary/50 hover:bg-primary/5" disabled>
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-all duration-300 rounded-full px-8 gap-2 shadow-lg hover:shadow-primary/25 hover:scale-105">
              View All on GitHub
              <Github className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
