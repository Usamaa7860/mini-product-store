// src/pages/Contact.jsx
import { Helmet } from 'react-helmet-async';

const INFO = [
  {
    icon: '📍',
    title: 'Visit Us',
    lines: ['123 Commerce Street', 'San Francisco, CA 94105'],
  },
  {
    icon: '📧',
    title: 'Email',
    lines: ['hello@ministore.com', 'support@ministore.com'],
  },
  {
    icon: '📞',
    title: 'Phone',
    lines: ['+1 (800) 123-4567', 'Mon–Fri, 9 AM – 6 PM PST'],
  },
  {
    icon: '💬',
    title: 'Live Chat',
    lines: ['Available on site', 'Avg. response: 2 min'],
  },
];

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact — Mini Product Store</title>
        <meta name="description" content="Get in touch with the Mini Product Store team." />
      </Helmet>

      <main className="mesh-bg min-h-screen pt-28 pb-20 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <header className="mb-16 fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                            border border-[--color-brand-400]/30 bg-[--color-brand-400]/5
                            text-[--color-brand-400] text-xs font-semibold tracking-widest uppercase mb-6">
              Get in Touch
            </div>
            <h1 className="font-display text-5xl md:text-6xl text-white leading-tight">
              We'd love to<br />
              <em className="text-[--color-brand-400] not-italic">hear from you.</em>
            </h1>
            <p className="text-[--color-ink-400] mt-4 max-w-md leading-relaxed">
              Have a question, feedback, or just want to say hi?
              Our team is always happy to help.
            </p>
          </header>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 fade-up fade-up-1">

            {/* Contact cards */}
            <div className="flex flex-col gap-4">
              {INFO.map(({ icon, title, lines }) => (
                <div
                  key={title}
                  className="card-glass rounded-2xl p-6 flex items-start gap-4
                             hover:border-white/10 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[--color-brand-400]/10 border border-[--color-brand-400]/20
                                  flex items-center justify-center text-xl shrink-0
                                  group-hover:bg-[--color-brand-400]/20 transition-colors">
                    {icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm mb-1">{title}</h3>
                    {lines.map((line) => (
                      <p key={line} className="text-sm text-[--color-ink-400] leading-relaxed">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder + social */}
            <div className="flex flex-col gap-4">
              {/* Map */}
              <div className="card-glass rounded-2xl flex-1 flex flex-col items-center justify-center
                              min-h-52 text-[--color-ink-400] border-dashed">
                <span className="text-5xl opacity-20 mb-3">📍</span>
                <p className="text-sm">Interactive map</p>
                <p className="text-xs opacity-50 mt-1">Google Maps embed goes here</p>
              </div>

              {/* Social links */}
              <div className="card-glass rounded-2xl p-6">
                <h3 className="font-semibold text-white text-sm mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { label: 'Twitter / X', handle: '@ministore' },
                    { label: 'Instagram',   handle: '@ministoreapp' },
                    { label: 'LinkedIn',    handle: 'MiniStore' },
                  ].map(({ label, handle }) => (
                    <div key={label} className="flex-1 rounded-xl bg-[--color-ink-800] p-3 text-center hover:bg-[--color-ink-700] transition-colors cursor-pointer">
                      <p className="text-[10px] text-[--color-ink-400] uppercase tracking-wider">{label}</p>
                      <p className="text-xs text-[--color-brand-400] font-medium mt-0.5">{handle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
