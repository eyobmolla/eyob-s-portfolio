import { Monitor, Smartphone, PenTool, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Frontend Web Development',
    description: 'Building modern, performant web applications using React and cutting-edge frontend technologies. Clean code architecture with scalability in mind.',
    features: ['React Applications', 'Single Page Apps', 'Performance Optimization'],
  },
  {
    icon: Smartphone,
    title: 'Responsive Web Design',
    description: 'Creating fluid layouts that adapt seamlessly across all devices and screen sizes. Mobile-first approach ensuring optimal user experience everywhere.',
    features: ['Mobile-First Design', 'Cross-Browser Support', 'Fluid Layouts'],
  },
  {
    icon: PenTool,
    title: 'Custom UI Development',
    description: 'Transforming designs into pixel-perfect interfaces with attention to detail. Interactive elements and smooth animations that delight users.',
    features: ['Pixel-Perfect Design', 'Custom Components', 'Smooth Animations'],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-widest uppercase font-medium">What I Offer</span>
          <h2 className="section-title mt-4">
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
              className="service-card group h-full"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <service.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-display font-semibold text-xl mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="w-4 h-4 text-primary" />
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
