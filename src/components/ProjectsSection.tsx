import { FolderOpen, ExternalLink, Github, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const placeholderProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A modern online shopping experience with React and Tailwind CSS.',
    tags: ['React', 'Tailwind', 'JavaScript'],
    status: 'In Progress',
  },
  {
    title: 'Portfolio Dashboard',
    description: 'Analytics dashboard for tracking portfolio performance.',
    tags: ['React', 'Charts', 'API'],
    status: 'In Progress',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task manager with real-time updates.',
    tags: ['React', 'State Management', 'UI/UX'],
    status: 'In Progress',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-widest uppercase font-medium">My Work</span>
          <h2 className="section-title mt-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of projects showcasing my frontend development skills and creative problem-solving abilities.
          </p>
        </div>

        {/* Coming Soon Notice */}
        <div className="mb-12 p-6 rounded-2xl border border-primary/30 bg-primary/5 text-center">
          <div className="flex items-center justify-center gap-2 text-primary mb-2">
            <Clock className="w-5 h-5" />
            <span className="font-medium">Projects Currently Being Documented</span>
          </div>
          <p className="text-muted-foreground">
            My 10+ projects are in the process of being documented. Stay tuned for detailed case studies!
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
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <FolderOpen className="w-16 h-16 text-primary/40 group-hover:text-primary/60 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary">
                    {project.status}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-full border border-border/50 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="rounded-full flex-1" disabled>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full flex-1" disabled>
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
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity rounded-full px-8 gap-2">
              View All on GitHub
              <Github className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
