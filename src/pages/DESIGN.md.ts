// `/DESIGN.md` — the installed package's DESIGN.md, served unchanged so a
// consumer can point an AI agent at a URL instead of node_modules. Outside
// `[...locale]` on purpose: the file is English-only and has one address.
import type { APIRoute } from 'astro'
import { readDesignMd } from '../lib/library.mjs'

export const GET: APIRoute = () =>
  new Response(readDesignMd(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
