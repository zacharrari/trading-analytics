'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function AccountManager({
  userId,
  accounts,
  onUpdate,
}: {
  userId: string
  accounts: any[]
  onUpdate: () => void
}) {
  const [accName, setAccName] = useState('')
  const [startingBalance, setStartingBalance] = useState('5000')
  const [maxDrawdown, setMaxDrawdown] = useState('250')
  const [drawdownType, setDrawdownType] = useState('eod')
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const supabase = createClient()

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setErrorMsg(null)

    const { error } = await supabase.from('accounts').insert({
      user_id: userId,
      name: accName,
      starting_balance: parseFloat(startingBalance),
      max_drawdown: parseFloat(maxDrawdown),
      drawdown_type: drawdownType,
    })

    setSaving(false)

    if (error) {
      setErrorMsg(error.message)
    } else {
      setAccName('')
      onUpdate()
    }
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4">1. Trading Accounts</h2>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          Error: {errorMsg}
        </div>
      )}

      <form onSubmit={handleAddAccount} className="space-y-3 mb-6">
        <input
          type="text"
          required
          placeholder="Account Name (e.g., Atlas $5K Instant / MNQ Sim)"
          value={accName}
          onChange={(e) => setAccName(e.target.value)}
          className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
        />
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] text-zinc-400 uppercase mb-1">Balance ($)</label>
            <input
              type="number"
              required
              value={startingBalance}
              onChange={(e) => setStartingBalance(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-400 uppercase mb-1">Max DD ($)</label>
            <input
              type="number"
              required
              value={maxDrawdown}
              onChange={(e) => setMaxDrawdown(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-400 uppercase mb-1">DD Type</label>
            <select
              value={drawdownType}
              onChange={(e) => setDrawdownType(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm"
            >
              <option value="eod">EOD</option>
              <option value="trailing">Trailing</option>
              <option value="static">Static</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-medium rounded-lg text-sm transition"
        >
          {saving ? 'Saving...' : '+ Add Account'}
        </button>
      </form>

      <div className="space-y-2">
        {accounts.length === 0 ? (
          <p className="text-sm text-zinc-500">No accounts added yet.</p>
        ) : (
          accounts.map((acc) => (
            <div
              key={acc.id}
              className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center justify-between"
            >
              <div>
                <p className="font-medium text-sm">{acc.name}</p>
                <p className="text-xs text-zinc-400">
                  Max DD: ${acc.max_drawdown} ({acc.drawdown_type.toUpperCase()})
                </p>
              </div>
              <span className="text-sm font-semibold text-emerald-400">
                ${Number(acc.starting_balance).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export function PlaybookManager({
  userId,
  playbooks,
  onUpdate,
}: {
  userId: string
  playbooks: any[]
  onUpdate: () => void
}) {
  const [setupName, setSetupName] = useState('')
  const [marketContext, setMarketContext] = useState('')
  const [entryRules, setEntryRules] = useState('')
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const supabase = createClient()

  const handleAddPlaybook = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setErrorMsg(null)

    const { error } = await supabase.from('playbooks').insert({
      user_id: userId,
      setup_name: setupName,
      market_context: marketContext,
      entry_rules: entryRules,
    })

    setSaving(false)

    if (error) {
      setErrorMsg(error.message)
    } else {
      setSetupName('')
      setMarketContext('')
      setEntryRules('')
      onUpdate()
    }
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4">2. Playbook Setups</h2>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          Error: {errorMsg}
        </div>
      )}

      <form onSubmit={handleAddPlaybook} className="space-y-3 mb-6">
        <input
          type="text"
          required
          placeholder="Setup Name (e.g., VAL Absorption + CVD Divergence)"
          value={setupName}
          onChange={(e) => setSetupName(e.target.value)}
          className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
        />
        <input
          type="text"
          placeholder="Market Context (e.g., TPO Open Inside Value / 8:35-11:30 AM)"
          value={marketContext}
          onChange={(e) => setMarketContext(e.target.value)}
          className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
        />
        <input
          type="text"
          placeholder="Entry Trigger (e.g., L1 CVD flips positive at POC)"
          value={entryRules}
          onChange={(e) => setEntryRules(e.target.value)}
          className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          disabled={saving}
          className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-medium rounded-lg text-sm transition"
        >
          {saving ? 'Saving...' : '+ Save Playbook Setup'}
        </button>
      </form>

      <div className="space-y-2">
        {playbooks.length === 0 ? (
          <p className="text-sm text-zinc-500">No playbook setups saved yet.</p>
        ) : (
          playbooks.map((pb) => (
            <div key={pb.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
              <p className="font-medium text-sm">{pb.setup_name}</p>
              {pb.market_context && (
                <p className="text-xs text-zinc-400 mt-0.5">{pb.market_context}</p>
              )}
              {pb.entry_rules && (
                <p className="text-xs text-emerald-400/80 mt-0.5">Trigger: {pb.entry_rules}</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
