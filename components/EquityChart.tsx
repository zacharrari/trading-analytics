'use client'

import { useState } from 'react'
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
  const [selectedAccId, setSelectedAccId] = useState<string>('all')

  const activeAccount =
    selectedAccId === 'all'
      ? accounts[0]
      : accounts.find((a) => a.id === selectedAccId) || accounts[0]

  const filteredTrades =
    selectedAccId === 'all'
      ? trades
      : trades.filter((t) => t.account_id === selectedAccId)

  const chronological = [...filteredTrades].reverse()
  let runningPnl = 0

  const chartData = [
    { trade: 'Start', pnl: 0 },
    ...chronological.map((t, index) => {
      runningPnl = parseFloat((runningPnl + Number(t.pnl_net)).toFixed(2))
      return {
        trade: '#' + (index + 1) + ' (' + t.symbol + ')',
        pnl: runningPnl,
      }
    }),
  ]

  const maxDd = activeAccount?.max_drawdown
    ? -Math.abs(Number(activeAccount.max_drawdown))
    : -250

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
        <div>
          <h2 className="text-lg font-semibold">Equity Curve vs. Prop Drawdown</h2>
          <p className="text-xs text-zinc-400">Cumulative Net PnL ($) across executions</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedAccId}
            onChange={(e) => setSelectedAccId(e.target.value)}
            className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs"
          >
            <option value="all">All Accounts</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
          <span className="text-xs text-red-400 border border-red-500/30 bg-red-500/10 px-2.5 py-1 rounded">
            Max DD: ${maxDd}
          </span>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="trade" stroke="#71717a" fontSize={12} />
            <YAxis stroke="#71717a" fontSize={12} domain={[maxDd, 'auto']} />
            <Tooltip
              contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
              itemStyle={{ color: '#10b981' }}
            />
            <ReferenceLine y={0} stroke="#52525b" strokeDasharray="3 3" />
            <ReferenceLine y={maxDd} stroke="#ef4444" strokeDasharray="4 4" ifOverflow="extendDomain" />
            <Area type="monotone" dataKey="pnl" stroke="#10b981" strokeWidth={2} fill="#10b981" fillOpacity={0.15} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
