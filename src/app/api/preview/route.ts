import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')
  const slug = searchParams.get('slug')
  const locale = searchParams.get('locale') || 'zh'
  const collection = searchParams.get('collection')

  if (secret !== process.env.PREVIEW_SECRET) {
    return new Response('Invalid token', { status: 401 })
  }

  const draft = await draftMode()
  draft.enable()

  if (collection && slug) {
    redirect(`/${locale}/${collection}/${slug}`)
  }

  if (slug) {
    redirect(`/${locale}/${slug}`)
  }

  redirect(`/${locale}`)
}