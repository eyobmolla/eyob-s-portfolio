import { Monitor, Smartphone, PenTool, ArrowRight, Layers } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    number: '01',
    title: 'Frontend Web Development',
    description: 'Building modern, performant web applications using React and cutting-edge frontend technologies. Clean code architecture with scalability in mind.',
    features: ['React Applications', 'Single Page Apps', 'Performance Optimization'],
  },
  {
    icon: Smartphone,
    number: '02',
    title: 'Responsive Web Design',
    description: 'Creating fluid layouts that adapt seamlessly across all devices and screen sizes. Mobile-first approach ensuring optimal user experience everywhere.',
    features: ['Mobile-First Design', 'Cross-Browser Support', 'Fluid Layouts'],
  },
  {
    icon: PenTool,
    number: '03',
    title: 'Custom UI Development',
    description: 'Transforming designs into pixel-perfect interfaces with attention to detail. Interactive elements and smooth animations that delight users.',
    features: ['Pixel-Perfect Design', 'Custom Components', 'Smooth Animations'],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-shape w-[400px] h-[400px] bg-purple-500/10 top-0 right-0 animate-float-delayed" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm tracking-widest uppercase font-medium mb-6">
            <Layers className="w-4 h-4" />
            What I Offer
          </span>
          <h2 className="section-title">
            My <span className="text-gradient">Services</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive frontend development services tailored to bring your digital vision to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group h-full flex flex-col"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Number & Icon */}
              <div className="flex items-center justify-between mb-8">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <service.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <span className="text-5xl font-bold font-display text-muted-foreground/20 group-hover:text-primary/30 transition-colors duration-500">
                  {service.number}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-display font-semibold text-xl mb-4 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 pt-6 border-t border-border/30">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <ArrowRight className="w-3 h-3 text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
