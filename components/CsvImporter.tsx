'use client'

import { useState } from 'react'
import Papa from 'papaparse'
import { createClient } from '@/lib/supabase/client'

export function CsvImporter({ userId, accounts, riskPct, onUpdate }: any) {
  const [accountId, setAccountId] = useState('')
  const [status, setStatus] = useState('')
  const [importing, setImporting] = useState(false)
  const supabase = createClient()

  const handleFile = (file: File) => {
    const activeAcc = accounts.find((a: any) => a.id === (accountId || accounts[0]?.id))
    if (!activeAcc) return setStatus('Error: Create a Trading Account first.')

    setImporting(true)
    setStatus('Parsing CSV...')

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const oneR = Number(activeAcc.starting_balance) * (riskPct / 100)
        const now = new Date().toISOString()

        const rows = results.data
          .map((r: any) => {
            const rawPnl = r['Net PnL'] ?? r['Profit'] ?? r['PnL'] ?? r['Realized PnL'] ?? r['pnl']
            if (rawPnl === undefined || rawPnl === '') return null
            const pnl = parseFloat(String(rawPnl).replace(/[$,]/g, ''))
            if (isNaN(pnl)) return null

            const sym = String(r['Symbol'] ?? r['Instrument'] ?? r['Item'] ?? 'MNQ').toUpperCase()
            const rawSide = String(r['Side'] ?? r['Type'] ?? r['Direction'] ?? 'long').toLowerCase()
            const side = rawSide.includes('sell') || rawSide.includes('short') ? 'short' : 'long'

            return {
              user_id: userId,
              account_id: activeAcc.id,
              symbol: sym,
              direction: side,
              entry_time: r['Open Time'] || r['Entry Time'] || now,
              exit_time: r['Close Time'] || r['Exit Time'] || now,
              pnl_net: pnl,
              r_multiple: oneR > 0 ? parseFloat((pnl / oneR).toFixed(2)) : 0,
              followed_rules: true,
              notes: 'CSV Import',
            }
          })
          .filter(Boolean)

        if (rows.length === 0) {
          setImporting(false)
          return setStatus('No valid PnL rows found. Needs a Profit, PnL, or Net PnL column.')
        }

        const { error } = await supabase.from('trades').insert(rows as any[])
        setImporting(false)
        if (error) setStatus('Error: ' + error.message)
        else {
          setStatus('Imported ' + rows.length + ' trades!')
          onUpdate()
        }
      },
    })
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-8">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <div>
          <h2 className="text-lg font-semibold">4. Bulk CSV Trade Importer</h2>
          <p className="text-xs text-zinc-400">Supports Quantower, MT5, & Rithmic CSV exports</p>
        </div>
        <select value={accountId || accounts[0]?.id || ''} onChange={(e) => setAccountId(e.target.value)} className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs">
          {accounts.map((a: any) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
      </div>

      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]) }}
        className="flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 hover:border-emerald-500 rounded-xl p-6 cursor-pointer transition bg-zinc-950/50"
      >
        <span className="text-sm font-medium text-zinc-200">{importing ? 'Uploading...' : 'Drag & drop CSV here, or click to browse'}</span>
        <span className="text-xs text-zinc-500 mt-1">Columns detected: Symbol, Side/Type, Net PnL / Profit</span>
        <input type="file" accept=".csv" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
      </label>

      {status && <p className="text-xs text-emerald-400 mt-3">{status}</p>}
    </div>
  )
}
