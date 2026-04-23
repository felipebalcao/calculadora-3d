export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET')

  const { url } = req.query
  if (!url) return res.status(400).json({ error: 'URL obrigatória' })

  const modelMatch   = url.match(/\/models\/(\d+)/)
  const profileMatch = url.match(/profileId[-=](\d+)/)

  if (!modelMatch) return res.status(400).json({ error: 'URL do MakerWorld inválida' })

  const modelId   = modelMatch[1]
  const profileId = profileMatch?.[1]

  const browserHeaders = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8',
    'Referer': 'https://makerworld.com/',
    'Origin': 'https://makerworld.com',
  }
  const jsonHeaders = { ...browserHeaders, 'Accept': 'application/json, text/plain, */*' }

  // 1. API de perfil específico (quando a URL tem #profileId-XXXX)
  if (profileId) {
    const r = await tryFetch(
      `https://makerworld.com/api/v1/print-profile/detail?id=${profileId}`,
      jsonHeaders
    )
    if (r) {
      const result = extractProfile(r)
      if (result) return res.status(200).json(result)
    }
  }

  // 2. API de detalhe do modelo
  const modelApis = [
    `https://makerworld.com/api/v1/model-item/detail?id=${modelId}`,
    `https://makerworld.com/api/v2/model/detail?id=${modelId}`,
  ]
  for (const endpoint of modelApis) {
    const r = await tryFetch(endpoint, jsonHeaders)
    if (r) {
      const result = extractModel(r)
      if (result) return res.status(200).json(result)
    }
  }

  // 3. HTML direto da página
  const pageUrls = [
    `https://makerworld.com/en/models/${modelId}`,
    `https://makerworld.com/pt/models/${modelId}`,
  ]
  for (const pageUrl of pageUrls) {
    try {
      const resp = await fetch(pageUrl, {
        headers: { ...browserHeaders, Accept: 'text/html,application/xhtml+xml,*/*' },
        redirect: 'follow',
      })
      const html = await resp.text()
      const result = extractFromHtml(html)
      if (result) return res.status(200).json(result)
    } catch (_) {}
  }

  // 4. Proxy (allorigins.win / corsproxy.io) — contorna bloqueio de IP do Vercel
  const proxies = [
    (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
    (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
  ]
  for (const mkProxy of proxies) {
    const target = `https://makerworld.com/en/models/${modelId}`
    try {
      const resp = await fetch(mkProxy(target))
      const html = await resp.text()
      const result = extractFromHtml(html)
      if (result) return res.status(200).json(result)
    } catch (_) {}
  }

  return res.status(404).json({
    error: 'MakerWorld bloqueou a requisição. Por enquanto, preencha o peso e o tempo manualmente.',
  })
}

// ─── helpers ──────────────────────────────────────────────────────────────────

async function tryFetch(url, headers) {
  try {
    const r = await fetch(url, { headers })
    const text = await r.text()
    return JSON.parse(text)
  } catch {
    return null
  }
}

function extractProfile(data) {
  // Resposta de /api/v1/print-profile/detail
  const time   = data.estimatedTime ?? data.printTime ?? data.time
  const weight = data.weight ?? data.filamentWeight ?? data.totalWeight
  if (!time || !weight) return null
  return { printTime: toHours(Number(time)), weight: Number(weight), title: data.name ?? null }
}

function extractModel(data) {
  // Procura dentro de printProfiles / profiles / items
  const lists = [
    data.printProfiles, data.profiles, data.items,
    data.data?.printProfiles, data.data?.profiles,
  ].filter(Boolean)

  for (const list of lists) {
    if (!Array.isArray(list) || list.length === 0) continue
    const profile = list[0]
    const time   = profile.estimatedTime ?? profile.printTime ?? profile.time
    const weight = profile.weight ?? profile.filamentWeight ?? profile.totalWeight
    if (time && weight) {
      return {
        printTime: toHours(Number(time)),
        weight:    Number(weight),
        title:     data.title ?? data.name ?? null,
      }
    }
  }

  // Busca profunda como fallback
  return deepSearch(data, 0)
}

function extractFromHtml(html) {
  // Next.js __NEXT_DATA__
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)
  if (m) {
    try {
      const result = deepSearch(JSON.parse(m[1]), 0)
      if (result) return result
    } catch (_) {}
  }

  // Regex direta no HTML
  const w = html.match(/"weight"\s*:\s*(\d+(?:\.\d+)?)/)
  const t = html.match(/"estimatedTime"\s*:\s*(\d+(?:\.\d+)?)/)
    ?? html.match(/"printTime"\s*:\s*(\d+(?:\.\d+)?)/)
  if (w && t) {
    return { weight: Number(w[1]), printTime: toHours(Number(t[1])) }
  }

  return null
}

function deepSearch(obj, depth) {
  if (depth > 12 || !obj || typeof obj !== 'object') return null
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const r = deepSearch(item, depth + 1)
      if (r) return r
    }
    return null
  }

  const time   = obj.estimatedTime ?? obj.printTime ?? obj.time
  const weight = obj.weight ?? obj.filamentWeight ?? obj.totalWeight
  if (time != null && weight != null && Number(weight) > 0) {
    return { printTime: toHours(Number(time)), weight: Number(weight), title: obj.title ?? obj.name ?? null }
  }

  for (const key of Object.keys(obj)) {
    const r = deepSearch(obj[key], depth + 1)
    if (r) return r
  }
  return null
}

function toHours(v) {
  return v > 300 ? Math.round((v / 3600) * 10) / 10 : v
}
