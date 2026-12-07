'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { AccountManager, PlaybookManager } from '@/components/WorkspaceManagers'

export default function DashboardPage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [profile, setProfile] = useState<any>(null)
  const [accounts, setAccounts] = useState<any[]>([])
  const [playbooks, setPlaybooks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  const loadWorkspace = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    setUserId(user.id)

    let { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    // Auto-heal: create profile row if it doesn't exist yet
    if (!profileData) {
      const { data: newProfile } = await supabase
        .from('profiles')
        .upsert({ id: user.id, email: user.email || '' })
        .select()
        .single()
      profileData = newProfile
    }

    const [accountsRes, playbooksRes] = await Promise.all([
      supabase.from('accounts').select('*').order('created_at', { ascending: false }),
      supabase.from('playbooks').select('*').order('created_at', { ascending: false }),
    ])

    setProfile(profileData)
    setAccounts(accountsRes.data || [])
    setPlaybooks(playbooksRes.data || [])
    setLoading(false)
  }, [router, supabase])

  useEffect(() => {
    loadWorkspace()
  }, [loadWorkspace])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
        Loading workspace...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between border-b border-zinc-800 pb-6 mb-8">
          <div>
            <h1 className="text-2xl font-bold">Trading Analytics</h1>
            <p className="text-sm text-zinc-400">{profile?.email}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 text-xs font-medium uppercase rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {profile?.subscription_tier || 'free'} Plan
            </span>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 text-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition"
            >
              Sign Out
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-400 uppercase">Default Risk Rule</p>
            <p className="text-2xl font-bold mt-1 text-emerald-400">
              {profile?.default_risk_pct ?? 0.5}%
            </p>
          </div>
          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-400 uppercase">Active Accounts</p>
            <p className="text-2xl font-bold mt-1">{accounts.length}</p>
          </div>
          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
            <p className="text-xs text-zinc-400 uppercase">Playbook Setups</p>
            <p className="text-2xl font-bold mt-1">{playbooks.length}</p>
          </div>
        </div>

        {userId && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AccountManager
              userId={userId}
              accounts={accounts}
              onUpdate={loadWorkspace}
            />
            <PlaybookManager
              userId={userId}
              playbooks={playbooks}
              onUpdate={loadWorkspace}
            />
          </div>
        )}
      </div>
    </div>
  )
}
