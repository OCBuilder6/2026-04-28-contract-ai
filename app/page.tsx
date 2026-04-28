import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <span className="font-semibold text-slate-900">ClauseAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/demo" className="text-sm text-slate-600 hover:text-slate-900 transition-colors hidden md:block">
              Demo
            </Link>
            <Link href="/demo" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Try for free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
            AI-powered legal intelligence for small businesses
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
            Stop signing contracts<br />you don&apos;t understand
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            ClauseAI reads your contracts, flags risky clauses, and explains everything in plain English — in seconds. No lawyer required.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/demo" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-indigo-200">
              Analyze a contract free →
            </Link>
            <a href="#how-it-works" className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
              See how it works
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-400">No credit card required · First 3 analyses free</p>
        </div>

        {/* Hero visual */}
        <div className="max-w-3xl mx-auto mt-20">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <span className="text-xs text-slate-400 ml-2 font-mono">contract_analysis.pdf</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-red-500">
                  <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-red-700">High Risk: Auto-renewal clause</p>
                  <p className="text-sm text-red-600 mt-0.5">Contract auto-renews for 24 months unless cancelled 90 days prior. You could be locked in for 2+ years.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-amber-500">
                  <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-amber-700">Medium Risk: Unlimited liability</p>
                  <p className="text-sm text-amber-600 mt-0.5">No cap on damages. Standard practice is to limit liability to fees paid in the last 12 months.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
                <div className="w-5 h-5 mt-0.5 flex-shrink-0 text-green-500">
                  <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-green-700">Looks good: Termination for convenience</p>
                  <p className="text-sm text-green-600 mt-0.5">Either party may terminate with 30-day written notice. This is standard and favorable.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-12 border-y border-slate-100 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-sm text-slate-400 mb-8 font-medium uppercase tracking-widest">Trusted by small businesses everywhere</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-50">
            {["Acme Corp", "Brightfield", "Nova Studios", "Meridian Co"].map((name) => (
              <div key={name} className="text-center font-semibold text-slate-400 text-lg">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Everything you need to sign with confidence</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">ClauseAI does the heavy lifting so you don&apos;t have to hire a lawyer for every document.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🔍",
                title: "Risk Detection",
                desc: "Automatically flags high, medium, and low-risk clauses so you know what to negotiate before signing."
              },
              {
                icon: "📝",
                title: "Plain English Summaries",
                desc: "Every clause translated into clear, jargon-free language. Understand exactly what you're agreeing to."
              },
              {
                icon: "⚡",
                title: "Instant Analysis",
                desc: "Upload or paste any contract and get a full risk report in under 30 seconds."
              },
              {
                icon: "💡",
                title: "Negotiation Tips",
                desc: "Get specific suggestions for how to push back on problematic clauses — with example language."
              }
            ].map((f) => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-200 transition-all">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">How it works</h2>
            <p className="text-xl text-slate-500">Three steps from uncertainty to clarity.</p>
          </div>
          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Paste or upload your contract",
                desc: "Drop in contract text directly, or upload a PDF. We support NDAs, service agreements, vendor contracts, leases, and more."
              },
              {
                step: "02",
                title: "AI analyzes every clause",
                desc: "Our model trained on thousands of legal documents reviews each clause for risk, fairness, and market standards."
              },
              {
                step: "03",
                title: "Get your risk report",
                desc: "Receive a color-coded risk summary, plain-English explanations, and specific negotiation suggestions ready to send back."
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold text-xl">
                  {item.step}
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-slate-500">Less than an hour of a lawyer&apos;s time — for an entire year of coverage.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                desc: "Try before you buy",
                features: ["3 contract analyses/month", "Risk flagging", "Plain English summaries", "Email support"],
                cta: "Get started",
                highlight: false
              },
              {
                name: "Pro",
                price: "$49",
                period: "per month",
                desc: "For growing businesses",
                features: ["Unlimited analyses", "Negotiation suggestions", "Clause library", "Priority support", "PDF export", "Team sharing (3 seats)"],
                cta: "Start free trial",
                highlight: true
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "per year",
                desc: "For teams & agencies",
                features: ["Everything in Pro", "Unlimited seats", "Custom clause rules", "SSO & SAML", "Dedicated CSM", "SLA guarantee", "API access"],
                cta: "Contact sales",
                highlight: false
              }
            ].map((tier) => (
              <div key={tier.name} className={`rounded-2xl p-8 ${tier.highlight ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 scale-105' : 'bg-white border border-slate-200'}`}>
                <div className="mb-6">
                  <p className={`text-sm font-medium mb-1 ${tier.highlight ? 'text-indigo-200' : 'text-indigo-600'}`}>{tier.desc}</p>
                  <h3 className={`text-xl font-bold mb-2 ${tier.highlight ? 'text-white' : 'text-slate-900'}`}>{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold ${tier.highlight ? 'text-white' : 'text-slate-900'}`}>{tier.price}</span>
                    <span className={`text-sm ${tier.highlight ? 'text-indigo-200' : 'text-slate-400'}`}>/{tier.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <svg className={`w-4 h-4 flex-shrink-0 ${tier.highlight ? 'text-indigo-200' : 'text-indigo-500'}`} viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      <span className={tier.highlight ? 'text-indigo-100' : 'text-slate-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/demo" className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-colors ${tier.highlight ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-400 mt-8">All plans include 14-day money-back guarantee. No questions asked.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-indigo-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Don&apos;t sign another contract blind</h2>
          <p className="text-xl text-indigo-200 mb-10">Join thousands of small business owners who review contracts with confidence. Start free, no credit card required.</p>
          <Link href="/demo" className="inline-block bg-white text-indigo-600 font-bold px-10 py-4 rounded-xl text-lg hover:bg-indigo-50 transition-colors shadow-xl shadow-indigo-800/30">
            Analyze your first contract →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-500 rounded-md"></div>
              <span className="font-semibold text-white">ClauseAI</span>
            </div>
            <p className="text-slate-500 text-sm">© 2026 ClauseAI. Not a law firm. AI analysis is not legal advice.</p>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
