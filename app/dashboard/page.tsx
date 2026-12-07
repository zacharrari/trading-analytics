'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { AccountManager, PlaybookManager } from '@/components/WorkspaceManagers'
import { TradeLogger } from '@/components/TradeLogger'
import { EquityChart } from '@/components/EquityChart'
import { CsvImporter } from '@/components/CsvImporter'
import { EdgeAnalytics } from '@/components/EdgeAnalytics'
import { ProUpgradeCard } from '@/components/ProUpgradeCard'



const supabase = createClient()

export default function DashboardPage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [profile, setProfile] = useState<any>(null)
  const [accounts, setAccounts] = useState<any[]>([])
  const [playbooks, setPlaybooks] = useState<any[]>([])
  const [trades, setTrades] = useState<any[]>([])
  const router = useRouter()
  

  const load = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession()
    const user = session?.user
    if (!user) {
      window.location.href = '/login'
      return
    }
    setUserId(user.id)

    if (typeof window !== 'undefined' && window.location.search.includes('upgraded=true')) {
      await supabase.from('profiles').update({ subscription_tier: 'pro' }).eq('id', user.id)
      window.history.replaceState({}, '', '/dashboard')
    }

    const [p, a, pb, t] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).single(),
      supabase.from('accounts').select('*').order('created_at', { ascending: false }),
      supabase.from('playbooks').select('*').order('created_at', { ascending: false }),
      supabase.from('trades').select('*').order('created_at', { ascending: false }),
    ])
    setProfile(p.data)
    setAccounts(a.data || [])
    setPlaybooks(pb.data || [])
    setTrades(t.data || [])
  }, [router, supabase])

  useEffect(() => { load() }, [load])

  const netPnl = trades.reduce((s, t) => s + Number(t.pnl_net), 0)
  const wins = trades.filter((t) => Number(t.pnl_net) > 0).length
  const winRate = trades.length ? ((wins / trades.length) * 100).toFixed(1) : '0.0'

  if (!userId) return <div className="min-h-screen bg-zinc-950 text-zinc-400 p-8">Loading...</div>

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center border-b border-zinc-800 pb-6 mb-8">
          <h1 className="text-2xl font-bold">Trading Analytics — {profile?.email}</h1>
          <button onClick={() => supabase.auth.signOut().then(() => router.push('/login'))} className="px-4 py-2 text-sm bg-zinc-900 border border-zinc-700 rounded-lg">Sign Out</button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-400 uppercase">Net PnL</p>
            <p className={netPnl >= 0 ? 'text-2xl font-bold text-emerald-400' : 'text-2xl font-bold text-red-400'}>${netPnl.toFixed(2)}</p>
          </div>
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-400 uppercase">Win Rate</p>
            <p className="text-2xl font-bold">{winRate}%</p>
          </div>
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-400 uppercase">Risk Rule</p>
            <p className="text-2xl font-bold text-emerald-400">{profile?.default_risk_pct ?? 0.5}%</p>
          </div>
        </div>
        <ProUpgradeCard userId={userId} email={profile?.email} tier={profile?.subscription_tier} tradeCount={trades.length} stripeCustomerId={profile?.stripe_customer_id} />
        <EquityChart trades={trades} accounts={accounts} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AccountManager userId={userId} accounts={accounts} onUpdate={load} />
          <PlaybookManager userId={userId} playbooks={playbooks} onUpdate={load} />
        </div>

            <TradeLogger userId={userId} accounts={accounts} playbooks={playbooks} trades={trades} riskPct={Number(profile?.default_risk_pct ?? 0.5)} tier={profile?.subscription_tier} onUpdate={load} />
             <CsvImporter userId={userId} accounts={accounts} riskPct={Number(profile?.default_risk_pct ?? 0.5)} onUpdate={load} />
             <EdgeAnalytics trades={trades} playbooks={playbooks} />


      </div>
    </div>
  )
}
