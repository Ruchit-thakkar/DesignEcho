import React, { useState } from 'react';
import { Mail, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy handler
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="flex flex-col gap-16 py-12 max-w-5xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold text-[var(--color-stormy)]">
          Get in Touch
        </h1>
        <p className="text-xl text-[var(--color-stormy)]/70">
          We'd love to hear from you. Drop us a line!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="glass-card p-8 space-y-6">
          <h2 className="text-2xl font-bold text-[var(--color-stormy)] flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[var(--color-tangerine)]" />
            Send a Message
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-stormy)] mb-1">Name</label>
              <input required type="text" className="w-full px-4 py-3 rounded-xl border border-white/40 bg-white/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-tangerine)]" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-stormy)] mb-1">Email</label>
              <input required type="email" className="w-full px-4 py-3 rounded-xl border border-white/40 bg-white/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-tangerine)]" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-stormy)] mb-1">Message</label>
              <textarea required rows="4" className="w-full px-4 py-3 rounded-xl border border-white/40 bg-white/60 focus:outline-none focus:ring-2 focus:ring-[var(--color-tangerine)]" placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" className="w-full py-3 rounded-xl font-bold text-white bg-[var(--color-stormy)] hover:bg-[var(--color-stormy)]/90 transition-all shadow-md">
              {sent ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* Email & FAQ */}
        <div className="space-y-8">
          <div className="glass-card p-8 space-y-4">
            <h2 className="text-2xl font-bold text-[var(--color-stormy)] flex items-center gap-2">
              <Mail className="w-6 h-6 text-[var(--color-tangerine)]" />
              Direct Email
            </h2>
            <p className="text-[var(--color-stormy)]/80">
              For enterprise inquiries or partnerships, reach out directly at:
            </p>
            <a href="mailto:hello@designecho.ai" className="text-lg font-bold text-[var(--color-tangerine)] hover:underline">
              hello@designecho.ai
            </a>
          </div>

          <div className="glass-card p-8 space-y-6">
            <h2 className="text-2xl font-bold text-[var(--color-stormy)]">FAQ</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-[var(--color-stormy)]">Do you store my uploaded designs?</h3>
                <p className="text-sm text-[var(--color-stormy)]/70">No, all images are processed in-memory and are never permanently stored on our servers.</p>
              </div>
              <div>
                <h3 className="font-bold text-[var(--color-stormy)]">Which AI model do you use?</h3>
                <p className="text-sm text-[var(--color-stormy)]/70">We use Google's cutting-edge Gemini 2.5 Flash for rapid, multimodal visual analysis.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
