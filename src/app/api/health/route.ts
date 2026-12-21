import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  const checks: Record<string, string> = { app: 'ok' }
  let status = 200

  try {
    const supabase = await createClient()
    const { error } = await supabase.from('site_settings').select('key').limit(1)
    checks.db = error ? 'error' : 'ok'
    if (error) status = 503
  } catch {
    checks.db = 'error'
    status = 503
  }

  return NextResponse.json({ status: status === 200 ? 'ok' : 'degraded', checks }, { status })
}
