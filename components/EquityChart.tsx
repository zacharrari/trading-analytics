'use client'

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  CartesianGrid,
} from 'recharts'

export function EquityChart({ trades, accounts }: { trades: any[]; accounts: any[] }) {
  const chronological = [...trades].reverse()
  let runningPnl = 0

  const chartData = [
    { trade: 'Start', pnl: 0, symbol: 'Initial' },
    ...chronological.map((t, index) => {
      runningPnl = parseFloat((runningPnl + Number(t.pnl_net)).toFixed(2))
      return {
        trade: '#' + (index + 1),
        pnl: runningPnl,
        symbol: t.symbol,
      }
    }),
  ]

  const maxDd = accounts[0]?.max_drawdown ? -Math.abs(Number(accounts[0].max_drawdown)) : -250

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold">Equity Curve vs. Prop Drawdown</h2>
          <p className="text-xs text-zinc-400">Cumulative Net PnL ($) across logged executions</p>
        </div>
        <span className="text-xs text-red-400 border border-red-500/30 bg-red-500/10 px-2.5 py-1 rounded">
          Max DD Limit: ${maxDd}
        </span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="trade" stroke="#71717a" fontSize={12} />
            <YAxis stroke="#71717a" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
              itemStyle={{ color: '#10b981' }}
            />
            <ReferenceLine y={0} stroke="#52525b" strokeDasharray="3 3" />
            <ReferenceLine y={maxDd} stroke="#ef4444" strokeDasharray="4 4" />
            <Area
              type="monotone"
              dataKey="pnl"
              stroke="#10b981"
              strokeWidth={2}
              fill="#10b981"
              fillOpacity={0.15}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
