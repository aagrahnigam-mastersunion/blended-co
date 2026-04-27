import { NextRequest, NextResponse } from 'next/server'

export interface LeadPayload {
  name: string
  phone: string
  eventType: string
  eventDate: string
  city: string
  guests: number
  products: string[]
  estimatedTotal: number
  perGuestPrice: number
  source: 'quiz_flow' | 'direct'
}

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL

  if (!webhookUrl) {
    console.warn('[leads] GOOGLE_SHEET_WEBHOOK_URL not set — lead not saved')
    return NextResponse.json({ ok: true, saved: false })
  }

  let body: LeadPayload
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const sheetRes = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!sheetRes.ok) {
    const err = await sheetRes.text()
    console.error('[leads] Google Apps Script error:', err)
    // Never block the user on a webhook failure
    return NextResponse.json({ ok: true, saved: false, detail: 'webhook_error' })
  }

  return NextResponse.json({ ok: true, saved: true })
}
