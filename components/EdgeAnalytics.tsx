'use client'

export function EdgeAnalytics({ trades, playbooks }: { trades: any[]; playbooks: any[] }) {
  const calcStats = (subset: any[]) => {
    const wins = subset.filter((t) => Number(t.pnl_net) > 0).length
    const pnl = subset.reduce((sum, t) => sum + Number(t.pnl_net), 0)
    const winRate = subset.length > 0 ? ((wins / subset.length) * 100).toFixed(1) : '0.0'
    return { count: subset.length, winRate, pnl }
  }

  const ruleTrades = calcStats(trades.filter((t) => t.followed_rules))
  const tiltTrades = calcStats(trades.filter((t) => !t.followed_rules))

  const setupRows = [
    ...playbooks.map((pb) => ({
      id: pb.id,
      name: pb.setup_name,
      ...calcStats(trades.filter((t) => t.playbook_id === pb.id)),
    })),
    {
      id: 'unassigned',
      name: 'No Setup (Impulse / Unassigned)',
      ...calcStats(trades.filter((t) => !t.playbook_id)),
    },
  ].filter((row) => row.count > 0 || row.id !== 'unassigned')

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
      {/* Left: Performance by Playbook Setup */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-1">5. Edge by Playbook Setup</h2>
        <p className="text-xs text-zinc-400 mb-4">Win rate & net PnL grouped by setup criteria</p>

        {setupRows.length === 0 ? (
          <p className="text-sm text-zinc-500">Add playbooks and log trades to see setup stats.</p>
        ) : (
          <div className="space-y-2.5">
            {setupRows.map((s) => (
              <div key={s.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center text-sm">
                <div>
                  <p className="font-medium text-zinc-200">{s.name}</p>
                  <p className="text-xs text-zinc-400">{s.count} trades • {s.winRate}% Win Rate</p>
                </div>
                <span className={s.pnl >= 0 ? 'font-bold text-emerald-400' : 'font-bold text-red-400'}>
                  {s.pnl >= 0 ? '+$' + s.pnl.toFixed(2) : '-$' + Math.abs(s.pnl).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right: A+ Rule Discipline vs. Tilt */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-1">6. Discipline vs. Tilt Diagnostic</h2>
        <p className="text-xs text-zinc-400 mb-4">Cost of breaking playbook or 0.5% risk rules</p>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-zinc-950 border border-emerald-500/20 rounded-xl">
            <span className="text-xs font-medium text-emerald-400 uppercase">A+ Rule Execution</span>
            <p className={ruleTrades.pnl >= 0 ? 'text-2xl font-bold mt-2 text-emerald-400' : 'text-2xl font-bold mt-2 text-red-400'}>
              {ruleTrades.pnl >= 0 ? '+$' + ruleTrades.pnl.toFixed(2) : '-$' + Math.abs(ruleTrades.pnl).toFixed(2)}
            </p>
            <p className="text-xs text-zinc-400 mt-1">{ruleTrades.count} trades • {ruleTrades.winRate}% Win Rate</p>
          </div>

          <div className="p-4 bg-zinc-950 border border-red-500/20 rounded-xl">
            <span className="text-xs font-medium text-red-400 uppercase">Tilt / Rule Breaks</span>
            <p className={tiltTrades.pnl >= 0 ? 'text-2xl font-bold mt-2 text-emerald-400' : 'text-2xl font-bold mt-2 text-red-400'}>
              {tiltTrades.pnl >= 0 ? '+$' + tiltTrades.pnl.toFixed(2) : '-$' + Math.abs(tiltTrades.pnl).toFixed(2)}
            </p>
            <p className="text-xs text-zinc-400 mt-1">{tiltTrades.count} trades • {tiltTrades.winRate}% Win Rate</p>
          </div>
        </div>
      </div>
    </div>
  )
}
