export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 pt-32 gap-8"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="w-[800px] h-[800px] rounded-full bg-primary/30 blur-[180px] animate-aurora absolute -top-40 -left-40"></div>
        <div className="w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-[200px] animate-aurora-delay absolute top-20 right-10"></div>
      </div>

      {/* Noise Texture */}
      <div className="absolute inset-0 -z-10 opacity-[0.06] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>

      {/* MAIN TITLE */}
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground max-w-5xl leading-tight">
        Build Lightning-Fast, Conversion-Ready Websites That Scale With You
      </h1>

      {/* SUBTEXT */}
      <p className="text-lg md:text-xl text-muted max-w-3xl leading-relaxed">
        From UI polishing to performance optimization, we transform sluggish, outdated websites into modern, responsive experiences that impress users and accelerate growth.
      </p>

      {/* CTA BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-4 mt-4">
        <a
          href="#contact"
          className="px-8 py-3 bg-primary text-foreground rounded-xl font-semibold hover:bg-primary/80 transition shadow-[0_0_20px_-6px_rgba(59,130,246,0.50)]"
        >
          Start a Project
        </a>
        <a
          href="#services"
          className="px-8 py-3 border border-primary text-primary rounded-xl hover:bg-primary/10 transition"
        >
          View Our Services
        </a>
      </div>

      {/* VALUE PROPS */}
      <div className="flex flex-wrap justify-center gap-6 text-sm text-muted mt-6 max-w-4xl">
        <span className="px-4 py-2 bg-dark/40 border border-primary/10 rounded-lg">⚡ Faster load times</span>
        <span className="px-4 py-2 bg-dark/40 border border-primary/10 rounded-lg">🎯 Higher conversions</span>
        <span className="px-4 py-2 bg-dark/40 border border-primary/10 rounded-lg">📱 Fully responsive UI</span>
        <span className="px-4 py-2 bg-dark/40 border border-primary/10 rounded-lg">🛠 Modern tech stack</span>
      </div>

      {/* SOCIAL PROOF */}
      <p className="text-sm text-muted mt-4">
        Trusted by <span className="text-primary font-semibold">50+ startups</span> and growing 🚀
      </p>
    </section>
  );
}
