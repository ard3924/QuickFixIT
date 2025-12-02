import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-dark text-foreground mt-24 pt-10 pb-8">

      {/* GRADIENT SEPARATOR */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>

      {/* FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 pt-10">

        {/* BRAND */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold">
            QuickFix<span className="text-primary"> IT</span>
          </h3>
          <p className="text-muted text-sm leading-relaxed max-w-sm">
            High-performance digital solutions that elevate user experience, accelerate results, and scale with your business.
          </p>
        </div>

        {/* LINKS */}
        <div className="space-y-3">
          <h4 className="font-medium">Explore</h4>
          <ul className="space-y-1 text-sm text-muted">
            <li><a href="#services" className="hover:text-primary transition">Services</a></li>
            <li><a href="#testimonials" className="hover:text-primary transition">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-primary transition">Contact</a></li>
          </ul>
        </div>

        {/* CONNECT */}
        <div className="space-y-3">
          <h4 className="font-medium">Connect</h4>
          <div className="flex items-center gap-3 text-muted">
            <a href="#" className="hover:text-primary transition"><Github size={20} /></a>
            <a href="#" className="hover:text-primary transition"><Linkedin size={20} /></a>
            <a href="mailto:support@quickfix.com" className="hover:text-primary transition"><Mail size={20} /></a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-muted text-xs mt-10 pt-4 border-t border-primary/10">
        © {new Date().getFullYear()} QuickFix IT Services — Built with precision, performance & passion.
      </div>
    </footer>
  );
}
