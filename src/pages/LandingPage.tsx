import { useState } from 'react'
import { Link } from 'react-router-dom'
import FloatingChatbot from '../components/Chatbot'
import Footer from '../components/Footer'
import Header from '../components/Header'

const stats = [
  { label: 'Jurisdictions', value: '32+' },
  { label: 'Regulatory checks', value: '400+' },
  { label: 'Avg. approval time', value: '<48h' },
]

const solutionCards = [
  {
    title: 'Corporate onboarding workspace',
    description: 'Guided flows for entity formation documents, beneficial owners, and treasury mandates.',
    bullets: ['Dynamic KYC questionnaires', 'Smart approval routing', 'Digital board resolution kit'],
  },
  {
    title: 'Realtime compliance monitoring',
    description: 'Embedded AML, sanctions & PEP screening with auto-escalation and audit trails.',
    bullets: ['Bedrock-powered insights', 'Risk scoring dashboards', 'Automated attestations'],
  },
  {
    title: 'Treasury automation suite',
    description: 'Centralize capital calls, settlement instructions, and liquidity reporting.',
    bullets: ['Secure document vault', 'Multi-sig authorization', 'Integrated FX requests'],
  },
]

const onboardingSteps = [
  {
    title: 'Submit essentials',
    detail: 'Upload IDs, certificates, policies, or drag & drop documents into the assistant.',
  },
  {
    title: 'AI review & enrichment',
    detail: 'Bedrock models validate data, summarize findings, and pre-fill regulatory forms.',
  },
  {
    title: 'Analyst collaboration',
    detail: 'Secure comments, tasks, and approvals keep compliance, legal, and banking aligned.',
  },
  {
    title: 'Decision & activation',
    detail: 'Digital sign-offs, welcome kits, and account provisioning delivered instantly.',
  },
]

const securityHighlights = [
  {
    title: 'Zero-trust perimeter',
    description: 'Granular role controls, hardware key enforcement, and encrypted audit retention.',
  },
  {
    title: 'Privacy-first AI',
    description: 'Isolated Bedrock inference, no data persistence, configurable redaction policies.',
  },
  {
    title: 'Regulatory alignment',
    description: 'Supports OCC, FCA, and MAS control libraries with evidence packs generated on demand.',
  },
]

const LandingPage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main className="mx-auto max-w-6xl space-y-20 px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        <section id="hero" className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-500">
              Private banking · onboarding
            </span>
            <div className="space-y-4">
              <h1 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
                Faster onboarding for high-value relationships.
              </h1>
              <p className="text-lg text-slate-600">
                Automate due diligence, eliminate back-and-forth, and give clients a guided welcome with AI-assisted workflows.
              </p>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              {[
                'Upload IDs, certificates, or policies directly into the secure chatbot.',
                'Receive instant validation, remediation tasks, and compliant summaries.',
                'Route completed packets to bankers, counsel, and treasury in one click.',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="w-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 px-6 py-3 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 transition hover:scale-105 sm:w-auto"
              >
                Request onboarding access
              </Link>
              <button
                type="button"
                onClick={() => setIsChatOpen(true)}
                className="w-full rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-500 hover:bg-slate-100 sm:w-auto"
              >
                Talk to the assistant
              </button>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 text-slate-700 shadow-2xl shadow-slate-200 sm:p-8">
            <div className="space-y-6">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="text-sm uppercase tracking-widest text-slate-500">Client overview</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900">Digital Asset Desk</h3>
                <p className="text-sm text-slate-500">Tier 1 onboarding · multi-entity structure</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center shadow-sm">
                    <p className="text-xl font-semibold text-slate-900">{stat.value}</p>
                    <p className="text-xs uppercase tracking-widest text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-gradient-to-r from-blue-50 via-cyan-50 to-emerald-50 p-5">
                <p className="text-sm text-slate-700">“We replaced 47 manual checkpoints with a single guided experience. Clients finish in hours, not weeks.”</p>
                <p className="mt-3 text-xs text-slate-500">Head of Client Experience · XBTO</p>
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-blue-500">Solutions</p>
            <h2 className="mt-3 text-3xl font-semibold">Purpose-built for institutional onboarding.</h2>
            <p className="text-slate-600">Every touchpoint, from verification to treasury activation, orchestrated from a single pane.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {solutionCards.map((card) => (
              <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200">
                <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{card.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="onboarding" className="space-y-10">
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-500">Experience</p>
            <h2 className="text-3xl font-semibold">Guided onboarding in four clear steps.</h2>
            <p className="text-slate-600">Clients track progress in real time; teams collaborate without emails or spreadsheets.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {onboardingSteps.map((step, index) => (
                <div key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Step {index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-violet-500">Security</p>
            <h2 className="text-3xl font-semibold">Bank-grade controls from day one.</h2>
            <p className="text-slate-600">
              Every interaction is logged, encrypted, and permissioned. Tailor guardrails per jurisdiction while keeping a unified policy spine.
            </p>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200">
              <p className="text-2xl font-semibold text-slate-900">SOC 2 · ISO 27001 · GDPR ready</p>
              <p className="mt-2 text-sm text-slate-600">Automated evidence packages available for audits and regulators.</p>
            </div>
          </div>
          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200">
            {securityHighlights.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="rounded-3xl border border-slate-200 bg-gradient-to-r from-blue-50 via-indigo-50 to-emerald-50 p-6 shadow-xl shadow-slate-200 sm:p-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-blue-600">Relationship team</p>
              <h2 className="mt-3 text-3xl font-semibold">Ready to modernize onboarding?</h2>
              <p className="mt-2 text-slate-700">
                Meet a specialist, see tailored workflows, and connect compliance, legal, and treasury in a single experience.
              </p>
            </div>
            <div className="flex flex-col gap-4 text-sm text-slate-900 md:text-right">
              <p className="text-lg font-semibold md:text-right">relationships@xbto.com</p>
              <p className="text-slate-700">+1 (305) 555-0195</p>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link to="/signup" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900">
                  Schedule a strategy call
                </Link>
                <button
                  type="button"
                  onClick={() => setIsChatOpen(true)}
                  className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 hover:border-slate-500"
                >
                  Ping the assistant
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingChatbot isOpen={isChatOpen} onToggle={() => setIsChatOpen((prev) => !prev)} />
    </div>
  )
}

export default LandingPage

