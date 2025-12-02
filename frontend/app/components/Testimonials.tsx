import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul M.",
      role: "Startup Founder",
      image: "/rahul.jpeg",
      feedback:
        "QuickFix IT Services went above and beyond. Bugs fixed, performance boosted, and delivery was insanely fast.",
      rating: 5,
    },
    {
      name: "Sneha P.",
      role: "UI/UX Designer",
      image: "/sneha.jpeg",
      feedback:
        "Their UI enhancements gave our product a premium feel. Every visual detail felt intentional and refined.",
      rating: 5,
    },
    {
      name: "Arjun K.",
      role: "Marketing Lead",
      image: "/arjun.jpeg",
      feedback:
        "From 4s load time to under 1s. Our SEO and conversion scores jumped significantly. Highly recommended!",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="bg-dark text-foreground">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* HEADINGS */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Trusted by Teams Worldwide
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Real stories from real clients who chose QuickFix IT Services
          </p>
        </div>

        {/* PROFILE-STYLE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, feedback, image, rating }, idx) => (
            <div
              key={idx}
              className="bg-card/20 border border-primary/10 backdrop-blur rounded-2xl p-8
                         hover:bg-card/30 transition-all duration-300 hover:-translate-y-1 shadow-[0_0_20px_-6px_rgba(59,130,246,0.3)]"
            >
              {/* Avatar & Name */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={image}
                  alt={name}
                  className="w-14 h-14 rounded-full border border-primary/30 object-cover"
                />
                <div className="text-left">
                  <h4 className="text-xl font-semibold">{name}</h4>
                  <span className="text-primary text-sm">{role}</span>
                </div>
              </div>

              {/* Feedback */}
              <p className="text-muted leading-relaxed mb-6">“{feedback}”</p>

              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-primary fill-primary" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
