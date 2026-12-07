'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function TradeLogger({ userId, accounts, playbooks, trades, riskPct, tier, onUpdate }: any) {
  const [accountId, setAccountId] = useState('')
  const [playbookId, setPlaybookId] = useState('')
  const [symbol, setSymbol] = useState('MNQ')
  const [direction, setDirection] = useState('long')
  const [pnlNet, setPnlNet] = useState('')
  const [followedRules, setFollowedRules] = useState(true)
  const [notes, setNotes] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const supabase = createClient()

  const handleLogTrade = async (e: React.FormEvent) => {
    e.preventDefault()
    if (tier !== 'pro' && trades.length >= 50) {
    return setErrorMsg('Free plan limit (50 trades) reached. Upgrade to Pro ($15/mo) for unlimited trades.')
    }

    const activeAcc = accounts.find((a: any) => a.id === (accountId || accounts[0]?.id))
    if (!activeAcc) return setErrorMsg('Add a Trading Account first.')

    const oneR = Number(activeAcc.starting_balance) * (riskPct / 100)
    const pnl = parseFloat(pnlNet)
    const rMult = oneR > 0 ? parseFloat((pnl / oneR).toFixed(2)) : 0
    const now = new Date().toISOString()

    const { error } = await supabase.from('trades').insert({
      user_id: userId,
      account_id: activeAcc.id,
      playbook_id: playbookId || playbooks[0]?.id || null,
      symbol: symbol.toUpperCase(),
      direction,
      entry_time: now,
      exit_time: now,
      pnl_net: pnl,
      r_multiple: rMult,
      followed_rules: followedRules,
      notes,
    })

    if (error) setErrorMsg(error.message)
    else {
      setPnlNet('')
      setNotes('')
      onUpdate()
    }
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-8">
      <h2 className="text-lg font-semibold mb-4">3. Log Trade ({trades.length} logged)</h2>
      {errorMsg && <p className="text-red-400 text-xs mb-3">{errorMsg}</p>}
      <form onSubmit={handleLogTrade} className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
        <select value={accountId || accounts[0]?.id || ''} onChange={(e) => setAccountId(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm">
          {accounts.map((a: any) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <select value={playbookId || playbooks[0]?.id || ''} onChange={(e) => setPlaybookId(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm">
          <option value="">No Setup</option>
          {playbooks.map((p: any) => <option key={p.id} value={p.id}>{p.setup_name}</option>)}
        </select>
        <input type="text" required value={symbol} onChange={(e) => setSymbol(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm uppercase" />
        <select value={direction} onChange={(e) => setDirection(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm">
          <option value="long">Long</option>
          <option value="short">Short</option>
        </select>
        <input type="number" step="0.01" required placeholder="Net PnL ($)" value={pnlNet} onChange={(e) => setPnlNet(e.target.value)} className="px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm" />
        <button type="submit" className="py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg text-sm">+ Log Trade</button>
        <input type="text" placeholder="Notes (e.g., VAL absorption + CVD flip)" value={notes} onChange={(e) => setNotes(e.target.value)} className="col-span-2 md:col-span-4 px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm" />
        <label className="col-span-2 flex items-center gap-2 text-xs text-zinc-300">
          <input type="checkbox" checked={followedRules} onChange={(e) => setFollowedRules(e.target.checked)} />
          Followed Rules
        </label>
      </form>

      <div className="space-y-2 border-t border-zinc-800 pt-4">
        {trades.map((t: any) => (
          <div key={t.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex justify-between items-center text-sm">
            <div>
              <span className="font-bold mr-2">{t.symbol}</span>
              <span className={t.direction === 'long' ? 'text-emerald-400 uppercase text-xs mr-3' : 'text-red-400 uppercase text-xs mr-3'}>{t.direction}</span>
              <span className="text-zinc-400 text-xs">{t.notes || 'No notes'}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-zinc-400">{t.r_multiple}R</span>
              <span className={Number(t.pnl_net) >= 0 ? 'font-bold text-emerald-400' : 'font-bold text-red-400'}>${Number(t.pnl_net).toFixed(2)}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700">{t.followed_rules ? 'A+ Rule' : 'Tilt'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

}
