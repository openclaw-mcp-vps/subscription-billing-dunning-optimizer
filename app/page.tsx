export default function Page() {
  const faqs = [
    {
      q: 'Which billing providers are supported?',
      a: 'Dunning Optimizer integrates with Stripe and Paddle via webhooks. Setup takes under 10 minutes with no code changes to your existing billing stack.'
    },
    {
      q: 'How does A/B testing work for dunning sequences?',
      a: 'Failed payments are automatically split into test groups. Each group receives a different email sequence, retry timing, or discount incentive. The dashboard tracks recovery rates per variant so you can promote winners.'
    },
    {
      q: 'What happens after I subscribe?',
      a: 'You get instant access to the dashboard, webhook setup guide, and pre-built dunning templates. Connect your billing provider and your first recovery campaign runs automatically within minutes.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Subscription Recovery
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Optimize Failed Payment<br />
          <span className="text-[#58a6ff]">Recovery Sequences</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          A/B test dunning emails, retry timing, and discount incentives automatically.
          Recover more churned subscribers — without touching your billing code.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Recovering Revenue
          </a>
          <a
            href="#pricing"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            See Pricing
          </a>
        </div>
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[['Up to 40%', 'Recovery rate lift'], ['2 min', 'Webhook setup'], ['Stripe + Paddle', 'Supported providers']].map(([stat, label]) => (
            <div key={label} className="text-center">
              <div className="text-xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-8">
          <div className="flex items-end gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$18</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to recover failed payments at scale.</p>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited A/B dunning experiments',
              'Stripe & Paddle webhook integration',
              'Automated retry timing optimization',
              'Discount & incentive variant testing',
              'Recovery rate analytics dashboard',
              'Pre-built email sequence templates',
              'Email support'
            ].map(feature => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started — $18/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-lg border border-[#30363d] bg-[#161b22] p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Dunning Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
