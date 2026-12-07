'use client'

import { useState } from 'react'

export function ProUpgradeCard({ userId, email, tier, tradeCount, stripeCustomerId }: any) {
  const [loading, setLoading] = useState(false)
  const isPro = tier === 'pro'
  const limit = 50
  const remaining = Math.max(0, limit - tradeCount)

  const handleCheckout = async () => {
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

  const handlePortal = async () => {
    setLoading(true)
    const res = await fetch('/api/portal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerId: stripeCustomerId }),
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else {
      alert(data.error || 'Unable to open billing portal')
      setLoading(false)
    }
  }

  if (isPro) {
    return (
      <div className="p-4 mb-8 rounded-xl bg-zinc-900 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 text-xs font-bold uppercase rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Pro Plan Active
          </span>
          <span className="text-xs text-zinc-400">Unlimited trades, bulk CSV imports, and multi-account tracking unlocked.</span>
        </div>
        {stripeCustomerId && (
          <button
            onClick={handlePortal}
            disabled={loading}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium rounded-lg transition"
          >
            {loading ? 'Opening...' : 'Manage Billing'}
          </button>
        )}
      </div>
    )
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
        onClick={handleCheckout}
        disabled={loading}
        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition"
      >
        {loading ? 'Redirecting to Stripe...' : 'Upgrade to Pro — $15/mo'}
      </button>
    </div>
  )
}