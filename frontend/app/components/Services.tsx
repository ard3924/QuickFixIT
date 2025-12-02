import { WrenchIcon, PaletteIcon, ZapIcon } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: WrenchIcon,
      title: "Website Bug Fixing",
      description:
        "Eliminate issues, fix crashes, and resolve technical inconsistencies for a smooth user experience.",
    },
    {
      icon: PaletteIcon,
      title: "UI/UX Enhancements",
      description:
        "Modernize layouts, improve usability, and enhance visual appeal while maintaining brand identity.",
    },
    {
      icon: ZapIcon,
      title: "Performance Optimization",
      description:
        "Reduce load times, improve Core Web Vitals, and accelerate your site’s responsiveness.",
    },
  ];

  return (
    <section id="services" className="bg-dark text-foreground">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-6">

        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Our Services
        </h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          High-impact development solutions that transform your web presence
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
          {services.map(({ icon: Icon, title, description }, idx) => (
            <div
              key={idx}
              className="group bg-card/30 border border-primary/10 backdrop-blur-md rounded-2xl p-8 
                         shadow-[0_0_15px_-5px_rgba(66,153,225,0.4)] hover:shadow-[0_0_25px_-3px_rgba(59,130,246,0.6)]
                         transition-all duration-300 hover:-translate-y-1"
            >
              <div className="p-4 bg-primary/10 rounded-xl w-fit mx-auto mb-6 
                              group-hover:bg-primary/20 transition">
                <Icon className="w-8 h-8 text-primary" />
              </div>

              <h3 className="text-2xl font-semibold mb-3">{title}</h3>
              <p className="text-muted leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
