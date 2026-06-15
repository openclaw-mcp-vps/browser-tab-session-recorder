export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Chrome Extension for QA Teams
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Record Workflows,<br />
          <span className="text-[#58a6ff]">Generate Test Scripts</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          TabRecord captures every click, input, and navigation in your browser and instantly converts them into production-ready Playwright or Selenium test scripts — no manual coding required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Recording — $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm overflow-x-auto">
          <p className="text-[#8b949e] mb-2">// Auto-generated Playwright script</p>
          <p><span className="text-[#ff7b72]">import</span> <span className="text-[#c9d1d9]">{'{ test, expect }'}</span> <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">'@playwright/test'</span><span className="text-[#c9d1d9]">;</span></p>
          <p className="mt-1"><span className="text-[#ff7b72]">test</span><span className="text-[#c9d1d9]">(<span className="text-[#a5d6ff]">'user login flow'</span>, async {'({ page })'} =&gt; {'{'}</span></p>
          <p className="ml-4 text-[#c9d1d9]"><span className="text-[#ff7b72]">await</span> page.<span className="text-[#d2a8ff]">goto</span>(<span className="text-[#a5d6ff]">'/login'</span>);</p>
          <p className="ml-4 text-[#c9d1d9]"><span className="text-[#ff7b72]">await</span> page.<span className="text-[#d2a8ff]">fill</span>(<span className="text-[#a5d6ff]">'#email'</span>, <span className="text-[#a5d6ff]">'user@example.com'</span>);</p>
          <p className="ml-4 text-[#c9d1d9]"><span className="text-[#ff7b72]">await</span> page.<span className="text-[#d2a8ff]">click</span>(<span className="text-[#a5d6ff]">'button[type=submit]'</span>);</p>
          <p className="ml-4 text-[#c9d1d9]"><span className="text-[#ff7b72]">await</span> expect(page).<span className="text-[#d2a8ff]">toHaveURL</span>(<span className="text-[#a5d6ff]">''/dashboard'</span>);</p>
          <p className="text-[#c9d1d9]">{'})'}</p>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
          <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
          <div className="flex items-end justify-center gap-1 mb-6">
            <span className="text-5xl font-bold text-white">$19</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Chrome extension (unlimited recordings)',
              'Playwright & Selenium export',
              'Unlimited test script generation',
              'Team sharing & collaboration',
              'Priority email support',
              'Script version history'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold text-lg mb-2">How does the recording work?</h3>
            <p className="text-[#8b949e]">Install the Chrome extension, click Record, and browse your app normally. TabRecord captures every DOM interaction — clicks, inputs, navigation — and sends them to our web app which converts them into clean, maintainable test scripts.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold text-lg mb-2">Which test frameworks are supported?</h3>
            <p className="text-[#8b949e]">We currently support Playwright (TypeScript & JavaScript) and Selenium (Python & Java). More frameworks including Cypress and Puppeteer are on the roadmap.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold text-lg mb-2">Is my recorded data secure?</h3>
            <p className="text-[#8b949e]">All recordings are encrypted in transit and at rest. Sensitive fields like passwords are automatically masked. You own your data and can delete it at any time from your dashboard.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        <p>&copy; {new Date().getFullYear()} TabRecord. Built for QA engineers who ship fast.</p>
      </footer>
    </main>
  )
}
