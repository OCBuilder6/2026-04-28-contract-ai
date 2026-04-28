"use client";

import { useState } from "react";
import Link from "next/link";

interface Clause {
  title: string;
  risk: "low" | "medium" | "high";
  finding: string;
  recommendation: string;
}

interface Analysis {
  summary: string;
  overallRisk: "low" | "medium" | "high";
  riskScore: number;
  clauses: Clause[];
  keyDates: string[];
  redFlags: string[];
}

const SAMPLE_CONTRACT = `SERVICE AGREEMENT

This Service Agreement ("Agreement") is entered into as of January 1, 2026, between Acme Solutions Inc. ("Service Provider") and the undersigned client ("Client").

1. SERVICES
Service Provider agrees to provide software development and consulting services as outlined in project briefs. All work product created under this agreement shall be the sole property of Service Provider until full payment is received.

2. PAYMENT TERMS
Client shall pay Service Provider within 60 days of invoice. Late payments accrue interest at 2% per month. Service Provider may suspend services for payments overdue by more than 30 days without notice.

3. TERM AND RENEWAL
This Agreement commences on the date signed and automatically renews for successive 12-month periods unless either party provides 90 days written notice of termination prior to renewal date.

4. LIABILITY
Service Provider's liability for any damages shall not be limited in any way. Client agrees to indemnify and hold Service Provider harmless from any and all claims arising from Client's use of the services.

5. INTELLECTUAL PROPERTY
Client grants Service Provider a perpetual, irrevocable, royalty-free license to use any materials, data, or content provided by Client for any purpose, including marketing and product development.

6. CONFIDENTIALITY
Service Provider agrees to maintain confidentiality of Client's proprietary information for a period of 1 year following termination.

7. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Delaware. Any disputes shall be resolved through binding arbitration, and Client waives the right to participate in class action lawsuits.`;

const riskColors = {
  high: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-100 text-red-700", icon: "text-red-500" },
  medium: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-100 text-amber-700", icon: "text-amber-500" },
  low: { bg: "bg-green-50", border: "border-green-200", badge: "bg-green-100 text-green-700", icon: "text-green-500" },
};

const riskLabel = { high: "High Risk", medium: "Medium Risk", low: "Low Risk" };

export default function DemoPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  const analyze = async (contractText: string) => {
    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: contractText }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Analysis failed. Please try again.");
        return;
      }

      setAnalysis(data);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 50) {
      setError("Please paste at least 50 characters of contract text.");
      return;
    }
    analyze(text);
  };

  const loadSample = () => {
    setText(SAMPLE_CONTRACT);
    setAnalysis(null);
    setError("");
  };

  const riskScoreColor = (score: number) => {
    if (score >= 7) return "text-red-600";
    if (score >= 4) return "text-amber-600";
    return "text-green-600";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
            </div>
            <span className="font-semibold text-slate-900">ClauseAI</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">Contract Analyzer</span>
            <Link href="/#pricing" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Upgrade to Pro
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Contract Analyzer</h1>
          <p className="text-slate-500">Paste any contract text below to get an instant AI-powered risk analysis.</p>
        </div>

        {/* Input form */}
        {!analysis && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">Contract Text</label>
                <button
                  type="button"
                  onClick={loadSample}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Load sample contract →
                </button>
              </div>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your contract text here... (NDA, service agreement, vendor contract, lease, etc.)"
                className="w-full h-64 p-4 text-sm text-slate-700 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-slate-300"
              />
              {error && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Analyzing contract...
                  </>
                ) : (
                  "Analyze contract →"
                )}
              </button>
              <p className="text-xs text-center text-slate-400">Your contract text is never stored. Analysis is confidential.</p>
            </form>
          </div>
        )}

        {/* Analysis results */}
        {analysis && (
          <div className="space-y-6">
            {/* Actions bar */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => { setAnalysis(null); setError(""); }}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" />
                </svg>
                Analyze another contract
              </button>
              <span className="text-xs text-slate-400">Analysis complete</span>
            </div>

            {/* Summary card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold text-slate-900 mb-3">Contract Summary</h2>
                  <p className="text-slate-600 leading-relaxed">{analysis.summary}</p>
                </div>
                <div className="flex-shrink-0 text-center">
                  <div className={`text-5xl font-bold ${riskScoreColor(analysis.riskScore)}`}>{analysis.riskScore}<span className="text-2xl text-slate-300">/10</span></div>
                  <div className="text-sm text-slate-500 mt-1">Risk Score</div>
                  <span className={`inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-full ${riskColors[analysis.overallRisk].badge}`}>
                    {riskLabel[analysis.overallRisk]}
                  </span>
                </div>
              </div>
            </div>

            {/* Red flags */}
            {analysis.redFlags && analysis.redFlags.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                <h3 className="font-semibold text-red-800 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  Critical Issues — Address Before Signing
                </h3>
                <ul className="space-y-2">
                  {analysis.redFlags.map((flag, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                      <span className="mt-0.5 flex-shrink-0">•</span>
                      {flag}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Clause analysis */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Clause-by-Clause Analysis</h3>
              <div className="space-y-4">
                {analysis.clauses?.map((clause, i) => {
                  const colors = riskColors[clause.risk] || riskColors.low;
                  return (
                    <div key={i} className={`${colors.bg} ${colors.border} border rounded-2xl p-6`}>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h4 className="font-semibold text-slate-900">{clause.title}</h4>
                        <span className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${colors.badge}`}>
                          {riskLabel[clause.risk]}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-3 leading-relaxed">{clause.finding}</p>
                      <div className="flex items-start gap-2 bg-white/60 rounded-lg p-3">
                        <svg className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
                        </svg>
                        <p className="text-sm text-slate-700"><span className="font-medium">Tip:</span> {clause.recommendation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key dates */}
            {analysis.keyDates && analysis.keyDates.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z" clipRule="evenodd" />
                  </svg>
                  Key Dates & Deadlines
                </h3>
                <ul className="space-y-2">
                  {analysis.keyDates.map((date, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0"></span>
                      {date}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Upgrade CTA */}
            <div className="bg-indigo-600 rounded-2xl p-8 text-center">
              <h3 className="text-xl font-bold text-white mb-2">Want full negotiation support?</h3>
              <p className="text-indigo-200 text-sm mb-6">Upgrade to Pro for specific counter-language suggestions, clause library access, and unlimited analyses.</p>
              <Link href="/#pricing" className="inline-block bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
                View Pro plans →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
