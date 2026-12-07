import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between border-b border-zinc-900">
        <span className="text-lg font-bold tracking-tight text-emerald-400">OrderFlow Journal</span>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm text-zinc-400 hover:text-white transition">Sign In</Link>
          <Link href="/login" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition">Start Free</Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-20 text-center">
        <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Built for Futures &amp; Prop Firm Scalpers
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-6 leading-tight">
          Stop Paying for Prop Resets. <span className="text-emerald-400">Quantify Your Edge.</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto mt-6">
          Track TPO, Volume Profile, and CVD setups, simulate End-of-Day prop drawdown limits, and expose the exact dollar cost of breaking your risk rules.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link href="/login" className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-base transition">
            Launch Free Workspace
          </Link>
          <a href="#pricing" className="px-8 py-3.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold rounded-xl text-base transition">
            View Pricing
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 text-left">
          <div className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-2xl">
            <h3 className="font-bold text-lg text-emerald-400">Prop Drawdown Simulator</h3>
            <p className="text-sm text-zinc-400 mt-2">Plot your live equity curve directly against EOD, trailing, or static drawdown thresholds before blowing an account.</p>
          </div>
          <div className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-2xl">
            <h3 className="font-bold text-lg text-emerald-400">Playbook vs. Tilt Diagnostics</h3>
            <p className="text-sm text-zinc-400 mt-2">Separate A+ order-flow executions from emotional impulse trades with automatic R-multiple and Profit Factor math.</p>
          </div>
          <div className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-2xl">
            <h3 className="font-bold text-lg text-emerald-400">1-Click CSV Bulk Import</h3>
            <p className="text-sm text-zinc-400 mt-2">Drag and drop execution logs from Quantower, MetaTrader 5, or Rithmic and parse hundreds of scalps in seconds.</p>
          </div>
        </div>

        <div id="pricing" className="mt-24 max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl">
            <p className="text-xs uppercase text-zinc-400 font-semibold">Starter</p>
            <p className="text-3xl font-bold mt-2">$0 <span className="text-sm font-normal text-zinc-400">/ forever</span></p>
            <p className="text-sm text-zinc-400 mt-3">Up to 50 logged trades, custom playbook setups, and live R-multiple tracking.</p>
            <Link href="/login" className="block text-center mt-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition">Get Started Free</Link>
          </div>
          <div className="p-8 bg-zinc-900 border border-emerald-500/40 rounded-2xl">
            <p className="text-xs uppercase text-emerald-400 font-semibold">Pro Trader</p>
            <p className="text-3xl font-bold mt-2">$15 <span className="text-sm font-normal text-zinc-400">/ month</span></p>
            <p className="text-sm text-zinc-400 mt-3">Unlimited trade logging, bulk Quantower/MT5 CSV imports, and multi-account prop tracking.</p>
            <Link href="/login" className="block text-center mt-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition">Upgrade Inside App</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
