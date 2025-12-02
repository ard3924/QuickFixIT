import { Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-dark text-foreground">
      <div className="max-w-5xl mx-auto px-6 space-y-12">

        {/* HEADINGS */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Have a project in mind? Share your idea and we’ll help you turn it into a real, high-performing digital experience.
          </p>
        </div>

        {/* CONTACT FORM CARD */}
        <div className="bg-card/20 border border-primary/10 backdrop-blur-md rounded-2xl p-10 shadow-[0_0_20px_-6px_rgba(59,130,246,0.35)]">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Name */}
            <div className="col-span-1">
              <label className="text-sm text-muted block mb-2">Name</label>
              <input
                type="text"
                className="w-full bg-transparent border border-primary/20 rounded-xl p-4 focus:border-primary outline-none transition"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div className="col-span-1">
              <label className="text-sm text-muted block mb-2 flex items-center gap-2">
                <Mail size={16} /> Email
              </label>
              <input
                type="email"
                className="w-full bg-transparent border border-primary/20 rounded-xl p-4 focus:border-primary outline-none transition"
                placeholder="your@email.com"
              />
            </div>

            {/* Message box - Full Width */}
            <div className="col-span-2">
              <label className="text-sm text-muted block mb-2">Message</label>
              <textarea
                className="w-full bg-transparent border border-primary/20 rounded-xl p-4 h-36 resize-none focus:border-primary outline-none transition"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            {/* Button */}
            <div className="col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="bg-primary text-foreground px-8 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-primary/80 transition shadow-[0_0_15px_-5px_rgba(59,130,246,0.5)]"
              >
                Send Message <Send size={18} />
              </button>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}
