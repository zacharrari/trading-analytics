'use client'

import { useState } from 'react'

export function ProUpgradeCard({ userId, email, tier, tradeCount }: any) {
  const [loading, setLoading] = useState(false)
  const isPro = tier === 'pro'
  const limit = 50
  const remaining = Math.max(0, limit - tradeCount)

  if (isPro) return null

  const handleUpgrade = async () => {
    setLoading(true)
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, email }),
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else {
      alert(data.error || 'Checkout failed')
      setLoading(false)
    }
  }

  return (
    <div className="p-5 mb-8 rounded-xl bg-gradient-to-r from-emerald-950/60 to-zinc-900 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-emerald-400">Free Plan Usage: {tradeCount} / {limit} Trades</span>
          {remaining === 0 && (
            <span className="px-2 py-0.5 text-xs bg-red-500/20 text-red-400 rounded">Limit Reached</span>
          )}
        </div>
        <p className="text-xs text-zinc-400 mt-1">
          Upgrade to Pro ($15/mo) for unlimited trade logging, bulk CSV imports, and multi-account prop tracking.
        </p>
      </div>

      <button
        onClick={handleUpgrade}
        disabled={loading}
        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition"
      >
        {loading ? 'Redirecting to Stripe...' : 'Upgrade to Pro — $15/mo'}
      </button>
    </div>
  )
}
